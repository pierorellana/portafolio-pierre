import { $$, createDisposer } from '../utils/dom.js';
import { onViewportChange } from './responsive.js';

/**
 * Accesibilidad de las galerías con desplazamiento horizontal.
 *
 * En móvil las galerías del detalle son carruseles con scroll-snap. Una región que se desplaza
 * debe poder enfocarse con el teclado: solo cuando realmente desborda (scrollWidth > clientWidth)
 * se le añade tabindex y rol de grupo con etiqueta. Se reevalúa tras cada render y al redimensionar.
 */
const SCROLLER_SELECTOR = '.gallery, .tablet-sides, .thumb-strip';
const LABEL = 'Capturas del proyecto (desplazable horizontalmente)';

function refresh(root) {
  $$(SCROLLER_SELECTOR, root).forEach((element) => {
    const scrolls = element.scrollWidth > element.clientWidth + 1;
    if (scrolls) {
      element.setAttribute('tabindex', '0');
      element.setAttribute('role', 'group');
      element.setAttribute('aria-label', LABEL);
    } else {
      ['tabindex', 'role', 'aria-label'].forEach((name) => element.removeAttribute(name));
    }
  });
}

/** @returns {{ refresh: () => void, dispose: () => void }} */
export function initGalleries(root) {
  const disposer = createDisposer();
  const update = () => refresh(root);
  disposer.add(onViewportChange(update));
  return { refresh: update, dispose: () => disposer.dispose() };
}
