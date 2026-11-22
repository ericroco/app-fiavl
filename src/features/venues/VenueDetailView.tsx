import { events as festivalEvents, venues as festivalVenues } from '../../shared/data'
import { ecuadorDay, eventsByVenue, formatDay, formatTime, venueById } from '../../shared/selectors'
import type { FestivalEvent, Venue } from '../../shared/types'
import { directionsUrl } from './venueUtils'
import './venues.css'

interface VenueDetailViewProps {
  venueId: string
  venues?: readonly Venue[]
  events?: readonly FestivalEvent[]
}

interface VenueEventsProps {
  venue: Venue
  events: readonly FestivalEvent[]
}

function BackLink() {
  return (
    <a className="venues-detail__back" href="#/venues">
      Volver a lugares
    </a>
  )
}

function VenueEvents({ venue, events }: VenueEventsProps) {
  if (events.length === 0) {
    return <p className="venues__empty">Aún no hay eventos programados en este lugar.</p>
  }
  return (
    <ul className="venues-detail__events" aria-label={`Eventos en ${venue.name}`}>
      {events.map((event) => (
        <li key={event.id} className="venues-detail__event">
          <span className="venues-detail__when">
            {formatDay(ecuadorDay(event.start))} · {formatTime(event.start)}
          </span>
          <span className="venues-detail__event-title">{event.title}</span>
          <span className="venues-detail__discipline">{event.discipline}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Dueño: Dacampoverde11 (ver specs/03-lugares.md).
 * LUG-03 detalle con eventos ordenados · LUG-04 enlace "Cómo llegar".
 */
export function VenueDetailView({
  venueId,
  venues = festivalVenues,
  events = festivalEvents,
}: VenueDetailViewProps) {
  const venue = venueById(venues, venueId)

  if (!venue) {
    return (
      <section className="venues">
        <p>No encontramos ese lugar.</p>
        <BackLink />
      </section>
    )
  }

  return (
    <article className="venues venues-detail">
      <BackLink />
      <h2 className="venues__title">{venue.name}</h2>
      <p className="venues-detail__address">{venue.address}</p>
      <p className="venues-detail__description">{venue.description}</p>
      <a
        className="venues-detail__directions"
        href={directionsUrl(venue)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Cómo llegar (abre OpenStreetMap)
      </a>
      <h3 className="venues-detail__subtitle">Eventos</h3>
      <VenueEvents venue={venue} events={eventsByVenue(events, venue.id)} />
    </article>
  )
}
