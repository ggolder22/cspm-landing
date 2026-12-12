# FORMULARIOS — Contacto B2B

## Flujo
1. `/contacto/` y la home incluyen `partials/contact-form.njk`.
2. `js/contact.js` valida en el navegador con `js/contact-validate.js` (el mismo módulo valida en el servidor).
3. Envío `POST /api/contact` (JSON) → `api/contact.js` (función serverless de Vercel).
4. La función envía un correo mediante la API HTTP de **Resend** (`fetch`, sin dependencias) a `ggolder@cspm.com.ar` con `reply_to` = correo del cliente.

## Campos
Nombre, empresa, cargo, correo, teléfono (opcional), sector (12 + otro), servicio de interés (5 productos, 4 unidades, Environmental BIM, "todavía no lo sé"), descripción (20–4000 caracteres), consentimiento (obligatorio, enlaza a `/privacidad/`).

Precarga por URL: `?servicio=<slug>&sector=<slug>&mensaje=<texto>` (las herramientas usan `mensaje` para enviar un resumen del escenario; el usuario lo ve y decide).

## Variables de entorno (Vercel → Settings → Environment Variables)
| Variable | Obligatoria | Ejemplo |
|---|---|---|
| `RESEND_API_KEY` | Sí | `re_…` |
| `CONTACT_FROM_EMAIL` | Sí | `CSPM Web <web@cspm.com.ar>` (dominio verificado en Resend) |
| `CONTACT_TO_EMAIL` | No | por defecto `ggolder@cspm.com.ar` |
| `ALLOWED_ORIGINS` | No | por defecto `https://www.cspm.com.ar,https://cspm.com.ar` |

Para verificar el dominio en Resend hay que agregar registros DNS (SPF/DKIM) en el proveedor de DNS de `cspm.com.ar`. **Pendiente.**

## Comportamiento sin configuración
Si faltan `RESEND_API_KEY` o `CONTACT_FROM_EMAIL`, la función responde **503 `not_configured`** y el usuario ve: "El envío automático no está disponible… Tu consulta **no** fue enviada", con un enlace `mailto:` que contiene sus datos ya cargados. **Nunca se muestra un éxito simulado.**

## Respuestas de la API
| Código | Significado |
|---|---|
| 200 `{ok:true}` | Enviado (o descartado silenciosamente por spam) |
| 403 | Origen no permitido (previews `*.vercel.app` se permiten fuera de producción) |
| 405 / 415 / 400 / 413 | Método, tipo de contenido, JSON inválido, cuerpo > 20 KB |
| 422 | Validación; incluye `errors` por campo |
| 429 | Más de 5 envíos en 10 min desde la misma IP (por instancia) |
| 502 | Error del proveedor de correo |
| 503 | Falta configuración |

## Antispam
Campo trampa oculto (`website`), tiempo mínimo de 3 s entre carga y envío, límite por IP en memoria (best-effort: cada instancia serverless tiene su propia memoria; si llega spam real, agregar Cloudflare Turnstile o Vercel Firewall), validación estricta y escape HTML del contenido del correo.

## Datos personales
No se guardan en base de datos: solo viajan al correo. Política en `/privacidad/` (Ley 25.326). Sin cookies ni analítica.

## Alternativas si no se quiere usar Resend
Cualquier API HTTP de correo transaccional (Postmark, SendGrid, Brevo) cambiando el bloque `fetch` de `api/contact.js`. Evitar servicios de formularios de terceros que almacenen los datos fuera de control.
