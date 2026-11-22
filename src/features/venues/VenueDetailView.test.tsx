import { render, screen, within } from '@testing-library/react'
import type { FestivalEvent, Venue } from '../../shared/types'
import { VenueDetailView } from './VenueDetailView'

const teatro: Venue = {
  id: 'teatro-bolivar',
  name: 'Teatro Bolívar',
  address: 'Calle Vicente Rocafuerte',
  description: 'Teatro histórico del centro de Loja.',
  lat: -3.9982601,
  lng: -79.2007362,
}

const vacio: Venue = { ...teatro, id: 'vacio', name: 'Lugar vacío' }

const ev = (id: string, title: string, start: string, end: string): FestivalEvent => ({
  id,
  title,
  venueId: 'teatro-bolivar',
  start,
  end,
  discipline: 'Teatro',
})

const events = [
  ev('2', 'Segunda función', '2026-11-27T19:00:00-05:00', '2026-11-27T21:00:00-05:00'),
  ev('1', 'Primera función', '2026-11-26T17:00:00-05:00', '2026-11-26T18:00:00-05:00'),
]

const renderDetail = (venueId: string) =>
  render(<VenueDetailView venueId={venueId} venues={[teatro, vacio]} events={events} />)

describe('VenueDetailView', () => {
  it('LUG-03: muestra nombre, dirección y descripción', () => {
    renderDetail('teatro-bolivar')
    expect(screen.getByRole('heading', { level: 2, name: 'Teatro Bolívar' })).toBeInTheDocument()
    expect(screen.getByText('Calle Vicente Rocafuerte')).toBeInTheDocument()
    expect(screen.getByText('Teatro histórico del centro de Loja.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver a lugares' })).toHaveAttribute(
      'href',
      '#/venues',
    )
  })

  it('LUG-03: lista los eventos ordenados por fecha y hora', () => {
    renderDetail('teatro-bolivar')
    const list = screen.getByRole('list', { name: 'Eventos en Teatro Bolívar' })
    const items = within(list).getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('Primera función')
    expect(items[0]).toHaveTextContent('17:00')
    expect(items[0]).toHaveTextContent(/26 de noviembre/)
    expect(items[1]).toHaveTextContent('Segunda función')
  })

  it('LUG-03: avisa cuando el lugar aún no tiene eventos', () => {
    renderDetail('vacio')
    expect(screen.getByText('Aún no hay eventos programados en este lugar.')).toBeInTheDocument()
  })

  it('LUG-03: informa si el lugar no existe', () => {
    renderDetail('no-existe')
    expect(screen.getByText('No encontramos ese lugar.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver a lugares' })).toBeInTheDocument()
  })

  it('LUG-04: enlace "Cómo llegar" a OpenStreetMap en pestaña nueva', () => {
    renderDetail('teatro-bolivar')
    const link = screen.getByRole('link', { name: /Cómo llegar/ })
    expect(link).toHaveAttribute(
      'href',
      'https://www.openstreetmap.org/?mlat=-3.9982601&mlon=-79.2007362#map=18/-3.9982601/-79.2007362',
    )
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('usa los datos del festival por defecto', () => {
    render(<VenueDetailView venueId="teatro-bolivar" />)
    expect(screen.getByRole('heading', { name: 'Teatro Bolívar' })).toBeInTheDocument()
  })
})
