# Guion del video de sustentación (5 min, los 3 integrantes)

> Cada quien explica **las decisiones de lo que le tocó**: su código, sus specs, su área de calidad y sus vistas de arquitectura. Ajusten tiempos al grabar.

| Min       | Quién   | Contenido                                                                                                                                                                                                                           | En pantalla                                                 |
| --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 0:00–0:25 | Eric    | Problema y solución: app informativa del FIAVL con mapa y burbujas de eventos. Cómo trabajamos: SDD y ramas.                                                                                                                        | App abierta en el celular                                   |
| 0:25–1:35 | Eric    | **Contexto, Escenarios (+1) y Decisiones (ADR)**: por qué PWA sin backend, Leaflet/OSM, estructura por features. Demo del mapa → burbuja. Su spec 00 y 01.                                                                          | `docs/architecture` (contexto, escenarios, ADR) y el mapa   |
| 1:35–3:15 | Ricardo | **Vista Lógica y Vista de Procesos**: modelo Venue/Event, selectores, validación de datos y flujo de arranque. **GraphDB**: el cronograma como RDF y las consultas SPARQL que validan los datos. Programa por día. Su spec 02 y 04. | Vistas lógica/procesos, pestaña Programa, job `graphdb`     |
| 3:15–4:50 | Dacampo | **Vista de Desarrollo y Vista Física**: carpetas con dueño, CODEOWNERS, PRs, despliegue estático. **CI**: lint, tipos, tests ≥ 80 %, E2E y **SonarQube** con quality gate. Lugares y "cómo llegar". Su spec 03 y 05.                | Vistas desarrollo/física, pestaña Lugares, Actions en verde |
| 4:50–5:00 | Todos   | Cierre y lecciones aprendidas.                                                                                                                                                                                                      | Celular: mapa → burbuja → detalle                           |

## Checklist antes de grabar

- [ ] Cronograma oficial cargado (sin `[Ejemplo]`)
- [ ] CI en verde en `main` (incluye GraphDB y SonarQube)
- [ ] Cada integrante tiene PRs mergeados en su zona
- [ ] Mermaid se ve bien en GitHub
- [ ] App instalada en el celular y probada en modo avión
