# Vista de desarrollo

**Responsable:** @Dacampoverde11

Cómo se organiza el código y cómo trabaja el equipo.

## Estructura de módulos

```mermaid
flowchart TB
  subgraph src
    subgraph app["app/ (shell, router) · @ericroco"]
      App[App.tsx]
      Route[useHashRoute.ts]
    end
    subgraph features["features/"]
      Map["map/ · @ericroco"]
      Sch["schedule/ · @ricardofel"]
      Ven["venues/ · @Dacampoverde11"]
    end
    subgraph shared["shared/ · @ericroco"]
      Types[types.ts]
      Sel[selectors.ts]
      Data[data.ts]
    end
    subgraph data["data/ (JSON)"]
      V[venues.json · Dacampo]
      E["events/*.json · uno por persona"]
    end
  end
  App --> Map & Sch & Ven
  Map & Sch & Ven --> Sel
  Map & Sch & Ven --> Data
  Data --> V & E
  Sel --> Types
```

## Tecnologías

| Capa    | Elección                                    |
| ------- | ------------------------------------------- |
| UI      | React 19 + TypeScript                       |
| Build   | Vite 8 + vite-plugin-pwa (Workbox)          |
| Mapa    | Leaflet + react-leaflet, teselas OSM        |
| Tests   | Vitest + Testing Library · Playwright (E2E) |
| Calidad | oxlint, `tsc -b`, prettier                  |
| CI/CD   | GitHub Actions                              |

## Flujo de trabajo por ramas

```mermaid
gitGraph
  commit id: "init"
  branch develop
  checkout develop
  commit id: "shell + CI"
  branch feature/ricardo-programa
  commit id: "spec PRG"
  commit id: "ScheduleView"
  checkout develop
  merge feature/ricardo-programa tag: "PR #1"
  branch feature/dacampo-lugares
  commit id: "spec LUG"
  commit id: "VenueDetail"
  checkout develop
  merge feature/dacampo-lugares tag: "PR #2"
  checkout main
  merge develop tag: "release"
```

Cada PR: título Conventional Commits, CI en verde, revisión del dueño de la carpeta (CODEOWNERS).
