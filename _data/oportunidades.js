// Evaluador preliminar: situaciones y servicios que responden a cada una (slugs de productos o unidades).
module.exports = [
  { id: "cliente-huella", text: "Un cliente, mandante o casa matriz nos pidió la huella de carbono.", services: ["inventario-huella-de-carbono"] },
  { id: "cuestionario-esg", text: "Recibimos cuestionarios ESG o de proveedores que no sabemos responder.", services: ["inventario-huella-de-carbono", "departamento-ambiental-externo"] },
  { id: "sin-responsable", text: "No tenemos un responsable ambiental con dedicación.", services: ["departamento-ambiental-externo", "diagnostico-ambiental-360"] },
  { id: "auditoria", text: "Tenemos una auditoría, inspección o licitación con requisitos ambientales próxima.", services: ["diagnostico-ambiental-360", "departamento-ambiental-externo"] },
  { id: "no-sabemos", text: "No sabemos bien cuál es nuestra situación ambiental.", services: ["diagnostico-ambiental-360"] },
  { id: "obra-diseno", text: "Tenemos una obra en etapa de ingeniería o diseño.", services: ["piloto-environmental-bim", "optimizacion-ambiental-de-obras"] },
  { id: "obra-ejecucion", text: "Tenemos una obra en ejecución con exigencias ambientales.", services: ["optimizacion-ambiental-de-obras"] },
  { id: "energia-costo", text: "La energía es un costo importante y no sabemos dónde se consume.", services: ["engineering"] },
  { id: "agua-critica", text: "El agua es un recurso crítico o costoso para nuestra operación.", services: ["carbon-water"] },
  { id: "residuos-desorden", text: "Los residuos se gestionan sin clasificación ni registros.", services: ["circular", "diagnostico-ambiental-360"] },
  { id: "activos-fv", text: "Tenemos paneles solares, baterías o luminarias retirados sin destino definido.", services: ["circular"] },
  { id: "fallas", text: "Tenemos fallas repetitivas o paradas que generan desperdicio.", services: ["engineering"] },
  { id: "exportacion", text: "Exportamos o queremos exportar y nos piden datos ambientales del producto.", services: ["inventario-huella-de-carbono", "carbon-water"] }
];
