# 01 · Mapa

**Dueño:** @ericroco · **Código:** `src/features/map/` · **Estado:** implementada

## Requisitos

### MAP-01 · Mapa centrado en Loja

- **Dado** que abro la app, **cuando** carga la pantalla inicial, **entonces** veo un mapa de OpenStreetMap centrado en Loja (zoom 14) con atribución visible.

### MAP-02 · Un marcador por lugar

- **Dado** que existen N lugares en `src/data/venues.json`, **cuando** se muestra el mapa, **entonces** hay exactamente N marcadores en sus coordenadas.
- El marcador muestra la **cantidad de eventos** del lugar.

### MAP-03 · Burbuja con eventos

- **Dado** el mapa, **cuando** toco el marcador de "Teatro Bolívar", **entonces** se abre una burbuja con el nombre del lugar y sus eventos ordenados por hora (título, día, hora de inicio–fin).
- Si hay más de 4 eventos, se muestran 4 y el texto "y N más…".
- Si no hay eventos, se muestra "Sin eventos programados en este lugar."

### MAP-04 · Salto al detalle

- **Cuando** toco "Ver lugar" en la burbuja, **entonces** navego a `#/venues/<id>` (spec 03).

### MAP-05 · Móvil primero y sin conexión

- El mapa ocupa todo el espacio entre cabecera y barra inferior en 390 px de ancho.
- Las teselas visitadas se cachean (Service Worker, `CacheFirst`, 14 días).

## Verificación

- Unit: `VenuePopup.test.tsx`, `MapView.test.tsx`, `geometry.test.ts` (MAP-06), `useNow.test.ts` y el "Ahora" de popup/marcador (MAP-07), `useLocate.test.ts` y `LocateButton.test.tsx` (MAP-08).
- E2E: `e2e/app.spec.ts` (marcadores, burbuja, salto al detalle).

## Ampliaciones (implementadas)

### MAP-06 · Encuadrar todos los lugares

- **Cuando** abro el mapa, **entonces** el encuadre inicial incluye todos los marcadores (`fitBounds`) con un margen razonable, en vez de un zoom fijo.

### MAP-07 · Resaltar lugares con eventos en curso

- **Dado** que hay un evento ocurriendo ahora en un lugar (`isHappeningNow`), **entonces** su marcador se ve destacado y la burbuja lo marca como "Ahora".

### MAP-08 · Botón "Mi ubicación"

- **Cuando** toco el botón y concedo el permiso, **entonces** el mapa muestra mi posición; si lo niego o no está disponible, veo un mensaje claro y el mapa sigue funcionando. La ubicación no se guarda ni se envía a ningún servidor.
