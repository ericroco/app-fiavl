# Arquitectura · modelo 4+1 de Kruchten

**Responsable:** @ericroco

Aplicación **FIAVL**: PWA informativa del Festival Internacional de Artes Vivas Loja. Diagramas en Mermaid (se renderizan en GitHub).

| Vista                        | Audiencia                  | Documento                                        | Responsable     |
| ---------------------------- | -------------------------- | ------------------------------------------------ | --------------- |
| Lógica                       | Analistas, desarrolladores | [01-vista-logica.md](01-vista-logica.md)         | @ricardofel     |
| Desarrollo                   | Desarrolladores            | [02-vista-desarrollo.md](02-vista-desarrollo.md) | @Dacampoverde11 |
| Procesos                     | Integradores               | [03-vista-procesos.md](03-vista-procesos.md)     | @ricardofel     |
| Física (despliegue)          | Operación                  | [04-vista-fisica.md](04-vista-fisica.md)         | @Dacampoverde11 |
| +1 Escenarios (casos de uso) | Todos                      | [05-escenarios.md](05-escenarios.md)             | @ericroco       |
| Decisiones (ADR)             | Todos                      | [06-decisiones.md](06-decisiones.md)             | @ericroco       |

## Contexto del sistema

```mermaid
flowchart LR
  U([Asistente al festival<br/>celular]) -->|HTTPS| APP[PWA FIAVL]
  APP -->|teselas del mapa| OSM[(OpenStreetMap<br/>tile servers)]
  DEV([Equipo de desarrollo]) -->|PR + CI| REPO[(Repositorio GitHub)]
  REPO -->|build estático| APP
  REPO -->|GitHub Actions| QA[[Tests · GraphDB SPARQL · SonarQube]]
```

No hay backend ni base de datos: los datos son JSON versionados en el repositorio y se empaquetan en el build.
