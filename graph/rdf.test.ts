import { loadFestivalData } from './load-data.mjs'
import { eventToTurtle, literal, slug, toTurtle, venueToTurtle } from './rdf.mjs'

describe('literal', () => {
  it('escapes quotes, backslashes and newlines', () => {
    expect(literal('a "b" \\ c\nd')).toBe('"a \\"b\\" \\\\ c\\nd"')
  })
})

describe('slug', () => {
  it('makes ids safe for IRIs', () => {
    expect(slug('teatro bolívar/1')).toBe('teatro%20bol%C3%ADvar%2F1')
  })
})

describe('turtle conversion', () => {
  it('maps a venue with coordinates as decimals', () => {
    const ttl = venueToTurtle({
      id: 'v1',
      name: 'Teatro "X"',
      address: 'Centro',
      lat: -3.99,
      lng: -79.2,
    })
    expect(ttl).toContain('<https://fiavl.example/id/venue/v1> a fiavl:Venue')
    expect(ttl).toContain('"Teatro \\"X\\""@es')
    expect(ttl).toContain('geo:lat "-3.99"^^xsd:decimal')
  })

  it('maps an event linking to its venue, with optional fields only when present', () => {
    const minimal = eventToTurtle({
      id: 'e1',
      title: 'T',
      venueId: 'v1',
      start: '2026-11-26T19:00:00-05:00',
      end: '2026-11-26T20:00:00-05:00',
      discipline: 'Teatro',
    })
    expect(minimal).toContain('fiavl:heldAt <https://fiavl.example/id/venue/v1>')
    expect(minimal).toContain('"2026-11-26T19:00:00-05:00"^^xsd:dateTime')
    expect(minimal).not.toContain('fiavl:free')

    const full = eventToTurtle({
      id: 'e2',
      title: 'T',
      venueId: 'v1',
      start: '2026-11-26T19:00:00-05:00',
      end: '2026-11-26T20:00:00-05:00',
      discipline: 'Danza',
      company: 'Cía',
      country: 'Ecuador',
      free: false,
    })
    expect(full).toContain('fiavl:company "Cía"')
    expect(full).toContain('fiavl:country "Ecuador"')
    expect(full).toContain('fiavl:free false')
  })

  it('converts the real festival data without losing records', () => {
    const { venues, events } = loadFestivalData()
    const ttl = toTurtle(venues, events)
    expect(ttl.match(/a fiavl:Venue/g)).toHaveLength(venues.length)
    expect(ttl.match(/a fiavl:Event/g)).toHaveLength(events.length)
  })
})
