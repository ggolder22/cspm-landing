# PLAN DE IMPLEMENTACIÓN — Rediseño CSPM

Rama: `redesign/cspm-environmental-engineering`. Sin despliegue a producción hasta aprobación expresa.

## Decisiones técnicas de base
| Decisión | Motivo |
|---|---|
| Mantener **Eleventy 3 + Nunjucks** | Ya funciona en Vercel, cero JS de framework, ideal para Core Web Vitals; Decap CMS sigue operativo |
| **Sin TypeScript ni bundler** | El proyecto no los usa; agregar toolchain no aporta frente al tamaño del sitio. El JS es pequeño y modular; la lógica de cálculo se testea con `node:test` |
| Contenido estructurado en `_data/*.js` | Unidades, productos, sectores, herramientas y FAQs en un solo lugar; páginas generadas por paginación → consistencia y mantenimiento |
| Un único CSS `css/cspm.css` con tokens | Reemplaza 14 hojas; 1 request |
| Formulario → función Vercel `api/contact.js` + Resend vía `fetch` | Sin dependencias; credenciales en variables de entorno; si no está configurado, responde 503 y el usuario ve un error real con alternativa de correo prellenado |
| Español-Argentina únicamente | El toggle EN por JS no indexaba; se documenta propuesta `/en/` |
| Hoja de estilos y home anteriores archivadas en `legacy/` (excluido del build) | No se eliminan recursos originales |

## Fases
| Fase | Entregable | Estado |
|---|---|---|
| 1 Auditoría | `docs/AUDITORIA_CSPM.md` | ✔ |
| 2 Arquitectura de información / UX | `docs/ARQUITECTURA_WEB.md` | ✔ |
| 3 Sistema de diseño | `css/cspm.css`, `docs/DESIGN_SYSTEM.md`, `img/brand/` | ✔ |
| 4 Home | `index.njk` | ✔ |
| 5 Unidades de negocio | `/soluciones/*` (4) + productos `/servicios/*` (5) | ✔ |
| 6 Environmental BIM | `/environmental-bim/` con diagrama interactivo | ✔ |
| 7 Sectores | `/industrias/*` (12) | ✔ |
| 8 Herramientas | `/herramientas/*` (7) + `js/calc.js` testeado | ✔ |
| 9 Formularios | `/contacto/`, `api/contact.js`, `docs/FORMULARIOS.md` | ✔ |
| 10 SEO/AEO/GEO | metadatos, JSON-LD, sitemap, robots, `llms.txt`, `docs/SEO.md` | ✔ |
| 11 Pruebas | `npm test` (cálculos + auditoría del build) `docs/INFORME_PRUEBAS.md` | ✔ |
| 12 Documentación y despliegue | `README.md`, `docs/CONFIGURACIONES_PENDIENTES.md`, `docs/DECISIONES.md` | ✔ |

## Criterio de corte comercial
Cada página termina en un CTA específico con el servicio preseleccionado en el formulario (`/contacto/?servicio=...`). Ningún botón sin destino.

## Fuera de alcance (deliberadamente)
Plataforma ESG, base de factores de emisión, área de clientes, pagos, versión inglesa, cambios al flujo OAuth del CMS.
