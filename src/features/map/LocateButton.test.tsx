import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LocateButton } from './LocateButton'

describe('LocateButton (MAP-08)', () => {
  it('asks for the location when pressed', async () => {
    const onRequest = vi.fn()
    render(<LocateButton status="idle" onRequest={onRequest} />)
    await userEvent.click(screen.getByRole('button', { name: 'Mi ubicación' }))
    expect(onRequest).toHaveBeenCalledTimes(1)
  })

  it('shows no message before the first request or after success', () => {
    const { rerender } = render(<LocateButton status="idle" onRequest={() => {}} />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    rerender(<LocateButton status="success" onRequest={() => {}} />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('disables the button and says it is searching while loading', () => {
    render(<LocateButton status="loading" onRequest={() => {}} />)
    expect(screen.getByRole('button', { name: 'Mi ubicación' })).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('Buscando tu ubicación')
  })

  it.each([
    ['denied', /permisos/i],
    ['unavailable', /no permite/i],
    ['error', /inténtalo de nuevo/i],
  ] as const)('explains the %s case with a clear message', (status, message) => {
    render(<LocateButton status={status} onRequest={() => {}} />)
    expect(screen.getByRole('status')).toHaveTextContent(message)
    expect(screen.getByRole('button', { name: 'Mi ubicación' })).toBeEnabled()
  })
})
