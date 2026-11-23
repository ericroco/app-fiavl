import { ecuadorDay, eventsByDay, eventsByDiscipline } from '../../shared/selectors'
import type { FestivalEvent } from '../../shared/types'

export const ALL_DISCIPLINES = 'Todas'

/** PRG-01: el día actual si cae dentro del festival; si no, el primer día. */
export function initialDay(days: readonly string[], now: Date): string | undefined {
  const today = ecuadorDay(now.toISOString())
  return days.includes(today) ? today : days[0]
}

/** PRG-02/03: eventos del día, opcionalmente de una sola disciplina. */
export function visibleEvents(
  events: readonly FestivalEvent[],
  day: string,
  discipline: string,
): FestivalEvent[] {
  const ofDay = eventsByDay(events, day)
  return discipline === ALL_DISCIPLINES ? ofDay : eventsByDiscipline(ofDay, discipline)
}
