/* Formulario B2B. Nunca muestra éxito si el servidor no confirmó el envío. */
(function () {
  'use strict';
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var V = window.CSPMContactValidate;
  var status = form.querySelector('[data-form-status]');
  var submit = form.querySelector('[type="submit"]');
  var CONTACT_EMAIL = 'ggolder@cspm.com.ar';

  form.elements.ts.value = String(Date.now());

  // Precarga desde la URL: /contacto/?servicio=...&sector=...
  var params = new URLSearchParams(window.location.search);
  ['servicio', 'sector'].forEach(function (name) {
    var v = params.get(name);
    var el = form.elements[name];
    if (v && el && el.querySelector('option[value="' + CSS.escape(v) + '"]')) el.value = v;
  });
  // Resumen precargado desde una herramienta: el usuario lo ve y decide si lo envía.
  var resumen = params.get('mensaje');
  if (resumen && form.elements.mensaje && !form.elements.mensaje.value) form.elements.mensaje.value = resumen.slice(0, 2000);

  function collect() {
    var data = {};
    ['nombre', 'empresa', 'cargo', 'email', 'telefono', 'sector', 'servicio', 'mensaje', 'website', 'ts', 'origen'].forEach(function (n) {
      data[n] = form.elements[n] ? form.elements[n].value : '';
    });
    data.consentimiento = form.elements.consentimiento.checked ? 'si' : '';
    return data;
  }

  function showErrors(errors) {
    var first = null;
    ['nombre', 'empresa', 'cargo', 'email', 'telefono', 'sector', 'servicio', 'mensaje', 'consentimiento'].forEach(function (n) {
      var el = form.elements[n];
      var msg = document.getElementById('e-' + n);
      if (!el) return;
      if (errors[n]) {
        el.setAttribute('aria-invalid', 'true');
        if (msg) msg.textContent = errors[n];
        if (!first) first = el;
      } else {
        el.removeAttribute('aria-invalid');
        if (msg) msg.textContent = '';
      }
    });
    if (first) first.focus();
  }

  function setStatus(kind, html) {
    status.className = 'form-status form-status--' + kind;
    status.innerHTML = html;
  }

  function mailtoFallback(d) {
    var sel = function (name) {
      var el = form.elements[name];
      return el && el.selectedIndex > 0 ? el.options[el.selectedIndex].text : '';
    };
    var body = 'Nombre: ' + d.nombre + '\nEmpresa: ' + d.empresa + '\nCargo: ' + d.cargo +
      '\nTeléfono: ' + (d.telefono || '-') + '\nSector: ' + sel('sector') + '\nServicio: ' + sel('servicio') +
      '\n\n' + d.mensaje;
    return 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Consulta web — ' + d.empresa) +
      '&body=' + encodeURIComponent(body);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var raw = collect();
    var data = V.normalize(raw);
    var errors = V.validate(data);
    showErrors(errors);
    if (Object.keys(errors).length) {
      setStatus('error', 'Revisá los campos marcados.');
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Enviando…';
    setStatus('ok', '');
    status.className = 'form-status';

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(raw)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) { return { res: res, body: body }; });
      })
      .then(function (r) {
        if (r.res.ok && r.body && r.body.ok) {
          form.reset();
          form.elements.ts.value = String(Date.now());
          setStatus('ok', '<strong>Solicitud enviada.</strong> Recibimos tu consulta y te responderemos por correo a la brevedad.');
          status.setAttribute('tabindex', '-1');
          status.focus();
          return;
        }
        if (r.body && r.body.errors) showErrors(r.body.errors);
        var why = r.res.status === 503
          ? 'El envío automático no está disponible en este momento.'
          : (r.res.status === 429 ? 'Se recibieron demasiadas solicitudes seguidas.' : 'No pudimos enviar la solicitud.');
        setStatus('error', '<strong>' + why + '</strong> Tu consulta <strong>no</strong> fue enviada. Podés <a href="' +
          escapeHtml(mailtoFallback(data)) + '">enviarla por correo con los datos ya cargados</a> o escribir a ' + CONTACT_EMAIL + '.');
      })
      .catch(function () {
        setStatus('error', '<strong>Error de conexión.</strong> Tu consulta <strong>no</strong> fue enviada. Podés <a href="' +
          escapeHtml(mailtoFallback(data)) + '">enviarla por correo con los datos ya cargados</a>.');
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = 'Enviar solicitud';
      });
  });
})();
