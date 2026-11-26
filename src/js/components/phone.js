import { html } from '../utils/html.js';

/**
 * Mockup de teléfono. Tres variantes:
 *  - image: captura real de la app
 *  - cover: portada tipográfica (cuando no hay captura)
 *  - placeholder: marcador numerado (cuando faltan capturas)
 *
 * Los colores llegan como Custom Properties (--phone-accent / --phone-screen / --phone-ink).
 * `eager`: carga inmediata de la captura (galería del detalle); por defecto es diferida.
 */
const titleSizeClass = (title) => {
  const { length } = title;
  if (length <= 8) return '';
  return length <= 12 ? ' phone__title--md' : ' phone__title--sm';
};

export function phone({
  kind = 'cover',
  src = '',
  alt = '',
  title = 'Star Circle',
  sub = 'Teojama · Mobile',
  note = '',
  label = '02',
  eager = false,
  accent,
  screen,
  ink
} = {}) {
  const variant = kind === 'image' && !src ? 'placeholder' : kind;
  const colors = [
    accent && `--phone-accent:${accent}`,
    screen && `--phone-screen:${screen}`,
    ink && `--phone-ink:${ink}`
  ].filter(Boolean);

  const content = {
    image: html`<img
      class="phone__image"
      src="${src}"
      alt="${alt}"
      loading="${eager ? 'eager' : 'lazy'}"
      decoding="async"
    />`,
    cover: html`
      <span class="phone__ring phone__ring--lg" aria-hidden="true"></span>
      <span class="phone__ring phone__ring--sm" aria-hidden="true"></span>
      <span class="phone__cover">
        <span class="phone__sub">${sub}</span>
        <span class="phone__title${titleSizeClass(title)}">${title}</span>
        <span class="phone__rule"></span>
        ${note && html`<span class="phone__note">${note}</span>`}
      </span>
    `,
    placeholder: html`<span class="phone__placeholder"
      ><span class="phone__label">${label}</span></span
    >`
  }[variant];

  return html`<span class="phone" ${colors.length ? html` style="${colors.join(';')}"` : ''}
    ><span class="phone__body"
      ><span class="phone__screen"
        ><span class="phone__island" aria-hidden="true"></span>${content}<span
          class="phone__home"
          aria-hidden="true"
        ></span></span></span
  ></span>`;
}
