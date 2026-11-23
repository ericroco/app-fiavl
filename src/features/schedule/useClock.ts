import { useEffect, useState } from 'react'

const MINUTE_MS = 60_000

/** Hora actual que se refresca cada minuto (PRG-04). */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), MINUTE_MS)
    return () => clearInterval(id)
  }, [])
  return now
}
