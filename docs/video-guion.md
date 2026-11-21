# Guion del video de sustentación (5 min, los 3 integrantes)

> Reparto sugerido: cada quien explica **las decisiones de lo que construyó**. Ajusten tiempos al grabar.

| Min       | Quién          | Contenido                                                                                                         | En pantalla                       |
| --------- | -------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| 0:00–0:30 | Eric           | Problema y solución: app informativa del FIAVL con mapa y burbujas de eventos.                                    | App abierta en el celular         |
| 0:30–1:30 | Eric           | **Arquitectura 4+1**: contexto, vista lógica y de desarrollo. Por qué PWA sin backend (ADR-1/2).                  | `docs/architecture` en GitHub     |
| 1:30–2:15 | Eric           | **SDD y flujo por ramas**: specs primero, CODEOWNERS, carpetas por dueño para evitar conflictos.                  | `specs/`, PRs, CODEOWNERS         |
| 2:15–3:00 | Ricardo        | Vista de procesos aplicada al **programa**: selectores, agrupación por día, "ahora". Su spec y sus tests.         | Pestaña Programa, PR de Ricardo   |
| 3:00–3:45 | Dacampoverde11 | Vista lógica aplicada a **lugares**: contrato de datos, validación, detalle y "cómo llegar". Su spec y sus tests. | Pestaña Lugares, PR de Dacampo    |
| 3:45–4:30 | Eric           | **Pipelines**: CI (lint, tipos, tests ≥ 80 %, build, E2E) y vista física/despliegue.                              | Pestaña Actions en verde          |
| 4:30–5:00 | Todos          | Demo guiada (escenario de `05-escenarios.md`) y cierre con lecciones aprendidas.                                  | Celular: mapa → burbuja → detalle |

## Checklist antes de grabar

- [ ] Cronograma oficial cargado (sin `[Ejemplo]`)
- [ ] CI en verde en `main`
- [ ] Cada integrante tiene al menos un PR mergeado
- [ ] Mermaid se ve bien en GitHub
- [ ] App instalada en el celular y probada en modo avión
