import { venueBounds } from './geometry'

const venue = (id: string, lat: number, lng: number) => ({
  id,
  name: id,
  address: '',
  description: '',
  lat,
  lng,
})

describe('venueBounds (MAP-06)', () => {
  it('returns undefined when there are no venues', () => {
    expect(venueBounds([])).toBeUndefined()
  })

  it('wraps a single venue in a degenerate box', () => {
    expect(venueBounds([venue('a', -3.99, -79.2)])).toEqual([
      [-3.99, -79.2],
      [-3.99, -79.2],
    ])
  })

  it('returns the south-west and north-east corners of all venues', () => {
    const bounds = venueBounds([
      venue('a', -3.99, -79.2),
      venue('b', -3.97, -79.21),
      venue('c', -4.0, -79.19),
    ])
    expect(bounds).toEqual([
      [-4.0, -79.21],
      [-3.97, -79.19],
    ])
  })

  it('does not mutate its input', () => {
    const input = [venue('a', -3.99, -79.2), venue('b', -3.97, -79.21)]
    const snapshot = JSON.stringify(input)
    venueBounds(input)
    expect(JSON.stringify(input)).toBe(snapshot)
  })
})
