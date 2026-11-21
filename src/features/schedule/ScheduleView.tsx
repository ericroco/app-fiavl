import { events, venues } from '../../shared/data'
import { eventDays, eventsByDay, formatDay, formatTime, venueById } from '../../shared/selectors'

/**
 * Dueño: Ricardo (ver specs/02-programa.md).
 * Versión mínima funcional: lista agrupada por día. Pendiente: filtros por
 * disciplina, selector de día y marcar "ahora".
 */
export function ScheduleView() {
  const days = eventDays(events)

  if (days.length === 0) return <p style={{ padding: '1rem' }}>Aún no hay eventos programados.</p>

  return (
    <div style={{ padding: '1rem' }}>
      {days.map((day) => (
        <section key={day} aria-label={formatDay(day)}>
          <h2>{formatDay(day)}</h2>
          <ul>
            {eventsByDay(events, day).map((event) => (
              <li key={event.id}>
                <strong>{formatTime(event.start)}</strong> {event.title} ·{' '}
                {venueById(venues, event.venueId)?.name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
