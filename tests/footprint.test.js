const test = require("node:test");
const assert = require("node:assert/strict");
const { estimate, fmtCO2, fmtWater } = require("../js/footprint.js");
const F = require("../_data/footprint.js");

const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

test("1 GB: energía total del modelo SWD v4 (0,300 kWh) y CO2e con 494 g/kWh", () => {
  const r = estimate(1e9, F);
  close(r.kwh, 0.300);
  close(r.gCO2e, 0.300 * 494);
});

test("1 GB: agua = refrigeración del centro de datos + generación sobre energía operativa", () => {
  const r = estimate(1e9, F);
  close(r.litres, 0.055 * 1.8 + 0.194 * 7.6);
});

test("es lineal en los bytes y nunca negativo", () => {
  const a = estimate(250000, F), b = estimate(500000, F);
  close(b.gCO2e, a.gCO2e * 2);
  assert.equal(estimate(-5, F).kwh, 0);
  assert.equal(estimate("x", F).litres, 0);
});

test("formatos eligen unidades legibles", () => {
  assert.equal(fmtCO2(0.0148).u, "mg CO₂e");
  assert.equal(fmtCO2(2).u, "g CO₂e");
  assert.equal(fmtWater(0.00016).u, "mL de agua");
  assert.equal(fmtWater(1.5).u, "L de agua");
});
