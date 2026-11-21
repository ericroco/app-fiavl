# 04 · Contrato de datos

**Dueño:** @ericroco · **Código:** `src/shared/` · **Estado:** implementada

## Fuentes

| Archivo                        | Contenido               | Quién lo edita  |
| ------------------------------ | ----------------------- | --------------- |
| `src/data/venues.json`         | Lugares                 | @Dacampoverde11 |
| `src/data/events/eric.json`    | Eventos (hoy: ejemplos) | @ericroco       |
| `src/data/events/ricardo.json` | Eventos                 | @ricardofel     |
| `src/data/events/dacampo.json` | Eventos                 | @Dacampoverde11 |

Todos los `src/data/events/*.json` se cargan automáticamente (`import.meta.glob`): crear un archivo nuevo no requiere tocar código.

## Esquemas (`src/shared/types.ts`)

**Venue**: `id`, `name`, `address`, `description`, `lat`, `lng`.

**FestivalEvent**: `id`, `title`, `venueId`, `start`, `end`, `discipline`, y opcionales `company`, `country`, `description`, `free`.

Fechas: ISO 8601 con zona de Ecuador, p. ej. `2026-11-26T19:00:00-05:00`.

## Requisitos

### DAT-01 · Validación al arrancar

- `validateData` rechaza: lugares duplicados, eventos duplicados, evento con `venueId` inexistente, fechas inválidas y eventos que terminan antes de empezar.
- Un dato inválido **rompe el build/tests** (no llega a producción).

### DAT-02 · Selectores puros

- `src/shared/selectors.ts` concentra la lógica de consulta (por lugar, por día, "ahora", formato en hora de Ecuador). Las features **no** reimplementan esta lógica.

### DAT-03 · Cambios al contrato

- Cambiar `types.ts` o `selectors.ts` requiere PR aprobado por @ericroco y aviso a los demás.
