/* Encora Fitness — interacciones */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Enlaces de WhatsApp con mensaje ---------- */
  var WA = 'https://wa.me/34629950694?text=';
  var DEFAULT_MSG = 'Hola, he visto vuestra web y me gustaría reservar una clase en Encora Fitness.';
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = WA + encodeURIComponent(a.getAttribute('data-msg') || DEFAULT_MSG);
  });

  /* ---------- Menú móvil ---------- */
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('main-nav');
  var desktop = window.matchMedia('(min-width: 960px)');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
    desktop.addEventListener('change', function () { setMenu(false); });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Sección activa ---------- */
  var sections = document.querySelectorAll('main section[id]');
  var bottomLinks = document.querySelectorAll('.bottom-nav a[data-target]');
  var topLinks = document.querySelectorAll('.main-nav li a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var group = en.target.getAttribute('data-nav');
        bottomLinks.forEach(function (a) { a.classList.toggle('active', a.dataset.target === group); });
        topLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + group); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Filtro de servicios ---------- */
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('.s-card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute('aria-selected', String(c === chip)); });
      cards.forEach(function (card) {
        var show = f === 'todos' || card.dataset.cat === f;
        card.hidden = !show;
        if (show) card.classList.add('in');
      });
    });
  });

  /* ---------- Solo una pregunta abierta a la vez ---------- */
  var faqs = document.querySelectorAll('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- Año ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Service worker (PWA) ---------- */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
