import { venueHref } from '../../app/useHashRoute'
import type { Venue } from '../../shared/types'
import { eventCountLabel } from './venueUtils'

interface VenueCardProps {
  venue: Venue
  eventCount: number
}

/** LUG-01: tarjeta de un lugar con nombre, dirección y cantidad de eventos. */
export function VenueCard({ venue, eventCount }: VenueCardProps) {
  return (
    <li className="venues-card">
      <a className="venues-card__link" href={venueHref(venue.id)}>
        {venue.name}
      </a>
      <span className="venues-card__address">{venue.address}</span>
      <span className="venues-card__count">{eventCountLabel(eventCount)}</span>
    </li>
  )
}
