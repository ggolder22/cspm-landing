// Índice slug → { name, url } de productos, unidades y Environmental BIM (para herramientas y formulario).
const products = require("./products.js");
const units = require("./units.js");

const index = {};
products.forEach((p) => { index[p.slug] = { name: p.name, url: `/servicios/${p.slug}/` }; });
units.forEach((u) => { index[u.slug] = { name: u.code, url: `/soluciones/${u.slug}/` }; });
index["environmental-bim"] = { name: "Environmental BIM", url: "/environmental-bim/" };

module.exports = index;
