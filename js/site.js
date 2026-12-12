/* CSPM — comportamiento global: menú móvil y submenús accesibles. Sin dependencias. */
(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }

  document.querySelectorAll('.submenu-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sub = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (sub) sub.classList.toggle('is-open', !open);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.submenu-toggle[aria-expanded="true"]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      var sub = document.getElementById(btn.getAttribute('aria-controls'));
      if (sub) sub.classList.remove('is-open');
      btn.focus();
    });
    if (nav && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
  });

  document.addEventListener('click', function (e) {
    document.querySelectorAll('.submenu-toggle[aria-expanded="true"]').forEach(function (btn) {
      if (!btn.parentElement.contains(e.target)) {
        btn.setAttribute('aria-expanded', 'false');
        var sub = document.getElementById(btn.getAttribute('aria-controls'));
        if (sub) sub.classList.remove('is-open');
      }
    });
  });

  window.matchMedia('(min-width: 1100px)').addEventListener('change', closeNav);
})();
