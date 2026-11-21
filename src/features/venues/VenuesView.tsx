import { venueHref } from '../../app/useHashRoute'
import { venues } from '../../shared/data'

/**
 * Dueño: Dacampoverde11 (ver specs/03-lugares.md).
 * Versión mínima funcional: lista de lugares. Pendiente: buscador y diseño.
 */
export function VenuesView() {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>Lugares</h2>
      <ul>
        {venues.map((venue) => (
          <li key={venue.id}>
            <a href={venueHref(venue.id)}>{venue.name}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
