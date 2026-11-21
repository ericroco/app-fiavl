import { DataError, events, validateData, venues } from './data'
import type { FestivalEvent, Venue } from './types'

const venue = (id: string): Venue => ({
  id,
  name: id,
  address: '',
  description: '',
  lat: 0,
  lng: 0,
})
const event = (over: Partial<FestivalEvent> = {}): FestivalEvent => ({
  id: 'e1',
  title: 't',
  venueId: 'v1',
  start: '2026-11-26T19:00:00-05:00',
  end: '2026-11-26T20:00:00-05:00',
  discipline: 'Teatro',
  ...over,
})

describe('validateData', () => {
  it('accepts consistent data', () => {
    expect(() => validateData([venue('v1')], [event()])).not.toThrow()
  })

  it('rejects duplicate venues', () => {
    expect(() => validateData([venue('v1'), venue('v1')], [])).toThrow(DataError)
  })

  it('rejects duplicate events', () => {
    expect(() => validateData([venue('v1')], [event(), event()])).toThrow(/duplicado/)
  })

  it('rejects events pointing to a missing venue', () => {
    expect(() => validateData([venue('v1')], [event({ venueId: 'zzz' })])).toThrow(/inexistente/)
  })

  it('rejects invalid dates', () => {
    expect(() => validateData([venue('v1')], [event({ start: 'mañana' })])).toThrow(/inválidas/)
  })

  it('rejects events that end before they start', () => {
    expect(() =>
      validateData([venue('v1')], [event({ end: '2026-11-26T18:00:00-05:00' })]),
    ).toThrow(/antes de empezar/)
  })
})

describe('bundled data', () => {
  it('is valid and loads every events file', () => {
    expect(venues.length).toBeGreaterThan(0)
    expect(() => validateData(venues, events)).not.toThrow()
  })
})
