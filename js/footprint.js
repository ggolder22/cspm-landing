/* CSPM — Medidor de huella digital de la visita.
 * Mide los bytes que el navegador realmente transfirió (Resource Timing API), los acumula
 * mientras la persona navega (sessionStorage, no sale del navegador) y estima energía,
 * CO2e y agua con los factores de _data/footprint.js. Es una estimación, no una medición verificada.
 * UMD: la función estimate() se prueba en Node (tests/footprint.test.js). */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CSPMFootprint = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var GB = 1e9;

  function sum(o) { var t = 0; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) t += o[k]; return t; }

  function estimate(bytes, f) {
    var gb = Math.max(0, Number(bytes) || 0) / GB;
    var op = f.energy.operational, emb = f.energy.embodied;
    var kwhOp = gb * sum(op);
    var kwh = kwhOp + gb * sum(emb);
    return {
      bytes: Math.max(0, Number(bytes) || 0),
      kwh: kwh,
      gCO2e: kwh * f.gridIntensity,
      litres: gb * op.dataCenter * f.water.dataCenterOnSite + kwhOp * f.water.electricityGeneration
    };
  }

  /* Formatos: elige la unidad para que el número sea legible y siga moviéndose. */
  function fmtCO2(g) {
    if (g >= 1000) return { v: (g / 1000).toLocaleString('es-AR', { maximumFractionDigits: 2, minimumFractionDigits: 2 }), u: 'kg CO₂e' };
    if (g >= 1) return { v: g.toLocaleString('es-AR', { maximumFractionDigits: 3, minimumFractionDigits: 3 }), u: 'g CO₂e' };
    return { v: (g * 1000).toLocaleString('es-AR', { maximumFractionDigits: 2, minimumFractionDigits: 2 }), u: 'mg CO₂e' };
  }
  function fmtWater(l) {
    if (l >= 1) return { v: l.toLocaleString('es-AR', { maximumFractionDigits: 3, minimumFractionDigits: 3 }), u: 'L de agua' };
    return { v: (l * 1000).toLocaleString('es-AR', { maximumFractionDigits: 3, minimumFractionDigits: 3 }), u: 'mL de agua' };
  }
  function fmtBytes(b) {
    if (b >= 1048576) return (b / 1048576).toLocaleString('es-AR', { maximumFractionDigits: 2 }) + ' MB';
    return (b / 1024).toLocaleString('es-AR', { maximumFractionDigits: 1 }) + ' KB';
  }
  function fmtKwh(k) {
    return (k * 1000).toLocaleString('es-AR', { maximumFractionDigits: 4 }) + ' Wh';
  }

  var api = { estimate: estimate, fmtCO2: fmtCO2, fmtWater: fmtWater, fmtBytes: fmtBytes, fmtKwh: fmtKwh };
  if (typeof document === 'undefined') return api;

  /* ---------- Navegador ---------- */
  var KEY = 'cspm-fp';
  var MIN_KEY = 'cspm-fp-min';
  var factorsEl = document.getElementById('fp-factors');
  var widget = document.getElementById('fp');
  if (!factorsEl || !window.performance || !performance.getEntriesByType) return api;

  var F;
  try { F = JSON.parse(factorsEl.textContent); } catch (e) { return api; }

  var store = (function () {
    try { var t = '__t'; sessionStorage.setItem(t, t); sessionStorage.removeItem(t); return sessionStorage; }
    catch (e) { return null; }
  })();
  function load() {
    try { return JSON.parse(store.getItem(KEY)) || { bytes: 0, pages: 0 }; } catch (e) { return { bytes: 0, pages: 0 }; }
  }

  var prev = store ? load() : { bytes: 0, pages: 0 };
  var state = { base: prev.bytes, page: 0, pages: prev.pages + 1 };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size(e) { return e.transferSize || 0; }

  function save() {
    if (store) try { store.setItem(KEY, JSON.stringify({ bytes: state.base + state.page, pages: state.pages })); } catch (e) {}
  }

  /* Bytes de esta página: documento + recursos ya cargados; luego, los que lleguen. */
  performance.getEntriesByType('navigation').forEach(function (e) { state.page += size(e); });
  performance.getEntriesByType('resource').forEach(function (e) { state.page += size(e); });
  save();

  var outs = {};
  function collect() {
    outs = { co2: [], co2u: [], water: [], wateru: [], bytes: [], pages: [], kwh: [] };
    document.querySelectorAll('[data-fp]').forEach(function (el) {
      var k = el.getAttribute('data-fp');
      if (outs[k]) outs[k].push(el);
    });
  }
  function put(list, text) { for (var i = 0; i < list.length; i++) list[i].textContent = text; }

  var shown = state.base; // bytes mostrados (se animan hacia el total)
  function paint(bytes) {
    var r = estimate(bytes, F), c = fmtCO2(r.gCO2e), w = fmtWater(r.litres);
    put(outs.co2, c.v); put(outs.co2u, c.u);
    put(outs.water, w.v); put(outs.wateru, w.u);
    put(outs.bytes, fmtBytes(r.bytes));
    put(outs.kwh, fmtKwh(r.kwh));
    put(outs.pages, String(state.pages));
  }

  var raf = null;
  function animateTo() {
    var target = state.base + state.page;
    if (reduce) { shown = target; paint(shown); return; }
    if (raf) return;
    var from = shown, start = null, dur = 1600;
    if (widget) widget.classList.add('is-counting');
    function step(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      shown = from + (state.base + state.page - from) * eased;
      paint(shown);
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        raf = null;
        if (shown < state.base + state.page) animateTo();
        else if (widget) widget.classList.remove('is-counting');
      }
    }
    raf = requestAnimationFrame(step);
  }

  if ('PerformanceObserver' in window) {
    try {
      new PerformanceObserver(function (list) {
        list.getEntries().forEach(function (e) { state.page += size(e); });
        save(); animateTo();
      }).observe({ type: 'resource', buffered: false });
    } catch (e) {}
  }

  /* Volver con "atrás" desde la caché del navegador no es una nueva descarga: no se suma. */
  window.addEventListener('pageshow', function (e) { if (e.persisted) { collect(); paint(shown); } });

  /* ---------- Widget ---------- */
  function initWidget() {
    collect();
    paint(shown);
    if (!widget) { animateTo(); return; }
    var pill = widget.querySelector('.fp__pill');
    var panel = document.getElementById('fp-panel');
    var close = widget.querySelector('.fp__min');

    function setOpen(open) {
      pill.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      widget.classList.toggle('is-open', open);
    }
    function setMin(min) {
      widget.classList.toggle('is-min', min);
      if (min) setOpen(false);
      try { if (min) localStorage.setItem(MIN_KEY, '1'); else localStorage.removeItem(MIN_KEY); } catch (e) {}
    }

    pill.addEventListener('click', function () {
      if (widget.classList.contains('is-min')) { setMin(false); return; }
      setOpen(pill.getAttribute('aria-expanded') !== 'true');
    });
    if (close) close.addEventListener('click', function () { setMin(true); pill.focus(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && widget.classList.contains('is-open')) { setOpen(false); pill.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (widget.classList.contains('is-open') && !widget.contains(e.target)) setOpen(false);
    });

    var min = false;
    try { min = localStorage.getItem(MIN_KEY) === '1'; } catch (e) {}
    widget.hidden = false;
    if (min) widget.classList.add('is-min');
    requestAnimationFrame(function () {
      widget.classList.add('is-in');
      setTimeout(animateTo, reduce ? 0 : 500);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWidget);
  else initWidget();

  return api;
});
