import { $, listen } from '../utils/dom.js';
import { morph } from '../utils/morph.js';
import { pad } from '../utils/format.js';
import { html } from '../utils/html.js';
import { projects } from '../data/projects.js';
import { featuredCard, miniCard } from '../components/projectCard.js';

const FILTERS = ['Todos', 'Mobile', 'Web'];
const countByType = (list, type) => list.filter((project) => project.type === type).length;

/**
 * Sección «Proyectos»: filtro Todos / Mobile / Web y rejillas de tarjetas.
 * Cada cambio de filtro reconcilia el DOM (morph) para conservar las transiciones de las tarjetas.
 */
export function initProjects() {
  const section = $('#proyectos');
  const filtersEl = $('[data-filters]', section);
  const featuredEl = $('[data-featured-grid]', section);
  const featuredCountEl = $('[data-featured-count]', section);
  const moreEl = $('[data-more-grid]', section);
  const moreCountEl = $('[data-more-count]', section);
  let filter = 'Todos';

  const counts = {
    Todos: projects.length,
    Mobile: countByType(projects, 'Mobile'),
    Web: countByType(projects, 'Web')
  };

  function render() {
    const matches = (project) => filter === 'Todos' || project.type === filter;
    const featured = projects.filter((project) => project.featured && matches(project));
    const more = projects.filter((project) => !project.featured && matches(project));

    morph(
      filtersEl,
      FILTERS.map(
        (label) =>
          html`<button
            type="button"
            class="${filter === label ? 'is-selected' : ''}"
            aria-pressed="${String(filter === label)}"
            data-filter="${label}"
          >
            ${label}<em>${counts[label]}</em>
          </button>`
      )
    );

    morph(
      featuredEl,
      html`${featured.map((project, i) => featuredCard(project, i, projects))}${
        featured.length === 0 &&
        html`<div class="empty-state">
          <span
            >Los cuatro proyectos destacados son Mobile: Star Circle, Servientrega Courier, Solca
            App y ASUR App.</span
          >
          <button type="button" class="btn btn--ghost" data-filter="Todos">Ver destacados</button>
        </div>`
      }`
    );
    featuredCountEl.textContent = featured.length ? `${pad(featured.length)} · Mobile` : '00';

    morph(
      moreEl,
      more.map((project, i) => miniCard(project, i, projects))
    );
    const breakdown =
      filter === 'Todos'
        ? ` · ${countByType(more, 'Mobile')} Mobile · ${countByType(more, 'Web')} Web`
        : '';
    moreCountEl.textContent = pad(more.length) + breakdown;
  }

  const stop = listen(section, 'click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button || !section.contains(button)) return;
    filter = button.dataset.filter;
    render();
  });

  render();
  return stop;
}
