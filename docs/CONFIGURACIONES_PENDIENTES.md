# CONFIGURACIONES PENDIENTES

Ordenadas por impacto comercial.

| # | Pendiente | Quién | Bloquea |
|---|---|---|---|
| 1 | Crear cuenta Resend, verificar dominio `cspm.com.ar` (DNS SPF/DKIM) y cargar `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` en Vercel | Titular | El formulario: hoy responde "no enviado" + mailto |
| 2 | Revisar y aprobar los textos (especialmente credenciales, alcance de servicios y "lo que CSPM no es") | Titular | Publicación |
| 3 | Aprobar el despliegue: merge de `redesign/cspm-environmental-engineering` a `main` (Vercel publica `main` en producción) | Titular | Publicación |
| 4 | Verificar en el preview que `/admin/` (Decap CMS) sigue iniciando sesión | Titular | Edición del blog |
| 5 | Fotografías reales: trabajos de campo, lotes evaluados, el profesional. No hay ninguna en el repositorio | Titular | Credibilidad |
| 6 | Confirmar o descartar datos retirados del sitio anterior: "94 % de recuperación", "−1,5 t CO₂/t", "+10 años de vida útil", "más del 90 % recuperable en 2023". Si hay respaldo documental (cantidad de unidades, período, método), pueden volver con su base explícita | Titular | — |
| 7 | Search Console: reconectar, enviar sitemap, revisar consultas | Titular | Medición SEO |
| 8 | Perfil de Empresa de Google (San Juan) | Titular | SEO local |
| 9 | Dominio primario `www` con redirección desde `cspm.com.ar` en Vercel | Titular | Canonicalización |
| 10 | Dossier corporativo PDF (el CTA de descarga no se publicó porque no existe archivo) | Titular | — |
| 11 | Analítica respetuosa de la privacidad (Vercel Web Analytics o Plausible) y actualización de `/privacidad/` | Desarrollo | Medición de conversión |
| 12 | Unificar marca en redes: la placa de LinkedIn dice "Carbon Stock Performance Methodology", `cspm-landing.vercel.app` y un Gmail | Titular | Coherencia |
| 13 | Mejoras de seguridad del CMS: validar `state` en `api/auth.js`, fijar versión y SRI de Decap | Desarrollo | — |
| 14 | Versión en inglés `/en/` para Environmental BIM y Carbon & Water, si aparece demanda internacional | Desarrollo | — |

## Publicación en www.cspm.com.ar (21 de diciembre de 2026)
- El rediseño se publicó en producción: la rama `redesign/cspm-environmental-engineering` avanzó `main` sin commit de unión (commit 013976f).
- **Para volver al sitio anterior**: en Vercel → Deployments, promover `dpl_75gHvrwMHBck6Xm5LxvDnHoWWRkn` (commit 5435827: sitio anterior con el botón Portal clientes).
- **URLs viejas**: `/blog/<artículo>/`, que figuraban en el sitemap anterior y daban 404, redirigen con 308 a `/blog/posts/<artículo>/`. Los CSS y JS del diseño anterior ya no se publican; quedan en `legacy/`.
- **Duplicados dados de baja**:
  - se quitó el alias `cspm-rediseno.vercel.app`;
  - se volvió a activar Vercel Authentication (Standard Protection), así que las vistas previas vuelven a pedir login;
  - `cspm-landing.vercel.app` redirige con 308 a `www.cspm.com.ar`.
- **Formulario**: sigue pendiente Resend (`RESEND_API_KEY` y `CONTACT_FROM_EMAIL`). Hasta entonces responde `not_configured` y la persona ve el enlace para escribir por correo.
