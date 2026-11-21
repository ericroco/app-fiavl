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
