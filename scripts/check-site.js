#!/usr/bin/env node
// Auditoría del build (_site): enlaces internos, metadatos SEO, JSON-LD, accesibilidad básica y afirmaciones vetadas.
// Uso: npm run build && node scripts/check-site.js
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "_site");
const SITE = "https://www.cspm.com.ar";
const errors = [];
const warnings = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

const files = walk(ROOT);
const htmlFiles = files.filter((f) => f.endsWith(".html") && !f.includes(`${path.sep}admin${path.sep}`));
const rel = (f) => "/" + path.relative(ROOT, f).split(path.sep).join("/");

function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (clean === "" || clean === "/") return fs.existsSync(path.join(ROOT, "index.html"));
  if (clean.startsWith("/api/")) return fs.existsSync(path.join(__dirname, "..", clean.replace(/\/$/, "") + ".js"));
  const p = path.join(ROOT, clean);
  if (clean.endsWith("/")) return fs.existsSync(path.join(p, "index.html"));
  return fs.existsSync(p) || fs.existsSync(path.join(p, "index.html"));
}

// Frases que no deben aparecer en el sitio público (afirmaciones no respaldadas o prohibidas por el brief).
const BANNED = [
  /94\s*%/, /tasa de recuperación/i, /certificamos/i, /certificado CSPM/i, /retiro autorizado/i,
  /miles de unidades/i, /Vicuña/i, /\bMPC\b/, /Hualil[aá]n/i, /Gualcamayo/i, /organismo certificador acreditado de CSPM/i,
  /testimonio/i, /wa\.me/i, /whatsapp/i
];

const titles = new Map();
const descriptions = new Map();

for (const f of htmlFiles) {
  const url = rel(f);
  const html = fs.readFileSync(f, "utf8");
  const isLegacy = url.startsWith("/legacy");
  if (isLegacy) { errors.push(`${url}: legacy publicado`); continue; }
  const isPost = url.startsWith("/blog/posts/");

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) errors.push(`${url}: falta <title>`);
  else {
    if (title.length > 75) warnings.push(`${url}: title largo (${title.length})`);
    titles.set(title, (titles.get(title) || []).concat(url));
  }
  if (!desc) errors.push(`${url}: falta meta description`);
  else {
    if (desc.length < 70 || desc.length > 200) warnings.push(`${url}: description de ${desc.length} caracteres`);
    descriptions.set(desc, (descriptions.get(desc) || []).concat(url));
  }
  if (!canonical || !canonical.startsWith(SITE)) errors.push(`${url}: canonical ausente o fuera de ${SITE}`);
  if (!/property="og:image"/.test(html)) errors.push(`${url}: falta og:image`);
  if (h1s !== 1) errors.push(`${url}: ${h1s} elementos h1`);
  if (!/<html lang="es-AR">/.test(html)) errors.push(`${url}: falta lang`);
  if (!/class="skip-link"/.test(html)) errors.push(`${url}: falta skip-link`);

  // JSON-LD válido
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${url}: JSON-LD inválido (${e.message})`); }
  }

  // Imágenes con alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) errors.push(`${url}: <img> sin alt`);

  // Enlaces internos y botones sin destino
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = m[1];
    if (href === "" || href === "#") { errors.push(`${url}: enlace sin destino`); continue; }
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (!new RegExp(`id="${id}"`).test(html)) errors.push(`${url}: ancla inexistente ${href}`);
      continue;
    }
    if (href.startsWith("/") && !exists(href)) errors.push(`${url}: enlace roto ${href}`);
  }

  // Afirmaciones vetadas (los artículos firmados del blog se excluyen: son opinión de autor y se revisan aparte)
  if (!isPost) {
    const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
    for (const re of BANNED) if (re.test(text)) errors.push(`${url}: contiene afirmación vetada ${re}`);
  }
}

for (const [t, urls] of titles) if (urls.length > 1) errors.push(`title duplicado "${t}": ${urls.join(", ")}`);
for (const [d, urls] of descriptions) if (urls.length > 1) errors.push(`description duplicada en ${urls.join(", ")}`);

// Sitemap y robots
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  if (!loc.startsWith(SITE + "/")) errors.push(`sitemap: URL fuera de dominio ${loc}`);
  else if (!exists(decodeURI(loc.slice(SITE.length)))) errors.push(`sitemap: URL sin página ${loc}`);
}
if (locs.some((l) => l.includes("/404"))) errors.push("sitemap: incluye 404");
if (!fs.existsSync(path.join(ROOT, "robots.txt"))) errors.push("falta robots.txt");

console.log(`Páginas HTML auditadas: ${htmlFiles.length} · URLs en sitemap: ${locs.length}`);
warnings.forEach((w) => console.log("  aviso:", w));
errors.forEach((e) => console.log("  ERROR:", e));
console.log(errors.length ? `\n${errors.length} error(es)` : "\nSin errores.");
process.exit(errors.length ? 1 : 0);
