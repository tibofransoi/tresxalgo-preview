/**
 * TresxAlgo Animations
 * - Section reveal (IntersectionObserver)
 * - Stats count-up
 * - Nebula blobs injection
 * All gated behind prefers-reduced-motion.
 */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Nebula blobs ───────────────────────────────────────────────────────
  const nebulaWrap = document.createElement('div');
  nebulaWrap.className = 'tx-nebulas';
  nebulaWrap.setAttribute('aria-hidden', 'true');
  document.body.prepend(nebulaWrap);

  // ── Section reveal ─────────────────────────────────────────────────────
  if (!reducedMotion) {
    const revealTargets = document.querySelectorAll('.tx-section, .tx-glass-card, .tresxalgo-block');
    revealTargets.forEach((el) => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.reveal-child');
            const delay = i * 0; // Stagger is per-block, not per section

            // Stagger child elements
            children.forEach((child, ci) => {
              child.style.transitionDelay = `${ci * 80}ms`;
            });

            setTimeout(() => {
              entry.target.classList.add('is-revealed');
            }, delay);

            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    // Remove reveal state immediately if reduced motion
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-revealed');
    });
  }

  // ── Stats count-up ─────────────────────────────────────────────────────
  function animateCount(el, target, duration) {
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      el.textContent = isFloat ? value.toFixed(1) : Math.round(value).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const statNumbers = document.querySelectorAll('.tx-stats__number[data-count]');
  if (statNumbers.length && !reducedMotion) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            animateCount(el, target, 1200);
            countObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach((el) => countObserver.observe(el));
  }

  // ── Image hover glow ───────────────────────────────────────────────────
  document.querySelectorAll('.tx-feature-image img').forEach((img) => {
    img.addEventListener('mouseenter', () => {
      img.style.filter = 'drop-shadow(0 0 16px rgba(77,201,255,0.3))';
    });
    img.addEventListener('mouseleave', () => {
      img.style.filter = '';
    });
  });
})();
