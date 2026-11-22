# FIAVL · guía para Claude Code

App móvil (PWA) informativa del Festival Internacional de Artes Vivas Loja: mapa de Loja con burbujas de eventos por lugar, programa por día y ficha de lugares. React 19 + TypeScript + Vite, Leaflet/OpenStreetMap. Sin backend ni login: los datos son JSON en `src/data/`.

Responde y escribe textos de UI **en español**. Hora de referencia: `America/Guayaquil` (UTC-5).

## Antes de tocar código: ¿quién eres?

El repo lo trabajan tres personas, cada una con su carpeta. **Averigua quién es el usuario** (`git config user.name` o pregúntale) y trabaja solo en su zona:

| Persona               | GitHub            | Puede editar                                                                                                                                                                                                                                                            |
| --------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eric (dueño del repo) | `@ericroco`       | `src/app`, `src/features/map`, `specs/00-*`, `specs/01-*`, `docs/architecture` (README, escenarios, decisiones), configuración raíz (`package.json`, `vite.config.ts`…), `src/data/events/eric.json`                                                                    |
| Ricardo               | `@ricardofel`     | `src/features/schedule/`, **`src/shared/`** (tipos, selectores, validación), **`graph/`** (GraphDB/SPARQL), `specs/02-*`, `specs/04-*`, `docs/architecture` (vista lógica y de procesos), `src/data/events/ricardo.json`                                                |
| Dacampo               | `@Dacampoverde11` | `src/features/venues/`, **`.github/`**, **`e2e/`**, `playwright.config.ts`, **`sonar-project.properties`** (CI, E2E, SonarQube), `specs/03-*`, `specs/05-*`, `docs/architecture` (vista de desarrollo y física), `src/data/venues.json`, `src/data/events/dacampo.json` |

**Nunca edites archivos de otra persona.** Si necesitas un cambio en una zona ajena, dilo al usuario para que abra un issue o se lo pida a su dueño (ver `.github/CODEOWNERS`). Esta regla evita conflictos de merge, que es un requisito del proyecto.

**Si eres Dacampo**, lee primero [`docs/PENDIENTES-DANIEL.md`](docs/PENDIENTES-DANIEL.md): lista lo que falta cerrar de tus specs y qué depende de Ricardo.

## Metodología: Specification-Driven Development

1. **Lee tu spec** en `specs/` (y `specs/04-datos.md` para el contrato de datos). Es la fuente de verdad.
2. Si falta o es ambigua, **propón el ajuste a la spec primero** y espera que el usuario lo apruebe.
3. **Tests primero** (rojo) a partir de los criterios Dado/Cuando/Entonces; luego implementa (verde); luego refactoriza.
4. Cada commit/PR cita el ID del requisito (`PRG-03`, `LUG-02`, …).

## Comandos

```bash
npm ci                     # instalar
npm run dev                # http://localhost:5173
npm run lint && npm run typecheck && npm test   # antes de cada commit
npm run test:coverage      # umbral 80 %
npm run e2e                # Playwright (móvil)
npm run format             # prettier
```

## Flujo de ramas y commits (el usuario lo hace; tú ayúdalo)

- Ramas: `feature/<nombre>-<tema>` o `spec/<tema>` desde `develop`. **Nunca push directo a `main` ni `develop`.**
- Commits Conventional: `feat(schedule): …`, `fix(venues): …`, `test:`, `docs:`, `refactor:`.
- El título del PR debe cumplir el mismo formato (lo valida CI). Abre PR hacia `develop`.
- `git pull --rebase origin develop` antes de abrir el PR.

## Cómo se organiza el código

- Cada feature expone **solo** lo de su `index.ts`; no importes archivos internos de otra feature.
- Las features **no dependen entre sí**; comparten solo `src/shared` (tipos, selectores, datos) y `venueHref` de `src/app/useHashRoute.ts`.
- Reutiliza los selectores de `src/shared/selectors.ts` (`eventsByDay`, `eventsByVenue`, `isHappeningNow`, `formatTime`…); no reimplementes lógica de fechas.
- Rutas por hash: `#/map`, `#/schedule`, `#/venues`, `#/venues/<id>`.
- Estilos: archivo CSS propio dentro de tu feature con prefijo de clase propio (`schedule-…`, `venues-…`). Usa las variables de `src/app/styles.css` (`--color-primary`, …); no edites ese archivo.
- Datos: `src/data/events/<persona>.json` (uno por persona). Fechas ISO con `-05:00`. Un dato inválido hace fallar los tests y el build.

## Calidad: todo se valida en GitHub Actions

No hay que instalar nada extra en local (ni Docker, ni SonarQube, ni GraphDB). Al abrir el PR, `.github/workflows/ci.yml` ejecuta:

- oxlint, `tsc -b`, prettier, tests con cobertura ≥ 80 %, build y E2E (Playwright).
- **GraphDB**: carga el cronograma como RDF y ejecuta consultas SPARQL (`graph/queries/`). Falla si un evento no tiene lugar, termina antes de empezar, no tiene disciplina o un lugar cae fuera de Loja; avisa de eventos solapados y lugares sin eventos.
- **SonarQube** con quality gate. Escribe código limpio para Sonar: sin duplicación, sin funciones enormes, sin `console.log`, sin `any`, sin variables sin usar.

Si el CI falla, revisa el job que falló en la pestaña Actions del PR y corrige. Los criterios de aceptación de tu spec deben tener test.

## Reglas de código

- Inmutabilidad: no mutes arrays/objetos; crea copias.
- Funciones < 50 líneas, archivos < 400 líneas, sin anidación profunda.
- Móvil primero (390 px), objetivos táctiles ≥ 44 px, HTML semántico, `aria-*` y navegación por teclado.
- Prueba la UI con Testing Library por rol/texto accesible, no por clases CSS.
- No agregues dependencias sin avisar al usuario (afecta `package.json`, que es de Eric).
- No incluyas secretos; no hay claves de API en este proyecto.

## Datos de ejemplo

Los eventos y lugares marcados `[Ejemplo]` son provisionales. El cronograma oficial reemplaza esos datos (ver `specs/03-lugares.md`, LUG-05).
