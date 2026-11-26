import { html } from '../utils/html.js';
import { pad, longestWord } from '../utils/format.js';
import { icons } from './icons.js';
import { phone } from './phone.js';

const FEATURED_PATTERN = ['wide', 'narrow', 'narrow', 'wide'];

/** Primera / segunda captura del proyecto, o portada / marcador si no existe. */
const slot = (project, index) =>
  project.shots[index]
    ? { kind: 'image', src: project.shots[index], alt: '' }
    : { kind: index === 0 ? 'cover' : 'placeholder', src: '', alt: '' };

const colors = (project) =>
  `--surf: ${project.surface}; --ink: ${project.ink}; --scr: ${project.screen}`;

/** Tarjeta destacada (grande, con teléfonos decorativos). */
export function featuredCard(project, position, allProjects) {
  const number = pad(allProjects.indexOf(project) + 1);
  const main = slot(project, 0);
  const back = slot(project, 1);
  const phoneColors = { accent: project.accent, screen: project.screen, ink: project.ink };

  return html`<button
    type="button"
    class="project-card project-card--${FEATURED_PATTERN[position % 4]}"
    style="--surf: ${project.surface}; --ink: ${project.ink}; --d: ${position}; --fit: ${longestWord(project.name)}"
    data-open="${project.id}"
    aria-label="Ver detalle: ${project.name}, ${project.client}"
  >
    <span class="project-card__top"
      ><span class="project-card__number">${number} · ${project.client}</span
      ><span class="tags"
        >${project.fs && project.type === 'Mobile' && html`<span class="tag tag--solid">Mobile + Backend</span>`}<span
          class="tag"
          >${project.type}</span
        ></span
      ></span
    >
    <span class="project-card__category">${project.cat}</span>
    <span class="project-card__title display">${project.name}</span>
    <span class="project-card__summary">${project.short}</span>
    <span class="project-card__bottom">
      <span class="tags">${project.top.map((tag) => html`<span class="tag">${tag}</span>`)}</span>
      <span class="project-card__open">Ver detalle ${icons.arrowRight}</span>
    </span>
    <span class="project-card__phone-back" aria-hidden="true"
      >${phone({ ...back, ...phoneColors, label: '02' })}</span
    >
    <span class="project-card__phone" aria-hidden="true"
      >${phone({ ...main, ...phoneColors, title: project.name, sub: project.client })}</span
    >
  </button>`;
}

/** Texto de la insignia de una tarjeta compacta. */
const badgeFor = (project) => {
  if (project.note) return project.id === 'tesis' ? 'Tesis' : 'Demo';
  return project.fs ? 'Full Stack' : '';
};

/** Zona visual de una tarjeta compacta: navegador (web), tablet o teléfono. */
function miniVisual(project) {
  const first = project.shots[0];
  const fallback = html`<i>${project.name}<small>${project.client}</small></i>`;

  if (project.type === 'Web') {
    return html`<span class="mini-card__browser"
      ><span class="mini-card__browser-bar"><span></span><span></span><span></span></span
      >${first ? html`<img class="mini-card__web-shot" src="${first}" alt="" loading="lazy" decoding="async" />` : fallback}</span
    >`;
  }
  if (project.tablet) {
    return html`<span class="mini-card__tablet"
      ><img src="${first}" alt="" loading="lazy" decoding="async"
    /></span>`;
  }
  return html`<span class="mini-card__phone"
    >${first ? html`<img class="mini-card__shot" src="${first}" alt="" loading="lazy" decoding="async" />` : fallback}</span
  >`;
}

/** Tarjeta compacta («Más proyectos»). */
export function miniCard(project, position, allProjects) {
  const badge = badgeFor(project);
  return html`<button
    type="button"
    class="mini-card${project.type === 'Web' ? ' mini-card--web' : ''}"
    style="${colors(project)}; --d: ${position}"
    data-open="${project.id}"
    aria-label="Ver detalle: ${project.name}, ${project.client}"
  >
    <span class="mini-card__visual" aria-hidden="true">
      <span class="mini-card__visual-label"
        ><span>${pad(allProjects.indexOf(project) + 1)}</span
        ><span class="${badge && 'badge'}">${badge}</span></span
      >
      ${miniVisual(project)}
    </span>
    <span class="mini-card__body">
      <span class="mini-card__client">${project.client} · ${project.cat}</span>
      <span class="mini-card__name">${project.name}</span>
      <span class="mini-card__summary">${project.short}</span>
      <span class="mini-card__footer"
        ><span class="mini-tags"
          >${project.top.map((tag) => html`<span class="mini-tag">${tag}</span>`)}</span
        ></span
      >
    </span>
  </button>`;
}
