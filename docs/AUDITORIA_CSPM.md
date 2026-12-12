# AUDITORÍA CSPM — www.cspm.com.ar

Fecha: 2026-12-12 · Rama de trabajo: `redesign/cspm-environmental-engineering` · Estado de partida: `main` @ `d0d9739` (árbol limpio).

---

## 1. Resumen ejecutivo

El sitio actual es una **landing de una sola página** bien construida en lo visual, pero comercialmente estrecha: comunica un único negocio (segunda vida de activos fotovoltaicos) con un lenguaje de "certificación" y métricas cuantitativas que **no están respaldadas públicamente** y que podrían generar riesgo reputacional o legal frente a clientes industriales y mineros. No tiene formulario, ni páginas por servicio, ni páginas por sector, ni herramientas; el único canal de conversión es un `mailto:`.

Prioridades (de mayor a menor):

| # | Problema | Impacto | Prioridad |
|---|----------|---------|-----------|
| 1 | Posicionamiento limitado a economía circular FV; no refleja la oferta de ingeniería ambiental | Pérdida de oportunidades consultoría/huella/obras | **Crítica** |
| 2 | Afirmaciones sin respaldo verificable (94 % recuperación, −1,5 t CO₂/t, "certificamos", "retiro autorizado RAEE", "miles de unidades", "somos un equipo de ingenieros") | Riesgo reputacional/legal, pérdida de confianza B2B | **Crítica** |
| 3 | Sin formulario B2B ni calificación de leads; solo `mailto:` | Baja conversión, leads sin contexto | **Alta** |
| 4 | SEO: una sola URL indexable de servicios, sitemap con URLs de blog **incorrectas**, canonical inconsistente (www vs. sin www), sin Open Graph en home, sin datos estructurados de organización, sin favicon, sin robots.txt | Indexación pobre | **Alta** |
| 5 | Traducción EN por JavaScript (`innerHTML`) — el contenido inglés no es indexable y no hay `hreflang` | Nulo valor SEO, deuda de mantenimiento | Media |
| 6 | Accesibilidad: menú inexistente en móvil (`display:none` sin alternativa), contenido oculto hasta animar (`opacity:0`), emojis como iconos, contraste bajo en textos `rgba(...,.35)` | Usuarios móviles sin navegación; WCAG | **Alta** |
| 7 | Inconsistencia de marca: la imagen de blog usa "Carbon Stock Performance Methodology", el correo `ggoldercspm@gmail.com` y `cspm-landing.vercel.app` | Confusión de marca | Media |

---

## 2. Auditoría técnica

### 2.1 Framework y arquitectura
- **Generador estático Eleventy 3.1.x** (`.eleventy.js`), plantillas Nunjucks, salida en `_site/`.
- `index.html` estático (no plantilla) de 518 líneas con todo el contenido de la home.
- Blog en Markdown (`blog/posts/*.md`) con layout `_includes/layouts/post.njk`.
- **Decap CMS** en `/admin/` con backend GitHub y **OAuth propio** vía función serverless `api/auth.js` (Vercel) + relay `admin/auth-success.html` con `BroadcastChannel`. Funciona y **debe conservarse**.
- Sin TypeScript, sin bundler, sin framework JS. Cero dependencias de runtime; una devDependency (`@11ty/eleventy`).

### 2.2 Estructura de archivos
```
.eleventy.js  vercel.json  package.json  sitemap.njk
index.html                       ← home completa (estática)
css/ 14 hojas por sección        ← sin sistema común salvo base.css
js/main.js  js/i18n.js           ← reveal/scroll + traducción ES/EN
blog/index.njk  blog/posts/*.md
_includes/layouts/post.njk  nav-blog.njk  footer-blog.njk
admin/ (Decap)  api/auth.js (OAuth)
img/blog/cspm_linkedin_cover-2-.png  ← única imagen del repo
```

### 2.3 Dependencias
- `@11ty/eleventy ^3.1.5` (dev). `npm install` reporta vulnerabilidades en dependencias transitivas de desarrollo; no afectan el sitio publicado (estático).
- Externas en runtime: Google Fonts (3 familias), `unpkg.com/decap-cms@^3` (solo en `/admin/`).

### 2.4 Estilos, tokens y paleta actual
Variables CSS en `css/base.css`:

| Token | HEX | Uso |
|-------|-----|-----|
| `--bosque` | `#2D4A27` | Primario, botones, logo |
| `--oliva` | `#4A6741` | Acento, hover |
| `--salvia` | `#7A9171` | Etiquetas, acentos suaves |
| `--beige` | `#E8E4D0` | Texto sobre oscuro |
| `--arena` | `#C4B99A` | Neutro cálido |
| `--blanco` | `#F7F5EE` | Fondo principal |
| `--oscuro` | `#1A2718` | Fondos oscuros, títulos |
| `--text` | `#2D3A2B` | Texto |
| `--muted` | `#6B7A69` | Texto secundario |
| footer | `#111a10` | Pie |

Diagnóstico: paleta coherente y propia, pero **100 % verde**: refuerza la lectura "ecológica genérica" que el nuevo posicionamiento quiere evitar.

### 2.5 Tipografías
- Playfair Display (serif editorial, títulos en itálica), DM Sans (texto), DM Mono (etiquetas técnicas).
- Tres familias y 9 variantes desde Google Fonts: peso innecesario para LCP.

### 2.6 Logo
- **No existe archivo de logo.** El isotipo es un SVG inline (flecha circular + hoja) repetido en nav, footer y hero; el logotipo es la palabra "CSPM" en DM Mono.
- No hay favicon ni variantes (monocromo, negativo).
- Acción: extraer el SVG a `img/brand/` sin modificar su geometría y generar favicon.

### 2.7 Fotografías, videos e imágenes
- **No hay fotografías ni videos de proyectos en el repositorio.** La única imagen es una placa de LinkedIn (1920×1080) del blog.
- La home usa emojis (☀️🔋💡♻️) como iconografía.
- Implicancia: el pedido "preservar fotografías de proyectos reales" no puede cumplirse con lo que hay en el repo. Se deja preparado el espacio y se registra como pendiente (ver §6).

### 2.8 Animaciones
- Órbita giratoria en hero (`spin`), nodos flotantes, `reveal` por IntersectionObserver.
- Problemas: elementos con `opacity:0` hasta que el JS los revela (si falla JS, contenido invisible); no se respeta `prefers-reduced-motion`.

### 2.9 Navegación
- Anclas internas (`#nosotros`, `#proceso`…). En móvil (`<640px`) **el menú desaparece sin alternativa**.
- El blog tiene otro menú distinto (`nav-blog.njk`). Inconsistencia.

### 2.10 Integraciones y servicios externos
- Decap CMS + GitHub OAuth (`OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET` en Vercel).
- Google Search Console (meta de verificación). `.eleventy.js` copia `google6fc124116cb938b2.html`, **archivo que no existe** (inofensivo, pero es basura de config).
- No hay analítica.

### 2.11 Formularios de contacto
- **No existen.** Solo `mailto:ggolder@cspm.com.ar`, `tel:+5491135631737` e Instagram `@cspm_group`.

### 2.12 Vercel
- `vercel.json`: build `npm run build`, salida `_site`, cabeceras de caché y `X-Content-Type-Options`.
- Falta: `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy`, `Strict-Transport-Security` (Vercel ya fuerza HTTPS), redirección explícita entre `cspm.com.ar` y `www`.
- `js/` con `no-cache`: correcto mientras no haya hash en nombres.

### 2.13 SEO (estado)
- Home: `<title>` correcto pero sin `meta description`, sin Open Graph, sin canonical, sin JSON-LD.
- **Bug**: `sitemap.njk` publica `/blog/{slug}/` pero las URLs reales son `/blog/posts/{slug}/` → el sitemap envía 404 a Google.
- **Bug**: canonical del blog usa `https://cspm.com.ar/...` mientras sitemap y verificación usan `www`. Señal duplicada.
- JSON-LD del post sin escape: un título con comillas rompería el JSON.
- Contenido EN solo por JS, no indexable.
- Sin `robots.txt`.
- **No hay datos de Search Console accesibles en esta sesión** (conector local sin credencial): no se asumen volúmenes ni posiciones.

### 2.14 Rendimiento
- Sitio liviano (HTML+CSS ≈ 100 KB sin fuentes). Riesgos: 3 familias de Google Fonts bloqueando render; 14 hojas CSS separadas (14 requests); animación infinita de la órbita.
- Imagen PNG de 117 KB sin `width/height` (CLS).

### 2.15 Accesibilidad
- Sin menú móvil (fallo crítico de operabilidad).
- Contrastes insuficientes: `rgba(232,228,208,.35)` sobre `#111a10` ≈ 2,6:1.
- Sin `skip-link`, sin estados `:focus-visible` definidos, emojis leídos por lectores de pantalla.
- Botones de idioma sin `aria-pressed`.
- Contenido oculto por defecto hasta animar.

### 2.16 Seguridad
- `api/auth.js`: `state` OAuth generado pero **no validado** al volver (CSRF de OAuth, riesgo bajo en este contexto pero mejorable); devuelve `detail` del error de GitHub al cliente; el token viaja en el fragmento de URL (no llega al servidor, aceptable).
- Admin carga `decap-cms@^3` desde unpkg sin SRI.
- Recomendación: no modificar el flujo OAuth en este rediseño (fuera de alcance y funciona); documentado como mejora.

### 2.17 Funcionalidades a conservar
- Blog + Decap CMS + OAuth (rutas `/admin/`, `/api/auth`, `/blog/posts/*`).
- Verificación de Search Console.
- Canales de contacto reales: correo, teléfono, Instagram.
- Antecedentes de economía circular FV: historia 2020–2026, metodología de 9 etapas, clasificación A/B/C, registro DNDA, Manual Técnico v1.0.

---

## 3. Auditoría de contenido y comercial

### 3.1 Propuesta de valor actual
"Damos segunda vida a la tecnología solar". Clara y diferenciada, pero **nicho**: el mercado de paneles retirados en San Juan es incipiente y no paga honorarios de consultoría recurrentes.

### 3.2 Posicionamiento
Startup de economía circular. No aparece la ingeniería electromecánica, la consultoría ambiental, la huella de carbono/hídrica ni la experiencia industrial del fundador, que son los activos que hoy pueden facturarse sin infraestructura.

### 3.3 Público objetivo
Instaladores, parques solares, distribuidores, minería. Falta: industria, construcción, agroindustria/bodegas, proveedores mineros, sector público.

### 3.4 Claridad comercial y conversión
- No hay productos con alcance y entregables: el visitante no sabe **qué comprar**.
- Un único CTA genérico ("Escribinos").
- No hay calificación de lead (empresa, sector, necesidad).

### 3.5 Afirmaciones que requieren respaldo o reformulación
| Afirmación actual | Riesgo | Decisión en el rediseño |
|---|---|---|
| "94 % tasa de recuperación" (hero, impacto, minería) | Métrica sin fuente pública, base muestral no informada | **Retirada** de la web. Pendiente de confirmación con datos (ver CONFIGURACIONES_PENDIENTES) |
| "−1,5 t CO₂ eq evitado por tonelada" | Sin metodología ni fuente | **Retirada** |
| "+10 años de vida útil adicional promedio" | Promedio sin base | Reformulado como rango técnico de la literatura, no como resultado CSPM |
| "certifica / certificado CSPM / certificación válida para auditorías ESG" | CSPM no es organismo certificador acreditado | Reformulado a **"clasificación técnica documentada"** y **"ficha técnica CSPM"** |
| "Retiro autorizado bajo normativa RAEE" | Implica habilitación como operador/transportista | **Retirado**. Se habla de coordinación con transportistas y operadores habilitados |
| "Somos un equipo de ingenieros, técnicos y especialistas" | Simula estructura | Reformulado: dirección técnica del Ing. Golder + red profesional de incorporación por proyecto |
| "miles de unidades procesadas" vs. "cientos de módulos" | Contradicción interna | Se conserva la formulación prudente ("lotes procesados") |
| "Reducción de Scope 2 documentada" con paneles de segunda vida | Simplificación (Scope 2 depende del método location/market-based) | Reformulado como "reducción potencial, a cuantificar con inventario" |
| Placa de LinkedIn: "Carbon Stock Performance Methodology", "factor 11×" | Otro significado de la sigla; contabilizar emisiones evitadas como "valor climático" sumado al LCA mezcla inventario y emisiones evitadas (GHG Protocol pide reportarlas por separado) | El artículo se conserva (es opinión firmada). **Recomendación**: revisar el factor 11× antes de usarlo comercialmente con clientes que reportan bajo GHG Protocol |

### 3.6 Fortalezas
- Historia de origen auténtica y verificable (registro DNDA).
- Metodología técnica detallada (9 etapas, umbrales Voc/Isc/FF/aislamiento) que demuestra rigor.
- Identidad visual propia y cuidada.
- Blog con contenido de autor.

### 3.7 Debilidades
- Una sola línea de negocio visible.
- Ninguna oferta empaquetada ni CTA específico.
- Credenciales del fundador ausentes (matrícula, experiencia industrial).
- Tono a veces publicitario ("el estándar de referencia en Argentina y América Latina") sin pruebas.

---

## 4. Cuestionamientos al brief (no complacientes)

1. **Doce páginas de sector desde el día uno es contenido delgado.** Con un solo profesional y sin casos, 12 páginas casi iguales pueden ser leídas por Google como contenido repetitivo. Se implementan con problemas/servicios específicos por sector, pero se recomienda **priorizar 4** (minería, proveedores mineros, construcción, industria) en la promoción y enriquecer el resto a medida que haya experiencia real.
2. **Siete simuladores sin factores de emisión validados** pueden dar una falsa sensación de precisión. Se implementan como **calculadoras de escenarios aritméticos**: el usuario ingresa sus propios factores y fuente; ninguna herramienta trae factores precargados. Valor comercial real: capturar el lead con contexto, no "calcular la huella".
3. **"Environmental BIM"** en inglés para un mercado sanjuanino: se mantiene como nombre de servicio (diferenciador ante grandes proyectos mineros con equipos internacionales), pero el contenido explica en castellano "BIM ambiental" para SEO local.
4. **Cuatro unidades de negocio + 5 productos para una estructura unipersonal**: la web no debe aparentar una consultora de 50 personas. Se explicita "dirección técnica + red de especialistas por proyecto". Es una fortaleza (costo, cercanía), no algo a esconder.
5. **Bilingüismo**: se recomienda **no** mantener el toggle EN por JavaScript. Se elimina de la nueva web (español-Argentina) y se propone una versión `/en/` real solo para Environmental BIM y Carbon & Water cuando haya demanda internacional concreta.
6. **"Descargar dossier corporativo"**: no existe archivo → el CTA no se publica.
7. **Precios**: no se publican, pero se recomienda definir al menos un "desde" para el Diagnóstico 360° cuando se valide: reduce consultas no calificadas.

---

## 5. Recomendaciones priorizadas

**Críticas (implementadas en este rediseño)**
- Reposicionar como Ingeniería Ambiental e Industrial con 4 unidades + 5 productos.
- Retirar/reformular afirmaciones sin respaldo (§3.5).
- Formulario B2B con backend serverless y fallback honesto.
- Menú móvil accesible.
- Corregir sitemap, canonical único `https://www.cspm.com.ar`, robots.txt, JSON-LD válido.

**Altas (implementadas)**
- Sistema de diseño centralizado en un solo CSS con tokens.
- Páginas por unidad, producto, sector y herramienta, con breadcrumbs y enlazado interno.
- Credenciales del fundador visibles (autoría técnica, E-E-A-T).
- Herramientas de escenarios con supuestos explícitos.

**Medias (pendientes, documentadas)**
- Fotografías reales de trabajos y del profesional.
- Analítica respetuosa de la privacidad (p. ej. Vercel Web Analytics o Plausible).
- Revisión del flujo OAuth (`state`), SRI en admin.
- Versión `/en/` real.
- Dossier corporativo PDF.

---

## 6. Datos que no existen en el repositorio y no se inventaron
- Fotografías de proyectos, equipos o del profesional.
- Archivo de logo vectorial oficial (se usa el SVG inline existente).
- Número de WhatsApp distinto del teléfono (no se creó enlace `wa.me`).
- Clientes, casos o testimonios.
- Matrícula de consultor ambiental de San Juan (se menciona la condición, no un número).
