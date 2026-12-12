// Cuatro unidades de negocio de CSPM.
// Regla editorial: describir capacidades y métodos, nunca resultados ni clientes no verificables.
module.exports = [
  {
    slug: "consulting",
    code: "CSPM CONSULTING",
    name: "Consulting",
    headline: "Consultoría y gestión ambiental para organizaciones que necesitan orden, cumplimiento y decisiones con datos.",
    short: "Diagnósticos, gestión ambiental industrial, residuos, indicadores y departamento ambiental externo.",
    seoTitle: "Consultoría ambiental en San Juan | Gestión ambiental industrial — CSPM",
    description: "Consultoría y gestión ambiental para empresas en San Juan y Argentina: diagnósticos, planes de gestión de residuos, indicadores, riesgos y departamento ambiental externo.",
    icon: "clipboard",
    problems: [
      "La información ambiental está dispersa en planillas, mails y carpetas, y nadie la consolida.",
      "Clientes, mandantes o auditorías piden evidencia que la organización no sabe cómo producir.",
      "No hay un responsable ambiental con dedicación, o el que existe está sobrecargado.",
      "Los residuos se gestionan por costumbre, sin clasificación, registros ni indicadores.",
      "Se desconoce qué riesgos ambientales pueden convertirse en un costo o una sanción."
    ],
    services: [
      { name: "Diagnósticos ambientales empresariales", desc: "Relevamiento de aspectos, cumplimiento, riesgos y oportunidades con un plan de acción priorizado." },
      { name: "Gestión ambiental industrial", desc: "Procedimientos, registros y rutinas de control integrados a la operación." },
      { name: "Evaluación de riesgos ambientales", desc: "Identificación y valoración de aspectos e impactos significativos y sus controles." },
      { name: "Planes de gestión integral de residuos", desc: "Clasificación, segregación, almacenamiento, registros y coordinación con operadores habilitados." },
      { name: "Indicadores ambientales", desc: "Definición de KPIs útiles para la gestión y para reportes a clientes o inversores." },
      { name: "Gestión documental ambiental", desc: "Orden, trazabilidad y vigencia de la documentación ambiental." },
      { name: "Departamento ambiental externo", desc: "Dedicación mensual para cubrir la función ambiental sin estructura propia." },
      { name: "Asistencia técnica ambiental", desc: "Apoyo puntual ante requerimientos, inspecciones o licitaciones." },
      { name: "Sistemas de gestión y preparación para auditorías", desc: "Implementación alineada a ISO 14001 y preparación para auditorías de terceros." }
    ],
    refs: ["ISO 14001 (sistemas de gestión ambiental)", "Normativa ambiental nacional y de la provincia de San Juan aplicable a cada actividad"],
    note: "CSPM acompaña la implementación y la preparación. La certificación de un sistema de gestión la otorga un organismo certificador independiente.",
    products: ["diagnostico-ambiental-360", "departamento-ambiental-externo"],
    sectors: ["proveedores-mineros", "industria-manufacturera", "agroindustria", "bodegas", "salud", "organismos-publicos", "empresas-de-servicios"],
    tools: ["autodiagnostico-ambiental", "evaluador-de-oportunidades"],
    ctaLabel: "Solicitar diagnóstico ambiental"
  },
  {
    slug: "carbon-water",
    code: "CSPM CARBON & WATER",
    name: "Carbon & Water",
    headline: "Medimos, explicamos y reducimos la huella de carbono y la huella hídrica de organizaciones, productos y obras.",
    short: "Huella de carbono organizacional, de producto y de obra, huella hídrica, ACV, planes de reducción e indicadores ESG.",
    seoTitle: "Huella de carbono y huella hídrica en San Juan | Inventario GEI — CSPM",
    description: "Inventarios de gases de efecto invernadero, huella de carbono de organizaciones, productos y obras, huella hídrica y planes de reducción con referencias GHG Protocol e ISO 14064, 14067 y 14046.",
    icon: "chart",
    problems: [
      "Un cliente, mandante o casa matriz pide la huella de carbono y no hay datos ni método.",
      "Se reportan cifras de emisiones sin trazabilidad de los datos de actividad ni de los factores usados.",
      "Hay presión por reducir emisiones pero no se sabe dónde está el impacto mayor.",
      "El agua es un recurso crítico en la región y su consumo no está medido por uso.",
      "Los proveedores reciben cuestionarios ESG que no saben responder."
    ],
    services: [
      { name: "Huella de carbono organizacional", desc: "Inventario de alcances 1, 2 y 3 relevantes, con límites y supuestos documentados." },
      { name: "Inventario de gases de efecto invernadero", desc: "Estructura, cálculo y registro trazable de emisiones por fuente." },
      { name: "Huella de carbono de productos", desc: "Cuantificación por unidad funcional con enfoque de ciclo de vida." },
      { name: "Huella de carbono de obras", desc: "Carbono incorporado en materiales, transporte y procesos constructivos." },
      { name: "Huella hídrica", desc: "Consumo y uso del agua por proceso, con identificación de puntos críticos." },
      { name: "Análisis de ciclo de vida", desc: "Estudios de ACV con alcance definido según el objetivo del cliente." },
      { name: "Planes de reducción de emisiones", desc: "Medidas priorizadas por impacto, costo y factibilidad." },
      { name: "Eficiencia hídrica", desc: "Medidas de reducción, reúso y control del consumo de agua." },
      { name: "Indicadores ambientales para reportes ESG", desc: "Indicadores consistentes con los marcos de reporte que use la organización." },
      { name: "Evaluación ambiental de proveedores", desc: "Cuestionarios, criterios y seguimiento de la cadena de suministro." }
    ],
    refs: ["GHG Protocol — Corporate Standard y Scope 3 Standard", "ISO 14064-1 (inventarios de GEI de organizaciones)", "ISO 14067 (huella de carbono de productos)", "ISO 14046 (huella hídrica)", "ISO 14040 / ISO 14044 (análisis de ciclo de vida)", "Estándares GRI aplicables (p. ej. GRI 303 Agua y efluentes, GRI 305 Emisiones)"],
    note: "Las normas se utilizan como referencia metodológica según el alcance acordado. CSPM elabora inventarios y estudios; la verificación independiente, cuando se requiera, la realiza un organismo verificador acreditado.",
    products: ["inventario-huella-de-carbono", "optimizacion-ambiental-de-obras"],
    sectors: ["mineria", "proveedores-mineros", "construccion", "industria-manufacturera", "agroindustria", "bodegas", "logistica", "energia"],
    tools: ["simulador-carbono", "simulador-hidrico", "comparador-alternativas-constructivas"],
    ctaLabel: "Consultar por huella de carbono"
  },
  {
    slug: "circular",
    code: "CSPM CIRCULAR",
    name: "Circular",
    headline: "Economía circular aplicada: recuperamos valor de activos y materiales y ordenamos la gestión de residuos con trazabilidad.",
    short: "Segunda vida de activos fotovoltaicos, baterías y luminarias, gestión integral de residuos, logística inversa y trazabilidad.",
    seoTitle: "Economía circular industrial y segunda vida fotovoltaica — CSPM Circular",
    description: "Segunda vida de paneles solares, baterías y luminarias, prevención y gestión integral de residuos, logística inversa y trazabilidad ambiental. Metodología CSPM registrada ante la DNDA.",
    icon: "loop",
    problems: [
      "Paneles, baterías o luminarias retirados se acumulan sin saber si tienen valor técnico residual.",
      "Los residuos se tratan como un costo inevitable, sin analizar prevención ni valorización.",
      "No hay trazabilidad de qué se retiró, adónde fue y quién lo gestionó.",
      "Se necesita demostrar a un mandante o a la autoridad el destino de materiales y activos."
    ],
    services: [
      { name: "Segunda vida de activos fotovoltaicos", desc: "Diagnóstico técnico y clasificación A/B/C según la metodología CSPM." },
      { name: "Recuperación de paneles solares", desc: "Evaluación eléctrica (Voc, Isc, aislamiento) y documentación por unidad." },
      { name: "Recuperación de luminarias", desc: "Verificación de driver, eficacia lumínica y estado de componentes." },
      { name: "Evaluación y recuperación de baterías", desc: "Estado de salud (SoH), capacidad residual y protocolo de seguridad por química." },
      { name: "Gestión integral de residuos", desc: "Planificación, segregación, registros y coordinación con operadores habilitados." },
      { name: "Prevención de residuos", desc: "Análisis de origen y rediseño de prácticas para generar menos." },
      { name: "Logística inversa", desc: "Diseño del circuito de retiro, acopio y destino de activos y materiales." },
      { name: "Trazabilidad ambiental", desc: "Identificación única, registros y evidencia documental de cada lote." },
      { name: "Valorización y recuperación de activos", desc: "Identificación de usos de segunda vida y mercados posibles." },
      { name: "Coordinación con transportistas y operadores habilitados", desc: "CSPM coordina; el transporte y tratamiento los realizan operadores habilitados." },
      { name: "Contabilidad ambiental de materiales recuperados", desc: "Registro de masas y destinos por fracción, sin doble contabilización." }
    ],
    refs: ["Metodología CSPM de segunda vida fotovoltaica (registro DNDA)", "IEC 61215 / IEC 61730 como referencia técnica de ensayos en módulos", "Normativa de residuos aplicable en cada jurisdicción"],
    note: "CSPM no es operador de transporte, tratamiento ni reciclaje industrial de residuos. Diseñamos, documentamos y coordinamos; las operaciones reguladas las ejecutan operadores habilitados.",
    products: ["diagnostico-ambiental-360"],
    sectors: ["parques-fotovoltaicos", "energia", "mineria", "industria-manufacturera", "logistica", "organismos-publicos"],
    tools: ["simulador-recuperacion-materiales"],
    ctaLabel: "Evaluar un lote de activos"
  },
  {
    slug: "engineering",
    code: "CSPM ENGINEERING",
    name: "Engineering",
    headline: "Ingeniería electromecánica y ambiental para optimizar procesos, energía y activos desde el diseño hasta la operación.",
    short: "Ingeniería electromecánica y ambiental, eficiencia energética, confiabilidad, TPM, Lean, renovables y Environmental BIM.",
    seoTitle: "Ingeniería ambiental e industrial en San Juan — CSPM Engineering",
    description: "Ingeniería electromecánica y ambiental, eficiencia energética industrial, optimización de procesos, gestión de activos, confiabilidad, TPM, Lean y Environmental BIM.",
    icon: "gear",
    problems: [
      "La energía es una de las principales partidas de costo y no se sabe dónde se pierde.",
      "Fallas repetitivas y paradas no planificadas afectan producción y seguridad.",
      "Las obras se diseñan sin considerar el impacto ambiental de materiales y procesos.",
      "Las mejoras ambientales y operativas se analizan por separado, aunque comparten causas."
    ],
    services: [
      { name: "Ingeniería electromecánica", desc: "Proyecto, revisión y mejora de instalaciones y equipos." },
      { name: "Ingeniería ambiental", desc: "Integración de criterios ambientales en proyectos y operaciones." },
      { name: "Eficiencia energética", desc: "Relevamiento de consumos, medidas de ahorro y evaluación económica." },
      { name: "Optimización de procesos", desc: "Reducción de desperdicios, consumos y variabilidad." },
      { name: "Ingeniería de valor ambiental", desc: "Alternativas técnicas que reducen impacto y costo a la vez." },
      { name: "Gestión de activos", desc: "Criticidad, planes de mantenimiento y ciclo de vida de equipos." },
      { name: "Confiabilidad industrial", desc: "Análisis de fallas, causa raíz y estrategias de mantenimiento." },
      { name: "Mejora continua: TPM, Lean e IWS", desc: "Metodologías aplicadas en planta con foco en resultados medibles." },
      { name: "Energías renovables", desc: "Evaluación e ingeniería de sistemas fotovoltaicos y su integración." },
      { name: "Evaluación ambiental de materiales", desc: "Comparación de materiales por carbono incorporado, agua y circularidad." },
      { name: "Optimización de procesos constructivos", desc: "Secuencias, consumos y residuos de obra." },
      { name: "Environmental BIM", desc: "Capa de análisis ambiental sobre la ingeniería y los modelos BIM existentes." }
    ],
    refs: ["ISO 50001 (gestión de la energía) como referencia", "ISO 55000 (gestión de activos) como referencia", "Prácticas TPM, Lean e IWS"],
    note: "",
    products: ["piloto-environmental-bim", "optimizacion-ambiental-de-obras"],
    sectors: ["mineria", "construccion", "industria-manufacturera", "energia", "parques-fotovoltaicos", "agroindustria"],
    tools: ["simulador-eficiencia-energetica", "comparador-alternativas-constructivas"],
    ctaLabel: "Solicitar reunión técnica"
  }
];
