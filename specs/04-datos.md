# 04 · Contrato de datos

**Dueño:** @ricardofel · **Código:** `src/shared/`, `graph/` · **Estado:** implementada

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

- Cambiar `types.ts` o `selectors.ts` requiere PR aprobado por @ricardofel (dueño de la capa de datos) y aviso a los demás.

## Ampliaciones (implementadas)

### DAT-04 · Más pruebas de calidad en GraphDB ✅

- Ampliar `graph/queries/` con: eventos fuera del rango de fechas del festival, duración sospechosa (> 6 h) como aviso, disciplinas escritas de forma inconsistente (`Teatro` vs `teatro`) como aviso, y lugares con el mismo nombre.
- Cada consulta nueva documenta en `graph/README.md` un ejemplo de dato malo que la dispara.

### DAT-05 · Selectores que necesita el programa ✅

- Agregar a `src/shared/selectors.ts`, con tests: `disciplines(events)` (lista única ordenada) y `eventsByDiscipline(events, discipline)`. Los consumirá `features/schedule` (PRG-03).

### DAT-06 · Documentar la ontología ✅

- `graph/README.md` explica el modelo RDF (clases, propiedades), cómo se generan los datos y cómo leer un fallo del job `graphdb` en GitHub Actions.

## Notas de implementación

- DAT-04: `errors/05-lugares-con-el-mismo-nombre` (error) y `warnings/04`, `05` y `06` (fuera del festival, duración > 6 h, disciplinas inconsistentes). "Fuera del festival" es aviso, no error, mientras existan datos `[Ejemplo]` con otras fechas. FIAVL 2026: del 12 al 22 de noviembre.
- DAT-05: `disciplines`, `eventsByDiscipline` y, para las etiquetas del programa, `formatShortDay`.
- DAT-06: ver [`graph/README.md`](../graph/README.md).
- Cronograma: `ricardo.json` carga los eventos del programa oficial que ocurren en los lugares de `venues.json`. El PDF no trae hora de fin; se asume 1 h (2 h en festivales largos).
