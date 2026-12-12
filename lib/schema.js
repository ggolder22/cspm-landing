// Construcción de datos estructurados Schema.org (JSON-LD). Solo describe contenido visible en la página.
const abs = (site, path) => new URL(path || "/", site.url).href;
const orgId = (site) => site.url + "/#organizacion";
const personId = (site) => site.url + "/nosotros/#german-golder";

function organization(site) {
  return {
    "@type": "ProfessionalService",
    "@id": orgId(site),
    name: "CSPM",
    alternateName: site.legalName,
    description: "Empresa de ingeniería ambiental e industrial: consultoría y gestión ambiental, huella de carbono e hídrica, economía circular e ingeniería de procesos.",
    url: site.url + "/",
    logo: abs(site, "/img/brand/cspm-logo.svg"),
    image: abs(site, site.ogImage),
    email: site.contact.email,
    telephone: site.contact.phoneHref,
    areaServed: [
      { "@type": "AdministrativeArea", name: "San Juan, Argentina" },
      { "@type": "Country", name: "Argentina" }
    ],
    address: { "@type": "PostalAddress", addressRegion: "San Juan", addressCountry: "AR" },
    sameAs: [site.contact.instagram],
    founder: { "@id": personId(site) }
  };
}

function breadcrumbList(site, pageUrl, crumbs) {
  if (!crumbs || !crumbs.length) return null;
  const items = [{ "@type": "ListItem", position: 1, name: "Inicio", item: site.url + "/" }];
  crumbs.forEach((b, i) => items.push({ "@type": "ListItem", position: i + 2, name: b.label, item: abs(site, b.url || pageUrl) }));
  return { "@type": "BreadcrumbList", itemListElement: items };
}

function graph(site, pageUrl, crumbs, extra) {
  const g = [organization(site)];
  const bc = breadcrumbList(site, pageUrl, crumbs);
  if (bc) g.push(bc);
  (extra || []).forEach((x) => x && g.push(x));
  return { "@context": "https://schema.org", "@graph": g };
}

function service(site, pageUrl, { name, description, category, offers }) {
  const s = {
    "@type": "Service",
    name,
    description,
    url: abs(site, pageUrl),
    provider: { "@id": orgId(site) },
    areaServed: { "@type": "Country", name: "Argentina" }
  };
  if (category) s.category = category;
  if (offers && offers.length) {
    s.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Servicios " + name,
      itemListElement: offers.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.name, description: o.desc } }))
    };
  }
  return s;
}

function person(site) {
  const p = site.person;
  return {
    "@type": "Person",
    "@id": personId(site),
    name: p.displayName,
    jobTitle: p.jobTitle,
    worksFor: { "@id": orgId(site) },
    knowsAbout: p.knowsAbout,
    hasCredential: [{ "@type": "EducationalOccupationalCredential", credentialCategory: "Matrícula profesional", name: "Ingeniero electromecánico — Matrícula profesional 5193" }],
    url: abs(site, "/nosotros/")
  };
}

function faqPage(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
}

function blogPosting(site, pageUrl, d, dateISO) {
  return {
    "@type": "BlogPosting",
    headline: d.title,
    description: d.excerpt,
    datePublished: dateISO,
    dateModified: dateISO,
    inLanguage: "es-AR",
    mainEntityOfPage: abs(site, pageUrl),
    image: abs(site, d.image || site.ogImage),
    author: { "@type": "Person", "@id": personId(site), name: site.person.displayName, url: abs(site, "/nosotros/") },
    publisher: { "@id": orgId(site) }
  };
}

function webApplication(site, pageUrl, tool) {
  return {
    "@type": "WebApplication",
    name: tool.name,
    description: tool.short + " Herramienta ilustrativa; los resultados no son verificados.",
    url: abs(site, pageUrl),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Navegador web",
    isAccessibleForFree: true,
    inLanguage: "es-AR",
    provider: { "@id": orgId(site) }
  };
}

function itemList(site, items) {
  return {
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(site, it.url) }))
  };
}

module.exports = { organization, breadcrumbList, graph, service, person, faqPage, blogPosting, webApplication, itemList };
