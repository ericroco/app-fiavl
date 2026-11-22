import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { FestivalEvent, Venue } from '../../shared/types'
import { VenuesView } from './VenuesView'

const venues: Venue[] = [
  {
    id: 'teatro-bolivar',
    name: 'Teatro Bolívar',
    address: 'Calle Vicente Rocafuerte',
    description: '',
    lat: -3.99,
    lng: -79.2,
  },
  {
    id: 'parque-jipiro',
    name: 'Parque Recreacional Jipiro',
    address: 'Barrio La Paz',
    description: '',
    lat: -3.97,
    lng: -79.2,
  },
]

const ev = (id: string, venueId: string): FestivalEvent => ({
  id,
  title: id,
  venueId,
  start: '2026-11-26T19:00:00-05:00',
  end: '2026-11-26T20:00:00-05:00',
  discipline: 'Teatro',
})

const events = [ev('a', 'teatro-bolivar'), ev('b', 'teatro-bolivar'), ev('c', 'parque-jipiro')]

describe('VenuesView', () => {
  it('LUG-01: lista cada lugar con nombre, dirección y cantidad de eventos', () => {
    render(<VenuesView venues={venues} events={events} />)
    expect(screen.getByRole('heading', { name: 'Lugares' })).toBeInTheDocument()
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(2)

    const teatro = within(items[0])
    expect(teatro.getByRole('link', { name: 'Teatro Bolívar' })).toHaveAttribute(
      'href',
      '#/venues/teatro-bolivar',
    )
    expect(teatro.getByText('Calle Vicente Rocafuerte')).toBeInTheDocument()
    expect(teatro.getByText('2 eventos')).toBeInTheDocument()
    expect(within(items[1]).getByText('1 evento')).toBeInTheDocument()
  })

  it('LUG-01: usa los datos del festival por defecto', () => {
    render(<VenuesView />)
    expect(screen.getByRole('link', { name: 'Teatro Bolívar' })).toBeInTheDocument()
  })

  it('LUG-02: filtra por nombre sin distinguir mayúsculas ni tildes', async () => {
    render(<VenuesView venues={venues} events={events} />)
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar lugar' }), 'BOLIVAR')
    expect(screen.getByRole('link', { name: 'Teatro Bolívar' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Jipiro/ })).not.toBeInTheDocument()
  })

  it('LUG-02: muestra un mensaje cuando no hay resultados', async () => {
    render(<VenuesView venues={venues} events={events} />)
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar lugar' }), 'estadio')
    expect(screen.getByText('No encontramos lugares con ese nombre.')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
