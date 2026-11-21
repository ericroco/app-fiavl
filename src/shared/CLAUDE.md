# `src/shared` (contrato y capa de datos) · dueño: Ricardo (@ricardofel)

Lee el `CLAUDE.md` de la raíz y la spec **`specs/04-datos.md`**.

Aquí viven los tipos (`types.ts`), la carga y validación de datos (`data.ts`) y los selectores puros (`selectors.ts`) que usan **las tres features**. Eres el dueño: cambia con cuidado, porque un cambio rompe a los demás.

## Reglas

- Cualquier cambio en `types.ts` o en la firma de un selector existente **se avisa antes** a Eric y a Dacampo (usan estos módulos). Agregar funciones nuevas es seguro.
- Selectores: funciones **puras**, sin mutar sus argumentos, con tests en `selectors.test.ts` (zona horaria `America/Guayaquil`).
- Si cambias el contrato de datos, actualiza **a la vez**: `types.ts`, `validateData`, `graph/ontology.ttl`, `graph/rdf.mjs` y `specs/04-datos.md`.
- Un dato inválido debe fallar con un mensaje claro (`DataError`).
- Cobertura ≥ 80 %. Nada de `any`.
