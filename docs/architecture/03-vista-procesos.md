# Vista de procesos

**Responsable:** @ricardofel

Comportamiento en ejecución: arranque, navegación, interacción con el mapa y modo sin conexión.

## Arranque de la aplicación

```mermaid
sequenceDiagram
  participant B as Navegador
  participant SW as Service Worker
  participant M as main.tsx
  participant D as shared/data.ts
  B->>SW: registra (autoUpdate)
  B->>M: carga bundle
  M->>D: importa venues.json + events/*.json
  D->>D: validateData() — falla si hay datos inválidos
  M->>B: render de App (ruta según location.hash)
```

## Interacción principal: ver eventos de un lugar

```mermaid
sequenceDiagram
  actor U as Asistente
  participant Map as MapView (Leaflet)
  participant OSM as OpenStreetMap
  participant P as VenuePopup
  participant S as selectors
  U->>Map: abre la app (#/map)
  Map->>OSM: solicita teselas (CacheFirst en SW)
  Map->>S: eventsByVenue() para el contador de cada marcador
  U->>Map: toca el marcador "Teatro Bolívar"
  Map->>P: abre Popup(venue, events)
  P->>S: eventsByVenue(), formatDay(), formatTime()
  P-->>U: nombre + eventos (máx. 4) + "Ver lugar"
  U->>P: toca "Ver lugar"
  P->>Map: location.hash = #/venues/teatro-bolivar
  Note over Map: useHashRoute detecta hashchange y App muestra VenueDetailView
```

## Navegación (estados)

```mermaid
stateDiagram-v2
  [*] --> Mapa
  Mapa --> Programa: tab Programa
  Mapa --> Lugares: tab Lugares
  Mapa --> DetalleLugar: "Ver lugar" en burbuja
  Programa --> Mapa: tab Mapa
  Programa --> DetalleLugar: toca el lugar de un evento
  Lugares --> DetalleLugar: elige un lugar
  DetalleLugar --> Lugares: "← Lugares"
  Lugares --> Mapa: tab Mapa
```

## Concurrencia y sin conexión

- No hay procesos de servidor ni estado compartido mutable: la app es de solo lectura y el render es síncrono sobre datos inmutables.
- El Service Worker precachea el shell y cachea teselas visitadas (`CacheFirst`, máx. 300, 14 días): una vez visitado, el mapa y el programa funcionan sin red.
