import { useEffect } from 'react'
import { CircleMarker, useMap } from 'react-leaflet'

const USER_ZOOM = 16
const USER_MARKER_RADIUS = 9

interface UserLocationMarkerProps {
  position: [number, number]
}

/** Punto azul con la posición del usuario; centra el mapa en él (MAP-08). */
export function UserLocationMarker({ position }: UserLocationMarkerProps) {
  const map = useMap()

  useEffect(() => {
    map.flyTo(position, USER_ZOOM)
  }, [map, position])

  return (
    <CircleMarker
      center={position}
      radius={USER_MARKER_RADIUS}
      pathOptions={{ color: '#ffffff', weight: 3, fillColor: '#1d4ed8', fillOpacity: 1 }}
    />
  )
}
