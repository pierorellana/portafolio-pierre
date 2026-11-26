import { $$, listen, createDisposer } from '../utils/dom.js';
import { SITE } from '../data/site.js';
import { onViewportChange } from './responsive.js';

/**
 * Dock de navegación: marca la sección visible.
 * Una sección está «activa» cuando su borde superior supera el 40 % de la altura de la ventana;
 * al llegar al final de la página se activa siempre «contacto».
 */
export function initNavigation() {
  const disposer = createDisposer();
  const links = new Map($$('[data-dock-link]').map((link) => [link.dataset.dockLink, link]));
  let frame = null;
  let current = null;

  function update() {
    frame = null;
    const middle = window.innerHeight * 0.4;
    let active = 'inicio';
    SITE.sectionIds.forEach((id) => {
      const section = id === 'inicio' ? null : document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= middle) active = id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = 'contacto';
    }
    if (active === current) return;

    current = active;
    links.forEach((link, id) => {
      const isActive = id === active;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  const schedule = () => {
    if (frame === null) frame = requestAnimationFrame(update);
  };

  disposer.add(listen(window, 'scroll', schedule, { passive: true }));
  disposer.add(onViewportChange(schedule));
  disposer.add(() => frame !== null && cancelAnimationFrame(frame));
  update();

  return () => disposer.dispose();
}
