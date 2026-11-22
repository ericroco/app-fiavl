# `graph/` · Calidad del cronograma con GraphDB (RDF + SPARQL)

**Dueño:** @ricardofel · Spec: [`specs/04-datos.md`](../specs/04-datos.md) (DAT-04, DAT-06) · Decisión: ADR-7 en [`docs/architecture/06-decisiones.md`](../docs/architecture/06-decisiones.md)

El cronograma (`src/data/venues.json` y `src/data/events/*.json`) se convierte a RDF, se carga en GraphDB y se valida con consultas SPARQL. Corre **solo en GitHub Actions** (job `graphdb`); no hace falta instalar nada en local.

## Modelo RDF (ontología)

Definido en [`ontology.ttl`](ontology.ttl), espejo de `src/shared/types.ts`.

```mermaid
classDiagram
  class Venue["fiavl:Venue"] {
    rdfs:label
    fiavl:address
    geo:lat
    geo:long
  }
  class Event["fiavl:Event"] {
    rdfs:label
    fiavl:start xsd:dateTime
    fiavl:end xsd:dateTime
    fiavl:discipline
    fiavl:company?
    fiavl:country?
    fiavl:free? xsd:boolean
  }
  Event --> Venue : heldAt (se realiza en)
```

| Término                                             | Tipo           | Viene de (JSON)                   |
| --------------------------------------------------- | -------------- | --------------------------------- |
| `fiavl:Venue`                                       | clase          | cada objeto de `venues.json`      |
| `fiavl:Event`                                       | clase          | cada objeto de `events/*.json`    |
| `fiavl:heldAt`                                      | Event → Venue  | `venueId`                         |
| `fiavl:start/end`                                   | `xsd:dateTime` | `start`, `end`                    |
| `fiavl:discipline`, `company`, `country`, `address` | texto          | campos homónimos                  |
| `fiavl:free`                                        | `xsd:boolean`  | `free`                            |
| `rdfs:label`                                        | texto `@es`    | `name` (lugar) / `title` (evento) |
| `geo:lat/long`                                      | `xsd:decimal`  | `lat`, `lng` (vocabulario WGS84)  |

IRIs: `https://fiavl.example/id/venue/<id>` y `https://fiavl.example/id/event/<id>`.

## Cómo se generan los datos

1. [`load-data.mjs`](load-data.mjs) lee los mismos JSON que usa la app.
2. [`rdf.mjs`](rdf.mjs) los convierte a Turtle (funciones puras, probadas en `rdf.test.ts`).
3. [`run-tests.mjs`](run-tests.mjs) espera a GraphDB, recrea el repositorio `fiavl`, carga `ontology.ttl` + los datos y ejecuta cada `.rq` de `queries/`.

Para ver el Turtle generado en local: `node graph/export-rdf.mjs` → `graph/build/data.ttl`.

## Consultas

- `queries/errors/`: **cada fila devuelta es una violación y hace fallar el CI**.
- `queries/warnings/`: se listan en el log, pero no fallan.

| Consulta                                    | Tipo  | Dato malo que la dispara                                                            |
| ------------------------------------------- | ----- | ----------------------------------------------------------------------------------- |
| `errors/01-evento-sin-lugar`                | error | `"venueId": "teatro-bolivr"` (lugar inexistente)                                    |
| `errors/02-fin-antes-de-inicio`             | error | `"start": "…T20:00…", "end": "…T19:00…"`                                            |
| `errors/03-lugar-fuera-de-loja`             | error | `"lat": 3.99` (signo invertido) o lat/lng intercambiadas                            |
| `errors/04-evento-sin-disciplina`           | error | `"discipline": ""`                                                                  |
| `errors/05-lugares-con-el-mismo-nombre`     | error | dos lugares `"name": "Teatro Bolívar"` con distinto `id`                            |
| `warnings/01-eventos-solapados-en-un-lugar` | aviso | dos eventos en `teatro-bolivar` de 18:00 a 19:00 el mismo día                       |
| `warnings/02-lugares-sin-eventos`           | aviso | un lugar al que ningún evento apunta                                                |
| `warnings/03-eventos-de-ejemplo`            | aviso | un título con `[Ejemplo]`                                                           |
| `warnings/04-eventos-fuera-del-festival`    | aviso | `"start": "2026-11-26T19:00:00-05:00"` (el FIAVL 2026 es del 12 al 22 de noviembre) |
| `warnings/05-duracion-sospechosa`           | aviso | `"start": "…T10:00…", "end": "…T18:00…"` (8 h)                                      |
| `warnings/06-disciplinas-inconsistentes`    | aviso | un evento con `"Teatro"` y otro con `"teatro"`                                      |

## Cómo leer un fallo del job `graphdb`

En la pestaña **Actions** del PR, abre el job `graphdb` y el paso que ejecuta `run-tests.mjs`:

```
  ✓ 01-evento-sin-lugar.rq
  ✗ 02-fin-antes-de-inicio.rq: 1 violación(es)
      {"evento":"https://fiavl.example/id/event/ricardo-12-2000-...","inicio":"…","fin":"…"}
  ⚠ 02-lugares-sin-eventos.rq: 1 aviso(s)
```

1. `✗` indica la consulta que falló; cada línea JSON es una fila con las variables del `SELECT`.
2. El final del IRI (`…/event/<id>`) es el `id` del evento o lugar en el JSON: búscalo en `src/data/`.
3. Corrige el dato, haz commit y el job vuelve a correr. Los `⚠` no bloquean, pero conviene revisarlos.

## Agregar una consulta

Un archivo `.rq` por regla, con un comentario inicial que la explique. Es **error** solo si ningún caso legítimo puede dispararla; si no, es **aviso**. Debe devolver 0 filas con datos correctos y documentarse en la tabla de arriba.
