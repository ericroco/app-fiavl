# Vista de procesos

**Responsable:** @ricardofel · Modelo 4+1 de Kruchten: comportamiento en ejecución, es decir, arranque, interacción, navegación, sin conexión y el proceso de validación de datos en el CI.

## Arranque de la aplicación

```mermaid
sequenceDiagram
  participant B as Navegador
  participant SW as Service Worker
  participant M as main.tsx
  participant D as shared/data.ts
  B->>SW: registra (autoUpdate)
  B->>M: carga bundle
  M->>D: importa venues.json + events/*.json (import.meta.glob)
  D->>D: validateData() — DataError si hay datos inválidos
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
  Map->>P: abre Popup(venue, events, now)
  P->>S: eventsByVenue(), upcomingEvents(), isHappeningNow()
  P-->>U: nombre + próximos eventos (máx. 4) + "Ver lugar"
  U->>P: toca "Ver lugar"
  P->>Map: location.hash = #/venues/teatro-bolivar
  Note over Map: useHashRoute detecta hashchange y App muestra VenueDetailView
```

## Consultar el programa (PRG-01..PRG-04)

```mermaid
sequenceDiagram
  actor U as Asistente
  participant SV as ScheduleView
  participant C as useClock
  participant S as selectors
  U->>SV: pestaña Programa (#/schedule)
  SV->>C: now (se refresca cada minuto)
  SV->>S: eventDays(events)
  SV->>SV: initialDay(days, now) → hoy o el primer día
  SV->>S: disciplines(events)
  SV->>S: eventsByDay(day) [+ eventsByDiscipline]
  SV->>S: isHappeningNow(event, now) por tarjeta
  SV-->>U: tarjetas del día, la actual con "Ahora"
  U->>SV: elige otro día o una disciplina
  SV->>S: recalcula la lista (render síncrono)
  U->>SV: toca el lugar de una tarjeta
  SV-->>U: #/venues/<id> → ficha del lugar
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

## Validación de datos en el CI (job `graphdb`)

```mermaid
sequenceDiagram
  participant GA as GitHub Actions
  participant RT as graph/run-tests.mjs
  participant G as GraphDB (service container)
  GA->>G: levanta GraphDB efímero
  GA->>RT: node graph/run-tests.mjs
  RT->>G: espera /rest/repositories
  RT->>G: recrea el repositorio fiavl
  RT->>G: carga ontology.ttl + toTurtle(venues, events)
  loop cada consulta de queries/errors
    RT->>G: SPARQL SELECT
    G-->>RT: filas (violaciones)
  end
  loop cada consulta de queries/warnings
    RT->>G: SPARQL SELECT
    G-->>RT: filas (avisos)
  end
  RT-->>GA: exit 1 si algún error devolvió filas; si no, exit 0
```

## Concurrencia y sin conexión

- No hay procesos de servidor ni estado compartido mutable: la app es de solo lectura y el render es síncrono sobre datos inmutables.
- Los únicos procesos periódicos son los relojes de la interfaz (`useNow` en el mapa y `useClock` en el programa), que refrescan la marca "Ahora" cada minuto.
- El Service Worker precachea el shell y cachea teselas visitadas (`CacheFirst`, máx. 300, 14 días): una vez visitado, el mapa y el programa funcionan sin red.
- La validación con GraphDB es un proceso aparte que solo corre en el CI; nunca en el celular del asistente.
