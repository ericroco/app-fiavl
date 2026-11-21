/**
 * Conversión de los datos del festival (JSON) a RDF/Turtle para GraphDB.
 * Funciones puras: se prueban en graph/rdf.test.ts.
 */

export const NS = 'https://fiavl.example/ns#'
export const ID = 'https://fiavl.example/id/'

const PREFIXES = `@prefix fiavl: <${NS}> .
@prefix rdfs:  <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd:   <http://www.w3.org/2001/XMLSchema#> .
@prefix geo:   <http://www.w3.org/2003/01/geo/wgs84_pos#> .
`

/** Escapa un texto para usarlo dentro de un literal Turtle entre comillas. */
export function literal(text) {
  const escaped = String(text)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t')
  return `"${escaped}"`
}

/** Convierte un id arbitrario en un fragmento de IRI seguro. */
export const slug = (id) => encodeURIComponent(String(id))

export const venueIri = (id) => `<${ID}venue/${slug(id)}>`
export const eventIri = (id) => `<${ID}event/${slug(id)}>`

export function venueToTurtle(venue) {
  return [
    `${venueIri(venue.id)} a fiavl:Venue ;`,
    `  rdfs:label ${literal(venue.name)}@es ;`,
    `  fiavl:address ${literal(venue.address)} ;`,
    `  geo:lat "${Number(venue.lat)}"^^xsd:decimal ;`,
    `  geo:long "${Number(venue.lng)}"^^xsd:decimal .`,
  ].join('\n')
}

export function eventToTurtle(event) {
  const lines = [
    `${eventIri(event.id)} a fiavl:Event ;`,
    `  rdfs:label ${literal(event.title)}@es ;`,
    `  fiavl:heldAt ${venueIri(event.venueId)} ;`,
    `  fiavl:start ${literal(event.start)}^^xsd:dateTime ;`,
    `  fiavl:end ${literal(event.end)}^^xsd:dateTime ;`,
    `  fiavl:discipline ${literal(event.discipline)}`,
  ]
  if (event.company) lines.push(`  ; fiavl:company ${literal(event.company)}`)
  if (event.country) lines.push(`  ; fiavl:country ${literal(event.country)}`)
  if (typeof event.free === 'boolean') lines.push(`  ; fiavl:free ${event.free}`)
  lines.push('  .')
  return lines.join('\n')
}

export function toTurtle(venues, events) {
  return [PREFIXES, ...venues.map(venueToTurtle), ...events.map(eventToTurtle), ''].join('\n')
}
