import { act, renderHook } from '@testing-library/react'
import { parseHash, useHashRoute, venueHref } from './useHashRoute'

describe('parseHash', () => {
  it.each([
    ['', { name: 'map' }],
    ['#/map', { name: 'map' }],
    ['#/schedule', { name: 'schedule' }],
    ['#/venues', { name: 'venues' }],
    ['#/venues/teatro-bolivar', { name: 'venue', venueId: 'teatro-bolivar' }],
    ['#/algo-raro', { name: 'map' }],
  ])('parses %s', (hash, expected) => {
    expect(parseHash(hash)).toEqual(expected)
  })

  it('round-trips venue ids through venueHref', () => {
    expect(parseHash(venueHref('casa cultura'))).toEqual({
      name: 'venue',
      venueId: 'casa cultura',
    })
  })
})

describe('useHashRoute', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('follows hashchange events', () => {
    const { result } = renderHook(() => useHashRoute())
    expect(result.current).toEqual({ name: 'map' })
    act(() => {
      window.location.hash = '#/schedule'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(result.current).toEqual({ name: 'schedule' })
  })
})
