import venuesJson from '../data/venues.json'
import type { FestivalEvent, Venue } from './types'

/**
 * Cada integrante mantiene sus propios archivos en src/data/events/*.json,
 * así nadie edita el mismo archivo y se evitan conflictos de merge.
 */
const eventModules = import.meta.glob<FestivalEvent[]>('../data/events/*.json', {
  eager: true,
  import: 'default',
})

export class DataError extends Error {}

export function validateData(venues: readonly Venue[], events: readonly FestivalEvent[]): void {
  const venueIds = new Set<string>()
  for (const v of venues) {
    if (venueIds.has(v.id)) throw new DataError(`Lugar duplicado: ${v.id}`)
    venueIds.add(v.id)
  }
  const eventIds = new Set<string>()
  for (const e of events) {
    if (eventIds.has(e.id)) throw new DataError(`Evento duplicado: ${e.id}`)
    eventIds.add(e.id)
    if (!venueIds.has(e.venueId))
      throw new DataError(`Evento ${e.id} usa un lugar inexistente: ${e.venueId}`)
    if (Number.isNaN(Date.parse(e.start)) || Number.isNaN(Date.parse(e.end)))
      throw new DataError(`Evento ${e.id} tiene fechas inválidas`)
    if (Date.parse(e.end) <= Date.parse(e.start))
      throw new DataError(`Evento ${e.id} termina antes de empezar`)
  }
}

export const venues: readonly Venue[] = venuesJson as Venue[]
export const events: readonly FestivalEvent[] = Object.values(eventModules).flat()

validateData(venues, events)
