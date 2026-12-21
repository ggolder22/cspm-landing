# SEO, AEO y GEO — CSPM

## Implementado
- **Dominio canónico** `https://www.cspm.com.ar` en canonical, Open Graph, sitemap y JSON-LD (antes se mezclaba con `cspm.com.ar`).
- `title` y `meta description` únicos por página (verificado por `scripts/check-site.js`, que falla ante duplicados).
- Open Graph + Twitter card con imagen propia `img/brand/og-cspm.png` (1200×630).
- URLs descriptivas en español: `/servicios/inventario-huella-de-carbono/`, `/industrias/mineria/`, etc. URLs del blog preservadas.
- `sitemap.xml` generado desde todas las páginas (43 URLs), corrigiendo el bug anterior que publicaba `/blog/{slug}/` inexistentes. `robots.txt` bloquea `/admin/` y `/api/`.
- Breadcrumbs visibles + `BreadcrumbList`.
- Datos estructurados (`lib/schema.js`), todos coincidentes con contenido visible:
  - `ProfessionalService` (organización) en todas las páginas, con área servida San Juan / Argentina, contacto real e Instagram.
  - `Person` con matrícula profesional (solo la que consta en el brief).
  - `Service` en unidades, productos y Environmental BIM; `OfferCatalog` con los servicios listados.
  - `FAQPage` solo en `/preguntas-frecuentes/` (no se duplica en la home).
  - `BlogPosting` con autor y editor; `WebApplication` en herramientas (aclarando que son ilustrativas).
- HTML semántico, un `h1` por página, `lang="es-AR"`.
- **Autoría y fechas**: autor en artículos, fecha de actualización en FAQ y privacidad, perfil profesional en `/nosotros/`.
- **AEO/GEO**: respuestas directas en FAQ y glosario; sección "qué no es CSPM" explícita; `llms.txt` con resumen factual, aclaraciones y mapa de servicios para motores de respuesta.
- **Referencias metodológicas verificables** con enlace a la fuente oficial (`/recursos/`).
- Enlazado interno sistemático unidad ↔ producto ↔ sector ↔ herramienta.
- Core Web Vitals: HTML 5–10 KB gzip, 1 CSS (7,8 KB gzip), JS ≤ 4 KB gzip por archivo y solo donde se usa, `defer`, sin imágenes pesadas, 2 familias tipográficas con `display=swap`.

## Palabras clave objetivo y página asignada
Sin datos de volumen: Search Console no estaba accesible en esta sesión y no se asumieron volúmenes. Asignación por intención:

| Término | Página |
|---|---|
| ingeniería ambiental San Juan / Argentina | `/` |
| consultoría ambiental San Juan | `/soluciones/consulting/` |
| huella de carbono San Juan, inventario de gases de efecto invernadero | `/soluciones/carbon-water/`, `/servicios/inventario-huella-de-carbono/` |
| huella hídrica San Juan | `/soluciones/carbon-water/`, `/industrias/agroindustria/`, `/industrias/bodegas/` |
| gestión ambiental minera, consultoría ambiental para minería | `/industrias/mineria/`, `/industrias/proveedores-mineros/` |
| gestión integral de residuos, economía circular industrial | `/soluciones/circular/` |
| ingeniería ambiental de obras, carbono incorporado en la construcción | `/servicios/optimizacion-ambiental-de-obras/`, `/industrias/construccion/` |
| BIM ambiental | `/environmental-bim/` |
| eficiencia energética industrial | `/soluciones/engineering/`, `/herramientas/simulador-eficiencia-energetica/` |

## Pendiente (requiere acción del titular)
1. Reconectar Search Console y enviar `https://www.cspm.com.ar/sitemap.xml`; medir consultas reales a 28 días y ajustar titles.
2. Crear y verificar **Perfil de Empresa de Google** (SEO local San Juan). No se agregó dirección física porque no consta en el repositorio.
3. Configurar en Vercel la redirección `cspm.com.ar → www.cspm.com.ar` (dominio primario).
4. Publicar 1 artículo técnico por mes, priorizando: huella de carbono para proveedores mineros, carbono incorporado en campamentos, huella hídrica en bodegas.
5. Sumar casos reales con autorización (es lo que más mejoraría E-E-A-T).
6. Revisar con criterio GHG Protocol el artículo "por qué el LCA tradicional miente" (suma emisiones evitadas al ciclo de vida) antes de usarlo como pieza comercial ante clientes mineros.

## IndexNow (Bing y otros buscadores)
- IndexNow avisa a Bing, Yandex, Seznam y Naver qué URLs se publicaron o cambiaron, sin esperar a que las rastreen. Bing alimenta la búsqueda de ChatGPT y de Copilot.
- La clave pública está en `_data/site.js` (`indexNowKey`) y se publica en `https://www.cspm.com.ar/<clave>.txt` (plantilla `paginas/indexnow-key.njk`). No es un secreto.
- **Después de cada publicación con cambios de contenido**, ejecutar:
  - `npm run indexnow` para enviar todas las URLs del sitemap publicado;
  - `npm run indexnow -- https://www.cspm.com.ar/blog/posts/<artículo>/` para enviar solo algunas.
- Una respuesta 200 o 202 significa recibido. No garantiza la indexación inmediata.
- **Bing Webmaster Tools** (métricas e informes) requiere que el titular inicie sesión con su cuenta Microsoft en https://www.bing.com/webmasters. La forma más simple es "Importar desde Google Search Console". También se puede verificar con la meta etiqueta `msvalidate.01`, que hay que agregar en `_includes/layouts/base.njk`.
