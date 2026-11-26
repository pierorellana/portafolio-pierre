import { $, $$, listen, createDisposer } from '../utils/dom.js';
import { prefersReducedMotion, onMotionPreferenceChange } from '../utils/motion.js';
import { pad } from '../utils/format.js';
import { SITE } from '../data/site.js';
import { onViewportChange } from './responsive.js';

/**
 * Animaciones controladas por JavaScript (las demás son CSS):
 *  - revelado de secciones al entrar en pantalla (IntersectionObserver)
 *  - texto «descifrado» del rol, rotador de tecnologías, contadores y tilt del teléfono del hero
 */

// ---------------------------------------------------------------------------
// Revelado de secciones
// ---------------------------------------------------------------------------
export function initScrollReveal() {
  const sections = $$('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('is-visible'));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -6% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
  return () => observer.disconnect();
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#';

/** Rol «MOBILE DEVELOPER»: las letras se descifran de izquierda a derecha. */
function scrambleRole(element, disposer) {
  const target = SITE.heroCode;
  const start = performance.now() + 350;
  const duration = 1150;

  const timer = setInterval(() => {
    const progress = Math.min(1, Math.max(0, (performance.now() - start) / duration));
    const resolved = Math.floor(progress * target.length);
    element.textContent = target
      .split('')
      .map((char, i) =>
        i < resolved || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      )
      .join('');
    if (progress >= 1) clearInterval(timer);
  }, 45);

  disposer.add(() => clearInterval(timer));
}

/** Contadores: cuentan desde 0 con ease-out cúbico tras 1 s de espera. */
function countUp(elements, targets, disposer, { animate }) {
  const format = [(n) => `${n}+`, pad, pad];
  const render = (values) => elements.forEach((el, i) => (el.textContent = format[i](values[i])));
  if (!animate) {
    render(targets);
    return;
  }
  render(targets.map(() => 0));

  const start = performance.now() + 1000;
  const duration = 1500;
  let frame = null;
  const step = () => {
    const progress = Math.min(1, Math.max(0, (performance.now() - start) / duration));
    const eased = 1 - Math.pow(1 - progress, 3);
    render(targets.map((value) => Math.round(value * eased)));
    if (progress < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  disposer.add(() => frame !== null && cancelAnimationFrame(frame));
}

/** Rotador de tecnologías dentro del párrafo de presentación. */
function rotator(box, disposer) {
  const track = $('[data-rotator-track]', box);
  const words = Array.from(track.children);
  let index = 0;
  let widths = null;
  let interval = null;

  const apply = () => {
    track.style.transform = `translateY(-${index * 1.55}em)`;
    box.style.width = widths ? `${widths[index]}px` : 'auto';
  };

  const measure = () => {
    const measured = words.map((word) => Math.ceil(word.getBoundingClientRect().width));
    if (measured.every((width) => width > 0)) {
      widths = measured;
      apply();
    }
  };

  const play = () => {
    if (interval !== null) return;
    interval = setInterval(() => {
      index = (index + 1) % words.length;
      apply();
    }, 2600);
  };
  const pause = () => {
    clearInterval(interval);
    interval = null;
    index = 0;
    apply();
  };

  measure();
  const remeasure = setTimeout(measure, 400);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  if (!prefersReducedMotion()) play();

  disposer.add(onViewportChange(measure));
  disposer.add(onMotionPreferenceChange((reduce) => (reduce ? pause() : play())));
  disposer.add(() => {
    clearTimeout(remeasure);
    clearInterval(interval);
  });
}

/** Inclinación 3D del teléfono según la posición del puntero sobre el escenario. */
function stageTilt(stage, disposer) {
  const tilt = $('[data-stage-tilt]', stage);
  const set = (rx, ry) => {
    tilt.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  disposer.add(
    listen(stage, 'mousemove', (event) => {
      if (prefersReducedMotion()) return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      set(-y * 14, x * 20);
    })
  );
  disposer.add(listen(stage, 'mouseleave', () => set(0, 0)));
}

/** @param {{ stats: number[] }} options cifras finales de los tres contadores del hero */
export function initHeroAnimations({ stats }) {
  const disposer = createDisposer();
  const role = $('[data-hero-code]');
  const reduce = prefersReducedMotion();

  if (!reduce && role) scrambleRole(role, disposer);
  countUp($$('[data-hero-stat]'), stats, disposer, { animate: !reduce });

  const box = $('[data-rotator]');
  if (box) rotator(box, disposer);
  const stage = $('[data-stage]');
  if (stage) stageTilt(stage, disposer);

  return () => disposer.dispose();
}
