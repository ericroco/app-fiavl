import { venueHref } from '../../app/useHashRoute'
import { formatTime } from '../../shared/selectors'
import type { FestivalEvent, Venue } from '../../shared/types'

interface EventCardProps {
  event: FestivalEvent
  venue?: Venue
  live: boolean
}

/** PRG-02 / PRG-04: hora, título, lugar enlazado, disciplina, "Entrada libre" y "Ahora". */
export function EventCard({ event, venue, live }: EventCardProps) {
  return (
    <li className={live ? 'schedule-card schedule-card--live' : 'schedule-card'}>
      <p className="schedule-card__time">
        <time dateTime={event.start}>{formatTime(event.start)}</time> –{' '}
        <time dateTime={event.end}>{formatTime(event.end)}</time>
        {live && <span className="schedule-card__badge schedule-card__badge--live">Ahora</span>}
      </p>
      <h3 className="schedule-card__title">{event.title}</h3>
      {event.company && <p className="schedule-card__company">{event.company}</p>}
      <p className="schedule-card__meta">
        <a className="schedule-card__venue" href={venueHref(event.venueId)}>
          {venue?.name ?? event.venueId}
        </a>
        <span className="schedule-card__badge">{event.discipline}</span>
        {event.free && <span className="schedule-card__badge">Entrada libre</span>}
      </p>
    </li>
  )
}
