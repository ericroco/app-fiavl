# Vista lógica

**Responsable:** @ricardofel

Qué conceptos maneja el sistema y cómo se relacionan.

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

## Componentes lógicos y responsabilidades

```mermaid
classDiagram
  class DataLayer {
    <<shared/data.ts>>
    +venues
    +events
    +validateData()
  }
  class Selectors {
    <<shared/selectors.ts>>
    +eventsByVenue()
    +eventsByDay()
    +eventDays()
    +isHappeningNow()
    +formatTime()
  }
  class MapFeature {
    <<features/map>>
    MapView
    VenuePopup
  }
  class ScheduleFeature {
    <<features/schedule>>
    ScheduleView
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
```

**Regla clave:** las features dependen de `shared` y nunca entre sí; solo `app` las conoce, y solo por su `index.ts`.
