import { $, $$, listen } from '../utils/dom.js';
import { morph } from '../utils/morph.js';
import { pad } from '../utils/format.js';
import { html } from '../utils/html.js';
import { projects } from '../data/projects.js';
import { stackGroups } from '../data/stack.js';

/**
 * Tecnologías (en minúsculas) usadas por cada proyecto: stack propio, backend relacionado y SDKs nativos,
 * más las arquitecturas implícitas (modular, clean, hexagonal).
 */
const projectTokens = projects.map((project) => {
  const tokens = [
    ...project.tech,
    ...(project.be ? project.be.tech : []),
    ...(project.platforms ? project.platforms.flatMap((platform) => platform.tech) : [])
  ].map((tech) => tech.toLowerCase());

  const arch = (project.arch || '').toLowerCase();
  if (arch.indexOf('modular') === 0) tokens.push('arquitectura modular');
  if (arch.indexOf('clean') > -1) tokens.push('clean architecture');
  if (project.be && /hexagonal/i.test(project.be.scope)) tokens.push('arquitectura hexagonal');
  return tokens;
});

/** ¿En cuántos proyectos de la galería aparece esta tecnología? */
export function projectsUsing(name) {
  const needle = name.toLowerCase().replace(' / ', '/');
  return projectTokens.filter((tokens) =>
    tokens.some((token) => token === needle || token.indexOf(`${needle} `) === 0)
  ).length;
}

/**
 * Sección «Stack»: pestañas por especialidad y panel con fichas.
 * Las clases --a / --b del panel se alternan en cada cambio para reiniciar la animación de entrada.
 */
export function initStack() {
  const root = $('[data-stack]');
  let tab = 0;
  let tabKey = 0;

  function render() {
    const group = stackGroups[tab];
    const items = group.items.map(([name, caption, unmeasured], i) => {
      const used = unmeasured ? 0 : projectsUsing(name);
      const text = used ? `En ${used} ${used === 1 ? 'proyecto' : 'proyectos'}` : caption;
      return html`<div
        class="tech-chip stack-panel__in${used ? ' tech-chip--used' : ''}"
        style="--d: ${i + 2}"
      >
        <b>${name}</b><small>${text}</small>
      </div>`;
    });
    const panelClass = `stack-panel stack-panel--${tabKey % 2 ? 'a' : 'b'} ${
      group.main ? 'stack-panel--main' : 'stack-panel--alt'
    }`;

    morph(
      root,
      html`<div
          class="stack__tabs"
          role="tablist"
          aria-label="Áreas técnicas"
          aria-orientation="vertical"
        >
          ${stackGroups.map(
            (item, i) =>
              html`<button
                type="button"
                class="stack-tab${i === tab ? ' is-selected' : ''}"
                role="tab"
                id="stack-tab-${i}"
                aria-selected="${String(i === tab)}"
                aria-controls="stack-panel"
                tabindex="${i === tab ? 0 : -1}"
                data-tab="${i}"
              >
                <small>${pad(i + 1)}</small><span>${item.name}</span><em>${item.items.length}</em>
              </button>`
          )}
        </div>
        <div
          class="${panelClass}"
          role="tabpanel"
          id="stack-panel"
          aria-labelledby="stack-tab-${tab}"
        >
          <div class="stack-panel__head">
            <h3 class="stack-panel__title display stack-panel__in">${group.name}</h3>
            ${group.main && html`<span class="note stack-panel__in">Especialidad principal</span>`}
          </div>
          <p class="stack-panel__desc stack-panel__in" style="--d: 1">${group.desc}</p>
          <div class="tech-chips">${items}</div>
        </div>`
    );
  }

  function select(index, { focus = false } = {}) {
    if (index === tab) return;
    tab = index;
    tabKey += 1;
    render();
    if (focus) $(`#stack-tab-${index}`, root).focus();
  }

  const stopClick = listen(root, 'click', (event) => {
    const button = event.target.closest('[data-tab]');
    if (button) select(Number(button.dataset.tab));
  });

  // Teclado (patrón WAI-ARIA de pestañas): flechas, Inicio y Fin.
  const stopKeys = listen(root, 'keydown', (event) => {
    if (!event.target.closest('[role="tab"]')) return;
    const last = stackGroups.length - 1;
    const target = {
      ArrowDown: Math.min(tab + 1, last),
      ArrowRight: Math.min(tab + 1, last),
      ArrowUp: Math.max(tab - 1, 0),
      ArrowLeft: Math.max(tab - 1, 0),
      Home: 0,
      End: last
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    if (target === tab) $(`#stack-tab-${tab}`, root).focus();
    else select(target, { focus: true });
  });

  render();
  return () => {
    stopClick();
    stopKeys();
  };
}
