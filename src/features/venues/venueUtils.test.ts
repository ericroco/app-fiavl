import type { Venue } from '../../shared/types'
import { directionsUrl, filterVenuesByName, normalizeText } from './venueUtils'

const venue = (id: string, name: string, lat = -3.99, lng = -79.2): Venue => ({
  id,
  name,
  address: '',
  description: '',
  lat,
  lng,
})

const venues = [
  venue('teatro-bolivar', 'Teatro Bolívar'),
  venue('parque-jipiro', 'Parque Recreacional Jipiro'),
  venue('puerta-ciudad', 'Puerta de la Ciudad'),
]

describe('normalizeText', () => {
  it('ignora mayúsculas, tildes y espacios sobrantes', () => {
    expect(normalizeText('  TeAtRo BOLÍVAR ')).toBe('teatro bolivar')
  })
})

describe('filterVenuesByName (LUG-02)', () => {
  it('devuelve todos los lugares si la búsqueda está vacía', () => {
    expect(filterVenuesByName(venues, '   ')).toEqual(venues)
  })

  it('filtra sin distinguir mayúsculas ni tildes', () => {
    expect(filterVenuesByName(venues, 'bolivar').map((v) => v.id)).toEqual(['teatro-bolivar'])
    expect(filterVenuesByName(venues, 'JIPIRÓ').map((v) => v.id)).toEqual(['parque-jipiro'])
  })

  it('devuelve una lista vacía cuando nada coincide', () => {
    expect(filterVenuesByName(venues, 'estadio')).toEqual([])
  })

  it('no muta la lista original', () => {
    const copy = [...venues]
    filterVenuesByName(venues, 'parque')
    expect(venues).toEqual(copy)
  })
})

describe('directionsUrl (LUG-04)', () => {
  it('apunta a OpenStreetMap centrado en el lugar', () => {
    expect(directionsUrl(venue('x', 'X', -3.9982, -79.2007))).toBe(
      'https://www.openstreetmap.org/?mlat=-3.9982&mlon=-79.2007#map=18/-3.9982/-79.2007',
    )
  })
})
