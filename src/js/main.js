/**
 * Punto de entrada del portafolio.
 * Cada módulo se inicializa de forma independiente y devuelve su función de limpieza.
 */
import { $ } from './utils/dom.js';
import { SITE } from './data/site.js';
import { projects } from './data/projects.js';
import { initProjects } from './modules/projects.js';
import { initExperience } from './modules/experience.js';
import { initStack } from './modules/stack.js';
import { initMethod } from './modules/method.js';
import { initGalleries } from './modules/gallery.js';
import { initProjectDetail } from './modules/modals.js';
import { initNavigation } from './modules/navigation.js';
import { initScrollReveal, initHeroAnimations } from './modules/animations.js';
import { initContact } from './modules/contact.js';

function init() {
  const mobileProjects = projects.filter((project) => project.type === 'Mobile').length;
  const galleries = initGalleries($('[data-detail-root]'));

  const cleanups = [
    initProjects(),
    initExperience(),
    initStack(),
    initMethod(),
    galleries.dispose,
    initProjectDetail({ projects, galleries }),
    initNavigation(),
    initScrollReveal(),
    initHeroAnimations({ stats: [SITE.yearsOfExperience, projects.length, mobileProjects] }),
    initContact()
  ].filter(Boolean);

  // Útil en pruebas y para recargar el módulo en caliente: window.__portfolio.destroy()
  window.__portfolio = {
    destroy: () =>
      cleanups
        .splice(0)
        .reverse()
        .forEach((cleanup) => cleanup())
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
