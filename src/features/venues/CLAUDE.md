# Feature `venues` (Lugares) · dueño: Dacampo (@Dacampoverde11)

Lee primero el `CLAUDE.md` de la raíz y tu spec: **`specs/03-lugares.md`** (requisitos LUG-01 … LUG-05).

## Tu zona (lo único que puedes editar)

- `src/features/venues/**`
- `specs/03-lugares.md`
- `src/data/venues.json` (los lugares del festival)
- `src/data/events/dacampo.json` (tus eventos del cronograma)
- `.github/**`, `e2e/**`, `playwright.config.ts`, `sonar-project.properties` y `specs/05-calidad-ci.md` — **eres el dueño del CI, los E2E y SonarQube**; ver `.github/CLAUDE.md`

Todo lo demás es de otra persona. Si necesitas un selector nuevo en `src/shared/selectors.ts`, pídeselo a Ricardo (dueño de la capa de datos); si necesitas un cambio en `src/app/`, a Eric.

## Estado actual

`VenuesView.tsx` y `VenueDetailView.tsx` son versiones mínimas. Hay que llevarlas a lo que pide la spec:

1. Listado con nombre, dirección y cantidad de eventos (LUG-01).
2. Buscador por nombre, sin distinguir mayúsculas ni tildes, con mensaje si no hay resultados (LUG-02).
3. Detalle: nombre, dirección, descripción y eventos ordenados; el caso "lugar inexistente" ya existe (LUG-03).
4. Enlace "Cómo llegar" a OpenStreetMap, en pestaña nueva con `rel="noopener noreferrer"` (LUG-04).
5. **Datos reales** de los lugares en `venues.json`, con coordenadas verificadas (LUG-05).

## Cómo trabajar

1. Crea tu rama desde `develop`: `git checkout develop && git pull && git checkout -b feature/dacampo-lugares`. Si vas a ajustar la spec, hazlo primero en `spec/lugares`.
2. Por cada requisito: escribe el test en `src/features/venues/*.test.tsx` → míralo fallar → implementa → verde.
3. Divide en componentes pequeños (`VenueSearch`, `VenueCard`…) dentro de esta carpeta, y exporta desde `index.ts` solo `VenuesView` y `VenueDetailView`.
4. Reutiliza `eventsByVenue`, `venueById`, `formatTime`, `formatDay` de `src/shared/selectors.ts` y `events`/`venues` de `src/shared/data.ts`, y `venueHref` de `src/app/useHashRoute.ts`.
5. CSS propio en `venues.css` con clases `venues-…`.
6. Antes de cada commit: `npm run lint && npm run typecheck && npm test`.
7. Commits tipo `feat(venues): …` citando el requisito; PR hacia `develop`.

## Tus datos

`src/data/venues.json` — el `id` de cada lugar es **estable** (kebab-case) porque los eventos lo usan en `venueId`; no lo cambies una vez usado.

```json
{
  "id": "teatro-bolivar",
  "name": "Teatro Bolívar",
  "address": "Dirección real",
  "description": "Descripción oficial",
  "lat": -3.9961,
  "lng": -79.2019
}
```

Verifica `lat`/`lng` en OpenStreetMap (la latitud de Loja es negativa, ≈ -3.99; la longitud ≈ -79.20). En GitHub Actions, las pruebas de GraphDB fallan si un lugar cae fuera de Loja (signo invertido o lat/lng intercambiadas) y avisan de lugares sin eventos.

Si cambias o agregas un lugar, quita la marca `[EJEMPLO]` de su descripción.
