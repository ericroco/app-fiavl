# 05 · Calidad y pipelines

**Dueño:** @ericroco · **Código:** `.github/workflows/` · **Estado:** implementada

## Requisitos

### CAL-01 · Pipeline de CI en cada PR

`ci.yml` ejecuta en paralelo: **Lint** (oxlint), **tipos** (`tsc -b`), **formato** (prettier), **tests unitarios con cobertura**, **build de producción** y **E2E** (Playwright, móvil). El job `CI OK` agrega el resultado y es el único check requerido.

### CAL-02 · Umbrales de cobertura

- Líneas, funciones y sentencias ≥ 80 %; ramas ≥ 70 %. Bajar de eso hace fallar el job de tests.

### CAL-03 · Título de PR

- `pr-checks.yml` exige Conventional Commits: `feat|fix|refactor|docs|test|chore|perf|ci(alcance): descripción`.

### CAL-04 · Flujo de ramas

- `main` (estable) ← `develop` (integración) ← `feature/<nombre>-<tema>` / `spec/<tema>`.
- Nadie hace push directo a `main` ni `develop`: todo entra por PR con CI en verde y revisión del dueño (CODEOWNERS).

### CAL-05 · Dependencias

- Dependabot semanal para npm y GitHub Actions.

### CAL-06 · Pruebas de datos con GraphDB (solo en GitHub Actions)

- El job `graphdb` levanta GraphDB como _service container_, carga la ontología (`graph/ontology.ttl`) y el cronograma convertido a RDF, y ejecuta las consultas SPARQL de `graph/queries/`.
- `errors/` (hacen fallar el CI si devuelven filas): evento sin lugar, evento que termina antes de empezar, lugar fuera de Loja, evento sin disciplina.
- `warnings/` (solo se reportan): eventos solapados en un lugar, lugares sin eventos, datos `[Ejemplo]` pendientes.
- No se requiere GraphDB ni Docker en local.

### CAL-07 · SonarQube con quality gate (solo en GitHub Actions)

- El job `sonarqube` levanta un SonarQube efímero en el runner, genera un token temporal (enmascarado, sin secretos del repositorio), analiza `src`, `graph` y `e2e` con la cobertura de `coverage/lcov.info` y espera el quality gate "Sonar way".
- Las métricas (cobertura, bugs, vulnerabilidades, _code smells_, duplicación) quedan en el resumen del job.
- No se requiere SonarQube en local.

### CAL-08 · Check único requerido

- `CI OK` agrega el resultado de `quality`, `test`, `build`, `e2e`, `graphdb` y `sonarqube`; es el único check obligatorio para mergear.
