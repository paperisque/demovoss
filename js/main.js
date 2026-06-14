/* =========================================================================
   VOSS — Spezialöffnungen · Frontend-Logik (static, framework-free)
   -------------------------------------------------------------------------
   - Live-Sprachumschaltung DE / EN / RU (kein Reload, kein Vue nötig)
   - Mobiles Menü
   - Sanftes Einblenden beim Scrollen
   - Anfrageformular (Frontend-Validierung)
   ========================================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'voss-lang';
  var SUPPORTED = ['de', 'en', 'ru'];
  var DEFAULT_LANG = 'de';

  /* ---------------------------------------------------------------------- *
   * i18n
   * ---------------------------------------------------------------------- */

  // Resolve a dotted path like "services.0.title" against the dictionary.
  function resolve(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, obj);
  }

  function applyLang(lang) {
    var dict = window.I18N && window.I18N[lang];
    if (!dict) return;

    document.documentElement.lang = dict.htmlLang || lang;
    if (dict.metaTitle) document.title = dict.metaTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = resolve(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') el.textContent = value;
    });

    // Reflect active state on every language switcher button.
    document.querySelectorAll('.lang__btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function detectLang() {
    var stored;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;

    var nav = (navigator.language || navigator.userLanguage || '').slice(0, 2).toLowerCase();
    if (SUPPORTED.indexOf(nav) !== -1) return nav;
    return DEFAULT_LANG;
  }

  function initLang() {
    document.querySelectorAll('.lang__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
    applyLang(detectLang());
  }

  /* ---------------------------------------------------------------------- *
   * Mobile menu
   * ---------------------------------------------------------------------- */

  function initMenu() {
    var toggle = document.querySelector('.nav__toggle');
    var menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.classList.toggle('is-open', open);
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(menu.hidden);
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    // Close when leaving mobile breakpoint.
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------------------------------------------------------------------- *
   * Header shadow on scroll
   * ---------------------------------------------------------------------- */

  function initHeaderScroll() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------- *
   * Reveal on scroll (progressive enhancement)
   * ---------------------------------------------------------------------- */

  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------------- *
   * Media switch (SVG-Linien  ⇄  behandelte Fotos)
   * Fotos werden erst beim ersten Wechsel auf "Foto" geladen (lazy) —
   * fehlt eine Datei, bleibt der Platzhalter statt eines kaputten Bildes.
   * ---------------------------------------------------------------------- */

  function initMediaSwitch() {
    var list = document.querySelector('.services');
    var buttons = document.querySelectorAll('.media-switch__btn');
    if (!list || !buttons.length) return;

    var photosLoaded = false;
    function loadPhotos() {
      if (photosLoaded) return;
      photosLoaded = true;
      list.querySelectorAll('.service__photo[data-src]').forEach(function (img) {
        img.addEventListener('error', function () { img.classList.add('is-missing'); });
        img.src = img.getAttribute('data-src');
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-media');
        if (mode === 'photo') loadPhotos();
        list.classList.toggle('services--photo', mode === 'photo');
        list.classList.toggle('services--svg', mode !== 'photo');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
  }

  /* ---------------------------------------------------------------------- *
   * Contact form (frontend only — no backend yet)
   * ---------------------------------------------------------------------- */

  function initForm() {
    var form = document.querySelector('.contact__form');
    if (!form) return;
    var status = form.querySelector('.form-status');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = document.documentElement.lang || DEFAULT_LANG;
      var dict = (window.I18N && window.I18N[lang]) || {};

      if (!form.checkValidity()) {
        if (status) {
          status.textContent = dict.formError || 'Please complete the required fields.';
          status.hidden = false;
          status.classList.remove('is-ok');
          status.classList.add('is-error');
        }
        form.reportValidity();
        return;
      }

      // TODO: hier später echten Versand anbinden (Endpoint / Mail-Service).
      if (status) {
        status.textContent = dict.formSuccess || 'Thank you.';
        status.hidden = false;
        status.classList.remove('is-error');
        status.classList.add('is-ok');
      }
      form.reset();
    });
  }

  /* ---------------------------------------------------------------------- *
   * Boot
   * ---------------------------------------------------------------------- */

  function boot() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initLang();
    initMenu();
    initHeaderScroll();
    initReveal();
    initMediaSwitch();
    initForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
