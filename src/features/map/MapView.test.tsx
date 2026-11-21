import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { venues } from '../../shared/data'
import { MapView } from './MapView'

// Leaflet necesita un DOM real con layout; aquí se simulan sus componentes
// para verificar qué le pide MapView (marcadores, encuadre, ubicación).
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children, bounds }: { children: ReactNode; bounds?: unknown }) => (
    <div data-testid="map" data-bounds={JSON.stringify(bounds)}>
      {children}
    </div>
  ),
  TileLayer: () => null,
  Marker: ({
    children,
    title,
    icon,
  }: {
    children: ReactNode
    title?: string
    icon: { options: { className?: string } }
  }) => (
    <div data-testid="marker" data-title={title} data-class={icon.options.className}>
      {children}
    </div>
  ),
  Popup: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  CircleMarker: ({ center }: { center: [number, number] }) => (
    <div data-testid="user-position" data-center={JSON.stringify(center)} />
  ),
  useMap: () => ({ flyTo: vi.fn() }),
}))

const setGeolocation = (geolocation: Partial<Geolocation> | undefined) =>
  Object.defineProperty(navigator, 'geolocation', { value: geolocation, configurable: true })

describe('MapView', () => {
  afterEach(() => {
    vi.useRealTimers()
    setGeolocation(undefined)
  })

  it('renders one marker per venue, each with its popup (MAP-02, MAP-03)', () => {
    render(<MapView />)
    expect(screen.getAllByTestId('marker')).toHaveLength(venues.length)
    for (const venue of venues) {
      expect(screen.getByRole('heading', { name: venue.name })).toBeInTheDocument()
    }
  })

  it('frames the map so every venue is visible (MAP-06)', () => {
    render(<MapView />)
    const bounds = JSON.parse(screen.getByTestId('map').dataset.bounds ?? 'null') as [
      [number, number],
      [number, number],
    ]
    const [[south, west], [north, east]] = bounds
    for (const venue of venues) {
      expect(venue.lat).toBeGreaterThanOrEqual(south)
      expect(venue.lat).toBeLessThanOrEqual(north)
      expect(venue.lng).toBeGreaterThanOrEqual(west)
      expect(venue.lng).toBeLessThanOrEqual(east)
    }
  })

  describe('events in progress (MAP-07)', () => {
    it('highlights only the venue with an event happening now', () => {
      vi.useFakeTimers({ toFake: ['Date'] })
      vi.setSystemTime(new Date('2026-11-26T19:30:00-05:00'))
      render(<MapView />)
      const live = screen
        .getAllByTestId('marker')
        .filter((marker) => marker.dataset.class?.includes('venue-marker--live'))
      expect(live.map((marker) => marker.dataset.title)).toEqual(['Teatro Bolívar'])
      expect(screen.getByText('Ahora')).toBeInTheDocument()
    })

    it('highlights nothing when no event is in progress', () => {
      vi.useFakeTimers({ toFake: ['Date'] })
      vi.setSystemTime(new Date('2026-11-20T08:00:00-05:00'))
      render(<MapView />)
      for (const marker of screen.getAllByTestId('marker')) {
        expect(marker.dataset.class).not.toContain('venue-marker--live')
      }
      expect(screen.queryByText('Ahora')).not.toBeInTheDocument()
    })
  })

  describe('my location (MAP-08)', () => {
    it('shows my position on the map after granting permission', async () => {
      setGeolocation({
        getCurrentPosition: (ok) =>
          ok({ coords: { latitude: -3.99, longitude: -79.2 } } as GeolocationPosition),
      })
      render(<MapView />)
      expect(screen.queryByTestId('user-position')).not.toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: 'Mi ubicación' }))
      expect(screen.getByTestId('user-position').dataset.center).toBe('[-3.99,-79.2]')
    })

    it('keeps the map working and explains it when permission is denied', async () => {
      setGeolocation({
        getCurrentPosition: (_ok, fail) => fail?.({ code: 1 } as GeolocationPositionError),
      })
      render(<MapView />)
      await userEvent.click(screen.getByRole('button', { name: 'Mi ubicación' }))
      expect(screen.getByRole('status')).toHaveTextContent(/permisos/i)
      expect(screen.queryByTestId('user-position')).not.toBeInTheDocument()
      expect(screen.getAllByTestId('marker')).toHaveLength(venues.length)
    })

    it('explains it when the device cannot provide a location', async () => {
      setGeolocation(undefined)
      render(<MapView />)
      await userEvent.click(screen.getByRole('button', { name: 'Mi ubicación' }))
      expect(screen.getByRole('status')).toHaveTextContent(/no permite/i)
    })
  })
})
