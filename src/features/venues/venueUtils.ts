import type { Venue } from '../../shared/types'

const DIACRITICS = /[̀-ͯ]/g
const OSM_ZOOM = 18

/** Minúsculas, sin tildes y sin espacios sobrantes, para comparar textos. */
export const normalizeText = (text: string): string =>
  text.normalize('NFD').replace(DIACRITICS, '').toLowerCase().trim()

/** LUG-02: filtra por nombre sin distinguir mayúsculas ni tildes. */
export function filterVenuesByName(venues: readonly Venue[], query: string): readonly Venue[] {
  const needle = normalizeText(query)
  if (needle === '') return venues
  return venues.filter((venue) => normalizeText(venue.name).includes(needle))
}

/** LUG-04: enlace a OpenStreetMap con un marcador en el lugar. */
export const directionsUrl = ({ lat, lng }: Pick<Venue, 'lat' | 'lng'>): string =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${OSM_ZOOM}/${lat}/${lng}`

/** "1 evento" / "N eventos". */
export const eventCountLabel = (count: number): string =>
  count === 1 ? '1 evento' : `${count} eventos`
