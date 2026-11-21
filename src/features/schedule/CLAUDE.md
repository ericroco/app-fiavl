# Feature `schedule` (Programa) · dueño: Ricardo (@ricardofel)

Lee primero el `CLAUDE.md` de la raíz y tu spec: **`specs/02-programa.md`** (requisitos PRG-01 … PRG-06).

## Tu zona (lo único que puedes editar)

- `src/features/schedule/**`
- `src/shared/**` (tipos, selectores, validación de datos) y `specs/04-datos.md` — **eres el dueño de la capa de datos**; ver `src/shared/CLAUDE.md`
- `graph/**` (GraphDB/SPARQL) — ver `graph/CLAUDE.md`
- `specs/02-programa.md`
- `src/data/events/ricardo.json` (tus eventos del cronograma)

Todo lo demás es de otra persona. Si necesitas un cambio en `src/app/` (Eric) o en `.github/` (Dacampo), pídelo a su dueño. Los selectores nuevos que necesite tu programa (p. ej. `disciplines`, `eventsByDiscipline`) los agregas tú en `src/shared/selectors.ts`, con tests (spec 04, DAT-05).

## Estado actual

`ScheduleView.tsx` es una versión mínima: lista de eventos agrupados por día. Hay que llevarla a lo que pide la spec:

1. Selector de día (PRG-01), preseleccionando el día actual si cae dentro del festival.
2. Lista del día con hora, título, lugar enlazado (`venueHref`), disciplina y "Entrada libre" (PRG-02).
3. Filtro por disciplina (PRG-03).
4. Marca "Ahora" con `isHappeningNow` (PRG-04).
5. Estados vacíos (PRG-05) y accesibilidad (PRG-06).

## Cómo trabajar

1. Crea tu rama desde `develop`: `git checkout develop && git pull && git checkout -b feature/ricardo-programa`. Si vas a ajustar la spec, hazlo primero en `spec/programa`.
2. Por cada requisito: escribe el test en `src/features/schedule/*.test.tsx` → míralo fallar → implementa → verde.
3. Divide en componentes pequeños (`DayPicker`, `DisciplineFilter`, `EventCard`…) dentro de esta carpeta, y exporta solo `ScheduleView` desde `index.ts`.
4. Reutiliza `eventDays`, `eventsByDay`, `isHappeningNow`, `formatTime`, `formatDay`, `venueById` de `src/shared/selectors.ts` y `events`/`venues` de `src/shared/data.ts`. Para el "ahora" recibe la fecha por parámetro/prop (`now: Date`) para poder testear sin depender del reloj.
5. CSS propio en `schedule.css` con clases `schedule-…`.
6. Antes de cada commit: `npm run lint && npm run typecheck && npm test`.
7. Commits tipo `feat(schedule): …` citando el requisito; PR hacia `develop`.

## Tus datos

Agrega eventos en `src/data/events/ricardo.json` con este formato (ver `specs/04-datos.md`). El `venueId` debe existir en `src/data/venues.json`:

```json
{
  "id": "unico-por-evento",
  "title": "Nombre del evento",
  "venueId": "teatro-bolivar",
  "start": "2026-11-26T19:00:00-05:00",
  "end": "2026-11-26T20:30:00-05:00",
  "discipline": "Teatro",
  "free": true
}
```

En GitHub Actions, las pruebas de GraphDB fallan si un evento no tiene lugar, termina antes de empezar o no tiene disciplina, y avisan si dos eventos se solapan en el mismo lugar.
