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
- **Decisión:** `src/features/<x>/` con un dueño (CODEOWNERS), datos en archivos por persona y `shared/` a cargo del dueño de la capa de datos; las features solo se exponen por `index.ts`.
- **Consecuencias:** PRs casi sin solapamiento; el shell (`App.tsx`) no cambia al crecer una feature.

## ADR-5 · Router por hash

- **Decisión:** `useHashRoute` (≈30 líneas) en vez de React Router.
- **Consecuencias:** funciona en cualquier hosting estático sin reglas de reescritura; menos dependencias; deep links como `#/venues/teatro-bolivar`.

## ADR-6 · Specification-Driven Development

- **Decisión:** `specs/` con requisitos Dado/Cuando/Entonces; tests derivados de ellos; cada PR cita el ID del requisito.
- **Consecuencias:** el contrato se acuerda antes de programar y la trazabilidad spec → test → código es explícita.

## ADR-7 · Calidad de datos con GraphDB (RDF + SPARQL)

- **Contexto:** el cronograma es el corazón de la app y lo cargan varias personas a mano; un lugar mal ubicado o un evento sin lugar arruinan el mapa.
- **Decisión:** convertir `src/data` a RDF (`graph/rdf.mjs`) y validarlo con consultas SPARQL sobre GraphDB (`graph/queries/errors` hace fallar el CI; `warnings` solo avisa).
- **Alternativas:** solo validación en TypeScript (no detecta solapamientos ni errores geográficos entre registros); una base SQL (más infraestructura sin beneficio).
- **Consecuencias:** reglas declarativas y legibles por no programadores; el modelo queda listo para enlazar con datos abiertos. Corre **solo en GitHub Actions** (servicio efímero), sin instalar nada en local.

## ADR-8 · SonarQube efímero en el pipeline

- **Contexto:** se quiere análisis estático y quality gate sin pagar SonarCloud (repo privado) ni mantener un servidor.
- **Decisión:** el job `sonarqube` levanta un SonarQube Community en el runner, crea un token temporal enmascarado, analiza con la cobertura `lcov` y espera el quality gate "Sonar way".
- **Consecuencias:** sin secretos en el repo y sin servidor propio; las métricas quedan en el resumen de cada ejecución, pero no hay historial entre ejecuciones.

## ADR-9 · Reparto de la propiedad del código y del trabajo

- **Decisión:** cada integrante es dueño de 2 specs, 1 módulo, 1 área de calidad y 2 vistas de la arquitectura 4+1 (ver `specs/README.md` y `.github/CODEOWNERS`).
- **Consecuencias:** carga pareja, sustentación repartida en tercios y revisiones automáticas por carpeta.
