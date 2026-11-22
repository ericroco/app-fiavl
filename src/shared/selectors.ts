import type { FestivalEvent, Venue } from './types'

const byStart = (a: FestivalEvent, b: FestivalEvent) =>
  new Date(a.start).getTime() - new Date(b.start).getTime()

export const sortEvents = (events: readonly FestivalEvent[]): FestivalEvent[] =>
  [...events].sort(byStart)

export const eventsByVenue = (events: readonly FestivalEvent[], venueId: string): FestivalEvent[] =>
  sortEvents(events.filter((e) => e.venueId === venueId))

/** Fecha local de Ecuador (YYYY-MM-DD) de un instante ISO. */
export const ecuadorDay = (iso: string): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Guayaquil' }).format(new Date(iso))

export const eventDays = (events: readonly FestivalEvent[]): string[] =>
  [...new Set(events.map((e) => ecuadorDay(e.start)))].sort()

export const eventsByDay = (events: readonly FestivalEvent[], day: string): FestivalEvent[] =>
  sortEvents(events.filter((e) => ecuadorDay(e.start) === day))

/** Disciplinas únicas, ordenadas alfabéticamente en español (DAT-05). */
export const disciplines = (events: readonly FestivalEvent[]): string[] =>
  [...new Set(events.map((e) => e.discipline))].sort((a, b) => a.localeCompare(b, 'es'))

export const eventsByDiscipline = (
  events: readonly FestivalEvent[],
  discipline: string,
): FestivalEvent[] => sortEvents(events.filter((e) => e.discipline === discipline))

export const isHappeningNow = (event: FestivalEvent, now: Date): boolean =>
  now >= new Date(event.start) && now < new Date(event.end)

export const upcomingEvents = (events: readonly FestivalEvent[], now: Date): FestivalEvent[] =>
  sortEvents(events.filter((e) => new Date(e.end) > now))

export const venueById = (venues: readonly Venue[], id: string): Venue | undefined =>
  venues.find((v) => v.id === id)

export const formatTime = (iso: string): string =>
  new Intl.DateTimeFormat('es-EC', {
    timeZone: 'America/Guayaquil',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(iso))

/** Etiqueta corta de un día (YYYY-MM-DD), p. ej. "jue 12". */
export const formatShortDay = (day: string): string => {
  const date = new Date(`${day}T12:00:00Z`)
  const weekday = new Intl.DateTimeFormat('es-EC', { timeZone: 'UTC', weekday: 'short' })
    .format(date)
    .replace('.', '')
  return `${weekday} ${date.getUTCDate()}`
}

export const formatDay = (day: string): string =>
  new Intl.DateTimeFormat('es-EC', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(`${day}T12:00:00Z`))
