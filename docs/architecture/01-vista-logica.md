# Vista lógica

**Responsable:** @ricardofel · Modelo 4+1 de Kruchten: qué conceptos maneja el sistema, qué responsabilidades tiene cada componente y cómo se relacionan.

## Modelo de dominio

```mermaid
classDiagram
  class Venue {
    +string id
    +string name
    +string address
    +string description
    +number lat
    +number lng
  }
  class FestivalEvent {
    +string id
    +string title
    +string venueId
    +string start  ISO-8601 UTC-5
    +string end
    +string discipline
    +string company?
    +string country?
    +string description?
    +boolean free?
  }
  Venue "1" <-- "0..*" FestivalEvent : se realiza en
```

**Invariantes** (las garantiza `validateData` al arrancar y GraphDB en el CI): ids únicos, todo evento apunta a un lugar existente, `end > start`, disciplina no vacía y coordenadas dentro de Loja.

## Componentes lógicos y responsabilidades

```mermaid
classDiagram
  class DataLayer {
    <<shared/data.ts>>
    +venues
    +events
    +validateData()
    +DataError
  }
  class Selectors {
    <<shared/selectors.ts · funciones puras>>
    +eventsByVenue()
    +eventsByDay()
    +eventDays()
    +disciplines()
    +eventsByDiscipline()
    +isHappeningNow()
    +upcomingEvents()
    +formatTime()
    +formatDay()
    +formatShortDay()
  }
  class MapFeature {
    <<features/map>>
    MapView
    VenuePopup
  }
  class ScheduleFeature {
    <<features/schedule>>
    ScheduleView
    DayPicker
    DisciplineFilter
    EventCard
    useClock
  }
  class VenuesFeature {
    <<features/venues>>
    VenuesView
    VenueDetailView
  }
  class AppShell {
    <<app>>
    App
    useHashRoute
  }
  class GraphQuality {
    <<graph/ · solo CI>>
    ontology.ttl
    rdf.mjs
    queries/*.rq
  }
  AppShell --> MapFeature
  AppShell --> ScheduleFeature
  AppShell --> VenuesFeature
  MapFeature --> DataLayer
  MapFeature --> Selectors
  ScheduleFeature --> DataLayer
  ScheduleFeature --> Selectors
  VenuesFeature --> DataLayer
  VenuesFeature --> Selectors
  Selectors --> DataLayer : tipos
  GraphQuality ..> DataLayer : lee los mismos JSON
```

**Reglas clave**

- Las features dependen de `shared` y nunca entre sí; solo `app` las conoce, y solo por su `index.ts`.
- Toda la lógica de consulta y de fechas (zona `America/Guayaquil`) vive en `selectors.ts`: las features no la reimplementan.
- Las vistas reciben `events`, `venues` y `now` como props opcionales: en producción usan los datos del festival y el reloj; en los tests, datos sintéticos y una fecha fija.

## Programa (`features/schedule`)

```mermaid
classDiagram
  class ScheduleView {
    -day : string
    -discipline : string
    +events? / venues? / now?
  }
  class DayPicker {
    +days
    +selected
    +onSelect(day)
  }
  class DisciplineFilter {
    +options
    +value
    +onChange(discipline)
  }
  class EventCard {
    +event
    +venue
    +live : boolean
  }
  class scheduleUtils {
    +initialDay(days, now)
    +visibleEvents(events, day, discipline)
  }
  ScheduleView *-- DayPicker
  ScheduleView *-- DisciplineFilter
  ScheduleView *-- "0..*" EventCard
  ScheduleView ..> scheduleUtils
  ScheduleView ..> useClock : now si no llega por prop
```

| Requisito                     | Responsable lógico                                      |
| ----------------------------- | ------------------------------------------------------- |
| PRG-01 día inicial y selector | `initialDay`, `DayPicker`                               |
| PRG-02 lista del día          | `visibleEvents` → `eventsByDay`, `EventCard`            |
| PRG-03 filtro por disciplina  | `disciplines`, `eventsByDiscipline`, `DisciplineFilter` |
| PRG-04 evento en curso        | `isHappeningNow` + `useClock`                           |
| PRG-05 estados vacíos         | `ScheduleView`                                          |
