# CSPM — www.cspm.com.ar

Sitio corporativo de CSPM, Ingeniería Ambiental e Industrial. Eleventy 3 (Nunjucks) + funciones serverless de Vercel + Decap CMS para el blog.

## Ejecutar localmente
Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev        # http://localhost:8080 con recarga automática
npm run build      # genera _site/
npm test           # pruebas unitarias + build + auditoría del sitio
```

`npm run dev` no ejecuta las funciones de `/api/`. Para probar el formulario de punta a punta: `npx vercel dev` (requiere la CLI de Vercel y las variables de entorno).

## Estructura
```
_data/          contenido: site, units, products, sectors, tools, faqs, bim, nav…
_includes/      layouts (base, page, post, tool) y parciales
paginas/        páginas sueltas (index, nosotros, environmental-bim, proyectos, recursos, contacto, sitemap, robots…); cada una fija su URL con `permalink`
soluciones/ servicios/ industrias/ herramientas/   páginas generadas desde _data
blog/posts/     artículos (los edita Decap CMS desde /admin/)
css/cspm.css    sistema de diseño
js/             site.js, contact*.js, calc.js, tools.js
api/            auth.js (OAuth del CMS), contact.js (formulario)
lib/schema.js   datos estructurados
scripts/ tests/ auditoría y pruebas
docs/           auditoría, plan, arquitectura, design system, SEO, formularios, pruebas, pendientes, decisiones
legacy/         sitio anterior (no se publica)
```

En la raíz quedan solo los archivos que las herramientas buscan ahí y no se pueden mover: `package.json` y `package-lock.json` (npm), `vercel.json` (Vercel), `.eleventy.js` y `.eleventyignore` (Eleventy), `.gitignore` (git) y `README.md` (portada del repositorio en GitHub).

## Editar contenido
- Servicios, sectores, preguntas frecuentes: editar los archivos de `_data/`. Cada objeto genera su página.
- Blog: `https://www.cspm.com.ar/admin/` (sin cambios respecto del sitio anterior).

## Desplegar en Vercel
El proyecto ya está conectado a Vercel desde GitHub (`ggolder22/cspm-landing`). Vercel usa `vercel.json` (build `npm run build`, salida `_site`).

1. Cargar en Vercel → Settings → Environment Variables: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (ver `docs/FORMULARIOS.md`). Mantener `OAUTH_CLIENT_ID` y `OAUTH_CLIENT_SECRET`.
2. Subir la rama `redesign/cspm-environmental-engineering`: Vercel crea un **preview** (no afecta producción).
3. Revisar el preview: navegación, formulario, `/admin/`.
4. Para publicar: merge a `main`. **Requiere aprobación del titular.**
5. En Settings → Domains, dejar `www.cspm.com.ar` como primario con redirección desde `cspm.com.ar`.
6. Enviar `https://www.cspm.com.ar/sitemap.xml` en Search Console.

Pendientes completos: `docs/CONFIGURACIONES_PENDIENTES.md`.
