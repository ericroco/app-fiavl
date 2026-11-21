import { act, renderHook } from '@testing-library/react'
import { useNow } from './useNow'

describe('useNow (MAP-07)', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-11-26T19:00:00-05:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns the current time on first render', () => {
    const { result } = renderHook(() => useNow())
    expect(result.current.toISOString()).toBe('2026-11-27T00:00:00.000Z')
  })

  it('refreshes the time every interval so "Ahora" does not go stale', () => {
    const { result } = renderHook(() => useNow(60_000))
    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(result.current.toISOString()).toBe('2026-11-27T00:01:00.000Z')
  })

  it('stops the timer on unmount', () => {
    const { unmount } = renderHook(() => useNow(60_000))
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
