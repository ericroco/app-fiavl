import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { events, venues } from '../../shared/data'
import { eventsByVenue, isHappeningNow } from '../../shared/selectors'
import { venueBounds } from './geometry'
import { LocateButton } from './LocateButton'
import { UserLocationMarker } from './UserLocationMarker'
import { useLocate } from './useLocate'
import { useNow } from './useNow'
import { VenuePopup } from './VenuePopup'
import './map.css'

/** Centro de Loja, Ecuador (se usa solo si no hay lugares que encuadrar). */
const LOJA_CENTER: [number, number] = [-3.9931, -79.2042]
const DEFAULT_ZOOM = 14
const BOUNDS_PADDING: [number, number] = [40, 40]

const markerIcon = (count: number, isLive: boolean) =>
  L.divIcon({
    className: isLive ? 'venue-marker venue-marker--live' : 'venue-marker',
    html: `<span>${count}</span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  })

export function MapView() {
  const now = useNow()
  const locate = useLocate()

  return (
    <div className="map-wrapper">
      <MapContainer
        className="map"
        bounds={venueBounds(venues)}
        boundsOptions={{ padding: BOUNDS_PADDING }}
        center={LOJA_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom
        aria-label="Mapa de Loja con los lugares del festival"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {venues.map((venue) => {
          const venueEvents = eventsByVenue(events, venue.id)
          return (
            <Marker
              key={venue.id}
              position={[venue.lat, venue.lng]}
              icon={markerIcon(
                venueEvents.length,
                venueEvents.some((event) => isHappeningNow(event, now)),
              )}
              title={venue.name}
            >
              <Popup>
                <VenuePopup venue={venue} events={events} now={now} />
              </Popup>
            </Marker>
          )
        })}
        {locate.position && <UserLocationMarker position={locate.position} />}
      </MapContainer>
      <LocateButton status={locate.status} onRequest={locate.request} />
    </div>
  )
}
