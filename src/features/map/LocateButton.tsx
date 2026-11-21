import type { LocateStatus } from './useLocate'

const MESSAGES: Partial<Record<LocateStatus, string>> = {
  loading: 'Buscando tu ubicación…',
  denied: 'No pudimos acceder a tu ubicación. Revisa los permisos del navegador.',
  unavailable: 'Tu dispositivo no permite obtener la ubicación.',
  error: 'No pudimos obtener tu ubicación. Inténtalo de nuevo.',
}

interface LocateButtonProps {
  status: LocateStatus
  onRequest: () => void
}

export function LocateButton({ status, onRequest }: LocateButtonProps) {
  const message = MESSAGES[status]
  return (
    <div className="locate">
      <button
        type="button"
        className="locate__button"
        onClick={onRequest}
        disabled={status === 'loading'}
      >
        Mi ubicación
      </button>
      {message && (
        <p role="status" className="locate__message">
          {message}
        </p>
      )}
    </div>
  )
}
