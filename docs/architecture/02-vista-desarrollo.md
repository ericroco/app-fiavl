# Vista de desarrollo

**Responsable:** @Dacampoverde11 · Modelo 4+1 de Kruchten: organización estática del software en módulos y cómo lo construye el equipo.

## Estructura de módulos

```mermaid
flowchart TB
  subgraph src
    subgraph app["app/ (shell, router por hash) · @ericroco"]
      App[App.tsx]
      Route[useHashRoute.ts · venueHref]
    end
    subgraph features["features/ (no dependen entre sí)"]
      Map["map/ · @ericroco"]
      Sch["schedule/ · @ricardofel"]
      subgraph Ven["venues/ · @Dacampoverde11"]
        VV[VenuesView] --> VS[VenueSearch] & VC[VenueCard]
        VD[VenueDetailView]
        VU[venueUtils<br/>normalizeText · filterVenuesByName · directionsUrl]
        VV & VD & VC --> VU
      end
    end
    subgraph shared["shared/ · @ricardofel"]
      Types[types.ts]
      Sel[selectors.ts]
      Data[data.ts + validateData]
    end
    subgraph data["data/ (JSON)"]
      V[venues.json · Dacampo]
      E["events/*.json · uno por persona"]
    end
  end
  App --> Map & Sch & Ven
  Ven -. venueHref .-> Route
  Map & Sch & Ven --> Sel & Data
  Data --> V & E
  Sel --> Types
```

**Reglas de dependencia** (decisiones que evitan conflictos de merge):

- Cada feature expone solo su `index.ts`; las features no se importan entre sí.
- Lo compartido vive en `src/shared` (tipos, selectores, datos validados). Un dato inválido rompe tests y build.
- Un archivo de eventos por persona (`src/data/events/<persona>.json`) → nadie edita el mismo archivo.
- CSS por feature con prefijo propio (`venues-…`), usando las variables de `src/app/styles.css`.
- Las vistas reciben `venues`/`events` como props opcionales (por defecto los datos del festival) para probarlas con datos sintéticos.

## Tecnologías

| Capa    | Elección                                             |
| ------- | ---------------------------------------------------- |
| UI      | React 19 + TypeScript                                |
| Build   | Vite 8 + vite-plugin-pwa (Workbox)                   |
| Mapa    | Leaflet + react-leaflet, teselas OSM                 |
| Tests   | Vitest + Testing Library · Playwright (E2E móvil)    |
| Calidad | oxlint, `tsc -b`, prettier, SonarQube (quality gate) |
| Datos   | JSON validado en build · GraphDB + SPARQL en CI      |
| CI/CD   | GitHub Actions, Dependabot, CODEOWNERS               |

## Metodología: Specification-Driven Development

```mermaid
flowchart LR
  S["Spec en specs/<br/>(Dado/Cuando/Entonces, IDs LUG-xx)"] --> T["Test rojo<br/>(*.test.tsx / e2e)"] --> I[Implementación verde] --> R[Refactor] --> PR["PR citando el ID<br/>feat(venues): … LUG-02"]
  PR -->|CI + revisión CODEOWNERS| D[develop]
```

Trazabilidad en lugares: `LUG-01/02` → `VenuesView.test.tsx`, `venueUtils.test.ts`; `LUG-03/04` → `VenueDetailView.test.tsx`; todos → `e2e/venues.spec.ts`; `LUG-05` → `venues.json` validado por `data.test.ts` y GraphDB.

## Flujo de trabajo por ramas

```mermaid
gitGraph
  commit id: "init"
  branch develop
  checkout develop
  commit id: "shell + CI"
  branch feature/eric-mapa
  commit id: "MAP"
  checkout develop
  merge feature/eric-mapa tag: "PR #6"
  branch feature/dacampo-lugares
  commit id: "LUG-01..05"
  commit id: "E2E + guía CI"
  checkout develop
  merge feature/dacampo-lugares
  checkout main
  merge develop tag: "release"
```

`main` (estable) ← `develop` (integración) ← `feature/<nombre>-<tema>` / `spec/<tema>`. Nadie hace push directo a `main` ni `develop`: cada PR lleva título Conventional Commits, CI en verde (`CI OK`) y revisión del dueño de la carpeta.

## Pipeline de calidad

Ver [`.github/README.md`](../../.github/README.md): `quality`, `test` (cobertura ≥ 80 %), `build`, `e2e`, `graphdb`, `sonarqube` → `CI OK`.
