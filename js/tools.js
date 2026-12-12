/* CSPM — interfaz de las herramientas de escenarios. Requiere js/calc.js. Los datos no salen del navegador. */
(function () {
  'use strict';
  var form = document.querySelector('[data-tool]');
  if (!form || !window.CSPMCalc) return;

  var C = window.CSPMCalc;
  var fmt = C.fmt, fmtPct = C.fmtPct;
  var slug = form.getAttribute('data-tool');
  var out = form.querySelector('[data-results]');
  var cta = form.querySelector('[data-cta]');
  var ctaBase = cta ? cta.getAttribute('href').split('#')[0] : '/contacto/';
  var services = {};
  try { services = JSON.parse(document.getElementById('cspm-services').textContent); } catch (e) { /* sin índice */ }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function val(name) { var el = form.elements[name]; return el ? el.value : ''; }
  function kpi(label, value, unit) {
    return '<div class="kpi"><span class="kpi__label">' + esc(label) + '</span><span class="kpi__value">' + value + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</span></div>';
  }
  function list(items, cls) {
    if (!items.length) return '';
    return '<div class="callout callout--dark ' + (cls || '') + '"><ul style="margin:0;padding-left:1rem">' + items.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div>';
  }
  function readTable(id) {
    var t = document.getElementById(id);
    if (!t) return [];
    return Array.prototype.map.call(t.tBodies[0].rows, function (tr) {
      var o = {};
      tr.querySelectorAll('[data-col]').forEach(function (el) { o[el.getAttribute('data-col')] = el.value; });
      return o;
    });
  }
  function setCta(summary, service) {
    if (!cta) return;
    var href = ctaBase.split('?')[0] + '?servicio=' + encodeURIComponent(service || (ctaBase.match(/servicio=([^&]+)/) || [])[1] || '') +
      (summary ? '&mensaje=' + encodeURIComponent(summary.slice(0, 1500)) : '') + '#formulario';
    cta.setAttribute('href', href);
  }
  function svcLink(s) {
    var x = services[s];
    return x ? '<a href="' + esc(x.url) + '">' + esc(x.name) + '</a>' : esc(s);
  }

  /* ---------- Tablas editables ---------- */
  form.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add-row]');
    if (add) {
      var wrap = add.closest('[data-table-wrap]');
      var tpl = wrap.querySelector('[data-row-template]');
      var tbody = wrap.querySelector('tbody');
      tbody.appendChild(tpl.content.cloneNode(true));
      var first = tbody.lastElementChild.querySelector('input,select');
      if (first) first.focus();
      update();
      return;
    }
    var rm = e.target.closest('[data-remove-row]');
    if (rm) {
      var tr = rm.closest('tr');
      var body = tr.parentElement;
      if (body.rows.length > 1) tr.remove();
      else tr.querySelectorAll('input').forEach(function (i) { i.value = ''; });
      update();
    }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); update(); });
  form.addEventListener('input', update);
  form.addEventListener('change', update);

  /* ---------- Herramientas ---------- */
  var T = {};

  T['simulador-carbono'] = function () {
    var r = C.carbonScenario(readTable('t-carbono'));
    if (!r.rows.length) return { html: r.errors.length ? list(r.errors) : '<p>Completá al menos una fila con dato de actividad y factor.</p>' };
    var scopes = Object.keys(r.byScope).sort().map(function (s) {
      var b = r.byScope[s];
      return '<li>Alcance ' + esc(s) + ': ' + fmt(b.baseline / 1000, 2) + ' → ' + fmt(b.scenario / 1000, 2) + ' t CO₂e</li>';
    }).join('');
    var html = kpi('Línea base', fmt(r.baseline / 1000, 2), 't CO₂e/período') +
      kpi('Escenario', fmt(r.scenario / 1000, 2), 't CO₂e/período') +
      kpi('Reducción estimada', fmt(r.reductionAbs / 1000, 2) + ' t', fmtPct(r.reductionPct)) +
      (scopes ? '<ul style="font-size:.85rem;margin-top:1rem">' + scopes + '</ul>' : '') +
      list(r.errors) + list(r.warnings);
    var summary = 'Simulador de carbono (estimación ilustrativa con factores propios): línea base ' + fmt(r.baseline / 1000, 2) +
      ' t CO2e, escenario ' + fmt(r.scenario / 1000, 2) + ' t CO2e (' + fmtPct(r.reductionPct) + '). Fuentes: ' +
      r.rows.map(function (x) { return x.fuente + ' (A' + x.alcance + ')'; }).join(', ') + '. Quisiera una evaluación profesional.';
    return { html: html, summary: summary };
  };

  T['simulador-hidrico'] = function () {
    var r = C.waterScenario(readTable('t-agua'));
    if (!r.rows.length) return { html: r.errors.length ? list(r.errors) : '<p>Ingresá el consumo de al menos un uso.</p>' };
    var html = kpi('Consumo actual', fmt(r.baseline, 1), 'm³/período') +
      kpi('Agua nueva en el escenario', fmt(r.scenario, 1), 'm³/período') +
      kpi('Agua reusada', fmt(r.reused, 1), 'm³/período') +
      kpi('Reducción de agua nueva', fmt(r.reductionAbs, 1) + ' m³', fmtPct(r.reductionPct)) +
      list(r.errors) + list(r.warnings);
    return { html: html, summary: 'Simulador hídrico (ilustrativo): consumo actual ' + fmt(r.baseline, 1) + ' m3/período; escenario ' + fmt(r.scenario, 1) + ' m3 de agua nueva (' + fmtPct(r.reductionPct) + ' menos). Usos: ' + r.rows.map(function (x) { return x.uso; }).join(', ') + '.' };
  };

  T['simulador-eficiencia-energetica'] = function () {
    var r = C.energyScenario(readTable('t-energia'), { tarifa: val('tarifa'), inversion: val('inversion'), factor: val('factor'), fuenteFactor: val('fuenteFactor') });
    if (!r.rows.length) return { html: r.errors.length ? list(r.errors) : '<p>Ingresá el consumo de al menos un uso.</p>' };
    var html = kpi('Consumo actual', fmt(r.baseline, 0), 'kWh/año') +
      kpi('Ahorro de energía', fmt(r.savedKWh, 0) + ' kWh', fmtPct(r.savedPct)) +
      kpi('Ahorro económico', r.savedMoney === null ? '—' : '$ ' + fmt(r.savedMoney, 0), '/año') +
      kpi('Retorno simple', r.payback === null ? '—' : fmt(r.payback, 1), 'años') +
      (r.avoidedKg !== null ? kpi('Emisiones evitadas (con tu factor)', fmt(r.avoidedKg / 1000, 2), 't CO₂e/año') : '') +
      list(r.errors) + list(r.warnings);
    return { html: html, summary: 'Simulador de eficiencia energética (ilustrativo): consumo ' + fmt(r.baseline, 0) + ' kWh/año, ahorro estimado ' + fmt(r.savedKWh, 0) + ' kWh/año (' + fmtPct(r.savedPct) + ').' };
  };

  T['simulador-recuperacion-materiales'] = function () {
    var r = C.materialsScenario(readTable('t-materiales'));
    if (!r.rows.length) return { html: r.errors.length ? list(r.errors) : '<p>Ingresá cantidad y masa unitaria de al menos un ítem.</p>' };
    var bar = function (label, v) {
      var p = r.total > 0 ? v / r.total : 0;
      return '<div class="kpi"><span class="kpi__label">' + label + ' · ' + fmtPct(p) + '</span><span class="kpi__value" style="font-size:1.25rem">' + fmt(v, 0) + '<small>kg</small></span><div class="bar"><span style="width:' + (p * 100).toFixed(1) + '%"></span></div></div>';
    };
    var html = kpi('Masa total del lote', fmt(r.total, 0), 'kg') + bar('Reúso / segunda vida', r.reuse) + bar('Reciclaje (operador habilitado)', r.recycle) + bar('Disposición final', r.disposal) +
      kpi('Desviado de disposición', fmt(r.diverted, 0) + ' kg', fmtPct(r.divertedPct)) + list(r.errors);
    return { html: html, summary: 'Simulador de recuperación (ilustrativo): lote de ' + fmt(r.total, 0) + ' kg; reúso ' + fmt(r.reuse, 0) + ' kg, reciclaje ' + fmt(r.recycle, 0) + ' kg, disposición ' + fmt(r.disposal, 0) + ' kg. Ítems: ' + r.rows.map(function (x) { return x.item; }).join(', ') + '.' };
  };

  T['comparador-alternativas-constructivas'] = function () {
    var r = C.compareAlternatives(readTable('t-alt-a'), readTable('t-alt-b'));
    var same = form.elements.mismaFuncion && form.elements.mismaFuncion.checked;
    if (!r.A.rows.length && !r.B.rows.length && !r.errors.length) return { html: '<p>Completá materiales de ambas alternativas.</p>' };
    var warn = [];
    if (!same) warn.push('Confirmá que ambas alternativas cumplen la misma función y alcance: si no, la comparación no es válida.');
    var better = r.carbonDiff < 0 ? 'B' : (r.carbonDiff > 0 ? 'A' : null);
    var html = kpi('Alternativa A', fmt(r.A.carbon / 1000, 2), 't CO₂e') +
      kpi('Alternativa B', fmt(r.B.carbon / 1000, 2), 't CO₂e') +
      kpi('Diferencia B − A', fmt(r.carbonDiff / 1000, 2) + ' t', r.carbonDiffPct === null ? '' : fmtPct(r.carbonDiffPct)) +
      (r.waterDiff !== null ? kpi('Agua B − A', fmt(r.waterDiff / 1000, 1) + ' m³', r.waterDiffPct === null ? '' : fmtPct(r.waterDiffPct)) : '') +
      (better ? '<p style="margin-top:1rem">Con tus datos, la alternativa <strong>' + better + '</strong> tiene menor carbono incorporado en el alcance analizado.</p>' : '') +
      list(r.errors) + list(warn);
    return { html: html, summary: 'Comparador de alternativas (ilustrativo, factores propios): A ' + fmt(r.A.carbon / 1000, 2) + ' t CO2e vs. B ' + fmt(r.B.carbon / 1000, 2) + ' t CO2e. Quisiera evaluar mi proyecto.' };
  };

  T['autodiagnostico-ambiental'] = function () {
    var answers = {};
    form.querySelectorAll('[data-area]').forEach(function (fs) {
      var k = fs.getAttribute('data-area');
      answers[k] = Array.prototype.map.call(fs.querySelectorAll('[data-q]'), function (q) {
        var c = q.querySelector('input:checked');
        return c ? Number(c.value) : null;
      });
    });
    var r = C.maturity(answers);
    if (!r.answered) return { html: '<p>Respondé las preguntas para ver tu nivel por área.</p>' };
    var names = {}, svcs = {};
    form.querySelectorAll('[data-area]').forEach(function (fs) { names[fs.getAttribute('data-area')] = fs.getAttribute('data-name'); svcs[fs.getAttribute('data-area')] = fs.getAttribute('data-service'); });
    var areas = Object.keys(r.areas).map(function (k) {
      var v = r.areas[k];
      return '<div class="kpi"><span class="kpi__label">' + esc(names[k]) + ' · ' + (v === null ? 'sin responder' : fmtPct(v)) + '</span><div class="bar"><span style="width:' + (v === null ? 0 : v * 100).toFixed(0) + '%"></span></div></div>';
    }).join('');
    var weakest = Object.keys(r.areas).filter(function (k) { return r.areas[k] !== null; }).sort(function (a, b) { return r.areas[a] - r.areas[b]; }).slice(0, 2);
    var recs = weakest.map(function (k) { return '<li>' + esc(names[k]) + ': ' + svcLink(svcs[k]) + '</li>'; }).join('');
    var html = kpi('Nivel de madurez declarado', r.level.label, fmtPct(r.score)) +
      '<p style="font-size:.8rem">' + r.answered + ' de ' + r.total + ' preguntas respondidas.</p>' + areas +
      (recs ? '<h3 style="margin-top:1.25rem">Prioridades sugeridas</h3><ul style="font-size:.9rem">' + recs + '</ul>' : '');
    var summary = 'Autodiagnóstico (declarado): nivel ' + r.level.label + ' (' + fmtPct(r.score) + '). Áreas más débiles: ' + weakest.map(function (k) { return names[k] + ' ' + fmtPct(r.areas[k]); }).join(', ') + '. Quisiera un diagnóstico ambiental profesional.';
    return { html: html, summary: summary, service: 'diagnostico-ambiental-360' };
  };

  T['evaluador-de-oportunidades'] = function () {
    var situations = [], selected = [], texts = [];
    form.querySelectorAll('[data-situation]').forEach(function (cb) {
      situations.push({ id: cb.value, services: cb.getAttribute('data-services').split(' ') });
      if (cb.checked) { selected.push(cb.value); texts.push(cb.getAttribute('data-text')); }
    });
    if (!selected.length) return { html: '<p>Marcá las situaciones que aplican a tu organización.</p>' };
    var ranked = C.rankOpportunities(selected, situations);
    var html = kpi('Situaciones marcadas', String(selected.length)) +
      '<h3 style="margin-top:1rem">Oportunidades a priorizar</h3><ol style="font-size:.95rem">' +
      ranked.map(function (x) { return '<li>' + svcLink(x.service) + ' <span style="color:var(--acero-300)">· ' + x.matches + ' coincidencia' + (x.matches > 1 ? 's' : '') + '</span></li>'; }).join('') + '</ol>';
    var summary = 'Evaluador de oportunidades. Situaciones: ' + texts.join(' / ') + '. Servicios sugeridos: ' + ranked.map(function (x) { return (services[x.service] || {}).name || x.service; }).join(', ') + '.';
    return { html: html, summary: summary, service: ranked[0].service };
  };

  function update() {
    var fn = T[slug];
    if (!fn) return;
    var r = fn();
    out.innerHTML = r.html;
    setCta(r.summary, r.service);
  }

  update();
})();
