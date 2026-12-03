import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { catchError, map, of, Subscription, switchMap } from 'rxjs';
import * as L from 'leaflet';

interface Segment {
  name: string; type: string; time: string; date: string; distance_km: number; elevation_m: number;
  effort_count: number; athlete_count: number; link?: string; time_link?: string; polyline?: string;
}
type Sport = 'all' | 'run' | 'ride' | 'ski';
type Sort = 'latest' | 'name' | 'fastest' | 'distance';

@Component({
  selector: 'app-segments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './segments.component.html',
  styleUrls: ['./segments.component.css'],
})
export class SegmentsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mapHost', { static: true }) mapHost!: ElementRef<HTMLDivElement>;
  @ViewChild('detail') detail?: ElementRef<HTMLElement>;
  readonly sports: {key: Sport; label: string; symbol: string}[] = [
    {key:'all',label:'Alla',symbol:'◈'}, {key:'run',label:'Löpning',symbol:'run'},
    {key:'ride',label:'Cykel',symbol:'ride'}, {key:'ski',label:'Längdskidor',symbol:'ski'}
  ];
  view: 'map' | 'trophies' = 'map';
  sport: Sport = 'all';
  sort: Sort = 'latest';
  miniature = new Map<Segment, string>();
  query = '';
  year: number | null = null;
  trophyYear: number | null = null;
  segments: Segment[] = [];
  visible: Segment[] = [];
  years: { year: number; count: number }[] = [];
  selected?: Segment;
  loading = true;
  error = false;
  tileError = false;
  private map?: L.Map;
  private layer = L.layerGroup();
  private geometry = new Map<Segment, L.LatLngTuple[]>();
  private paths = new Map<Segment, L.Polyline>();
  private markers = new Map<Segment, L.Marker>();
  private resize?: ResizeObserver;
  private connection?: Subscription;
  private frame = 0;
  private readonly origin: L.LatLngTuple = [63.18, 14.64];
  readonly dateFormat = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'medium' });

  constructor(private readonly http: HttpClient, private readonly route: ActivatedRoute) {}

  ngOnInit(): void {
    this.connection = this.route.paramMap.pipe(switchMap(params => {
      const raw = params.get('dataset') ?? 'segments';
      const dataset = /^[a-zA-Z0-9_-]+$/.test(raw) ? raw : 'segments';
      this.loading = true;
      this.error = false;
      return this.http.get<Segment[]>('assets/' + encodeURIComponent(dataset) + '.json').pipe(
        map(data => ({data: Array.isArray(data) ? data : [], error: !Array.isArray(data)})),
        catchError(() => of({data: [] as Segment[], error: true}))
      );
    })).subscribe(({data, error}) => {
      this.segments = data;
      this.error = error;
      this.loading = false;
      this.selected = undefined;
      this.sport = 'all'; this.query = ''; this.year = null; this.trophyYear = null; this.sort = 'latest';
      this.geometry = new Map(data.filter(s => s.polyline).map(s => [s, this.decode(s.polyline!)]));
      this.miniature = new Map([...this.geometry].map(([s, coords]) => [s, this.preview(coords)]));
      const years = new Map<number, number>();
      for (const s of data) {
        const y = this.segmentYear(s);
        if (Number.isFinite(y)) years.set(y, (years.get(y) ?? 0) + 1);
      }
      this.years = [...years].map(([year,count]) => ({year,count})).sort((a,b) => b.year-a.year);
      this.update(false);
      this.fit(this.selected ? [this.selected] : this.visible, 15);
    });
  }

  ngAfterViewInit(): void {
    const host = this.mapHost.nativeElement;
    this.map = L.map(host, { center: this.origin, zoom: 12, scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, className: 'terrain-tiles',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).on('tileerror', () => {this.tileError = true;}).on('tileload', () => {this.tileError = false;}).addTo(this.map);
    L.control.scale({imperial:false}).addTo(this.map);
    this.layer.addTo(this.map);
    this.resize = new ResizeObserver(() => {
      if (host.clientWidth && host.clientHeight) this.map?.invalidateSize({pan:false});
    });
    this.resize.observe(host);
    this.draw(false);
    this.fit(this.selected ? [this.selected] : this.visible, 15);
  }

  ngOnDestroy(): void {
    this.connection?.unsubscribe();
    this.resize?.disconnect();
    cancelAnimationFrame(this.frame);
    this.map?.remove();
  }

  get trophyRows(): Segment[] {
    return this.segments.filter(s => this.trophyYear === null || this.segmentYear(s) === this.trophyYear)
      .sort((a,b) => this.dateValue(b) - this.dateValue(a));
  }
  get maxYearCount(): number { return Math.max(1, ...this.years.map(y => y.count)); }
  get hasSelectedRoute(): boolean { return !!this.selected && !!this.geometry.get(this.selected)?.length; }

  setView(view: 'map' | 'trophies'): void {
    this.view = view;
    if (view === 'map') this.afterMapVisible(() => this.fit(this.selected ? [this.selected] : this.visible));
  }
  setSport(value: Sport): void { this.sport = value; this.update(); }
  setQuery(value: string): void { this.query = value; this.update(); }
  setSort(value: string): void {
    if (['latest','name','fastest','distance'].includes(value)) { this.sort = value as Sort; this.update(false); }
  }
  clear(): void { this.query = ''; this.sport = 'all'; this.year = null; this.update(); }
  clearYear(): void { this.year = null; this.update(); }
  showYear(year: number): void { this.trophyYear = this.trophyYear === year ? null : year; }
  showOnMap(segment: Segment): void {
    this.sport = 'all'; this.query = ''; this.year = this.trophyYear; this.view = 'map';
    this.update(false); this.select(segment, false);
    window.scrollTo({top:0, behavior:'instant'});
    this.afterMapVisible(() => { this.fit([segment]); document.getElementById('map-title')?.focus({preventScroll:true}); });
  }
  select(s: Segment, zoom = true, reveal = false): void {
    this.selected = s;
    this.updateHighlight();
    if (zoom) this.fit([s]);
    if (reveal && this.detail && window.matchMedia('(max-width: 760px)').matches) {
      this.detail.nativeElement.scrollIntoView({block:'nearest'});
      this.detail.nativeElement.focus({preventScroll:true});
    }
  }
  resetMap(): void { this.fit(this.visible); }
  sportOf(s: Segment): Sport {
    if (/run|walk|hike/i.test(s.type)) return 'run';
    if (/ride|cycling/i.test(s.type)) return 'ride';
    if (/ski/i.test(s.type)) return 'ski';
    return 'all';
  }
  sportLabel(s: Segment): string {
    return this.sports.find(p=>p.key === this.sportOf(s) && p.key !== 'all')?.label ?? s.type;
  }
  safeLink(raw?: string): string | null {
    if (!raw) return null;
    try {
      const url = new URL(raw);
      return url.protocol === 'https:' && ['www.strava.com','strava.com'].includes(url.hostname) &&
        /^\/(segments|segment_efforts)\/\d+\/?$/.test(url.pathname) ? url.origin + url.pathname : null;
    } catch { return null; }
  }
  formatDate(s: Segment): string {
    const time = this.dateValue(s);
    return time ? this.dateFormat.format(time) : 'Datum saknas';
  }
  formatTime(t: string): string { return t.replace(/^(\d+)s$/, '$1 s'); }

  private afterMapVisible(fn: () => void): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => { this.map?.invalidateSize({pan:false}); fn(); });
  }
  private update(fit = true): void {
    const query = this.query.trim().toLocaleLowerCase('sv-SE');
    this.visible = this.segments.filter(s =>
      (this.sport === 'all' || this.sportOf(s) === this.sport) &&
      (this.year === null || this.segmentYear(s) === this.year) &&
      (!query || s.name.toLocaleLowerCase('sv-SE').includes(query))
    ).sort((a,b) => {
      switch (this.sort) {
        case 'name': return a.name.localeCompare(b.name, 'sv-SE');
        case 'fastest': return this.seconds(a.time) - this.seconds(b.time);
        case 'distance': return a.distance_km - b.distance_km;
        default: return this.dateValue(b) - this.dateValue(a);
      }
    });
    if (!this.selected || !this.visible.includes(this.selected)) this.selected = this.visible[0];
    this.draw(fit);
  }
  private draw(fit: boolean): void {
    if (!this.map) return;
    this.layer.clearLayers(); this.paths.clear(); this.markers.clear();
    for (const s of this.visible) {
      const coords = this.geometry.get(s);
      if (!coords?.length) continue;
      const path = L.polyline(coords, {color:'#d8e6ce', weight:4, opacity:.58})
        .addTo(this.layer).on('click', () => this.select(s, true, true));
      const label = document.createElement('span');
      label.textContent = s.name;
      path.bindTooltip(label);
      const marker = L.marker(coords[0], {icon:this.pin(false), title:s.name, alt:s.name, keyboard:true})
        .addTo(this.layer).on('click', () => this.select(s, true, true));
      marker.getElement()?.addEventListener('keydown', (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          this.select(s, true, true);
        }
      });
      this.paths.set(s,path); this.markers.set(s,marker);
    }
    this.updateHighlight();
    if (fit) this.fit(this.visible);
  }
  private pin(active: boolean): L.DivIcon {
    return L.divIcon({className: active ? 'trail-pin trail-pin--active' : 'trail-pin',
      html:'<span aria-hidden="true"></span>', iconSize:[28,28], iconAnchor:[14,14]});
  }
  private updateHighlight(): void {
    for (const [s,path] of this.paths) {
      const active = s === this.selected;
      path.setStyle({color:active ? '#ff7838' : '#d8e6ce', weight:active ? 6 : 4, opacity:active ? 1 : .58});
      if (active) path.bringToFront();
      const marker = this.markers.get(s);
      if (marker) {
        const el = marker.getElement();
        el?.classList.toggle('trail-pin--active', active);
        el?.setAttribute('aria-label', s.name);
        el?.setAttribute('aria-pressed', String(active));
        marker.setZIndexOffset(active ? 1000 : 0);
      }
    }
  }
  private fit(segments: Segment[], zoom = segments.length === 1 ? 17 : 13): void {
    if (!this.map || this.view !== 'map') return;
    const points = segments.flatMap(s=>this.geometry.get(s) ?? []);
    if (points.length) this.map.fitBounds(L.latLngBounds(points), {padding:[34,34],maxZoom:zoom,animate:false});
  }
  private preview(coords: L.LatLngTuple[]): string {
    if (coords.length < 2) return '';
    const mid = coords[0][0] * Math.PI / 180;
    const points = coords.map(([lat,lng]) => [lng * Math.cos(mid), -lat]);
    const minX = Math.min(...points.map(p=>p[0])), maxX = Math.max(...points.map(p=>p[0]));
    const minY = Math.min(...points.map(p=>p[1])), maxY = Math.max(...points.map(p=>p[1]));
    const scale = Math.min(88 / Math.max(maxX-minX,1e-8), 46 / Math.max(maxY-minY,1e-8));
    return points.map(([x,y])=>[(50+(x-(minX+maxX)/2)*scale).toFixed(1), (29+(y-(minY+maxY)/2)*scale).toFixed(1)].join(',')).join(' ');
  }
  private dateValue(s: Segment): number { return Date.parse(s.date) || 0; }
  private segmentYear(s: Segment): number { return this.dateValue(s) ? new Date(this.dateValue(s)).getFullYear() : NaN; }
  private seconds(time: string): number {
    if (!/^\d+(?::\d+){0,2}s?$/.test(time.trim())) return Number.MAX_SAFE_INTEGER;
    return time.trim().replace(/s$/,'').split(':').reduce((n,t)=>n*60+Number(t),0);
  }
  private decode(value: string): L.LatLngTuple[] {
    let i=0, lat=0, lng=0;
    const result: L.LatLngTuple[] = [];
    const read = (): number => {
      let v=0, shift=0, b:number;
      do {
        if (i>=value.length || shift>30) throw Error('Ogiltig geometri');
        b = value.charCodeAt(i++) - 63;
        if (b<0 || b>63) throw Error('Ogiltig geometri');
        v |= (b & 31) << shift;
        shift += 5;
      } while (b >= 32);
      return v & 1 ? ~(v >> 1) : v >> 1;
    };
    try {
      while (i<value.length) {
        lat += read(); lng += read();
        const point: L.LatLngTuple = [lat/1e5,lng/1e5];
        if (Math.abs(point[0])>90 || Math.abs(point[1])>180) return [];
        result.push(point);
      }
      return result;
    } catch { return []; }
  }
}
