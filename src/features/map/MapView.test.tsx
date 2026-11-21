import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { venues } from '../../shared/data'
import { MapView } from './MapView'

// Leaflet necesita un DOM real con layout; aquí solo verificamos que
// MapView crea un marcador con popup por cada lugar.
vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: ReactNode }) => <div data-testid="map">{children}</div>,
  TileLayer: () => null,
  Marker: ({ children, title }: { children: ReactNode; title?: string }) => (
    <div data-testid="marker" data-title={title}>
      {children}
    </div>
  ),
  Popup: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}))

describe('MapView', () => {
  it('renders one marker per venue, each with its popup', () => {
    render(<MapView />)
    expect(screen.getAllByTestId('marker')).toHaveLength(venues.length)
    for (const venue of venues) {
      expect(screen.getByRole('heading', { name: venue.name })).toBeInTheDocument()
    }
  })
})
