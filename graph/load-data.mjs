import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = join(ROOT, 'src', 'data')

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

/** Lee los mismos JSON que usa la app (src/data). */
export function loadFestivalData() {
  const venues = readJson(join(DATA_DIR, 'venues.json'))
  const eventsDir = join(DATA_DIR, 'events')
  const events = readdirSync(eventsDir)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .flatMap((file) => readJson(join(eventsDir, file)))
  return { venues, events }
}
