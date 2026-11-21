# `.github/`, `e2e/`, SonarQube · dueño: Dacampo (@Dacampoverde11)

Lee el `CLAUDE.md` de la raíz y la spec **`specs/05-calidad-ci.md`** (CAL-09 … CAL-12).

Eres el dueño del pipeline de calidad: `.github/workflows/ci.yml`, `pr-checks.yml`, `dependabot.yml`, `CODEOWNERS`, las pruebas E2E de `e2e/`, `playwright.config.ts` y `sonar-project.properties`.

## Jobs de `ci.yml`

`quality` (oxlint, `tsc -b`, prettier) · `test` (Vitest + cobertura ≥ 80 %) · `build` · `e2e` (Playwright móvil) · `graphdb` (SPARQL sobre GraphDB) · `sonarqube` (servidor efímero + quality gate) · `ci-ok` (agrega todos; es el check requerido).

## Reglas

- **SonarQube y GraphDB corren solo en GitHub Actions**; no los levantes en local.
- Sin secretos: SonarQube usa un servidor efímero con token temporal enmascarado; no agregues secretos al repo.
- Si agregas un job, inclúyelo en `needs` de `ci-ok`.
- Fija versiones de acciones e imágenes (p. ej. `ontotext/graphdb:10.8.5`); evita la inyección en `run:` (pasa datos del evento por `env:`, nunca interpolados).
- Cada cambio al pipeline se prueba abriendo un PR y leyendo la pestaña Actions.
- E2E: bloquea las teselas de OpenStreetMap (`page.route`) para no depender de internet; consulta por rol/texto accesible. Mantén los E2E rápidos y deterministas.
- Documenta en `.github/README.md` cómo leer un fallo de cada job (CAL-12).
