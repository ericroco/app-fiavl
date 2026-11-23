import {
  disciplines,
  ecuadorDay,
  eventsByDiscipline,
  eventDays,
  eventsByDay,
  eventsByVenue,
  formatDay,
  formatShortDay,
  formatTime,
  isHappeningNow,
  sortEvents,
  upcomingEvents,
  venueById,
} from './selectors'
import type { FestivalEvent, Venue } from './types'

const make = (id: string, venueId: string, start: string, end: string): FestivalEvent => ({
  id,
  title: id,
  venueId,
  start,
  end,
  discipline: 'Teatro',
})

const a = make('a', 'v1', '2026-11-26T19:00:00-05:00', '2026-11-26T20:00:00-05:00')
const b = make('b', 'v2', '2026-11-26T10:00:00-05:00', '2026-11-26T11:00:00-05:00')
const c = make('c', 'v1', '2026-11-27T10:00:00-05:00', '2026-11-27T11:00:00-05:00')
const all = [a, b, c]

describe('selectors', () => {
  it('sorts events by start without mutating the input', () => {
    const input = [a, b]
    expect(sortEvents(input).map((e) => e.id)).toEqual(['b', 'a'])
    expect(input.map((e) => e.id)).toEqual(['a', 'b'])
  })

  it('filters events by venue, sorted', () => {
    expect(eventsByVenue(all, 'v1').map((e) => e.id)).toEqual(['a', 'c'])
    expect(eventsByVenue(all, 'nope')).toEqual([])
  })

  it('uses the Ecuador calendar day, not UTC', () => {
    // 22:00 en Ecuador ya es el día siguiente en UTC
    expect(ecuadorDay('2026-11-26T22:00:00-05:00')).toBe('2026-11-26')
  })

  it('lists unique sorted days and filters by day', () => {
    expect(eventDays(all)).toEqual(['2026-11-26', '2026-11-27'])
    expect(eventsByDay(all, '2026-11-26').map((e) => e.id)).toEqual(['b', 'a'])
  })

  it('lists unique disciplines and filters by discipline (DAT-05)', () => {
    const danza = { ...b, id: 'd', discipline: 'Danza' }
    expect(disciplines([a, danza, c])).toEqual(['Danza', 'Teatro'])
    expect(eventsByDiscipline([a, danza, c], 'Teatro').map((e) => e.id)).toEqual(['a', 'c'])
    expect(eventsByDiscipline(all, 'Circo')).toEqual([])
  })

  it('detects an event happening now (end exclusive)', () => {
    expect(isHappeningNow(a, new Date('2026-11-26T19:30:00-05:00'))).toBe(true)
    expect(isHappeningNow(a, new Date('2026-11-26T20:00:00-05:00'))).toBe(false)
    expect(isHappeningNow(a, new Date('2026-11-26T18:59:00-05:00'))).toBe(false)
  })

  it('keeps only events that have not ended', () => {
    const now = new Date('2026-11-26T12:00:00-05:00')
    expect(upcomingEvents(all, now).map((e) => e.id)).toEqual(['a', 'c'])
  })

  it('finds venues by id', () => {
    const v: Venue = { id: 'v1', name: 'V', address: '', description: '', lat: 0, lng: 0 }
    expect(venueById([v], 'v1')).toBe(v)
    expect(venueById([v], 'x')).toBeUndefined()
  })

  it('formats times in Ecuador local time', () => {
    expect(formatTime('2026-11-26T19:05:00-05:00')).toBe('19:05')
  })

  it('formats a short day label', () => {
    expect(formatShortDay('2026-11-12')).toBe('jue 12')
  })

  it('formats a day in Spanish', () => {
    expect(formatDay('2026-11-26').toLowerCase()).toContain('noviembre')
  })
})
