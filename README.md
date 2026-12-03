# Strava CR Play

En Angular-app som visualiserar stående segmentrekord på en Leaflet-karta.
Kartan och listan delar markerat segment. Använd sportfilter, sökfält och
sortering för att hitta ett rekord, eller välj ett år i troféskåpet och gå
direkt till ett segment.

- Demo: https://masj3107.github.io/Strava_CR_play/
- Den tidigare ingången `/segments` och datamängder under `/segments/:dataset`
  och `/:dataset` fungerar fortfarande. Startvyn använder `assets/segments.json`.
- Datamängderna är ögonblicksbilder, inte livehämtningar från Strava.
  Bakgrundskartan kommer från OpenStreetMap. Rekordens geometri och tider
  kommer från respektive datamängd.

## Kör lokalt

```sh
npm ci
npm start
```

Bygg med `npm run build`. För GitHub Pages ligger de byggda filerna i
`dist/my-frontend/browser`. Publiceringsgrenen `gh-pages` behåller en
`404.html` som motsvarar byggd `index.html`, så att Angular även får hantera
direktlänkar till segmentvyerna.
