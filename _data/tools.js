// Herramientas digitales (primera etapa). Todas son ilustrativas: no incluyen factores de emisión precargados.
module.exports = [
  { slug: "autodiagnostico-ambiental", name: "Autodiagnóstico ambiental empresarial", kind: "Cuestionario", short: "24 preguntas en 6 áreas para conocer el nivel de madurez de la gestión ambiental.", service: "diagnostico-ambiental-360", minutes: 6 },
  { slug: "evaluador-de-oportunidades", name: "Evaluador preliminar de oportunidades", kind: "Cuestionario", short: "Marcá las situaciones que aplican a tu organización y obtené las oportunidades a priorizar.", service: "diagnostico-ambiental-360", minutes: 3 },
  { slug: "simulador-carbono", name: "Simulador de escenarios de reducción de carbono", kind: "Simulador", short: "Ingresá datos de actividad y tus factores de emisión para comparar una línea base con un escenario de reducción.", service: "inventario-huella-de-carbono", minutes: 8 },
  { slug: "simulador-hidrico", name: "Simulador de escenarios de consumo hídrico", kind: "Simulador", short: "Consumo de agua por uso y efecto combinado de medidas de reducción y reúso.", service: "carbon-water", minutes: 5 },
  { slug: "simulador-eficiencia-energetica", name: "Simulador de eficiencia energética", kind: "Simulador", short: "Ahorro de energía por uso, ahorro económico con tu tarifa y retorno simple de la inversión.", service: "engineering", minutes: 5 },
  { slug: "simulador-recuperacion-materiales", name: "Simulador de recuperación de materiales", kind: "Simulador", short: "Distribución de un lote de activos entre reúso, reciclaje y disposición, por masa.", service: "circular", minutes: 4 },
  { slug: "comparador-alternativas-constructivas", name: "Comparador ambiental de alternativas constructivas", kind: "Comparador", short: "Compará dos alternativas por carbono incorporado y agua a partir de cantidades y factores que vos definís.", service: "optimizacion-ambiental-de-obras", minutes: 8 }
];
