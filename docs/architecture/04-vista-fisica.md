# Vista física (despliegue)

**Responsable:** @Dacampoverde11

Dónde corre cada cosa.

```mermaid
flowchart LR
  subgraph Cliente["Celular del asistente"]
    BR[Navegador / PWA instalada]
    SWK[Service Worker + Cache Storage]
    BR --- SWK
  end
  subgraph Hosting["Hosting estático (CDN)"]
    ST[dist/: HTML, JS, CSS, manifest, sw.js]
  end
  subgraph Terceros
    OSM[(tile.openstreetmap.org)]
  end
  subgraph GH["GitHub"]
    R[(app-fiavl · privado)]
    A[Actions: CI]
    R --> A
  end
  BR -- HTTPS --> ST
  BR -- HTTPS teselas --> OSM
  A -- artefacto dist --> ST
```

## Notas

- **Sin servidor propio ni base de datos**: el artefacto es un sitio estático (`npm run build` → `dist/`), servible desde cualquier hosting estático (GitHub Pages, Netlify, Vercel, S3…).
- **Nodos de ejecución**: solo el navegador del usuario. Los datos viajan empaquetados en el JS.
- **Dependencia externa**: servidores de teselas de OpenStreetMap (política de uso aceptable; las teselas se cachean para reducir tráfico).
- **Demo**: `npm run preview` sirve `dist/` localmente en el puerto 4173; en el celular se instala con "Agregar a pantalla de inicio".
- **Seguridad**: sin cuentas ni datos personales; sin secretos en el bundle.
