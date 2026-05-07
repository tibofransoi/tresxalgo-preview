/**
 * TresxAlgo Header JS
 * - Sticky scroll blur
 * - Mobile hamburger + overlay nav
 * - Dropdown keyboard nav
 */
(function () {
  'use strict';

  const header    = document.querySelector('.tx-header');
  const hamburger = document.querySelector('.tx-hamburger');
  const mobileNav = document.querySelector('.tx-mobile-nav');

  if (!header) return;

  // ── Sticky scroll ─────────────────────────────────────────────────────
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile nav ────────────────────────────────────────────────────────
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('is-open', !expanded);
      document.body.style.overflow = expanded ? '' : 'hidden';
    });

    // Close on overlay click
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });
  }

  // ── Desktop dropdown keyboard support ─────────────────────────────────
  document.querySelectorAll('.has-dropdown > .nav-link').forEach((trigger) => {
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
      }
      if (e.key === 'Escape') {
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });
})();
