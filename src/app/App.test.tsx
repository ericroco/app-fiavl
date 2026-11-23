import { act, render, screen } from '@testing-library/react'
import { App } from './App'

vi.mock('../features/map', () => ({ MapView: () => <div>MAPA</div> }))

const goTo = (hash: string) =>
  act(() => {
    window.location.hash = hash
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })

describe('App', () => {
  afterEach(() => {
    window.location.hash = ''
  })

  it('shows the map by default and marks its tab as current', () => {
    render(<App />)
    expect(screen.getByText('MAPA')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mapa' })).toHaveAttribute('aria-current', 'page')
  })

  it('navigates to the schedule', () => {
    render(<App />)
    goTo('#/schedule')
    expect(screen.getByRole('link', { name: 'Programa' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('heading', { name: 'Programa' })).toBeInTheDocument()
  })

  it('navigates to the venue list and to a venue detail', () => {
    render(<App />)
    goTo('#/venues')
    expect(screen.getByRole('heading', { name: 'Lugares' })).toBeInTheDocument()
    goTo('#/venues/teatro-bolivar')
    expect(screen.getByRole('heading', { name: 'Teatro Bolívar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Lugares' })).toHaveAttribute('aria-current', 'page')
  })

  it('handles an unknown venue gracefully', () => {
    render(<App />)
    goTo('#/venues/no-existe')
    expect(screen.getByText('No encontramos ese lugar.')).toBeInTheDocument()
  })
})
