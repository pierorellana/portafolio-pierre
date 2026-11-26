import { $, $$, listen, createDisposer } from '../utils/dom.js';
import { morph } from '../utils/morph.js';
import { prefersReducedMotion } from '../utils/motion.js';
import { detailOverlay } from '../components/projectDetail.js';

const CLOSE_DURATION = 320; // ms — coincide con ovOut / sheetOut
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Detalle de proyecto (overlay + hoja).
 *
 *  - Se abre desde cualquier elemento con `data-open="<id>"` y se cierra con `data-close`,
 *    clic en el fondo o Escape.
 *  - Navegar entre proyectos reutiliza la hoja (morph) y solo reinicia el contenido.
 *  - Mientras está abierto: se bloquea el scroll de la página, el resto del documento queda `inert`,
 *    el foco se mantiene dentro de la hoja y se restaura al cerrar.
 *
 * @param {{ projects: object[], galleries: { refresh: () => void } }} options
 */
export function initProjectDetail({ projects, galleries }) {
  const disposer = createDisposer();
  const root = $('[data-detail-root]');
  const background = $$('[data-page], [data-dock]');

  let openId = null;
  let closing = false;
  let swap = 0;
  let closeTimer = null;
  let lastFocus = null;
  let stopKeys = null;

  function render() {
    const project = projects.find((item) => item.id === openId);
    morph(root, project ? detailOverlay({ project, projects, swap, closing }) : '');
    galleries.refresh();
  }

  function lockPage() {
    document.documentElement.classList.add('is-scroll-locked');
    background.forEach((element) => element.setAttribute('inert', ''));
    stopKeys = listen(document, 'keydown', onKeydown);
  }

  function unlockPage() {
    document.documentElement.classList.remove('is-scroll-locked');
    background.forEach((element) => element.removeAttribute('inert'));
    if (stopKeys) stopKeys();
    stopKeys = null;
  }

  function open(id, opener = null) {
    if (!projects.some((project) => project.id === id)) return;

    clearTimeout(closeTimer); // reabrir durante la animación de salida cancela el cierre
    closeTimer = null;
    closing = false;

    const wasOpen = openId !== null;
    const changed = openId !== id;
    // Safari no enfoca los botones al hacer clic: se recuerda el elemento que abrió el detalle.
    if (!wasOpen) lastFocus = opener || document.activeElement;
    if (wasOpen) swap += 1;
    openId = id;
    render();
    if (!wasOpen) lockPage();

    if (changed) {
      const sheet = $('#sheet', root);
      sheet.scrollTop = 0;
      sheet.focus({ preventScroll: true });
    }
  }

  function finishClose() {
    closeTimer = null;
    openId = null;
    closing = false;
    render();
    unlockPage();
    if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }

  function close() {
    if (openId === null || closing) return;
    closing = true;
    render();
    closeTimer = setTimeout(finishClose, prefersReducedMotion() ? 0 : CLOSE_DURATION);
  }

  /** Mantiene el foco dentro de la hoja al tabular. */
  function trapFocus(event) {
    const sheet = $('#sheet', root);
    if (!sheet) return;
    const items = $$(FOCUSABLE, sheet).filter((element) => element.offsetParent !== null);
    if (!items.length) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === sheet)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /**
   * Red de seguridad: si tras tabular el foco salió de la hoja (Safari no tabula enlaces, así que
   * «el último elemento» puede no ser alcanzable), se devuelve al primero / último elemento.
   */
  function keepFocusInside(backwards) {
    const sheet = $('#sheet', root);
    if (!sheet || sheet.contains(document.activeElement)) return;
    const items = $$(FOCUSABLE, sheet).filter((element) => element.offsetParent !== null);
    const target = backwards ? items[items.length - 1] : items[0];
    (target || sheet).focus();
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      trapFocus(event);
      const backwards = event.shiftKey;
      requestAnimationFrame(() => keepFocusInside(backwards));
    }
  }

  disposer.add(
    listen(document, 'click', (event) => {
      const opener = event.target.closest('[data-open]');
      if (opener) {
        open(opener.dataset.open, opener);
      } else if (event.target.closest('[data-close]') || event.target.matches('[data-overlay]')) {
        close();
      }
    })
  );

  disposer.add(() => {
    clearTimeout(closeTimer);
    if (openId !== null) {
      openId = null;
      render();
      unlockPage();
    }
  });

  return () => disposer.dispose();
}
