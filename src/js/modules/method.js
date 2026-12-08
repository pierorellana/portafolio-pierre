import { $ } from '../utils/dom.js';
import { morph } from '../utils/morph.js';
import { pad } from '../utils/format.js';
import { html } from '../utils/html.js';
import { aiWork, architectures } from '../data/method.js';
import { projectsUsing } from './stack.js';

/** Sección «Método»: trabajo con agentes de IA (SDD) y arquitecturas usadas en los proyectos. */
export function initMethod() {
  const root = $('[data-method]');
  if (!root) return undefined;

  morph(
    root,
    html`<article class="ai reveal" style="--d: 3">
        <div class="ai__intro">
          <h3 class="ai__title display">${aiWork.title}</h3>
          <p class="ai__lead">${aiWork.lead}</p>
          <ul class="ai__tools" aria-label="Agentes con los que trabajo">
            ${aiWork.tools.map(
              ([name, maker]) => html`<li class="tool"><b>${name}</b><small>${maker}</small></li>`
            )}
          </ul>
        </div>
        <div class="ai__flow">
          <div class="ai__method">
            <b>${aiWork.methodName}</b>
            <span>${aiWork.methodDesc}</span>
          </div>
          <ol class="steps">
            ${aiWork.steps.map(
              ([name, text], i) =>
                html`<li class="step">
                  <small>${pad(i + 1)}</small>
                  <div><h4>${name}</h4><p>${text}</p></div>
                </li>`
            )}
          </ol>
        </div>
      </article>

      <div class="subhead"><h3>${architectures.title}</h3><span>${architectures.lead}</span></div>
      <div class="arch-grid">
        ${architectures.items.map((item, i) => {
          const used = projectsUsing(item.stackName);
          return html`<article class="arch reveal" style="--d: ${i + 3}">
            <small>${pad(i + 1)}</small>
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            ${
              used > 0 &&
              html`<span class="arch__count">En ${used} ${used === 1 ? 'proyecto' : 'proyectos'}</span>`
            }
          </article>`;
        })}
      </div>
      <p class="arch-also reveal" style="--d: 6">
        <span>${architectures.alsoLabel}</span>
        ${architectures.also.map((name) => html`<span class="pill">${name}</span>`)}
      </p>`
  );

  return undefined;
}
