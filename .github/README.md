# Guía de lectura del CI (CAL-12)

**Dueño:** @Dacampoverde11 · Spec: [`specs/05-calidad-ci.md`](../specs/05-calidad-ci.md)

Cada PR hacia `develop` o `main` ejecuta `.github/workflows/ci.yml` (jobs en paralelo) y `pr-checks.yml` (título del PR). El único check obligatorio es **`CI OK`**, que falla si cualquier job falla o se cancela.

```mermaid
flowchart LR
  PR[Pull request] --> Q[quality] & T[test] & B[build] & E[e2e] & G[graphdb] & S[sonarqube]
  Q & T & B & E & G & S --> OK{{CI OK}}
  PR --> P[pr-checks: título Conventional]
```

## Qué hace cada job y cómo reproducirlo en local

| Job         | Qué valida                                                            | Reproducir en local                                             |
| ----------- | --------------------------------------------------------------------- | --------------------------------------------------------------- |
| `quality`   | oxlint, tipos (`tsc -b`) y formato (prettier)                         | `npm run lint && npm run typecheck && npm run format:check`     |
| `test`      | Vitest + cobertura (líneas/funciones/sentencias ≥ 80 %, ramas ≥ 70 %) | `npm run test:coverage` (abre `coverage/index.html`)            |
| `build`     | Build de producción de la PWA                                         | `npm run build && npm run preview`                              |
| `e2e`       | Playwright en móvil (Pixel 7), teselas OSM bloqueadas                 | `npx playwright install chromium` y luego `npm run e2e`         |
| `graphdb`   | Carga el cronograma como RDF y ejecuta SPARQL                         | Solo en Actions (`npm run graph:export` genera el RDF en local) |
| `sonarqube` | Análisis estático + quality gate "Sonar way"                          | Solo en Actions                                                 |
| `pr-checks` | Título `tipo(alcance): descripción`                                   | Revisa el título del PR                                         |

## Cómo leer un fallo

- **quality**: el log muestra archivo y línea. Formato → `npm run format`.
- **test**: busca `FAIL` en el log; si todo pasa pero falla, es un umbral de cobertura (`ERROR: Coverage for lines ... does not meet threshold`). Descarga el artefacto `coverage`.
- **e2e**: descarga el artefacto `playwright-report` (trazas y capturas del reintento) y ábrelo con `npx playwright show-report`.
- **graphdb**: cada consulta de `graph/queries/errors/` que devuelve filas hace fallar el job e imprime las filas:
  - `01-evento-sin-lugar` → un `venueId` no existe en `venues.json`.
  - `02-fin-antes-de-inicio` → revisa `start`/`end` del evento.
  - `03-lugar-fuera-de-loja` → `lat`/`lng` con signo invertido o intercambiados (Loja ≈ -3.99, -79.20).
  - `04-evento-sin-disciplina` → falta `discipline`.
  - Las de `warnings/` (solapados, lugares sin eventos, datos `[Ejemplo]`) solo se reportan.
- **sonarqube**: el paso "Analizar y esperar el quality gate" falla si el gate es rojo. La tabla de métricas (cobertura, bugs, vulnerabilidades, code smells, duplicación) está en el **resumen** del job. Corrige el código; ajusta `sonar-project.properties` solo para exclusiones justificadas.
- **CI OK**: no tiene fallos propios; mira qué job de `needs` falló.

## Reglas del pipeline

- Sin secretos en el repo: SonarQube usa un servidor efímero con token temporal enmascarado.
- Versiones de acciones e imágenes fijadas; datos del evento pasan por `env:`, nunca interpolados en `run:`.
- Todo job nuevo se agrega a `needs` de `ci-ok`.
