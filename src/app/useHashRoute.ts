import { useEffect, useState } from 'react'

export type Route =
  { name: 'map' } | { name: 'schedule' } | { name: 'venues' } | { name: 'venue'; venueId: string }

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#\/?/, '')
  const [section, id] = path.split('/')
  if (section === 'schedule') return { name: 'schedule' }
  if (section === 'venues' && id) return { name: 'venue', venueId: decodeURIComponent(id) }
  if (section === 'venues') return { name: 'venues' }
  return { name: 'map' }
}

export const venueHref = (venueId: string): string => `#/venues/${encodeURIComponent(venueId)}`

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
