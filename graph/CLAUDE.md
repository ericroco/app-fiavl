# `graph/` (GraphDB + SPARQL) · dueño: Ricardo (@ricardofel)

Lee el `CLAUDE.md` de la raíz y la spec **`specs/04-datos.md`** (DAT-04, DAT-06).

Convierte `src/data` a RDF (`rdf.mjs`), lo carga en GraphDB y ejecuta consultas SPARQL que validan la calidad del cronograma.

## Estructura

- `ontology.ttl`: clases y propiedades (`fiavl:Venue`, `fiavl:Event`, `fiavl:heldAt`, …).
- `rdf.mjs`: conversión JSON → Turtle (función pura, probada en `rdf.test.ts`).
- `run-tests.mjs`: crea el repositorio en GraphDB, carga datos y ejecuta las consultas.
- `queries/errors/*.rq`: **cada fila devuelta es una violación y hace fallar el CI**.
- `queries/warnings/*.rq`: solo se reportan.

## Cómo trabajar

- **GraphDB corre solo en GitHub Actions** (job `graphdb` de `.github/workflows/ci.yml`); no se instala en local. En local sí puedes correr `npm test` (cubre `rdf.mjs`). Para validar una consulta nueva, cuida la sintaxis y abre un PR: el job muestra las filas devueltas.
- Una consulta nueva = un archivo `.rq` con un comentario inicial que explica la regla. Decide si es **error** o **aviso** (si un caso legítimo puede dispararla, es aviso).
- Cada consulta debe devolver **0 filas con datos correctos**. Documenta en `graph/README.md` un ejemplo de dato malo que la dispara.
- Mantén `rdf.mjs` puro y cubierto por tests (entra en la cobertura de SonarQube).
