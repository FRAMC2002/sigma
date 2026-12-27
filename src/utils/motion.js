/**
 * Sigma PAES — Motor de Micro-Interacciones y Animaciones Fluidas
 * - Seguimiento suave de cursor (--mx, --my) con tinte propio de cada tarjeta
 * - Inclinación 3D sutil (--rx, --ry, máx. ±2.2°) solo en escritorio con puntero fino
 * - Profundidad del topbar sticky (.is-scrolled) al hacer scroll
 * - Onda táctil (ripple) teñida según el color de cada eje/botón al hacer clic
 * - Animación de contadores numéricos ([data-count-to]) con easeOutCubic
 * - Animación de anillos circulares (.axis-ring-fg[data-ring-target])
 * - Scroll-reveal elegante con IntersectionObserver (.reveal-on-scroll)
 */

let initialized = false;
let activeTiltCard = null;

const GLOW_SELECTOR =
  '.interactive-card, .axis-card, .teacher-kpi-card, .teacher-rec-card, .teacher-axis-card, .teacher-group-card, .ensayo-pick-card, .chapter-card, .student-row-card';

const TILT_SELECTOR = '.interactive-card, .axis-card';

const RIPPLE_SELECTOR =
  '.btn-interactive, .interactive-card, .axis-card, .drawer-link, .teacher-tab-btn, .filter-pill-btn, .home-teacher-top-btn';

const MAX_TILT_DEG = 2.2;

function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function canUseFineHover() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function resetTilt(card) {
  if (!card) return;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
}

function syncTopbarDepth() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const topbar = document.querySelector('.portal-topbar');
  if (!topbar) return;
  topbar.classList.toggle('is-scrolled', window.scrollY > 12);
}

export function initMotionEngine() {
  if (initialized) return;
  initialized = true;

  syncTopbarDepth();
  window.addEventListener('scroll', syncTopbarDepth, { passive: true });

  document.addEventListener('pointermove', (event) => {
    if (!canUseFineHover()) return;

    const card = event.target && event.target.closest ? event.target.closest(GLOW_SELECTOR) : null;
    if (!card) {
      if (activeTiltCard) {
        resetTilt(activeTiltCard);
        activeTiltCard = null;
      }
      return;
    }

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    if (!isReducedMotion() && card.matches && card.matches(TILT_SELECTOR)) {
      if (activeTiltCard && activeTiltCard !== card) {
        resetTilt(activeTiltCard);
      }
      const rx = clamp((0.5 - py) * (MAX_TILT_DEG * 2), -MAX_TILT_DEG, MAX_TILT_DEG);
      const ry = clamp((px - 0.5) * (MAX_TILT_DEG * 2), -MAX_TILT_DEG, MAX_TILT_DEG);
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      activeTiltCard = card;
    } else if (activeTiltCard && activeTiltCard !== card) {
      resetTilt(activeTiltCard);
      activeTiltCard = null;
    }
  });

  document.addEventListener(
    'pointerleave',
    (event) => {
      const card = event.target && event.target.closest ? event.target.closest(TILT_SELECTOR) : null;
      if (card) {
        resetTilt(card);
        if (activeTiltCard === card) activeTiltCard = null;
      }
    },
    true
  );

  document.addEventListener('pointerout', (event) => {
    const card = event.target && event.target.closest ? event.target.closest(TILT_SELECTOR) : null;
    if (!card) return;
    if (event.relatedTarget && card.contains(event.relatedTarget)) return;
    resetTilt(card);
    if (activeTiltCard === card) activeTiltCard = null;
  });

  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const target = event.target && event.target.closest ? event.target.closest(RIPPLE_SELECTOR) : null;
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;

    target.appendChild(ripple);
    window.setTimeout(() => {
      ripple.remove();
    }, 580);
  });
}

export function animateNumericCounters(root) {
  if (!root || typeof window === 'undefined') return;
  const reduced = isReducedMotion();
  const nodes = root.querySelectorAll('[data-count-to]');
  if (!nodes.length) return;

  nodes.forEach((el) => {
    const target = Number(el.dataset.countTo);
    if (!Number.isFinite(target)) return;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const formattedFinal = `${prefix}${Math.round(target)}${suffix}`;

    if (reduced || target === 0) {
      el.textContent = formattedFinal;
      return;
    }

    const duration = 520;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formattedFinal;
      }
    }

    window.requestAnimationFrame(step);
  });
}

export function animateProgressRings(root) {
  if (!root || typeof window === 'undefined') return;
  const rings = root.querySelectorAll('.axis-ring-fg[data-ring-target]');
  if (!rings.length) return;
  const reduced = isReducedMotion();

  rings.forEach((ring) => {
    const target = ring.dataset.ringTarget;
    const circ = ring.dataset.ringCirc;
    if (target === undefined) return;

    if (reduced || circ === undefined) {
      ring.style.strokeDashoffset = String(target);
      return;
    }

    ring.style.transition = 'none';
    ring.style.strokeDashoffset = String(circ);
  });

  if (reduced) return;

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      rings.forEach((ring) => {
        const target = ring.dataset.ringTarget;
        if (target === undefined) return;
        ring.style.transition = '';
        ring.style.strokeDashoffset = String(target);
      });
    });
  });
}

export function initScrollReveals(root) {
  if (!root || typeof window === 'undefined') return;
  syncTopbarDepth();

  const targets = root.querySelectorAll('.reveal-on-scroll');
  if (!targets.length) return;

  if (isReducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh && rect.bottom > 0) {
      el.classList.add('is-visible');
      return;
    }
    observer.observe(el);
  });
}
