import { html } from '../utils/html.js';
import { pad, longestWord } from '../utils/format.js';
import { icons } from './icons.js';
import { projectGallery } from './gallery.js';

const chips = (items, className = 'chip-list') =>
  html`<div class="${className}">
    ${items.map((item) => html`<span class="chip">${item}</span>`)}
  </div>`;

/** Bloque «caso de estudio»: título a la izquierda, contenido a la derecha. */
const section = (kicker, title, body) =>
  html`<div class="case">
    <h3><small>${kicker}</small>${title}</h3>
    <div class="case__body">${body}</div>
  </div>`;

/** Diagrama de arquitectura (filas con nodos unidos por flechas y conectores entre filas). */
function diagram(project) {
  const rows = project.rows || [];
  if (!rows.length) return '';

  return html`<div class="diagram">
    ${rows.map((row, rowIndex) => {
      const connector =
        rowIndex > 0 && row.con
          ? html`<div class="diagram__connector${row.eco ? ' diagram__connector--eco' : ''}">
              <i></i>${row.con}
            </div>`
          : '';
      const nodes = row.nodes.map(
        (node, nodeIndex) =>
          html`${
            nodeIndex > 0 &&
            html`<span class="diagram__arrow" aria-hidden="true">${icons.diagramArrow}</span>`
          }
            <div class="diagram__node"><b>${node.t}</b><small>${node.s}</small></div>`
      );
      return html`${connector}
        <div class="diagram__label">${row.label}</div>
        <div class="diagram__row">${nodes}</div>`;
    })}
    <p class="diagram__caption">${project.diagCap || ''}</p>
  </div>`;
}

function platformsBlock(project) {
  if (!project.platforms) return '';
  return section(
    'Dos plataformas',
    'SDK nativo',
    html`<div class="platforms">
      ${project.platforms.map(
        (platform) =>
          html`<div class="platform">
            <h4>${platform.name}</h4>
            ${chips(platform.tech)}
            <div class="diagram__label">${platform.label}</div>
            <ul class="responsibilities">
              ${platform.items.map((item) => html`<li>${item}</li>`)}
            </ul>
          </div>`
      )}
    </div>`
  );
}

function backendBlock(project) {
  const { be } = project;
  if (!be) return '';
  return section(
    'Full Stack',
    'Backend relacionado',
    html`<p class="case__text">${be.text}</p>
      ${be.items.length > 0 && chips(be.items, 'chip-list chip-list--spaced')}
      <dl class="tech-grid tech-grid--spaced">
        <div class="tech-cell tech-cell--wide">
          <dt>Tecnologías backend</dt>
          <dd>${be.tech.join(' · ')}</dd>
        </div>
        <div class="tech-cell">
          <dt>Alcance</dt>
          <dd>${be.scope}</dd>
        </div>
      </dl>`
  );
}

/**
 * Hoja de detalle completa (overlay + sheet). `swap` alterna una clase para reiniciar la
 * animación de contenido al navegar entre proyectos; `closing` activa la animación de salida.
 */
export function detailOverlay({ project, projects, swap, closing }) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const related = project.rel ? projects.find((item) => item.id === project.rel.id) : null;
  const platform = project.tablet
    ? 'Tablet · horizontal'
    : project.platform || (project.type === 'Web' ? 'Web' : 'Mobile');

  return html`<div class="overlay${closing ? ' is-closing' : ''}" data-overlay>
    <div
      class="sheet"
      id="sheet"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      aria-label="Detalle del proyecto: ${project.name}"
      style="--surf: ${project.surface}; --scr: ${project.screen}; --ink: ${project.ink}; --fit: ${longestWord(project.name)}; --nfit: ${longestWord(next.name)}"
    >
      <div class="detail-bar">
        <button type="button" class="icon-btn" data-close>
          ${icons.back}<span class="icon-btn__label">Proyectos</span>
        </button>
        <span class="detail-bar__position">${pad(index + 1)} / ${pad(projects.length)}</span>
        <div class="detail-bar__nav">
          <button
            type="button"
            class="icon-btn"
            data-open="${prev.id}"
            aria-label="Proyecto anterior"
          >
            ${icons.prev}
          </button>
          <button
            type="button"
            class="icon-btn"
            data-open="${next.id}"
            aria-label="Proyecto siguiente"
          >
            ${icons.next}
          </button>
          <button type="button" class="icon-btn" data-close aria-label="Cerrar">
            ${icons.close}
          </button>
        </div>
      </div>

      <div class="sheet__content${swap % 2 ? ' sheet__content--alt' : ''}">
        <div class="container">
          <div class="detail-head">
            <div class="detail-head__main">
              <span class="detail-head__client">${project.client} · ${project.cat}</span>
              <h2 class="display">${project.name}</h2>
              <p>${project.short}</p>
              ${chips(project.top)}
            </div>
            <dl class="detail-meta">
              <div>
                <dt>Cliente</dt>
                <dd>${project.clientFull || project.client}</dd>
              </div>
              <div>
                <dt>Plataforma</dt>
                <dd>${platform}</dd>
              </div>
              <div>
                <dt>Participación</dt>
                <dd>${project.parts[0]}</dd>
              </div>
            </dl>
          </div>

          ${projectGallery(project)}

          <div class="detail-sections">
            ${section(
              'Contexto',
              'Descripción',
              html`<p class="case__text">${project.desc}</p>
                ${project.note && html`<span class="note case__note">${project.note}</span>`}`
            )}
            ${
              project.features.length > 0 &&
              section(
                'Producto',
                project.featLabel,
                html`<div class="feature-grid">
                  ${project.features.map(
                    (feature, i) =>
                      html`<div class="feature"><span>${pad(i + 1)}</span>${feature}</div>`
                  )}
                </div>`
              )
            }
            ${platformsBlock(project)}
            ${section(
              'Rol',
              'Mi participación',
              html`${chips(project.parts, 'chip-list chip-list--accent')}
                <ul class="responsibilities">
                  ${project.resp.map((item) => html`<li>${item}</li>`)}
                </ul>`
            )}
            ${section(
              'Técnico',
              'Stack y arquitectura',
              html`<dl class="tech-grid">
                  <div class="tech-cell tech-cell--wide">
                    <dt>${project.techLabel || 'Tecnologías'}</dt>
                    <dd>${project.tech.join(' · ')}</dd>
                  </div>
                  <div class="tech-cell">
                    <dt>Arquitectura</dt>
                    <dd>${project.arch}</dd>
                  </div>
                </dl>
                ${diagram(project)}`
            )}
            ${backendBlock(project)}
            ${
              project.ex &&
              section(
                'Ecosistema',
                'Otra iniciativa',
                html`<div class="extra-initiative">
                  <h4>${project.ex.title}</h4>
                  <p>${project.ex.text}</p>
                  ${chips(project.ex.items)}
                </div>`
              )
            }
            ${
              related &&
              section(
                'Relacionado',
                'Mismo dominio',
                html`<p class="case__text case__text--muted">${project.rel.text}</p>
                  <div class="repo-links repo-links--spaced">
                    <button type="button" class="btn btn--ghost" data-open="${related.id}">
                      ${related.name} →
                    </button>
                  </div>`
              )
            }
            ${
              project.repos &&
              project.repos.length > 0 &&
              section(
                'Código',
                'Repositorios',
                html`<div class="repo-links">
                  ${project.repos.map(
                    (repo) =>
                      html`<a
                        class="btn btn--ghost"
                        href="${repo.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        >${repo.label}${icons.arrowUpRightRound}</a
                      >`
                  )}
                </div>`
              )
            }
          </div>

          <button type="button" class="next-project" data-open="${next.id}">
            <small>Siguiente proyecto · ${pad(((index + 1) % projects.length) + 1)}</small>
            <span class="display">${next.name}</span>
          </button>
        </div>
      </div>
    </div>
  </div>`;
}
