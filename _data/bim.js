// Environmental BIM — metodología de servicio en desarrollo y validación comercial.
module.exports = {
  pillars: [
    { key: "carbon", name: "Carbon Intelligence", desc: "Carbono incorporado en materiales, transporte y procesos constructivos, y emisiones previstas de operación." },
    { key: "water", name: "Water Intelligence", desc: "Consumo de agua en obra y operación, fuentes, usos y alternativas de reducción o reúso." },
    { key: "energy", name: "Energy Intelligence", desc: "Demanda energética proyectada, eficiencia de sistemas e integración de renovables." },
    { key: "circular", name: "Circular Intelligence", desc: "Prevención de residuos, contenido reciclado, desmontabilidad y destino de materiales." },
    { key: "process", name: "Process Intelligence", desc: "Secuencias constructivas, logística y procesos que concentran consumos y desperdicios." },
    { key: "esg", name: "ESG Intelligence", desc: "Indicadores trazables para reportes del proyecto, el mandante y los financiadores." }
  ],
  phases: [
    {
      name: "Diseño e ingeniería",
      note: "Donde cambiar todavía es barato",
      steps: [
        { n: 1, name: "Recepción de información de ingeniería", desc: "Modelo BIM (IFC o nativo), planos, cómputos métricos y especificaciones técnicas que el cliente ya tiene.", out: "Inventario de información disponible y brechas" },
        { n: 2, name: "Relevamiento de materiales y procesos", desc: "Extracción de cantidades por material, sistema constructivo y proceso.", out: "Listado de materiales y procesos cuantificados" },
        { n: 3, name: "Línea base ambiental proyectada", desc: "Escenario del proyecto tal como está diseñado, con límites y supuestos explícitos.", out: "Línea base documentada" },
        { n: 4, name: "Cálculo de impactos", desc: "Carbono incorporado, agua, energía y residuos, con factores de fuente documentada.", out: "Impactos por material, sistema y etapa" },
        { n: 5, name: "Identificación de oportunidades", desc: "Puntos críticos que concentran la mayor parte del impacto.", out: "Mapa de puntos críticos" },
        { n: 6, name: "Evaluación de alternativas", desc: "Materiales, sistemas, logística o procesos alternativos técnicamente viables.", out: "Alternativas candidatas" },
        { n: 7, name: "Comparación técnica, ambiental y económica", desc: "Cada alternativa se compara con la línea base en las tres dimensiones.", out: "Matriz comparativa" },
        { n: 8, name: "Propuestas de optimización", desc: "Recomendaciones priorizadas con su efecto estimado y sus condiciones.", out: "Informe de optimización" },
        { n: 9, name: "Validación del cliente", desc: "El equipo de ingeniería y el mandante deciden qué se incorpora al proyecto.", out: "Proyecto ajustado" }
      ]
    },
    {
      name: "Construcción y cierre",
      note: "De lo estimado a lo medido",
      build: true,
      steps: [
        { n: 10, name: "Seguimiento durante la construcción", desc: "Registro de consumos, materiales efectivamente utilizados y residuos generados.", out: "Indicadores de obra" },
        { n: 11, name: "Consolidación de indicadores reales", desc: "Comparación de lo proyectado con lo medido; lecciones para el próximo proyecto.", out: "Informe final con datos reales" }
      ]
    }
  ],
  applications: ["Obras mineras", "Campamentos", "Edificios industriales", "Caminos", "Talleres", "Infraestructura eléctrica", "Infraestructura hidráulica", "Plantas industriales", "Parques solares", "Proyectos civiles"],
  benefits: [
    "Reducción de impactos desde el diseño.",
    "Optimización del consumo de agua.",
    "Reducción del carbono incorporado.",
    "Optimización energética.",
    "Prevención de residuos.",
    "Evaluación ambiental de materiales.",
    "Comparación de alternativas constructivas.",
    "Mejora de la trazabilidad.",
    "Información para reportes ESG.",
    "Identificación de oportunidades económicas."
  ]
};
