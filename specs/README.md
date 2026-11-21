# Specs (Specification-Driven Development)

En este proyecto **la spec va primero**: nadie escribe código de una funcionalidad sin que exista (y esté aprobado) su requisito en `specs/`. El código y los tests se derivan de los criterios de aceptación.

## Índice y dueños

| Spec                                 | Dueño           | Alcance                                   |
| ------------------------------------ | --------------- | ----------------------------------------- |
| [00-vision.md](00-vision.md)         | @ericroco       | Problema, usuarios, alcance, no-alcance   |
| [01-mapa.md](01-mapa.md)             | @ericroco       | Mapa de Loja, marcadores, burbujas        |
| [02-programa.md](02-programa.md)     | @ricardofel     | Programa/cronograma por día y disciplina  |
| [03-lugares.md](03-lugares.md)       | @Dacampoverde11 | Lugares, detalle, datos de venues         |
| [04-datos.md](04-datos.md)           | @ricardofel     | Contrato de datos compartido y validación |
| [05-calidad-ci.md](05-calidad-ci.md) | @Dacampoverde11 | Calidad, pruebas y pipelines              |

## Reparto del trabajo (parejo)

|                      | @ericroco                        | @ricardofel                       | @Dacampoverde11                          |
| -------------------- | -------------------------------- | --------------------------------- | ---------------------------------------- |
| **Specs**            | 00 Visión, 01 Mapa               | 02 Programa, 04 Datos             | 03 Lugares, 05 Calidad                   |
| **Código**           | `src/app`, `features/map`        | `features/schedule`, `src/shared` | `features/venues`                        |
| **Calidad**          | repo y configuración raíz        | GraphDB (`graph/`)                | CI, E2E y SonarQube (`.github/`, `e2e/`) |
| **Arquitectura 4+1** | Contexto, Escenarios, Decisiones | Vista Lógica, Vista de Procesos   | Vista de Desarrollo, Vista Física        |
| **Video**            | ~1:35                            | ~1:40                             | ~1:35                                    |

## Flujo SDD

1. **Spec**: el dueño escribe/ajusta su spec en una rama `spec/<tema>` y abre PR.
2. **Aprobación**: el dueño del repo la revisa. Una spec aprobada es el contrato.
3. **Tests primero**: a partir de los criterios de aceptación se escriben los tests (rojo).
4. **Implementación**: rama `feature/<nombre>-<tema>`, se implementa hasta ponerlos en verde.
5. **Trazabilidad**: cada PR cita el ID del requisito (`MAP-02`, `PRG-03`, …).

## Formato de requisito

Cada requisito tiene un ID estable, una descripción y criterios **Dado / Cuando / Entonces** verificables por un test.

## Cómo evitamos conflictos de merge

- **Una carpeta = un dueño** (`src/features/<x>/`). Ver `.github/CODEOWNERS`.
- Los **datos** viven en archivos separados por persona: `src/data/events/<persona>.json`.
- Los archivos **compartidos** (`src/shared/`, `src/app/`) solo los cambia el dueño del repo; si necesitas algo ahí, abre un issue.
- Cada feature se expone solo a través de su `index.ts`, así nadie depende de archivos internos de otro.
