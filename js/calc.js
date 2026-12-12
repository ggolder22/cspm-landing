/* CSPM — cálculos de las herramientas de escenarios (puros, sin DOM).
   Todas las funciones son aritméticas e ilustrativas: no contienen factores de emisión
   ni datos de referencia. Fórmulas y supuestos visibles en cada página de /herramientas/. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CSPMCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Convierte entradas de <input type="number"> ("12.5", "12,5", "") a número. Devuelve NaN si no es válido.
  function num(v) {
    if (typeof v === 'number') return v;
    if (v === null || v === undefined) return NaN;
    var s = String(v).trim().replace(/\s/g, '').replace(',', '.');
    if (s === '') return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function pct(v) {
    var n = num(v);
    return isNaN(n) ? 0 : n;
  }

  // Efecto combinado de medidas que actúan sobre la MISMA fuente: se aplican en secuencia,
  // nunca se suman (evita doble contabilización). 30 % y 20 % => 1 − 0,7 × 0,8 = 44 %.
  function combineReductions(list) {
    var remaining = 1;
    (list || []).forEach(function (r) {
      var p = pct(r);
      remaining *= 1 - Math.min(Math.max(p, 0), 100) / 100;
    });
    return 1 - remaining;
  }

  function validPct(v) {
    var n = num(v);
    return v === '' || v === undefined || v === null || (!isNaN(n) && n >= 0 && n <= 100);
  }

  function dupKeys(rows, keyFn) {
    var seen = {}, dups = [];
    rows.forEach(function (r) {
      var k = keyFn(r);
      if (!k) return;
      if (seen[k] && dups.indexOf(k) === -1) dups.push(k);
      seen[k] = true;
    });
    return dups;
  }

  function norm(s) { return String(s || '').trim().toLowerCase(); }

  /* ---------- Carbono ---------- */
  // rows: { fuente, alcance, cantidad, unidad, factor, m1, m2 }
  // Línea base_i = cantidad_i × factor_i ; Escenario_i = Línea base_i × (1 − R_i), R_i = medidas combinadas.
  function carbonScenario(rows) {
    var out = { rows: [], baseline: 0, scenario: 0, byScope: {}, warnings: [], errors: [] };
    rows.forEach(function (r, i) {
      var q = num(r.cantidad), f = num(r.factor);
      if (isNaN(q) && isNaN(f)) return; // fila vacía
      if (isNaN(q) || q < 0) { out.errors.push('Fila ' + (i + 1) + ': dato de actividad inválido.'); return; }
      if (isNaN(f) || f < 0) { out.errors.push('Fila ' + (i + 1) + ': falta el factor de emisión (lo define el usuario).'); return; }
      if (!validPct(r.m1) || !validPct(r.m2)) { out.errors.push('Fila ' + (i + 1) + ': los porcentajes deben estar entre 0 y 100.'); return; }
      var base = q * f;
      var red = combineReductions([r.m1, r.m2]);
      var scen = base * (1 - red);
      var scope = String(r.alcance || '?');
      out.rows.push({ fuente: r.fuente || ('Fuente ' + (i + 1)), alcance: scope, baseline: base, scenario: scen, reduction: red });
      out.baseline += base;
      out.scenario += scen;
      out.byScope[scope] = out.byScope[scope] || { baseline: 0, scenario: 0 };
      out.byScope[scope].baseline += base;
      out.byScope[scope].scenario += scen;
      if (!String(r.fuenteFactor || '').trim()) out.warnings.push('Fila ' + (i + 1) + ': indicá la fuente del factor de emisión para que el resultado sea trazable.');
    });
    dupKeys(rows.filter(function (r) { return !isNaN(num(r.cantidad)); }), function (r) { return norm(r.fuente) + '|' + r.alcance; })
      .forEach(function (k) { out.warnings.push('La fuente "' + k.split('|')[0] + '" aparece más de una vez en el mismo alcance: verificá que no se esté contando dos veces.'); });
    out.reductionAbs = out.baseline - out.scenario;
    out.reductionPct = out.baseline > 0 ? out.reductionAbs / out.baseline : 0;
    return out;
  }

  /* ---------- Agua ---------- */
  // rows: { uso, consumo (m³/período), reduccion %, reuso % }
  // Demanda tras eficiencia = consumo × (1 − r) ; Agua nueva = demanda × (1 − u) ; Agua reusada = demanda × u.
  function waterScenario(rows) {
    var out = { rows: [], baseline: 0, scenario: 0, reused: 0, errors: [], warnings: [] };
    rows.forEach(function (r, i) {
      var q = num(r.consumo);
      if (isNaN(q)) return;
      if (q < 0) { out.errors.push('Fila ' + (i + 1) + ': consumo inválido.'); return; }
      if (!validPct(r.reduccion) || !validPct(r.reuso)) { out.errors.push('Fila ' + (i + 1) + ': los porcentajes deben estar entre 0 y 100.'); return; }
      var demand = q * (1 - pct(r.reduccion) / 100);
      var reused = demand * (pct(r.reuso) / 100);
      var fresh = demand - reused;
      out.rows.push({ uso: r.uso || ('Uso ' + (i + 1)), baseline: q, demand: demand, reused: reused, fresh: fresh });
      out.baseline += q; out.scenario += fresh; out.reused += reused;
    });
    dupKeys(rows.filter(function (r) { return !isNaN(num(r.consumo)); }), function (r) { return norm(r.uso); })
      .forEach(function (k) { out.warnings.push('El uso "' + k + '" aparece más de una vez: verificá que no se duplique el consumo.'); });
    out.reductionAbs = out.baseline - out.scenario;
    out.reductionPct = out.baseline > 0 ? out.reductionAbs / out.baseline : 0;
    return out;
  }

  /* ---------- Energía ---------- */
  // rows: { uso, consumo (kWh/año), ahorro % } ; opts: { tarifa ($/kWh), inversion ($), factor (kg CO₂e/kWh, opcional) }
  function energyScenario(rows, opts) {
    opts = opts || {};
    var out = { rows: [], baseline: 0, scenario: 0, errors: [], warnings: [] };
    rows.forEach(function (r, i) {
      var q = num(r.consumo);
      if (isNaN(q)) return;
      if (q < 0) { out.errors.push('Fila ' + (i + 1) + ': consumo inválido.'); return; }
      if (!validPct(r.ahorro) || !validPct(r.ahorro2)) { out.errors.push('Fila ' + (i + 1) + ': los porcentajes deben estar entre 0 y 100.'); return; }
      var s = q * (1 - combineReductions([r.ahorro, r.ahorro2]));
      out.rows.push({ uso: r.uso || ('Uso ' + (i + 1)), baseline: q, scenario: s });
      out.baseline += q; out.scenario += s;
    });
    out.savedKWh = out.baseline - out.scenario;
    out.savedPct = out.baseline > 0 ? out.savedKWh / out.baseline : 0;
    var tariff = num(opts.tarifa), inv = num(opts.inversion), f = num(opts.factor);
    out.savedMoney = !isNaN(tariff) && tariff >= 0 ? out.savedKWh * tariff : null;
    out.payback = out.savedMoney && out.savedMoney > 0 && !isNaN(inv) && inv >= 0 ? inv / out.savedMoney : null;
    out.avoidedKg = !isNaN(f) && f >= 0 ? out.savedKWh * f : null;
    if (out.avoidedKg !== null && !String(opts.fuenteFactor || '').trim()) out.warnings.push('Indicá la fuente del factor de emisión de la electricidad.');
    return out;
  }

  /* ---------- Recuperación de materiales ---------- */
  // rows: { item, cantidad (unidades), masa (kg/unidad), reuso %, reciclaje % } — fracciones excluyentes: reúso + reciclaje + disposición = 100 %.
  function materialsScenario(rows) {
    var out = { rows: [], total: 0, reuse: 0, recycle: 0, disposal: 0, errors: [], warnings: [] };
    rows.forEach(function (r, i) {
      var q = num(r.cantidad), m = num(r.masa);
      if (isNaN(q) && isNaN(m)) return;
      if (isNaN(q) || q < 0 || isNaN(m) || m < 0) { out.errors.push('Fila ' + (i + 1) + ': cantidad y masa unitaria deben ser números positivos.'); return; }
      var a = pct(r.reuso), b = pct(r.reciclaje);
      if (!validPct(r.reuso) || !validPct(r.reciclaje)) { out.errors.push('Fila ' + (i + 1) + ': los porcentajes deben estar entre 0 y 100.'); return; }
      if (a + b > 100) { out.errors.push('Fila ' + (i + 1) + ': reúso + reciclaje no puede superar 100 % (son fracciones excluyentes).'); return; }
      var total = q * m;
      var row = { item: r.item || ('Ítem ' + (i + 1)), total: total, reuse: total * a / 100, recycle: total * b / 100 };
      row.disposal = total - row.reuse - row.recycle;
      out.rows.push(row);
      out.total += total; out.reuse += row.reuse; out.recycle += row.recycle; out.disposal += row.disposal;
    });
    out.diverted = out.reuse + out.recycle;
    out.divertedPct = out.total > 0 ? out.diverted / out.total : 0;
    return out;
  }

  /* ---------- Comparador de alternativas ---------- */
  // rows: { material, cantidad, unidad, fc (kg CO₂e/unidad), fa (L/unidad) } por alternativa.
  function alternativeTotals(rows) {
    var t = { carbon: 0, water: 0, waterKnown: false, errors: [], rows: [] };
    rows.forEach(function (r, i) {
      var q = num(r.cantidad), fc = num(r.fc), fa = num(r.fa);
      if (isNaN(q) && isNaN(fc)) return;
      if (isNaN(q) || q < 0) { t.errors.push('Fila ' + (i + 1) + ': cantidad inválida.'); return; }
      if (isNaN(fc) || fc < 0) { t.errors.push('Fila ' + (i + 1) + ': falta el factor de carbono.'); return; }
      var c = q * fc, w = !isNaN(fa) && fa >= 0 ? q * fa : null;
      if (w !== null) { t.water += w; t.waterKnown = true; }
      t.carbon += c;
      t.rows.push({ material: r.material || ('Material ' + (i + 1)), carbon: c, water: w });
    });
    return t;
  }

  function compareAlternatives(rowsA, rowsB) {
    var A = alternativeTotals(rowsA), B = alternativeTotals(rowsB);
    var d = B.carbon - A.carbon;
    return {
      A: A, B: B,
      carbonDiff: d,
      carbonDiffPct: A.carbon > 0 ? d / A.carbon : null,
      waterDiff: A.waterKnown && B.waterKnown ? B.water - A.water : null,
      waterDiffPct: A.waterKnown && B.waterKnown && A.water > 0 ? (B.water - A.water) / A.water : null,
      errors: A.errors.map(function (e) { return 'Alternativa A — ' + e; }).concat(B.errors.map(function (e) { return 'Alternativa B — ' + e; }))
    };
  }

  /* ---------- Autodiagnóstico ---------- */
  // answers: { areaKey: [0|1|2|null, ...] } — 0 = No, 1 = Parcial, 2 = Sí. Puntaje área = Σ / (2 × respondidas).
  function maturity(answers) {
    var areas = {}, sum = 0, max = 0, answered = 0, total = 0;
    Object.keys(answers).forEach(function (k) {
      var a = answers[k], s = 0, m = 0;
      a.forEach(function (v) {
        total++;
        if (v === null || v === undefined || v === '') return;
        var n = Number(v);
        s += n; m += 2; answered++;
      });
      areas[k] = m ? s / m : null;
      sum += s; max += m;
    });
    var score = max ? sum / max : null;
    return { areas: areas, score: score, answered: answered, total: total, level: level(score) };
  }

  function level(score) {
    if (score === null) return null;
    if (score < 0.25) return { key: 'inicial', label: 'Inicial' };
    if (score < 0.5) return { key: 'basico', label: 'Básico' };
    if (score < 0.75) return { key: 'intermedio', label: 'Intermedio' };
    return { key: 'avanzado', label: 'Avanzado' };
  }

  /* ---------- Oportunidades ---------- */
  // selected: ids de situaciones; situations: [{ id, services: [slug, ...] }]. Devuelve servicios por cantidad de coincidencias.
  function rankOpportunities(selected, situations) {
    var count = {}, order = [];
    situations.forEach(function (s) {
      if (selected.indexOf(s.id) === -1) return;
      s.services.forEach(function (svc) {
        if (!(svc in count)) { count[svc] = 0; order.push(svc); }
        count[svc]++;
      });
    });
    return order.map(function (svc) { return { service: svc, matches: count[svc] }; })
      .sort(function (a, b) { return b.matches - a.matches || order.indexOf(a.service) - order.indexOf(b.service); });
  }

  /* ---------- Formato ---------- */
  function fmt(n, dec) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    return Number(n).toLocaleString('es-AR', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec === undefined ? 1 : dec });
  }
  function fmtPct(x) { return x === null || x === undefined || isNaN(x) ? '—' : fmt(x * 100, 1) + ' %'; }

  return {
    num: num, combineReductions: combineReductions,
    carbonScenario: carbonScenario, waterScenario: waterScenario, energyScenario: energyScenario,
    materialsScenario: materialsScenario, compareAlternatives: compareAlternatives,
    maturity: maturity, level: level, rankOpportunities: rankOpportunities,
    fmt: fmt, fmtPct: fmtPct
  };
});
