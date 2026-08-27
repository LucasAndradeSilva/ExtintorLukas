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
    drawer.removeAttribute('aria-hidden');
    drawer.removeAttribute('inert');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    // Move o foco para fora do drawer ANTES de aplicar aria-hidden/inert,
    // evitando o aviso "Blocked aria-hidden on an element because its
    // descendant retained focus" quando o fechamento é acionado por teclado
    // ou por um elemento (ex.: botão "fechar") dentro do próprio drawer.
    if (drawer.contains(document.activeElement)) {
      hamburger.focus();
    }
    drawer.classList.remove('is-open');
    drawerOverlay.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    document.body.style.overflow = '';
  }
  // Estado inicial: fechado
  closeDrawer();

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

  /* ---------- Parallax scroll (2-3 seções, via transform) ----------
     Desativado em mobile (<=767px) e quando prefers-reduced-motion está
     ativo, para evitar jank em dispositivos reais (ex.: iOS Safari). */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobileViewport = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;

  if (parallaxEls.length && !prefersReducedMotion && !isMobileViewport) {
    var ticking = false;

    function applyParallax() {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;
      parallaxEls.forEach(function (el) {
        var factor = parseFloat(el.getAttribute('data-parallax')) || 0.2;
        var section = el.closest('section');
        var sectionTop = section ? section.offsetTop : 0;
        var relativeScroll = scrollY - sectionTop;
        el.style.transform = 'translate3d(0,' + (relativeScroll * factor).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    }, { passive: true });

    applyParallax();
  }
})();
