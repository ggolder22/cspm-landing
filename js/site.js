/* CSPM — comportamiento global: menú móvil y submenús accesibles, menú flotante,
   barra de progreso y aparición al hacer scroll. Sin dependencias. */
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

  /* ---------- Menú flotante: se vuelve "píldora" al bajar, se oculta al bajar rápido y vuelve al subir ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-progress');
  var lastY = window.scrollY, ticking = false;

  function menuBusy() {
    return (nav && nav.classList.contains('is-open')) ||
      document.querySelector('.submenu-toggle[aria-expanded="true"]') ||
      document.querySelector('.fp.is-open') ||
      (header && header.contains(document.activeElement) && document.activeElement !== document.body);
  }

  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-floating', y > 24);
      var hide = y > 480 && y > lastY + 4 && !menuBusy();
      if (hide) header.classList.add('is-hidden');
      else if (y < lastY - 4 || y <= 480) header.classList.remove('is-hidden');
    }
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    }
    lastY = y;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  if (header) header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  onScroll();

  /* ---------- Aparición al hacer scroll (sin JS, todo queda visible) ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      'main .section-head, main .section .lead, ' +
      'main :is(.grid, .grid-2, .grid-3, .grid-4) > *, main .split > *, ' +
      'main :is(.steps, .check-list, .facts, .faq, .chips) > *, ' +
      'main :is(.callout, .form-card, .tool, .cta-band)'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('is-visible');
        io.unobserve(el);
        /* Al terminar, se quita la clase para no pisar las transiciones propias del elemento (hover). */
        setTimeout(function () { el.classList.remove('reveal', 'is-visible'); el.style.removeProperty('--reveal-delay'); }, 1400);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    var vh = window.innerHeight;
    targets.forEach(function (el) {
      if (el.closest('.hero, .page-hero')) return;
      if (el.getBoundingClientRect().top < vh * 0.9) return; // ya visible al cargar: no parpadea
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--reveal-delay', Math.min(sib, 6) * 70 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
