module.exports = function (eleventyConfig) {
  // Archivos estáticos
  eleventyConfig.addPassthroughCopy("css");
  eleventyConfig.addPassthroughCopy("js");
  eleventyConfig.addPassthroughCopy("img");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy({ "img/brand/favicon.svg": "favicon.svg" });

  // Artículos del blog, más recientes primero (Decap CMS escribe en blog/posts)
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("blog/posts/*.md").sort((a, b) => b.date - a.date)
  );

  // Fechas
  eleventyConfig.addFilter("fechaES", (date) =>
    new Date(date).toLocaleDateString("es-AR", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("dateISO", (date) => new Date(date).toISOString().split("T")[0]);

  // Busca elementos de un array de datos por slug, preservando el orden pedido
  eleventyConfig.addFilter("bySlugs", (items, slugs) =>
    (slugs || []).map((s) => (items || []).find((i) => i.slug === s)).filter(Boolean)
  );
  eleventyConfig.addFilter("bySlug", (items, slug) => (items || []).find((i) => i.slug === slug));
  // Elementos que referencian un slug en una propiedad array (p. ej. sectores que usan una unidad)
  eleventyConfig.addFilter("whereIncludes", (items, key, slug) =>
    (items || []).filter((i) => Array.isArray(i[key]) && i[key].includes(slug))
  );
  eleventyConfig.addFilter("whereEq", (items, key, value) => (items || []).filter((i) => i[key] === value));
  // URL con caracteres no ASCII codificados (sitemaps); decodeURI evita codificar dos veces.
  eleventyConfig.addFilter("encodeUrl", (u) => encodeURI(decodeURI(String(u))));
  eleventyConfig.addFilter("absUrl", (path, base) => new URL(path || "/", base).href);
  // Datos estructurados (ver lib/schema.js). Cada filtro devuelve un <script type="application/ld+json"> completo.
  const S = require("./lib/schema.js");
  const tag = (obj) => `<script type="application/ld+json">${safeJson(Object.assign({ "@context": "https://schema.org" }, obj))}</script>`;
  const safeJson = (o) => JSON.stringify(o).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  // Factores del medidor de huella: se leen del archivo en cada render (en modo --watch,
  // la reconstrucción incremental a veces deja indefinido el dato global en el layout).
  eleventyConfig.addShortcode("fpFactors", () => {
    const p = require.resolve("./_data/huellaWeb.js");
    delete require.cache[p];
    return safeJson(require(p));
  });
  eleventyConfig.addFilter("ldBase", (site, url, crumbs) => `<script type="application/ld+json">${safeJson(S.graph(site, url, crumbs))}</script>`);
  eleventyConfig.addFilter("ldUnit", (unit, site, url) => tag(S.service(site, url, { name: unit.code, description: unit.description, category: "Ingeniería ambiental e industrial", offers: unit.services })));
  eleventyConfig.addFilter("ldProduct", (p, site, url, category) => tag(S.service(site, url, { name: p.name, description: p.description, category })));
  eleventyConfig.addFilter("ldService", (name, site, url, description) => tag(S.service(site, url, { name, description })));
  eleventyConfig.addFilter("ldPerson", (site) => tag(S.person(site)));
  eleventyConfig.addFilter("ldFaq", (faqs) => tag(S.faqPage(faqs)));
  eleventyConfig.addFilter("ldPost", (site, url, title, excerpt, image, date) => tag(S.blogPosting(site, url, { title, excerpt, image }, new Date(date).toISOString().split("T")[0])));
  eleventyConfig.addFilter("ldTool", (tool, site, url) => tag(S.webApplication(site, url, tool)));
  eleventyConfig.addFilter("ldList", (items, site) => tag(S.itemList(site, items)));
  eleventyConfig.addFilter("striptags", (s) => String(s || "").replace(/<[^>]*>/g, ""));

  return {
    dir: { input: ".", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
