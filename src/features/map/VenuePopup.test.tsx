import { render, screen } from '@testing-library/react'
import type { FestivalEvent, Venue } from '../../shared/types'
import { VenuePopup } from './VenuePopup'

const venue: Venue = {
  id: 'teatro-bolivar',
  name: 'Teatro Bolívar',
  address: '',
  description: '',
  lat: 0,
  lng: 0,
}

const ev = (n: number): FestivalEvent => ({
  id: `e${n}`,
  title: `Evento ${n}`,
  venueId: 'teatro-bolivar',
  start: `2026-11-26T1${n}:00:00-05:00`,
  end: `2026-11-26T1${n}:50:00-05:00`,
  discipline: 'Teatro',
})

describe('VenuePopup', () => {
  it('shows the venue name and a link to its detail', () => {
    render(<VenuePopup venue={venue} events={[]} />)
    expect(screen.getByRole('heading', { name: 'Teatro Bolívar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver lugar' })).toHaveAttribute(
      'href',
      '#/venues/teatro-bolivar',
    )
  })

  it('explains when there are no events', () => {
    render(<VenuePopup venue={venue} events={[]} />)
    expect(screen.getByText(/Sin eventos programados/)).toBeInTheDocument()
  })

  it('lists the venue events with their local time', () => {
    render(<VenuePopup venue={venue} events={[ev(1)]} />)
    expect(screen.getByText('Evento 1')).toBeInTheDocument()
    expect(screen.getByText(/11:00 – 11:50/)).toBeInTheDocument()
  })

  it('ignores events from other venues', () => {
    const other = { ...ev(2), venueId: 'otro' }
    render(<VenuePopup venue={venue} events={[other]} />)
    expect(screen.queryByText('Evento 2')).not.toBeInTheDocument()
  })

  it('truncates long lists and says how many are hidden', () => {
    render(<VenuePopup venue={venue} events={[ev(1), ev(2), ev(3), ev(4), ev(5), ev(6)]} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByText('y 2 más…')).toBeInTheDocument()
  })

  describe('events in progress (MAP-07)', () => {
    const during = new Date('2026-11-26T11:20:00-05:00')

    it('labels the event that is happening now', () => {
      render(<VenuePopup venue={venue} events={[ev(1)]} now={during} />)
      expect(screen.getByText('Ahora')).toBeInTheDocument()
    })

    it('does not label events that have not started or already ended', () => {
      const before = new Date('2026-11-26T10:00:00-05:00')
      const after = new Date('2026-11-26T12:00:00-05:00')
      const { rerender } = render(<VenuePopup venue={venue} events={[ev(1)]} now={before} />)
      expect(screen.queryByText('Ahora')).not.toBeInTheDocument()
      rerender(<VenuePopup venue={venue} events={[ev(1)]} now={after} />)
      expect(screen.queryByText('Ahora')).not.toBeInTheDocument()
    })

    it('labels only the event in progress when there are several', () => {
      render(<VenuePopup venue={venue} events={[ev(1), ev(3)]} now={during} />)
      expect(screen.getAllByText('Ahora')).toHaveLength(1)
    })
  })
})
