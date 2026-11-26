import { $, listen } from '../utils/dom.js';
import { SITE } from '../data/site.js';

const LABELS = { '': 'Copiar', ok: 'Copiado ✓', fail: 'Selecciona y copia' };

/** Copia con la API moderna y, si no está disponible (http, WebView), con un campo temporal. */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.appendChild(field);
  field.select();
  try {
    if (!document.execCommand('copy')) throw new Error('copy command rejected');
  } finally {
    field.remove();
  }
}

/** Botón «Copiar correo» con estado temporal («Copiado ✓»). */
export function initContact() {
  const button = $('[data-copy-email]');
  const label = $('[data-copy-label]', button);
  let timer = null;

  const show = (state) => {
    label.textContent = LABELS[state];
    clearTimeout(timer);
    timer = setTimeout(() => (label.textContent = LABELS['']), 1800);
  };

  const stop = listen(button, 'click', async () => {
    try {
      await copyText(SITE.email);
      show('ok');
    } catch {
      show('fail');
    }
  });

  return () => {
    stop();
    clearTimeout(timer);
  };
}
