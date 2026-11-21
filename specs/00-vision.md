# 00 · Visión

**Dueño:** @ericroco · **Estado:** aprobada

## Problema

Quienes asisten al Festival Internacional de Artes Vivas de Loja (FIAVL) necesitan saber **qué ocurre, dónde y cuándo**, y llegar a cada lugar. Hoy esa información está dispersa en un cronograma.

## Solución

Una aplicación móvil (PWA instalable) **solo informativa**: muestra el mapa de Loja con los espacios del festival; al tocar un espacio aparece una burbuja con sus eventos. Además ofrece el programa por día y la ficha de cada lugar.

## Usuarios

- **Asistente local o visitante**, en el celular, a menudo con conexión limitada.

## Alcance (v1)

- Mapa interactivo con marcadores por lugar, burbujas con eventos, resalte de lugares con eventos en curso y botón "Mi ubicación".
- Programa agrupado por día.
- Listado y detalle de lugares.
- Funciona sin conexión una vez cargada (caché de la app y de teselas visitadas).

## Fuera de alcance (v1)

- Inicio de sesión, cuentas, favoritos, compra de entradas, notificaciones.
- Backend o base de datos: los datos son archivos JSON versionados en el repo.

## Restricciones

- Entrega funcional el lunes: se prioriza simplicidad (SPA estática, sin servidor).
- Sin claves de API: mapas con OpenStreetMap.
- Zona horaria de referencia: `America/Guayaquil` (UTC−5).

## Criterios de éxito

- Un usuario nuevo llega a "qué hay en el Teatro Bolívar" en ≤ 2 toques.
- CI en verde en `main` (lint, tipos, tests ≥ 80 %, build, e2e, pruebas de datos en GraphDB y quality gate de SonarQube).
