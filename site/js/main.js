/* =========================================================
   Academia de Bombeiro Civil Lukas — main.js
   JavaScript vanilla: menu mobile, smooth scroll, animações
   de entrada, header fixo com blur, copyright dinâmico.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Header: sticky + blur ao rolar ---------- */
  var header = document.getElementById('header');

  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ---------- Menu mobile drawer ---------- */
  var hamburger = document.getElementById('hamburger');
  var drawer = document.getElementById('drawer');
  var drawerOverlay = document.getElementById('drawerOverlay');
  var drawerClose = document.getElementById('drawerClose');
  var drawerLinks = drawer ? drawer.querySelectorAll('a') : [];

  function openDrawer() {
    drawer.classList.add('is-open');
    drawerOverlay.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (hamburger && drawer && drawerOverlay) {
    hamburger.addEventListener('click', function () {
      var isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    drawerOverlay.addEventListener('click', closeDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    drawerLinks.forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ---------- Smooth scroll para links internos ---------- */
  var internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = header ? header.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset - 12;
        window.scrollTo({ top: top, behavior: 'smooth' });
        history.pushState(null, '', targetId);
      }
    });
  });

  /* ---------- IntersectionObserver para animações de entrada ---------- */
  var animatedTargets = document.querySelectorAll(
    '[data-animate], .product-card, .service-card, .urgency-banner, .services__cta, ' +
    '.contact__grid, .contact__reference, .contact__map, .contact__nav-buttons, .contact__whatsapp-cta'
  );

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    animatedTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animatedTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Hero: animação imediata de entrada ---------- */
  window.addEventListener('DOMContentLoaded', function () {
    var heroText = document.querySelector('.hero__text');
    if (heroText) {
      requestAnimationFrame(function () {
        heroText.classList.add('is-visible');
      });
    }
  });
  // Fallback caso DOMContentLoaded já tenha disparado
  var heroTextImmediate = document.querySelector('.hero__text');
  if (heroTextImmediate && document.readyState !== 'loading') {
    requestAnimationFrame(function () {
      heroTextImmediate.classList.add('is-visible');
    });
  }

  /* ---------- Copyright dinâmico ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
