import { venueHref } from '../../app/useHashRoute'
import {
  ecuadorDay,
  eventsByVenue,
  formatDay,
  formatTime,
  isHappeningNow,
  upcomingEvents,
} from '../../shared/selectors'
import type { FestivalEvent, Venue } from '../../shared/types'

const MAX_EVENTS_IN_POPUP = 4

interface VenuePopupProps {
  venue: Venue
  events: readonly FestivalEvent[]
  /** Instante de referencia para marcar el evento "Ahora" (MAP-07). */
  now?: Date
}

export function VenuePopup({ venue, events, now }: VenuePopupProps) {
  const venueEvents = eventsByVenue(events, venue.id)
  // Primero lo que está en curso o por venir; si todo terminó, el historial completo.
  const upcoming = now ? upcomingEvents(venueEvents, now) : venueEvents
  const relevant = upcoming.length > 0 ? upcoming : venueEvents
  const shown = relevant.slice(0, MAX_EVENTS_IN_POPUP)
  const hidden = relevant.length - shown.length

  return (
    <div className="venue-popup">
      <h2 className="venue-popup__title">{venue.name}</h2>
      {venueEvents.length === 0 ? (
        <p className="venue-popup__empty">Sin eventos programados en este lugar.</p>
      ) : (
        <ul className="venue-popup__list">
          {shown.map((event) => (
            <li key={event.id}>
              {now && isHappeningNow(event, now) && (
                <span className="venue-popup__live">Ahora</span>
              )}
              <strong>{event.title}</strong>
              <br />
              <small>
                {formatDay(ecuadorDay(event.start))} · {formatTime(event.start)} –{' '}
                {formatTime(event.end)}
              </small>
            </li>
          ))}
        </ul>
      )}
      {hidden > 0 && <p className="venue-popup__more">y {hidden} más…</p>}
      <a className="venue-popup__link" href={venueHref(venue.id)}>
        Ver lugar
      </a>
    </div>
  )
}
