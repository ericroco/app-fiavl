# FIAVL · Festival Internacional de Artes Vivas Loja

App móvil (PWA) **informativa**: explora el mapa de Loja y toca cada lugar del festival (Teatro Bolívar, etc.) para ver sus eventos según el cronograma. Sin login, sin backend.

> Los eventos y lugares incluidos hoy son **de ejemplo** (`[Ejemplo]`). Hay que reemplazarlos con el cronograma oficial: ver [specs/03-lugares.md](specs/03-lugares.md) y [specs/04-datos.md](specs/04-datos.md).

## Ejecutar

```bash
npm ci
npm run dev        # http://localhost:5173
```

Para probarla como app en el celular: `npm run build && npm run preview -- --host` y abre la IP de tu PC desde el celular (misma red); luego "Agregar a pantalla de inicio".

## Scripts

| Comando                 | Qué hace                          |
| ----------------------- | --------------------------------- |
| `npm run lint`          | oxlint                            |
| `npm run typecheck`     | `tsc -b`                          |
| `npm test`              | tests unitarios (Vitest)          |
| `npm run test:coverage` | tests + cobertura (umbral 80 %)   |
| `npm run e2e`           | E2E en móvil emulado (Playwright) |
| `npm run format`        | prettier                          |
| `npm run build`         | build de producción + PWA         |

> **GraphDB** (pruebas SPARQL de los datos) y **SonarQube** (calidad y quality gate) corren **solo en GitHub Actions**; no hay que instalarlos en local. Detalle en [specs/05-calidad-ci.md](specs/05-calidad-ci.md).

## Cómo trabajamos

- **SDD**: la spec va primero → [specs/README.md](specs/README.md)
- **Arquitectura 4+1** (Mermaid) → [docs/architecture/README.md](docs/architecture/README.md)
- **Colaboración por ramas, PRs y reglas** → [CONTRIBUTING.md](CONTRIBUTING.md)
- **Guion del video** → [docs/video-guion.md](docs/video-guion.md)

## Equipo y propiedad del código

Reparto parejo: cada persona tiene 2 specs, 1 módulo de código, 1 área de calidad y 2 vistas de la arquitectura 4+1 (detalle en [specs/README.md](specs/README.md)).

| Persona         | Código                                | Calidad                   | Specs  |
| --------------- | ------------------------------------- | ------------------------- | ------ |
| @ericroco       | `src/app`, `src/features/map`         | repo y configuración raíz | 00, 01 |
| @ricardofel     | `src/features/schedule`, `src/shared` | GraphDB (`graph/`)        | 02, 04 |
| @Dacampoverde11 | `src/features/venues`                 | CI, E2E y SonarQube       | 03, 05 |
