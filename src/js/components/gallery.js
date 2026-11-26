import { html } from '../utils/html.js';
import { phone } from './phone.js';

/** Captura n-ésima del proyecto (con su texto alternativo) o portada / marcador si no existe. */
const slot = (project, index) =>
  project.shots[index]
    ? {
        kind: 'image',
        src: project.shots[index],
        alt: (project.shotAlts && project.shotAlts[index]) || `Captura de ${project.name}`
      }
    : { kind: index === 0 ? 'cover' : 'placeholder', src: '', alt: '' };

/** Teléfonos: izquierda · centro (principal) · derecha. */
function mobileGallery(project) {
  const colors = { accent: project.accent, screen: project.screen, ink: project.ink, eager: true };
  const hasShots = project.shots.length > 0;
  const platform = project.platform || 'Mobile';

  return html`<div class="gallery">
    ${
      hasShots &&
      html`<div class="gallery__phone gallery__phone--left">
        ${phone({ ...slot(project, 1), label: '02', ...colors })}
      </div>`
    }
    <div class="gallery__phone gallery__phone--mid">
      ${phone({ ...slot(project, 0), title: project.name, sub: project.client, note: platform, ...colors })}
    </div>
    ${
      hasShots &&
      html`<div class="gallery__phone gallery__phone--right">
        ${phone({ ...slot(project, 2), label: '03', ...colors })}
      </div>`
    }
  </div>`;
}

/** Tablet horizontal: principal + dos laterales y una tira con capturas adicionales. */
function tabletGallery(project) {
  const [main, side1, side2] = [0, 1, 2].map((index) => slot(project, index));
  const frame = (shot, className) =>
    html`<div class="tablet ${className}">
      <img src="${shot.src}" alt="${shot.alt}" decoding="async" />
    </div>`;

  return html`<div class="gallery gallery--tablet">
      ${frame(main, 'tablet--main')}
      <div class="tablet-sides">
        ${frame(side1, 'tablet--side tablet--side-1')}
        ${frame(side2, 'tablet--side tablet--side-2')}
      </div>
    </div>
    <div class="thumb-strip">
      ${(project.extraShots || []).map(
        (extra) =>
          html`<figure class="thumb">
            <div class="tablet">
              <img src="${extra.src}" alt="${extra.alt}" loading="lazy" decoding="async" />
            </div>
            <figcaption>${extra.label}</figcaption>
          </figure>`
      )}
    </div>`;
}

const browserDots = html`<span></span><span></span><span></span>`;

/** Web: marco de navegador con la captura (clicable) y acercamientos; o portada tipográfica sin captura. */
function webGallery(project) {
  if (!project.shots.length) {
    return html`<div class="gallery">
      <div class="gallery__browser">
        <div class="gallery__browser-bar">${browserDots}</div>
        <div class="gallery__screen">
          <small>${project.client} · Web</small>
          <b>${project.name}</b>
          <em>${project.cat}</em>
        </div>
      </div>
    </div>`;
  }

  const shot = slot(project, 0);
  return html`<div class="gallery gallery--web">
      <a
        class="web-frame"
        href="${shot.src}"
        target="_blank"
        rel="noopener"
        aria-label="Ver la captura del portal a tamaño completo (abre en una pestaña nueva)"
      >
        <div class="web-frame__bar">${browserDots}<i>${project.name} — ${project.client}</i></div>
        <img src="${shot.src}" alt="${shot.alt}" width="1914" height="936" decoding="async" />
        <b class="web-frame__zoom">Ampliar ↗</b>
      </a>
    </div>
    <div class="thumb-strip">
      ${(project.webDetails || []).map(
        (detail) =>
          html`<figure class="thumb">
            <a
              class="web-frame web-frame--small"
              href="${detail.src}"
              target="_blank"
              rel="noopener"
              aria-label="Ampliar: ${detail.label}"
            >
              <img
                src="${detail.src}"
                alt="${detail.alt}"
                width="${detail.width}"
                height="${detail.height}"
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption>${detail.label}</figcaption>
          </figure>`
      )}
    </div>`;
}

/** Galería del detalle según el tipo de proyecto + pie de capturas. */
export function projectGallery(project) {
  let gallery;
  if (project.tablet) gallery = tabletGallery(project);
  else if (project.type === 'Web') gallery = webGallery(project);
  else gallery = mobileGallery(project);

  return html`${gallery}${
    project.shots.length > 0 &&
    html`<p class="gallery-caption">${project.shotCap || 'Capturas reales del producto.'}</p>`
  }`;
}
