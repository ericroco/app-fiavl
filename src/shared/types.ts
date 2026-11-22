/** Contrato de datos compartido. Cambios aquí requieren PR aprobado por @ricardofel (DAT-03). */

export interface Venue {
  id: string
  name: string
  address: string
  description: string
  lat: number
  lng: number
}

export interface FestivalEvent {
  id: string
  title: string
  venueId: string
  /** ISO 8601 con zona horaria de Ecuador, p. ej. 2026-11-26T19:00:00-05:00 */
  start: string
  end: string
  discipline: string
  company?: string
  country?: string
  description?: string
  free?: boolean
}
