import type { Venue } from '../../shared/types'

/** Esquinas suroeste y noreste de un rectángulo geográfico. */
export type Bounds = [[number, number], [number, number]]

/** Rectángulo mínimo que contiene todos los lugares (MAP-06); `undefined` si no hay lugares. */
export function venueBounds(venues: readonly Pick<Venue, 'lat' | 'lng'>[]): Bounds | undefined {
  if (venues.length === 0) return undefined
  const lats = venues.map((venue) => venue.lat)
  const lngs = venues.map((venue) => venue.lng)
  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)],
  ]
}
