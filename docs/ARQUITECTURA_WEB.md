# ARQUITECTURA WEB — CSPM

## Mapa del sitio
```
/                                   Inicio
/nosotros/                          Propósito, misión, visión, valores, credenciales, modelo de equipo
/soluciones/                        Índice de unidades de negocio
  /soluciones/consulting/           CSPM Consulting
  /soluciones/carbon-water/         CSPM Carbon & Water
  /soluciones/circular/             CSPM Circular
  /soluciones/engineering/          CSPM Engineering
/servicios/                         Servicios prioritarios (productos)
  /servicios/diagnostico-ambiental-360/
  /servicios/inventario-huella-de-carbono/
  /servicios/departamento-ambiental-externo/
  /servicios/piloto-environmental-bim/
  /servicios/optimizacion-ambiental-de-obras/
/environmental-bim/                 Servicio estratégico + metodología interactiva
/industrias/                        Índice de sectores
  /industrias/{sector}/             12 sectores
/proyectos/                         Antecedentes reales (economía circular FV 2020–2026)
/herramientas/                      Índice de herramientas
  /herramientas/{herramienta}/      7 herramientas de escenarios
/recursos/                          Hub: artículos, referencias metodológicas, glosario
/blog/                              Listado de artículos (URL preservada)
  /blog/posts/{slug}/               Artículos (URLs preservadas)
/preguntas-frecuentes/
/contacto/                          Formulario B2B
/privacidad/                        Política de privacidad (Ley 25.326)
/404.html
/sitemap.xml  /robots.txt  /llms.txt
/admin/  /api/auth  /api/contact
```

## Navegación principal
Inicio · Nosotros · Soluciones ▾ (Consulting, Carbon & Water, Circular, Engineering, Servicios prioritarios) · Environmental BIM · Industrias · Proyectos · Herramientas · Recursos · **Solicitar reunión** (CTA → /contacto/)

"Contacto" se convierte en el botón destacado del menú para maximizar conversión; en móvil, menú desplegable accesible (botón con `aria-expanded`).

## Fuentes de contenido
| Archivo | Contenido |
|---|---|
| `_data/site.js` | URL, contacto real, persona, fecha de actualización |
| `_data/units.js` | 4 unidades: servicios, problemas, referencias, productos relacionados |
| `_data/products.js` | 5 productos: problema, alcance, entregables, beneficios, información necesaria, proceso, CTA |
| `_data/sectors.js` | 12 sectores: problemas, soluciones, beneficios, servicios, CTA |
| `_data/tools.js` | 7 herramientas: metadatos |
| `_data/faqs.js` | Preguntas frecuentes (visibles y en JSON-LD) |
| `_data/bim.js` | Pilares, 11 pasos, aplicaciones, beneficios |
| `blog/posts/*.md` | Artículos (Decap CMS) |

## Plantillas
```
paginas/*.njk                  páginas sueltas; la URL sale del permalink de cada archivo, no de la carpeta
_includes/layouts/base.njk     <head> SEO, header, footer, scripts
_includes/layouts/page.njk     base + hero de página + breadcrumbs
_includes/layouts/post.njk     artículo (sobre base)
_includes/partials/*.njk       header, footer, breadcrumbs, cta, contact-form, cards, logo, schema
```

## Enlazado interno
- Unidad → sus productos, sectores donde aplica, herramientas relacionadas.
- Producto → unidad madre, sectores, CTA preseleccionado.
- Sector → servicios relacionados (unidades y productos) + CTA con sector preseleccionado.
- Herramienta → servicio profesional que la reemplaza con datos reales.
- Formulario lee `?servicio=` y `?sector=` para precargar selección.

## Rutas preservadas
`/blog/`, `/blog/posts/*`, `/admin/`, `/api/auth`. Anclas antiguas de la home (`#proceso`, `#mineria`, etc.) dejan de existir: no generan 404 (son fragmentos).
