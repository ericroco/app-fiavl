# Vista física (despliegue)

**Responsable:** @Dacampoverde11 · Modelo 4+1: nodos donde se ejecuta el software y cómo se comunican.

## Ejecución en producción

```mermaid
flowchart LR
  subgraph Cliente["Celular del asistente (nodo de ejecución)"]
    BR[Navegador / PWA instalada<br/>React + datos JSON empaquetados]
    SWK[(Service Worker + Cache Storage)]
    BR --- SWK
  end
  subgraph Hosting["Hosting estático (CDN)"]
    ST[dist/: HTML, JS, CSS,<br/>manifest, sw.js]
  end
  subgraph Terceros
    OSM[(tile.openstreetmap.org)]
    OSMW[openstreetmap.org<br/>enlace Cómo llegar]
  end
  BR -- HTTPS: app --> ST
  BR -- HTTPS: teselas --> OSM
  BR -. nueva pestaña .-> OSMW
```

## Construcción y verificación (GitHub Actions)

```mermaid
flowchart LR
  Dev[Equipo: rama feature/*] -->|push + PR| R[(GitHub: app-fiavl)]
  R --> A
  subgraph A["Runner ubuntu-latest (efímero)"]
    N[Node 22: lint, tsc, Vitest, build]
    PW[Chromium headless<br/>Playwright móvil]
    subgraph Contenedores
      G[(ontotext/graphdb:10.8.5<br/>puerto 7200)]
      SQ[(sonarqube:community<br/>puerto 9000)]
    end
    N --> PW
    N -- RDF + SPARQL --> G
    N -- análisis + lcov --> SQ
  end
  A -->|artefacto dist| ST[Hosting estático]
  A -->|artefactos: coverage, playwright-report| R
```

## Notas y decisiones

- **Sin servidor propio ni base de datos en producción**: `npm run build` → `dist/`, servible desde cualquier hosting estático (GitHub Pages, Netlify, Vercel, S3…). Menos costo y superficie de ataque.
- **Único nodo de ejecución: el navegador del usuario.** Los datos viajan empaquetados en el JS; el Service Worker cachea la app y las teselas para funcionar con mala conexión en las plazas.
- **GraphDB y SonarQube solo existen durante el CI**, como contenedores efímeros en el runner: nadie instala Docker ni servidores en local y no hay secretos persistentes (token temporal enmascarado).
- **Dependencia externa**: OpenStreetMap (teselas y enlace "Cómo llegar"), respetando su política de uso; en E2E las teselas se bloquean para que las pruebas no dependan de internet.
- **Demo local**: `npm run preview` sirve `dist/` en el puerto 4173; en el celular se instala con "Agregar a pantalla de inicio".
- **Seguridad**: sin cuentas ni datos personales; enlaces externos con `rel="noopener noreferrer"`.
