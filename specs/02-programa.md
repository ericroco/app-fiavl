# 02 · Programa

**Dueño:** @ricardofel · **Código:** `src/features/schedule/` · **Datos:** `src/data/events/ricardo.json` · **Estado:** por implementar

> Esta spec es tuya, Ricardo: ajústala en una rama `spec/programa` antes de programar. Ya existe una `ScheduleView` mínima que lista eventos por día; hay que llevarla a lo de abajo.

## Requisitos

### PRG-01 · Selector de día

- **Dado** que hay eventos en varios días, **cuando** abro "Programa", **entonces** veo un selector con los días del festival (calendario de Ecuador) y el día actual preseleccionado si cae dentro del festival; si no, el primer día.

### PRG-02 · Lista del día

- **Cuando** elijo un día, **entonces** veo solo los eventos de ese día ordenados por hora de inicio, cada uno con: hora (inicio–fin), título, lugar (enlazado a `#/venues/<id>`), disciplina y etiqueta "Entrada libre" si `free` es true.

### PRG-03 · Filtro por disciplina

- **Cuando** elijo una disciplina, **entonces** solo veo los eventos de esa disciplina; "Todas" quita el filtro.

### PRG-04 · Evento en curso

- **Dado** que la hora actual está entre `start` y `end` de un evento, **entonces** ese evento aparece destacado con la etiqueta "Ahora" (usar `isHappeningNow`).

### PRG-05 · Estados vacíos

- Si no hay eventos para el día/filtro: "No hay eventos para esta selección."

### PRG-06 · Accesibilidad

- Selector y filtros operables con teclado y lector de pantalla; objetivos táctiles ≥ 44 px.

## Datos

Tus eventos van en `src/data/events/ricardo.json` con el contrato de `specs/04-datos.md`. Los eventos de ejemplo `[Ejemplo]` de `eric.json` se borrarán cuando entre el cronograma oficial.

## Verificación

Tests con Testing Library en `src/features/schedule/*.test.tsx` (los textos de los criterios son los de los tests).
