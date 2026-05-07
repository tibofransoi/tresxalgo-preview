/**
 * TresxAlgo Starfield Canvas
 * 80–120 stars, ~30% twinkle, 30fps, pauses when tab hidden.
 * Disabled entirely for prefers-reduced-motion.
 */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    zIndex: '-1',
    opacity: '0.6',
    pointerEvents: 'none',
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let stars = [];
  let rafId = null;
  let lastTime = 0;
  const TARGET_FPS = 30;
  const FRAME_MS = 1000 / TARGET_FPS;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    const area = canvas.width * canvas.height;
    const count = Math.round(Math.min(120, Math.max(80, area / 12000)));
    stars = Array.from({ length: count }, () => ({
      x:        Math.random() * canvas.width,
      y:        Math.random() * canvas.height,
      r:        Math.random() * 1 + 0.5,         // 0.5–1.5 px
      twinkle:  Math.random() < 0.3,
      phase:    Math.random() * Math.PI * 2,
      speed:    (Math.random() * 3 + 3) * 1000,  // 3–6 s cycle
    }));
  }

  function draw(now) {
    if (now - lastTime < FRAME_MS) {
      rafId = requestAnimationFrame(draw);
      return;
    }
    lastTime = now;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const s of stars) {
      let alpha = 1;
      if (s.twinkle) {
        alpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin((now / s.speed) * Math.PI * 2 + s.phase));
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  function start() {
    if (!rafId) rafId = requestAnimationFrame(draw);
  }

  function stop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });

  resize();
  start();
})();
