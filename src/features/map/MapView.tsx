import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { events, venues } from '../../shared/data'
import { eventsByVenue } from '../../shared/selectors'
import { VenuePopup } from './VenuePopup'
import './map.css'

/** Centro de Loja, Ecuador. */
const LOJA_CENTER: [number, number] = [-3.9931, -79.2042]
const DEFAULT_ZOOM = 14

const markerIcon = (count: number) =>
  L.divIcon({
    className: 'venue-marker',
    html: `<span>${count}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  })

export function MapView() {
  return (
    <MapContainer
      className="map"
      center={LOJA_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom
      aria-label="Mapa de Loja con los lugares del festival"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {venues.map((venue) => (
        <Marker
          key={venue.id}
          position={[venue.lat, venue.lng]}
          icon={markerIcon(eventsByVenue(events, venue.id).length)}
          title={venue.name}
        >
          <Popup>
            <VenuePopup venue={venue} events={events} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
