import { useState } from 'react'
import { events as festivalEvents, venues as festivalVenues } from '../../shared/data'
import { eventsByVenue } from '../../shared/selectors'
import type { FestivalEvent, Venue } from '../../shared/types'
import { VenueCard } from './VenueCard'
import { VenueSearch } from './VenueSearch'
import { filterVenuesByName } from './venueUtils'
import './venues.css'

interface VenuesViewProps {
  venues?: readonly Venue[]
  events?: readonly FestivalEvent[]
}

/**
 * Dueño: Dacampoverde11 (ver specs/03-lugares.md).
 * LUG-01 listado con dirección y cantidad de eventos · LUG-02 buscador.
 */
export function VenuesView({ venues = festivalVenues, events = festivalEvents }: VenuesViewProps) {
  const [query, setQuery] = useState('')
  const visible = filterVenuesByName(venues, query)

  return (
    <section className="venues" aria-labelledby="venues-title">
      <h2 id="venues-title" className="venues__title">
        Lugares
      </h2>
      <VenueSearch value={query} onChange={setQuery} />
      {visible.length === 0 ? (
        <p className="venues__empty" role="status">
          No encontramos lugares con ese nombre.
        </p>
      ) : (
        <ul className="venues__list">
          {visible.map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              eventCount={eventsByVenue(events, venue.id).length}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
