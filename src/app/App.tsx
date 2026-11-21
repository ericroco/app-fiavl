import { MapView } from '../features/map'
import { ScheduleView } from '../features/schedule'
import { VenueDetailView, VenuesView } from '../features/venues'
import { useHashRoute, type Route } from './useHashRoute'
import './styles.css'

const TABS: ReadonlyArray<{ href: string; label: string; match: (r: Route) => boolean }> = [
  { href: '#/map', label: 'Mapa', match: (r) => r.name === 'map' },
  { href: '#/schedule', label: 'Programa', match: (r) => r.name === 'schedule' },
  { href: '#/venues', label: 'Lugares', match: (r) => r.name === 'venues' || r.name === 'venue' },
]

function Screen({ route }: { route: Route }) {
  switch (route.name) {
    case 'schedule':
      return <ScheduleView />
    case 'venues':
      return <VenuesView />
    case 'venue':
      return <VenueDetailView venueId={route.venueId} />
    default:
      return <MapView />
  }
}

export function App() {
  const route = useHashRoute()
  return (
    <div className="shell">
      <header className="shell__header">
        <h1>FIAVL · Loja</h1>
        <p>Festival Internacional de Artes Vivas</p>
      </header>
      <main className="shell__main">
        <Screen route={route} />
      </main>
      <nav className="shell__tabs" aria-label="Navegación principal">
        {TABS.map((tab) => (
          <a key={tab.href} href={tab.href} aria-current={tab.match(route) ? 'page' : undefined}>
            {tab.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
