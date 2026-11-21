import { useCallback, useState } from 'react'

export type LocateStatus = 'idle' | 'loading' | 'success' | 'denied' | 'unavailable' | 'error'

export interface LocateState {
  status: LocateStatus
  position: [number, number] | null
}

const PERMISSION_DENIED = 1
const LOCATE_TIMEOUT_MS = 10_000

const IDLE: LocateState = { status: 'idle', position: null }

const currentGeolocation = (): Geolocation | null =>
  typeof navigator === 'undefined' ? null : (navigator.geolocation ?? null)

/**
 * Pide la ubicación del usuario (MAP-08). La posición vive solo en memoria:
 * no se guarda ni se envía a ningún servidor.
 */
export function useLocate(geolocation: Geolocation | null = currentGeolocation()) {
  const [state, setState] = useState<LocateState>(IDLE)

  const request = useCallback(() => {
    if (!geolocation) {
      setState({ status: 'unavailable', position: null })
      return
    }
    setState({ status: 'loading', position: null })
    geolocation.getCurrentPosition(
      (found) =>
        setState({
          status: 'success',
          position: [found.coords.latitude, found.coords.longitude],
        }),
      (failure) =>
        setState({
          status: failure.code === PERMISSION_DENIED ? 'denied' : 'error',
          position: null,
        }),
      { enableHighAccuracy: true, timeout: LOCATE_TIMEOUT_MS },
    )
  }, [geolocation])

  return { ...state, request }
}
