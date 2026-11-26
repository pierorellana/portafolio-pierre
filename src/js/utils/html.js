/**
 * Plantillas HTML con escapado automático.
 *
 *   html`<p>${texto}</p>`           → los valores se escapan
 *   html`<ul>${items.map(...)}</ul>` → los arrays (de html``) se concatenan
 *   raw('<b>ok</b>')                 → inserta HTML de confianza sin escapar
 */
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

class SafeHtml {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

export const raw = (value) => new SafeHtml(String(value));

const render = (value) => {
  if (value == null || value === false || value === true) return '';
  if (value instanceof SafeHtml) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return escapeHtml(value);
};

/** Convierte un valor de plantilla (html``, array de html`` o texto) en la cadena HTML final. */
export const toMarkup = render;

export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i += 1) out += render(values[i]) + strings[i + 1];
  return new SafeHtml(out);
}
