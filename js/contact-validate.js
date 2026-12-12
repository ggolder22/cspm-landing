/* Validación compartida del formulario de contacto (navegador y función /api/contact). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CSPMContactValidate = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
  var PHONE = /^[0-9+()\s.-]{6,40}$/;
  var SLUG = /^[a-z0-9-]{2,60}$/;

  function str(v) { return typeof v === 'string' ? v.trim() : ''; }

  function normalize(input) {
    input = input || {};
    return {
      nombre: str(input.nombre),
      empresa: str(input.empresa),
      cargo: str(input.cargo),
      email: str(input.email).toLowerCase(),
      telefono: str(input.telefono),
      sector: str(input.sector),
      servicio: str(input.servicio),
      mensaje: str(input.mensaje),
      consentimiento: str(input.consentimiento),
      origen: str(input.origen).slice(0, 200),
      website: str(input.website),
      ts: Number(input.ts) || 0
    };
  }

  function validate(data) {
    var e = {};
    if (data.nombre.length < 2 || data.nombre.length > 120) e.nombre = 'Ingresá tu nombre y apellido.';
    if (data.empresa.length < 2 || data.empresa.length > 160) e.empresa = 'Ingresá el nombre de la empresa u organización.';
    if (data.cargo.length < 2 || data.cargo.length > 120) e.cargo = 'Ingresá tu cargo.';
    if (!EMAIL.test(data.email) || data.email.length > 160) e.email = 'Ingresá un correo electrónico válido.';
    if (data.telefono && !PHONE.test(data.telefono)) e.telefono = 'Usá solo números, espacios y los signos + ( ) -.';
    if (!SLUG.test(data.sector)) e.sector = 'Seleccioná un sector.';
    if (!SLUG.test(data.servicio)) e.servicio = 'Seleccioná un servicio.';
    if (data.mensaje.length < 20) e.mensaje = 'Describí la necesidad con al menos 20 caracteres.';
    if (data.mensaje.length > 4000) e.mensaje = 'El mensaje supera los 4000 caracteres.';
    if (data.consentimiento !== 'si') e.consentimiento = 'Necesitamos tu aceptación para responder la consulta.';
    return e;
  }

  // Señales de spam: campo trampa completo o envío demasiado rápido (< 3 s desde que cargó el formulario).
  function isLikelySpam(data, now) {
    if (data.website) return true;
    if (!data.ts) return true;
    var elapsed = (now || Date.now()) - data.ts;
    return elapsed < 3000 || elapsed > 1000 * 60 * 60 * 24;
  }

  return { normalize: normalize, validate: validate, isLikelySpam: isLikelySpam };
});
