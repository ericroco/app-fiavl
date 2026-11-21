# Guía de colaboración

## Ramas

```
main      ← estable, solo recibe de develop
develop   ← integración
feature/<nombre>-<tema>   ej.: feature/ricardo-filtros-programa
spec/<tema>               ej.: spec/programa
```

Nunca hagas push directo a `main` ni a `develop`.

## Paso a paso para una tarea

```bash
git clone https://github.com/ericroco/app-fiavl.git && cd app-fiavl
npm ci
git checkout develop && git pull
git checkout -b feature/<nombre>-<tema>
# 1) Spec: ajusta tu spec en specs/ (rama spec/<tema> si es grande) y abre PR
# 2) Tests: escribe los tests de los criterios de aceptación (deben fallar)
# 3) Código: impleméntalo hasta ponerlos en verde
npm run lint && npm run typecheck && npm test
git add <tus archivos>
git commit -m "feat(schedule): filtrar eventos por disciplina"
git push -u origin feature/<nombre>-<tema>
# Abre un PR hacia develop
```

## Reglas para no tener conflictos

1. **Solo edita tu carpeta** (ver tabla en el README y `.github/CODEOWNERS`).
2. **Tus eventos van en tu archivo**: `src/data/events/<tu-nombre>.json`.
3. **Nada de editar `src/shared/` ni `src/app/`**: si necesitas algo, abre un issue.
4. **Commits pequeños y frecuentes**; `git pull --rebase origin develop` antes de abrir el PR.
5. **PRs pequeños** (una spec o una funcionalidad), título `tipo(alcance): descripción`.

## Commits

Conventional Commits: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

## Definición de terminado

- La spec está actualizada y aprobada.
- Tests nuevos para cada criterio de aceptación; cobertura global ≥ 80 %.
- CI en verde (`CI OK`) y revisión aprobada por el dueño de la carpeta.
- Probado a 390 px de ancho.
