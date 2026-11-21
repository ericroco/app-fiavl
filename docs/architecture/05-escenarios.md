# +1 · Escenarios (casos de uso)

**Responsable:** @ericroco

Los escenarios integran las cuatro vistas anteriores.

```mermaid
flowchart LR
  A([Asistente])
  A --> UC1((Explorar mapa de Loja))
  A --> UC2((Ver eventos de un lugar))
  A --> UC3((Consultar programa por día))
  A --> UC4((Ver detalle y cómo llegar))
  A --> UC5((Usar sin conexión))
  A --> UC6((Ver qué ocurre ahora))
  A --> UC7((Ubicarme en el mapa))
  UC2 -.incluye.-> UC1
  UC4 -.extiende.-> UC2
```

| ID  | Escenario                                   | Spec       | Vistas que lo sostienen                                                                        |
| --- | ------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| UC1 | Explorar el mapa y ver marcadores           | MAP-01/02  | Lógica (Venue), Procesos (arranque), Física (OSM)                                              |
| UC2 | Tocar un marcador y ver la burbuja          | MAP-03/04  | Lógica (selectors), Procesos (secuencia), Desarrollo (features/map)                            |
| UC3 | Ver el programa de un día y filtrar         | PRG-01..05 | Lógica (FestivalEvent), Desarrollo (features/schedule)                                         |
| UC4 | Abrir el detalle de un lugar                | LUG-03/04  | Procesos (navegación), Desarrollo (features/venues)                                            |
| UC5 | Abrir la app sin red tras una visita previa | MAP-05     | Procesos (Service Worker), Física (cliente)                                                    |
| UC6 | Ver qué lugares tienen un evento en curso   | MAP-07     | Lógica (`isHappeningNow`), Procesos (`useNow` refresca cada minuto), Desarrollo (features/map) |
| UC7 | Ubicarme en el mapa con "Mi ubicación"      | MAP-08     | Procesos (permiso del navegador, sin enviar datos), Física (solo cliente)                      |

## Escenario guía (demo del video)

1. Abro la app en el celular → mapa de Loja con marcadores (UC1).
2. Toco **Teatro Bolívar** → burbuja con sus eventos (UC2).
3. "Ver lugar" → ficha del teatro (UC4).
4. Pestaña **Programa** → elijo el día (UC3).
5. Activo modo avión y recargo → sigue funcionando (UC5).
