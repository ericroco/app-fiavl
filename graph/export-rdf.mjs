import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadFestivalData } from './load-data.mjs'
import { toTurtle } from './rdf.mjs'

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), 'build')
const OUT_FILE = join(OUT_DIR, 'data.ttl')

const { venues, events } = loadFestivalData()
mkdirSync(OUT_DIR, { recursive: true })
writeFileSync(OUT_FILE, toTurtle(venues, events), 'utf8')
console.log(`RDF generado: ${venues.length} lugares, ${events.length} eventos → ${OUT_FILE}`)
