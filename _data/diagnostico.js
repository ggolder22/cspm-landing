// Autodiagnóstico ambiental: 6 áreas × 4 preguntas. Respuestas: No (0) · Parcial (1) · Sí (2).
// El puntaje mide grado de implementación declarado, no desempeño ambiental verificado.
module.exports = {
  areas: [
    { key: "legal", name: "Cumplimiento y documentación", service: "diagnostico-ambiental-360", questions: [
      "¿Tenés identificados los requisitos legales ambientales que aplican a tu actividad?",
      "¿Las habilitaciones y permisos ambientales están vigentes y con sus vencimientos controlados?",
      "¿La documentación ambiental está ordenada y es fácil de presentar ante una inspección o auditoría?",
      "¿Hay una persona responsable de la gestión ambiental con tiempo asignado?"
    ] },
    { key: "residuos", name: "Residuos", service: "circular", questions: [
      "¿Conocés qué residuos generás y en qué cantidades aproximadas?",
      "¿Los residuos se segregan en origen según su tipo?",
      "¿Tenés registros del destino de cada corriente de residuos y de quién los gestiona?",
      "¿Existen acciones para prevenir o reducir residuos en su origen?"
    ] },
    { key: "energia", name: "Energía", service: "engineering", questions: [
      "¿Registrás mensualmente el consumo de electricidad y combustibles?",
      "¿Sabés qué procesos o equipos consumen más energía?",
      "¿Implementaste medidas de eficiencia energética en los últimos dos años?",
      "¿Evaluaste incorporar energía renovable?"
    ] },
    { key: "agua", name: "Agua", service: "carbon-water", questions: [
      "¿Medís el consumo de agua de forma periódica?",
      "¿Conocés el consumo por uso o proceso?",
      "¿Hay prácticas de ahorro, recirculación o reúso de agua?",
      "¿Los efluentes están caracterizados y controlados?"
    ] },
    { key: "carbono", name: "Emisiones y clima", service: "inventario-huella-de-carbono", questions: [
      "¿Calculaste alguna vez la huella de carbono de la organización?",
      "¿Tenés identificadas las principales fuentes de emisión (combustibles, electricidad, transporte)?",
      "¿Tenés metas de reducción de emisiones?",
      "¿Podés responder un cuestionario ESG o de emisiones de un cliente con datos propios?"
    ] },
    { key: "gestion", name: "Gestión y mejora", service: "departamento-ambiental-externo", questions: [
      "¿Tenés indicadores ambientales que se revisan periódicamente?",
      "¿El personal recibe capacitación ambiental?",
      "¿Los riesgos ambientales están evaluados y tienen controles definidos?",
      "¿Los temas ambientales se consideran al diseñar obras, compras o cambios de proceso?"
    ] }
  ]
};
