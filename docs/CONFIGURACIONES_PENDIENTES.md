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

## Versión de prueba pública (diciembre 2026)
- A pedido del titular se desactivó **Vercel Authentication** en el proyecto: Settings → Deployment Protection, con `ssoProtection: null`. Desde entonces, todas las vistas previas (`*.vercel.app`) se abren sin login.
- Las vistas previas no se indexan: `vercel.json` envía `X-Robots-Tag: noindex` a todo dominio que no sea `cspm.com.ar` o `www.cspm.com.ar`, y el `canonical` de cada página apunta a `www.cspm.com.ar`.
- Direcciones para compartir:
  - `https://cspm-rediseno.vercel.app`: alias fijo a un despliegue puntual. Hay que volver a apuntarlo después de cada push con `vercel alias set <url-del-despliegue> cspm-rediseno.vercel.app`.
  - `https://cspm-landing-git-redesign-cspm-envir-64e7d4-ggolder22s-projects.vercel.app`: se actualiza sola con cada push a la rama.
- **Para revertir**: en Settings → Deployment Protection, activar Vercel Authentication con "Standard Protection".
- El formulario de contacto en la vista previa responde "no fue enviada" y ofrece el enlace por correo hasta que se configure Resend.
