# Pendientes de Dacampo (@Dacampoverde11)

Handoff para Dacampo y su Claude Code. Estado al 22-nov-2026, después de mergear el PR #12 en `develop`. Lugares (LUG-01..05), CAL-12 y las vistas 4+1 de desarrollo y física ya están hechos y aprobados por Eric.

Solo se editan archivos de tu zona (ver `CLAUDE.md`). Rama sugerida: `feature/dacampo-cierre`. PR hacia `develop` con título Conventional Commits.

## 1. Correcciones de código y datos (puedes hacerlas ya)

- [ ] **Regex de tildes** (`src/features/venues/venueUtils.ts`, constante `DIACRITICS`): usa caracteres combinantes literales, invisibles en el editor. Reescribir como `/[̀-ͯ]/g`. Los tests de `venueUtils.test.ts` deben seguir en verde sin cambios.
- [ ] **Coordenadas de ejemplo obsoletas** en `src/features/venues/CLAUDE.md` (alrededor de la línea 45: `-3.9961 / -79.2019`). Si es un ejemplo del esquema, usa una coordenada real de `venues.json`; si es dato de un lugar, actualízalo.
- [ ] **Eventos `[Ejemplo]`** en `src/data/events/dacampo.json`: se mantienen hasta que haya cronograma oficial. Cuando lo haya, reemplazarlos y asegurar que ningún lugar quede sin eventos (warning del job `graphdb`).

Confirmado por Eric: `plaza-independencia` es la **Plaza de la Independencia de San Sebastián, en Loja**. No cambiar.

## 2. CAL-10 · Accesibilidad automática (`@axe-core/playwright`)

- [ ] **Dependencia:** `@axe-core/playwright` aún **no está** en `package.json`. `package.json` es de la zona de Eric, que la instala con `npm i -D @axe-core/playwright` y la pushea a `develop`. **Antes de empezar, haz `git pull` de `develop` y comprueba que esté.** No la agregues tú.
- [ ] **Pantallas que ya existen:** crear `e2e/a11y.spec.ts` con un test por pantalla (mapa `#/`, lugares `#/venues`, detalle `#/venues/teatro-bolivar`) que falle ante violaciones de impacto `critical` o `serious`. Usar el viewport móvil (Pixel 7) que ya usa `playwright.config.ts`.
- [ ] Actualizar el estado de CAL-10 en `specs/05-calidad-ci.md` y cerrarlo en `.github/README.md` si corresponde.

## 3. Depende de Ricardo (no empezar todavía)

- **CAL-09 · E2E del programa** (selector de día PRG-01 y filtro PRG-03): requiere que Ricardo implemente `src/features/schedule/`. Hoy `ScheduleView` es la versión mínima.
- **CAL-10 · axe en la pantalla del programa:** agregar el test de `#/schedule` cuando el programa esté terminado.

Ricardo no necesita nada de Dacampo para avanzar. Su trabajo es: PRG-01..06 (`schedule/`), DAT-04..06 (`graph/`, selectores, documentación de la ontología) y subir `ricardo.json`.

## 4. Cuando termines

1. `npm run lint && npm run typecheck && npm run format:check && npm run test:coverage && npm run e2e`.
2. PR hacia `develop` citando CAL-10 (y el ID de cualquier otra spec que toques).
3. Con eso, tu parte queda cerrada salvo los dos puntos de la sección 3.
