# 03 · Lugares

**Dueño:** @Dacampoverde11 · **Código:** `src/features/venues/` · **Datos:** `src/data/venues.json`, `src/data/events/dacampo.json` · **Estado:** implementada (LUG-01 … LUG-05)

> Implementada en `src/features/venues/` (`VenuesView`, `VenueDetailView`, `VenueCard`, `VenueSearch`, `venueUtils`). Coordenadas de LUG-05 verificadas en OpenStreetMap (nov. 2026).

## Requisitos

### LUG-01 · Listado de lugares

- **Cuando** abro "Lugares", **entonces** veo todos los lugares con nombre, dirección y cantidad de eventos.

### LUG-02 · Buscador

- **Cuando** escribo texto, **entonces** la lista se filtra por nombre (sin distinguir mayúsculas ni tildes).
- Sin resultados: "No encontramos lugares con ese nombre."

### LUG-03 · Detalle de lugar

- **Dado** `#/venues/<id>` válido, **entonces** veo nombre, dirección, descripción y los eventos del lugar ordenados por fecha y hora.
- **Dado** un id inexistente, **entonces** veo "No encontramos ese lugar." con enlace para volver (ya implementado).

### LUG-04 · Cómo llegar

- El detalle incluye un enlace "Cómo llegar" a `https://www.openstreetmap.org/?mlat=<lat>&mlon=<lng>#map=18/<lat>/<lng>` que abre en pestaña nueva con `rel="noopener noreferrer"`.

### LUG-05 · Datos reales de los lugares

- Reemplazar los lugares de ejemplo de `venues.json` por los oficiales del festival: **nombre, dirección, descripción y coordenadas verificadas** (Teatro Bolívar, etc.). Cada `id` es estable (kebab-case) porque lo usan los eventos.

## Datos

Contrato en `specs/04-datos.md`. Si agregas un lugar, agrégalo también a los eventos que lo usan; los tests de datos fallan si un evento apunta a un lugar inexistente.

## Verificación

- Unitarios con Testing Library: `src/features/venues/*.test.ts(x)` (cada test cita su ID).
- E2E (Playwright, móvil): `e2e/venues.spec.ts`.
