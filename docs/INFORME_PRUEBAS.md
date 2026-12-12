# INFORME DE PRUEBAS — 2026-12-12

Comando: `npm test` (= pruebas unitarias + build + auditoría del sitio generado).

## 1. Pruebas unitarias (`node:test`, sin dependencias) — 22/22 OK
**`tests/calc.test.js`** (11): conversión numérica; combinación secuencial de reducciones (30 % + 20 % = 44 %); carbono (línea base, escenario, alcances, factor obligatorio, aviso de fuente duplicada y de fuente de factor faltante, porcentajes fuera de rango); agua (eficiencia antes que reúso); energía (ahorro, $, retorno, emisiones opcionales); materiales (fracciones excluyentes); comparador; autodiagnóstico; oportunidades.

**`tests/contact.test.js`** (11): validación completa e inválida; detección de spam; API: 405, 403 origen ajeno, 400 JSON inválido, 422 validación, spam aceptado sin enviar, **503 sin configuración**, envío a Resend con `reply_to` y sin HTML inyectado, 502 ante error del proveedor.

## 2. Build
Eleventy 3.1.5: 47 archivos generados, sin errores ni advertencias.

## 3. Auditoría del build (`scripts/check-site.js`) — sin errores
44 páginas HTML. Verifica: `title`, `description` y canonical presentes y únicos; `og:image`; un `h1`; `lang`; skip-link; JSON-LD parseable; `alt` en imágenes; enlaces internos y anclas existentes; ningún enlace vacío; sitemap con URLs reales (43) y sin 404; `robots.txt`; ausencia de afirmaciones vetadas (94 %, "certificamos", "retiro autorizado", nombres de empresas mineras de la estrategia interna, WhatsApp, testimonios).

Avisos no bloqueantes: las descripciones de los 2 artículos del blog superan 200 caracteres (las escribe el CMS).

## 4. Prueba en navegador real (Chrome headless, servidor local con `/api/contact`)
| Caso | Resultado |
|---|---|
| Simulador de carbono: 10 000 kWh × 0,4 con medidas 30 % y 20 % | 4,00 → 2,24 t CO₂e (44,0 %) ✔ |
| Agregar fila | 3 → 4 filas ✔ |
| Materiales con reúso 70 % + reciclaje 40 % | Muestra el error de fracciones excluyentes ✔ |
| Autodiagnóstico con 3 respuestas | Nivel y prioridades por área ✔ |
| Evaluador con 2 situaciones | Servicios ordenados con enlaces ✔ |
| CTA de herramienta | Precarga servicio y resumen en `/contacto/` ✔ |
| Formulario vacío | 5 errores marcados con `aria-invalid` ✔ |
| Envío válido sin credenciales | "Tu consulta **no** fue enviada" + `mailto` prellenado ✔ |

## 5. Responsive (capturas)
Home a 1440 px y 390 px, Environmental BIM y simulador a 1280 px, simulador a 390 px. Se corrigieron: desborde de la tabla en móvil (`min-width: 0` en grillas), menú de escritorio que se partía en dos líneas, tabla de herramientas oculta parcialmente (herramientas tabulares a ancho completo + aviso de desplazamiento).

## 6. Rendimiento (peso transferido, gzip)
| Recurso | gzip |
|---|---|
| Home HTML | 9,8 KB |
| Environmental BIM HTML | 5,9 KB |
| `cspm.css` | 7,8 KB |
| `site.js` | 0,6 KB (en todas las páginas) |
| `calc.js` + `tools.js` | 7,9 KB (solo herramientas) |
| `contact*.js` | 3,0 KB (solo home y contacto) |

Sin imágenes en el camino crítico salvo SVG inline. Fuentes de Google con `display=swap`.

## 7. No ejecutado (y por qué)
- **Lighthouse / axe**: no instalados; no se agregaron dependencias. Recomendado en el preview de Vercel: `npx lighthouse <url-preview> --view` y la extensión axe DevTools.
- **Envío real de correo**: requiere `RESEND_API_KEY` y dominio verificado (pendiente).
- **OAuth del CMS**: no modificado; verificar en el preview que `/admin/` inicia sesión (la CSP excluye `/admin/` a propósito).
- Lectores de pantalla y Safari/iOS: pendiente de prueba manual.

## Ronda de animaciones y medidor de huella (diciembre 2026)
- Pruebas unitarias: 26/26 (se agregan 4 de `tests/footprint.test.js`: energía y CO₂e por GB, agua, linealidad y unidades).
- Build y auditoría: 45 páginas HTML, 44 URLs en el sitemap, sin errores.
- Chrome sin interfaz, manejado por el protocolo DevTools con desplazamiento real:
  - menú flotante, menú oculto al bajar, panel del medidor abierto, menú móvil animado;
  - acumulación entre páginas: 3 páginas, 297 KB, 45 mg CO₂e y 0,48 mL de agua;
  - ningún error de JavaScript en 8 páginas;
  - todas las apariciones al hacer scroll se completan.
- **Corrección**: las 5 herramientas con tabla desbordaban horizontalmente en el celular (1033 px en una pantalla de 390 px). El texto oculto "Acciones", posicionado de forma absoluta, se escapaba del contenedor con scroll. Se corrigió con `position: relative` en `.table-wrap`. La prueba anterior, hecha con un iframe, no lo había detectado.
