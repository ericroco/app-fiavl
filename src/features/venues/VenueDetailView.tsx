import { events, venues } from '../../shared/data'
import { eventsByVenue, formatTime, venueById } from '../../shared/selectors'

interface VenueDetailViewProps {
  venueId: string
}

/**
 * Dueño: Dacampoverde11 (ver specs/03-lugares.md).
 * Versión mínima funcional: nombre, descripción y eventos del lugar.
 */
export function VenueDetailView({ venueId }: VenueDetailViewProps) {
  const venue = venueById(venues, venueId)

  if (!venue) {
    return (
      <div style={{ padding: '1rem' }}>
        <p>No encontramos ese lugar.</p>
        <a href="#/venues">Volver a lugares</a>
      </div>
    )
  }

  return (
    <div style={{ padding: '1rem' }}>
      <a href="#/venues">← Lugares</a>
      <h2>{venue.name}</h2>
      <p>{venue.address}</p>
      <p>{venue.description}</p>
      <h3>Eventos</h3>
      <ul>
        {eventsByVenue(events, venue.id).map((event) => (
          <li key={event.id}>
            {formatTime(event.start)} {event.title}
          </li>
        ))}
      </ul>
    </div>
  )
}
