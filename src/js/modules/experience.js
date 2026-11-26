import { $ } from '../utils/dom.js';
import { morph } from '../utils/morph.js';
import { html } from '../utils/html.js';
import { jobs } from '../data/experience.js';
import { projectById } from '../data/projects.js';
import { icons } from '../components/icons.js';

function jobItem(job, index) {
  const links = job.links.map(projectById);
  return html`<article class="job reveal${job.edu ? ' job--edu' : ''}" style="--d: ${index}">
    <div>
      <div class="job__years">${job.years}</div>
      ${job.current && html`<span class="job__badge">Actual</span>`}
      ${job.edu && html`<span class="job__badge job__badge--edu">Formación</span>`}
    </div>
    <div>
      <h3>${job.role}</h3>
      <div class="job__company">${job.company}</div>
      <p class="job__desc">${job.desc}</p>
      <div class="job__row">
        ${
          job.tech.length > 0 &&
          html`<div>
            <div class="job__label">${job.techLabel}</div>
            <div class="tags">
              ${job.tech.map((tech) => html`<span class="pill">${tech}</span>`)}
            </div>
          </div>`
        }
        <div>
          <div class="job__label">${job.linkLabel || 'Proyectos relacionados'}</div>
          <div class="tags">
            ${links.map(
              (project) =>
                html`<button type="button" class="project-link" data-open="${project.id}">
                  ${project.name}${icons.arrowUpRight}
                </button>`
            )}
          </div>
        </div>
      </div>
      ${job.extra && html`<div class="job__extra">${job.extra}</div>`}
    </div>
  </article>`;
}

/** Línea de tiempo de «Experiencia» generada desde data/experience.js. */
export function initExperience() {
  morph($('[data-timeline]'), jobs.map(jobItem));
}
