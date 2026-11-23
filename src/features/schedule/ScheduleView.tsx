import { useState } from 'react'
import { events as festivalEvents, venues as festivalVenues } from '../../shared/data'
import { disciplines, eventDays, isHappeningNow, venueById } from '../../shared/selectors'
import type { FestivalEvent, Venue } from '../../shared/types'
import { DayPicker } from './DayPicker'
import { DisciplineFilter } from './DisciplineFilter'
import { EventCard } from './EventCard'
import { ALL_DISCIPLINES, initialDay, visibleEvents } from './scheduleUtils'
import { useClock } from './useClock'
import './schedule.css'

interface ScheduleViewProps {
  events?: readonly FestivalEvent[]
  venues?: readonly Venue[]
  /** Instante de referencia para el día inicial y la marca "Ahora" (PRG-01, PRG-04). */
  now?: Date
}

/** Dueño: Ricardo (ver specs/02-programa.md, PRG-01..PRG-06). */
export function ScheduleView({
  events = festivalEvents,
  venues = festivalVenues,
  now: fixedNow,
}: ScheduleViewProps) {
  const clock = useClock()
  const now = fixedNow ?? clock
  const days = eventDays(events)
  const [day, setDay] = useState(() => initialDay(days, now))
  const [discipline, setDiscipline] = useState(ALL_DISCIPLINES)

  if (!day) return <p className="schedule__empty">Aún no hay eventos programados.</p>

  const shown = visibleEvents(events, day, discipline)

  return (
    <section className="schedule" aria-labelledby="schedule-title">
      <h2 id="schedule-title" className="schedule__title">
        Programa
      </h2>
      <DayPicker days={days} selected={day} onSelect={setDay} />
      <DisciplineFilter options={disciplines(events)} value={discipline} onChange={setDiscipline} />
      {shown.length === 0 ? (
        <p className="schedule__empty" role="status">
          No hay eventos para esta selección.
        </p>
      ) : (
        <ul className="schedule__list" aria-label="Eventos del día">
          {shown.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              venue={venueById(venues, event.venueId)}
              live={isHappeningNow(event, now)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
