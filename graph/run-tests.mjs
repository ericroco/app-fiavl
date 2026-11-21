/**
 * Pruebas de calidad del cronograma sobre GraphDB.
 *
 * 1. Espera a que GraphDB responda.
 * 2. (Re)crea el repositorio `fiavl`.
 * 3. Carga la ontología y los datos del festival como RDF.
 * 4. Ejecuta las consultas SPARQL de graph/queries:
 *    - errors/   → cada fila devuelta es una violación y hace fallar la prueba
 *    - warnings/ → se reportan pero no fallan
 *
 * Variables: GRAPHDB_URL (por defecto http://localhost:7200), GRAPHDB_REPO (fiavl)
 */
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadFestivalData } from './load-data.mjs'
import { toTurtle } from './rdf.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const BASE = (process.env.GRAPHDB_URL ?? 'http://localhost:7200').replace(/\/$/, '')
const REPO = process.env.GRAPHDB_REPO ?? 'fiavl'
const READY_TIMEOUT_MS = 180_000

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function waitForGraphDb() {
  const deadline = Date.now() + READY_TIMEOUT_MS
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${BASE}/rest/repositories`)
      if (res.ok) return
    } catch {
      // GraphDB aún está arrancando
    }
    await sleep(2_000)
  }
  throw new Error(`GraphDB no respondió en ${BASE} tras ${READY_TIMEOUT_MS / 1000}s`)
}

const repoConfig = () => `@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix rep: <http://www.openrdf.org/config/repository#> .
@prefix sr: <http://www.openrdf.org/config/repository/sail#> .
@prefix sail: <http://www.openrdf.org/config/sail#> .
@prefix graphdb: <http://www.ontotext.com/config/graphdb#> .

[] a rep:Repository ;
  rep:repositoryID "${REPO}" ;
  rdfs:label "FIAVL calidad del cronograma" ;
  rep:repositoryImpl [
    rep:repositoryType "graphdb:SailRepository" ;
    sr:sailImpl [
      sail:sailType "graphdb:Sail" ;
      graphdb:ruleset "empty" ;
      graphdb:storage-folder "storage" ;
      graphdb:base-URL "http://example.org/owlim#" ;
      graphdb:repository-type "file-repository" ;
      graphdb:enable-context-index "false" ;
      graphdb:enablePredicateList "true" ;
      graphdb:enable-literal-index "true" ;
      graphdb:check-for-inconsistencies "false" ;
      graphdb:entity-id-size "32" ;
      graphdb:entity-index-size "10000000" ;
      graphdb:disable-sameAs "true" ;
      graphdb:query-timeout "0" ;
      graphdb:query-limit-results "0" ;
      graphdb:throw-QueryEvaluationException-on-timeout "false" ;
      graphdb:read-only "false"
    ]
  ] .
`

async function expectOk(res, what) {
  if (res.ok) return res
  throw new Error(`${what} falló: HTTP ${res.status} ${await res.text()}`)
}

async function recreateRepository() {
  await fetch(`${BASE}/rest/repositories/${REPO}`, { method: 'DELETE' })
  const form = new FormData()
  form.append('config', new Blob([repoConfig()], { type: 'text/turtle' }), 'config.ttl')
  await expectOk(
    await fetch(`${BASE}/rest/repositories`, { method: 'POST', body: form }),
    'Crear repositorio',
  )
}

async function loadTurtle(turtle, what) {
  await expectOk(
    await fetch(`${BASE}/repositories/${REPO}/statements`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/turtle; charset=utf-8' },
      body: turtle,
    }),
    `Cargar ${what}`,
  )
}

async function runSelect(sparql) {
  const res = await expectOk(
    await fetch(`${BASE}/repositories/${REPO}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/sparql-query; charset=utf-8',
        Accept: 'application/sparql-results+json',
      },
      body: sparql,
    }),
    'Consulta SPARQL',
  )
  const json = await res.json()
  return json.results.bindings.map((row) =>
    Object.fromEntries(Object.entries(row).map(([key, cell]) => [key, cell.value])),
  )
}

function listQueries(kind) {
  const dir = join(HERE, 'queries', kind)
  return readdirSync(dir)
    .filter((file) => file.endsWith('.rq'))
    .sort()
    .map((file) => ({ name: file, sparql: readFileSync(join(dir, file), 'utf8') }))
}

async function main() {
  console.log(`GraphDB: ${BASE} · repositorio: ${REPO}`)
  await waitForGraphDb()
  await recreateRepository()

  const { venues, events } = loadFestivalData()
  await loadTurtle(readFileSync(join(HERE, 'ontology.ttl'), 'utf8'), 'ontología')
  await loadTurtle(toTurtle(venues, events), 'datos')
  console.log(`Cargados ${venues.length} lugares y ${events.length} eventos`)

  let failures = 0
  for (const { name, sparql } of listQueries('errors')) {
    const rows = await runSelect(sparql)
    if (rows.length === 0) {
      console.log(`  ✓ ${name}`)
    } else {
      failures += 1
      console.error(`  ✗ ${name}: ${rows.length} violación(es)`)
      for (const row of rows) console.error(`      ${JSON.stringify(row)}`)
    }
  }
  for (const { name, sparql } of listQueries('warnings')) {
    const rows = await runSelect(sparql)
    const mark = rows.length === 0 ? '✓' : '⚠'
    console.log(`  ${mark} ${name}${rows.length ? `: ${rows.length} aviso(s)` : ''}`)
    for (const row of rows) console.log(`      ${JSON.stringify(row)}`)
  }

  if (failures > 0) {
    console.error(`\n${failures} prueba(s) de datos fallaron`)
    process.exit(1)
  }
  console.log('\nTodas las pruebas de datos pasaron')
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
