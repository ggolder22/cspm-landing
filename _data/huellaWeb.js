// Factores del medidor de huella digital del sitio (widget flotante y página /huella-digital/).
// Única fuente de verdad: base.njk los inyecta como JSON para js/footprint.js.
// Revisar contra las fuentes antes de cambiar valores.
module.exports = {
  version: "2026-12",
  // Sustainable Web Design Model v4: intensidad energética por GB transferido (kWh/GB).
  energy: {
    operational: { dataCenter: 0.055, network: 0.059, device: 0.080 },
    embodied:    { dataCenter: 0.012, network: 0.013, device: 0.081 }
  },
  // Intensidad de carbono media mundial de la red eléctrica (g CO2e/kWh), valor por defecto del modelo SWD v4.
  gridIntensity: 494,
  // Agua (L/kWh). Shehabi et al. (2016), United States Data Center Energy Usage Report, LBNL.
  water: {
    dataCenterOnSite: 1.8,      // refrigeración en el centro de datos, aplicada a la energía operativa del centro de datos
    electricityGeneration: 7.6  // agua consumida al generar la electricidad, aplicada a toda la energía operativa
  },
  sources: [
    { name: "Sustainable Web Design Model (v4)", url: "https://sustainablewebdesign.org/estimating-digital-emissions/" },
    { name: "Shehabi et al. (2016). United States Data Center Energy Usage Report. Lawrence Berkeley National Laboratory", url: "https://eta.lbl.gov/publications/united-states-data-center-energy" },
    { name: "MDN: PerformanceResourceTiming.transferSize", url: "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceResourceTiming/transferSize" }
  ]
};
