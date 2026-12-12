const test = require("node:test");
const assert = require("node:assert/strict");
const C = require("../js/calc.js");

const close = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

test("num acepta coma decimal y rechaza vacío", () => {
  assert.equal(C.num("12,5"), 12.5);
  assert.equal(C.num("12.5"), 12.5);
  assert.ok(Number.isNaN(C.num("")));
  assert.ok(Number.isNaN(C.num("abc")));
});

test("las reducciones sobre una misma fuente se combinan en secuencia, no se suman", () => {
  close(C.combineReductions([30, 20]), 0.44);
  close(C.combineReductions([100, 50]), 1);
  close(C.combineReductions(["", undefined]), 0);
  close(C.combineReductions([150]), 1); // se acota a 100 %
});

test("carbono: línea base, escenario y alcances", () => {
  const r = C.carbonScenario([
    { fuente: "Electricidad", alcance: "2", cantidad: "10000", factor: "0.4", fuenteFactor: "x", m1: "50", m2: "" },
    { fuente: "Gasoil", alcance: "1", cantidad: "1000", factor: "2.6", fuenteFactor: "y", m1: "10", m2: "10" },
    { fuente: "Vacía", alcance: "1", cantidad: "", factor: "" }
  ]);
  close(r.baseline, 4000 + 2600);
  close(r.scenario, 2000 + 2600 * 0.81);
  close(r.byScope["2"].baseline, 4000);
  assert.equal(r.rows.length, 2);
  assert.equal(r.errors.length, 0);
  assert.equal(r.warnings.length, 0);
});

test("carbono: exige factor del usuario y avisa duplicados y fuente faltante", () => {
  const r = C.carbonScenario([
    { fuente: "Gasoil", alcance: "1", cantidad: "100", factor: "" },
    { fuente: "Gas", alcance: "1", cantidad: "100", factor: "2" },
    { fuente: "gas ", alcance: "1", cantidad: "50", factor: "2", fuenteFactor: "z" }
  ]);
  assert.equal(r.errors.length, 1);
  assert.ok(r.warnings.some((w) => /más de una vez/.test(w)));
  assert.ok(r.warnings.some((w) => /fuente del factor/.test(w)));
});

test("carbono: rechaza porcentajes fuera de rango", () => {
  const r = C.carbonScenario([{ fuente: "A", alcance: "1", cantidad: "1", factor: "1", m1: "120" }]);
  assert.equal(r.rows.length, 0);
  assert.equal(r.errors.length, 1);
});

test("agua: eficiencia antes que reúso, sin doble conteo", () => {
  const r = C.waterScenario([{ uso: "Proceso", consumo: "1000", reduccion: "20", reuso: "50" }]);
  close(r.rows[0].demand, 800);
  close(r.reused, 400);
  close(r.scenario, 400);
  close(r.reductionPct, 0.6);
});

test("energía: ahorro, dinero, retorno y emisiones opcionales", () => {
  const r = C.energyScenario([{ uso: "Motores", consumo: "100000", ahorro: "10", ahorro2: "" }], { tarifa: "100", inversion: "2000000", factor: "", fuenteFactor: "" });
  close(r.savedKWh, 10000);
  close(r.savedMoney, 1000000);
  close(r.payback, 2);
  assert.equal(r.avoidedKg, null);
  const r2 = C.energyScenario([{ uso: "x", consumo: "1000", ahorro: "50" }], { factor: "0.5" });
  close(r2.avoidedKg, 250);
  assert.equal(r2.payback, null);
  assert.ok(r2.warnings.length === 1);
});

test("materiales: fracciones excluyentes", () => {
  const r = C.materialsScenario([{ item: "Paneles", cantidad: "100", masa: "20", reuso: "60", reciclaje: "30" }]);
  close(r.total, 2000);
  close(r.reuse, 1200);
  close(r.recycle, 600);
  close(r.disposal, 200);
  close(r.divertedPct, 0.9);
  const bad = C.materialsScenario([{ item: "X", cantidad: "1", masa: "1", reuso: "70", reciclaje: "40" }]);
  assert.equal(bad.rows.length, 0);
  assert.equal(bad.errors.length, 1);
});

test("comparador: diferencia de carbono y agua solo si ambas tienen agua", () => {
  const r = C.compareAlternatives(
    [{ material: "H", cantidad: "10", fc: "300", fa: "" }],
    [{ material: "M", cantidad: "10", fc: "240", fa: "5" }]
  );
  close(r.carbonDiff, -600);
  close(r.carbonDiffPct, -0.2);
  assert.equal(r.waterDiff, null);
});

test("autodiagnóstico: puntaje por área, ignora sin responder", () => {
  const r = C.maturity({ a: [2, 2, null, null], b: [0, 1, 0, 1] });
  close(r.areas.a, 1);
  close(r.areas.b, 0.25);
  close(r.score, 6 / 12);
  assert.equal(r.answered, 6);
  assert.equal(r.level.key, "intermedio");
  assert.equal(C.maturity({ a: [null] }).score, null);
});

test("oportunidades: ordena por coincidencias", () => {
  const sit = [{ id: "a", services: ["x", "y"] }, { id: "b", services: ["y"] }, { id: "c", services: ["z"] }];
  const r = C.rankOpportunities(["a", "b"], sit);
  assert.deepEqual(r.map((x) => x.service), ["y", "x"]);
  assert.equal(r[0].matches, 2);
});
