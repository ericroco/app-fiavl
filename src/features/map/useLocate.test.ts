import { act, renderHook } from '@testing-library/react'
import { useLocate } from './useLocate'

type Success = (position: GeolocationPosition) => void
type Failure = (error: GeolocationPositionError) => void

function fakeGeolocation(behaviour: (ok: Success, fail: Failure) => void): Geolocation {
  return {
    getCurrentPosition: vi.fn(behaviour),
    watchPosition: vi.fn(),
    clearWatch: vi.fn(),
  }
}

const position = (lat: number, lng: number) =>
  ({ coords: { latitude: lat, longitude: lng } }) as GeolocationPosition

const failure = (code: number) => ({ code }) as GeolocationPositionError

describe('useLocate (MAP-08)', () => {
  it('starts idle with no position', () => {
    const { result } = renderHook(() => useLocate(fakeGeolocation(() => {})))
    expect(result.current.status).toBe('idle')
    expect(result.current.position).toBeNull()
  })

  it('reports loading while the browser is asking', () => {
    const { result } = renderHook(() => useLocate(fakeGeolocation(() => {})))
    act(() => result.current.request())
    expect(result.current.status).toBe('loading')
  })

  it('stores the position when the user grants permission', () => {
    const geo = fakeGeolocation((ok) => ok(position(-3.99, -79.2)))
    const { result } = renderHook(() => useLocate(geo))
    act(() => result.current.request())
    expect(result.current.status).toBe('success')
    expect(result.current.position).toEqual([-3.99, -79.2])
  })

  it('reports denied when the user refuses permission', () => {
    const geo = fakeGeolocation((_ok, fail) => fail(failure(1)))
    const { result } = renderHook(() => useLocate(geo))
    act(() => result.current.request())
    expect(result.current.status).toBe('denied')
    expect(result.current.position).toBeNull()
  })

  it('reports error for other failures (timeout, position unavailable)', () => {
    const geo = fakeGeolocation((_ok, fail) => fail(failure(3)))
    const { result } = renderHook(() => useLocate(geo))
    act(() => result.current.request())
    expect(result.current.status).toBe('error')
  })

  it('reports unavailable when the device has no geolocation', () => {
    const { result } = renderHook(() => useLocate(null))
    act(() => result.current.request())
    expect(result.current.status).toBe('unavailable')
  })
})
