# DESIGN SYSTEM — CSPM

Archivo único: `css/cspm.css`. Sin frameworks. Mobile first.

## Principio
Conservar la identidad (isotipo, verdes institucionales, DM Sans/DM Mono) y moverla hacia una estética **industrial-técnica**: neutros grafito y acero como base, el verde de marca como color de acción y acento, y acentos funcionales (ocre, agua) solo para datos y pilares. El verde deja de ser fondo dominante.

## Color

### Marca (heredados, sin cambios)
| Token | HEX | Uso |
|---|---|---|
| `--bosque` | `#2D4A27` | Botón primario, enlaces, acentos de marca |
| `--oliva` | `#4A6741` | Hover, unidad Circular |
| `--salvia` | `#7A9171` | Isotipo sobre oscuro, decorativo (no texto sobre claro) |
| `--beige` | `#E8E4D0` | Botón claro sobre oscuro |
| `--arena` | `#C4B99A` | Detalles cálidos |
| `--papel` | `#F7F5EE` | Fondo principal (ex `--blanco`) |
| `--oscuro` | `#1A2718` | Reservado |

### Neutros industriales (nuevos)
`--ink #121714` (texto de títulos, pie) · `--grafito #1E2621` (hero y secciones oscuras) · `--acero-700 #3B4540` · `--acero-600 #4F5A55` (texto secundario, 7:1 sobre blanco) · `--acero-500 #616C67` · `--acero-300 #A8B0AB` · `--acero-200 #CDD3CF` (bordes) · `--acero-100 #E4E7E3`.

### Funcionales
`--ocre #8C6A2B` (datos y códigos sobre claro, AA) · `--ocre-claro #D9B56B` (sobre oscuro) · `--agua #2B6377` · `--alerta #9A3B26` · foco `#1B6FD1`.

Asignación por unidad (borde superior de tarjetas): Consulting = bosque, Carbon & Water = agua, Circular = oliva, Engineering = ocre.

## Tipografía
- **DM Sans** 400/500/600/700: texto y títulos (títulos 700, tracking negativo).
- **DM Mono** 400/500: etiquetas (`.eyebrow`, `.card__code`), datos, fórmulas, logotipo.
- Playfair Display se retiró (decisión: más técnico, una familia menos para el rendimiento).
- Escala fluida: `--fs-xs … --fs-3xl` con `clamp()`.

## Espaciado y forma
Escala `--sp-1 … --sp-9` (4 → 96 px). Radios 4/8/14 px. Sombras `--shadow-1/2`. Contenedor 1200 px, estrecho 780 px. Header 68 px.

## Componentes
| Clase | Uso |
|---|---|
| `.btn--primary / --secondary / --light / --ghost-light / --sm` | Botones (mín. 48 px de alto) |
| `.card`, `.card--link` + `.stretched`, `.card--dark`, `.unit-card`, `.pillar--*` | Tarjetas; toda la tarjeta es clicable con un único enlace accesible |
| `.eyebrow`, `.lead`, `.section-head` | Encabezados de sección |
| `.hero`, `.page-hero` | Cabeceras con retícula técnica sutil |
| `.check-list`, `.dash-list`, `.num-list`, `.chips` | Listas |
| `.steps`, `.flow` | Procesos y diagrama interactivo (`<details>` nativo, sin JS) |
| `.callout`, `--info`, `--dark` | Avisos y aclaraciones (limitaciones, alcance) |
| `.table-wrap` + `table` | Tablas con desplazamiento horizontal |
| `.facts` | Credenciales |
| `.form`, `.field`, `.form-status` | Formularios con error por campo y región `aria-live` |
| `.tool`, `.tool--wide`, `.kpi`, `.bar`, `.formula`, `.q-group` | Herramientas |
| `.cta-band` | Llamada a la acción de cierre |
| `.breadcrumbs` | Migas de pan |

Componentes Nunjucks: `layouts/base|page|post|tool.njk`, `partials/logo|icons|breadcrumbs|cta-band|contact-form|tool-table.njk`.

## Iconografía
SVG de trazo 1,8 px en `partials/icons.njk` (sin emojis). `aria-hidden` siempre.

## Logo
`partials/logo.njk` (inline, variantes claro/oscuro) y `img/brand/`: `cspm-isotipo.svg`, `cspm-logo.svg` (isotipo + texto), `favicon.svg`, `og-cspm.png` (1200×630, generado desde `og-cspm.svg`). La geometría del isotipo es la original; la variante oscura recolorea con la paleta existente.

## Estados interactivos
`:hover` en botones/tarjetas; `:focus-visible` con contorno azul de 3 px; `aria-current` en navegación; `aria-invalid` en campos; `prefers-reduced-motion` respetado; estilos de impresión.

## Accesibilidad (objetivo WCAG 2.2 AA)
Skip-link, un `h1` por página, landmarks, menú móvil con `aria-expanded`, submenús operables por teclado y Escape, objetivos táctiles ≥ 40 px, contraste de texto ≥ 4,5:1 en los pares usados.

## Movimiento (diciembre 2026)
- **Menú flotante**: al bajar más de 24 px, el encabezado se convierte en una píldora translúcida (`.site-header.is-floating`). Se oculta al seguir bajando después de 480 px y vuelve al subir o al recibir foco (`.is-hidden`). Nunca se oculta con un menú o submenú abierto.
- **Barra de progreso** de lectura (`.scroll-progress`) en el borde superior.
- **Menú móvil**: aparece con un fundido y desplazamiento, sus ítems entran escalonados y el ícono de hamburguesa se transforma en una ×.
- **Encabezados**: fondo con luces que se mueven lentamente (`cspm-drift`, 24 s) y entrada escalonada de título, bajada y botones al cargar.
- **Aparición al hacer scroll**: `site.js` agrega `.reveal` solo a los bloques que están por debajo de la pantalla al cargar, para que nada parpadee. Sin JavaScript todo queda visible.
- **Microinteracciones**: las tarjetas enlazadas se elevan, las flechas de botones y enlaces se desplazan y los íconos de tarjeta giran levemente.
- **Accesibilidad**: con `prefers-reduced-motion: reduce` no se aplican las apariciones al hacer scroll, los números del medidor no se animan y las animaciones CSS duran 0,01 ms y se reproducen una sola vez.
- **Medidor de huella digital** (`.fp`): panel flotante fijo en el borde derecho, centrado en la altura de la pantalla y visible en todas las páginas. Entra deslizándose desde la derecha. Muestra "En vivo", CO₂e y agua apilados; al tocarlo se abre un panel de detalle a su izquierda. Mientras los números suben, brillan y una línea recorre su borde. En el celular se reduce a 66 px de ancho. Se oculta al imprimir. Ver `docs/DECISIONES.md`.
