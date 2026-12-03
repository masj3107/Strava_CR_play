import { Routes } from '@angular/router';
import { SegmentsComponent } from './segments/segments.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: SegmentsComponent },
  { path: 'home', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },
  { path: 'segments', component: SegmentsComponent },
  { path: 'segments/:dataset', component: SegmentsComponent },
  { path: ':dataset', component: SegmentsComponent },
];
