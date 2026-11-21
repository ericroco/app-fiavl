# Decisiones arquitectónicas (ADR)

**Responsable:** @ericroco

## ADR-1 · PWA en lugar de app nativa

- **Contexto:** entrega el lunes, equipo de 3, app solo informativa, sin login.
- **Decisión:** PWA (React + Vite) instalable.
- **Alternativas:** Expo/React Native (requiere builds y Expo Go para la demo, más riesgo de tiempo); Flutter (nuevo stack para el equipo).
- **Consecuencias:** un solo código para móvil y web; se instala desde el navegador; sin acceso a APIs nativas (no las necesitamos).

## ADR-2 · Sin backend: datos como JSON versionado

- **Contexto:** el cronograma es estático y lo mantiene el equipo.
- **Decisión:** archivos JSON en el repo, validados al arrancar y en tests.
- **Consecuencias:** cero infraestructura; cambiar un horario es un PR; los datos inválidos nunca llegan a producción.

## ADR-3 · Leaflet + OpenStreetMap

- **Decisión:** react-leaflet con teselas OSM y marcadores `divIcon`.
- **Alternativas:** Google Maps / Mapbox (requieren API key y facturación).
- **Consecuencias:** sin claves ni costo; dependemos de la política de uso de OSM (mitigado con caché del Service Worker).

## ADR-4 · Estructura por features con dueño único

- **Contexto:** tres personas editando a la vez y se quieren evitar conflictos de merge.
- **Decisión:** `src/features/<x>/` con un dueño (CODEOWNERS), datos en archivos por persona y `shared/` cerrado al dueño del repo; las features solo se exponen por `index.ts`.
- **Consecuencias:** PRs casi sin solapamiento; el shell (`App.tsx`) no cambia al crecer una feature.

## ADR-5 · Router por hash

- **Decisión:** `useHashRoute` (≈30 líneas) en vez de React Router.
- **Consecuencias:** funciona en cualquier hosting estático sin reglas de reescritura; menos dependencias; deep links como `#/venues/teatro-bolivar`.

## ADR-6 · Specification-Driven Development

- **Decisión:** `specs/` con requisitos Dado/Cuando/Entonces; tests derivados de ellos; cada PR cita el ID del requisito.
- **Consecuencias:** el contrato se acuerda antes de programar y la trazabilidad spec → test → código es explícita.
