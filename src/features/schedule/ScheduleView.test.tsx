import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FestivalEvent, Venue } from '../../shared/types'
import { ScheduleView } from './ScheduleView'

const venues: Venue[] = [
  { id: 'teatro-bolivar', name: 'Teatro Bolívar', address: '', description: '', lat: 0, lng: 0 },
]

const ev = (id: string, start: string, end: string, extra: Partial<FestivalEvent> = {}) => ({
  id,
  title: id,
  venueId: 'teatro-bolivar',
  start,
  end,
  discipline: 'Teatro',
  ...extra,
})

const events: FestivalEvent[] = [
  ev('Obra tarde', '2026-11-12T18:00:00-05:00', '2026-11-12T19:00:00-05:00', { free: true }),
  ev('Obra mañana', '2026-11-12T10:00:00-05:00', '2026-11-12T11:00:00-05:00'),
  ev('Concierto', '2026-11-13T20:00:00-05:00', '2026-11-13T21:00:00-05:00', {
    discipline: 'Música',
  }),
]

const renderAt = (iso: string) =>
  render(<ScheduleView events={events} venues={venues} now={new Date(iso)} />)

const titles = () =>
  within(screen.getByRole('list', { name: 'Eventos del día' }))
    .getAllByRole('heading')
    .map((h) => h.textContent)

describe('ScheduleView', () => {
  it('PRG-01: preselects today when it is a festival day', () => {
    renderAt('2026-11-13T09:00:00-05:00')
    expect(screen.getByRole('button', { name: /13 de noviembre/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(titles()).toEqual(['Concierto'])
  })

  it('PRG-01/02: falls back to the first day and lists its events by start time', () => {
    renderAt('2026-12-01T09:00:00-05:00')
    expect(titles()).toEqual(['Obra mañana', 'Obra tarde'])
    expect(screen.getAllByRole('link', { name: 'Teatro Bolívar' })[0]).toHaveAttribute(
      'href',
      '#/venues/teatro-bolivar',
    )
    expect(screen.getByText('Entrada libre')).toBeInTheDocument()
    expect(screen.getByText('10:00')).toBeInTheDocument()
  })

  it('PRG-01: switches day when a day button is pressed', async () => {
    renderAt('2026-12-01T09:00:00-05:00')
    await userEvent.click(screen.getByRole('button', { name: /13 de noviembre/i }))
    expect(titles()).toEqual(['Concierto'])
  })

  it('PRG-03/05: filters by discipline and shows the empty state', async () => {
    renderAt('2026-12-01T09:00:00-05:00')
    const filter = screen.getByRole('combobox', { name: 'Disciplina' })
    await userEvent.selectOptions(filter, 'Música')
    expect(screen.getByText('No hay eventos para esta selección.')).toBeInTheDocument()
    await userEvent.selectOptions(filter, 'Todas')
    expect(titles()).toHaveLength(2)
  })

  it('PRG-04: marks the event happening now', () => {
    renderAt('2026-11-12T10:30:00-05:00')
    const live = screen.getByText('Ahora').closest('li')
    expect(live).toHaveTextContent('Obra mañana')
    expect(screen.getAllByText('Ahora')).toHaveLength(1)
  })

  it('shows a message when there are no events at all', () => {
    render(<ScheduleView events={[]} venues={venues} />)
    expect(screen.getByText('Aún no hay eventos programados.')).toBeInTheDocument()
  })
})
