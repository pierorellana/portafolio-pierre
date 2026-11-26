import { raw } from '../utils/html.js';

/** Iconos SVG en línea (idénticos a los del prototipo). Se usan como fragmentos de confianza. */
const svg = (attrs, paths) =>
  raw(`<svg viewBox="0 0 24 24" ${attrs} aria-hidden="true">${paths}</svg>`);

export const icons = {
  arrowRight: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"',
    '<path d="M5 12h14M13 6l6 6-6 6"></path>'
  ),
  arrowRightSimple: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"',
    '<path d="M5 12h14M13 6l6 6-6 6"></path>'
  ),
  arrowUpRight: svg(
    'fill="none" stroke="currentColor" stroke-width="2"',
    '<path d="M7 17L17 7M8 7h9v9"></path>'
  ),
  arrowUpRightRound: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"',
    '<path d="M7 17L17 7M8 7h9v9"></path>'
  ),
  back: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"',
    '<path d="M19 12H5M11 6l-6 6 6 6"></path>'
  ),
  prev: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"',
    '<path d="M15 6l-6 6 6 6"></path>'
  ),
  next: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"',
    '<path d="M9 6l6 6-6 6"></path>'
  ),
  close: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"',
    '<path d="M6 6l12 12M18 6L6 18"></path>'
  ),
  diagramArrow: svg(
    'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"',
    '<path d="M5 12h14M13 6l6 6-6 6"></path>'
  )
};
