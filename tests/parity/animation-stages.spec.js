import { test, expect } from '@playwright/test';
import { proto, mine, PROJECTS } from '../helpers/sites.js';
import { PAIRS_ANIMATED } from '../helpers/pairs.js';

/**
 * Animaciones por etapas. Todas las animaciones y transiciones CSS se congelan al crearse y luego se
 * posicionan en instantes concretos (Web Animations API). En cada instante se comparan las propiedades
 * que animan (opacidad, transform, translate, filter, sombras, relleno…) de cada par de componentes.
 * Así se verifica la secuencia completa — curvas, retardos escalonados, escalas, rotaciones — y no solo
 * el estado final.
 */
const TIMES = [0, 150, 400, 750, 1200, 2000, 4000];
const PROPS = [
  'opacity',
  'transform',
  'translate',
  'filter',
  'box-shadow',
  'background-size',
  'background-color',
  'color',
  'clip-path'
];

const FREEZE = () => {
  // Congela cada animación en t = 0 en cuanto aparece (también las de nodos creados después).
  const seen = new WeakSet();
  const tick = () => {
    for (const animation of document.getAnimations()) {
      if (seen.has(animation)) continue;
      seen.add(animation);
      animation.pause();
      animation.currentTime = 0;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

async function openFrozen(browser, site) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference'
  });
  const page = await context.newPage();
  await page.addInitScript(FREEZE);
  await page.goto(site.url, { waitUntil: 'load' });
  await page.waitForTimeout(300);
  return { context, page };
}

const setTime = (page, ms) =>
  page.evaluate((t) => {
    document.getAnimations().forEach((animation) => {
      animation.currentTime = t;
    });
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }, ms);

/** Valores de las propiedades animadas, por par y elemento. */
const sample = (page, selectors) =>
  page.evaluate(
    ([list, props]) =>
      list.map((selector) =>
        Array.from(document.querySelectorAll(selector)).map((el) => {
          const style = getComputedStyle(el);
          return props.map((prop) => style.getPropertyValue(prop)).join(' ¦ ');
        })
      ),
    [selectors, PROPS]
  );

async function compareAt(pageA, pageB, pairs, times, problems, label) {
  for (const time of times) {
    await Promise.all([setTime(pageA, time), setTime(pageB, time)]);
    const [a, b] = await Promise.all([
      sample(
        pageA,
        pairs.map((p) => p[0])
      ),
      sample(
        pageB,
        pairs.map((p) => p[1])
      )
    ]);
    pairs.forEach(([p, m], i) => {
      if (a[i].length !== b[i].length) {
        problems.push(`${label} t=${time} ${p} ↔ ${m}: ${a[i].length} vs ${b[i].length} elementos`);
        return;
      }
      a[i].forEach((value, index) => {
        if (value !== b[i][index])
          problems.push(`${label} t=${time} ${p} ↔ ${m} #${index}: «${value}» ≠ «${b[i][index]}»`);
      });
    });
  }
}

test('carga de la página: hero, tarjetas y dock en cada etapa', async ({ browser }) => {
  const [A, B] = await Promise.all([openFrozen(browser, proto), openFrozen(browser, mine)]);
  const problems = [];

  // Cordura: las animaciones realmente se mueven (la prueba no compara valores constantes).
  // Las animaciones terminadas dejan de poder reposicionarse, por eso se mide el inicio antes y el final después.
  const probe = ['.hero__line > span', '.project-card', '.dock'];
  await setTime(B.page, 0);
  const start = await sample(B.page, probe);
  await compareAt(A.page, B.page, PAIRS_ANIMATED.home, TIMES, problems, 'carga');
  const end = await sample(B.page, probe);
  probe.forEach((selector, i) => expect(start[i], `${selector} se anima`).not.toEqual(end[i]));

  await Promise.all([A.context.close(), B.context.close()]);
  expect(problems.slice(0, 20)).toEqual([]);
});

test('revelado al hacer scroll: cada sección en cada etapa', async ({ browser }) => {
  const [A, B] = await Promise.all([openFrozen(browser, proto), openFrozen(browser, mine)]);
  const problems = [];
  for (const id of ['proyectos', 'experiencia', 'stack', 'sobre', 'contacto']) {
    await Promise.all(
      [A.page, B.page].map((page) =>
        page.evaluate(
          (target) => document.getElementById(target).scrollIntoView({ block: 'start' }),
          id
        )
      )
    );
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(300)));
    await compareAt(A.page, B.page, PAIRS_ANIMATED.reveal, TIMES, problems, `revelado ${id}`);
  }
  await Promise.all([A.context.close(), B.context.close()]);
  expect(problems.slice(0, 20)).toEqual([]);
});

test('apertura del detalle: overlay, hoja, galería y cambio de proyecto', async ({ browser }) => {
  const [A, B] = await Promise.all([openFrozen(browser, proto), openFrozen(browser, mine)]);
  const problems = [];
  for (const project of [PROJECTS[0], PROJECTS[11], PROJECTS[14]]) {
    await Promise.all(
      [A.page, B.page].map((page) =>
        page.evaluate(
          (label) => document.querySelector(`[aria-label="${label}"]`).click(),
          project.label
        )
      )
    );
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(250)));
    await compareAt(
      A.page,
      B.page,
      PAIRS_ANIMATED.detail,
      TIMES,
      problems,
      `detalle ${project.id}`
    );
    // cambio de proyecto (swapIn) dentro de la hoja abierta
    await Promise.all([
      A.page.evaluate(() =>
        document.querySelector('.dbar-r .ibtn[aria-label="Proyecto siguiente"]').click()
      ),
      B.page.evaluate(() =>
        document
          .querySelector('.detail-bar__nav .icon-btn[aria-label="Proyecto siguiente"]')
          .click()
      )
    ]);
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(250)));
    await compareAt(
      A.page,
      B.page,
      PAIRS_ANIMATED.detail,
      TIMES,
      problems,
      `swap tras ${project.id}`
    );
    await Promise.all([
      A.page.evaluate(() => document.querySelector('.dbar-r .ibtn[aria-label="Cerrar"]').click()),
      B.page.evaluate(() =>
        document.querySelector('.detail-bar__nav .icon-btn[aria-label="Cerrar"]').click()
      )
    ]);
    // salida: ovOut / sheetOut
    await compareAt(
      A.page,
      B.page,
      PAIRS_ANIMATED.detail,
      [0, 100, 200, 320],
      problems,
      `salida ${project.id}`
    );
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(600)));
  }
  await Promise.all([A.context.close(), B.context.close()]);
  expect(problems.slice(0, 20)).toEqual([]);
});

test('Stack y filtros: fichas y tarjetas nuevas en cada etapa', async ({ browser }) => {
  const [A, B] = await Promise.all([openFrozen(browser, proto), openFrozen(browser, mine)]);
  const problems = [];
  for (let tab = 1; tab < 5; tab += 1) {
    await Promise.all([
      A.page.evaluate((i) => document.querySelectorAll('.sbtn')[i].click(), tab),
      B.page.evaluate((i) => document.querySelectorAll('.stack-tab')[i].click(), tab)
    ]);
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(150)));
    await compareAt(A.page, B.page, PAIRS_ANIMATED.stack, TIMES, problems, `stack pestaña ${tab}`);
  }
  for (const index of [2, 0, 1]) {
    await Promise.all([
      A.page.evaluate((i) => document.querySelectorAll('.seg button')[i].click(), index),
      B.page.evaluate((i) => document.querySelectorAll('.segmented button')[i].click(), index)
    ]);
    await Promise.all([A.page, B.page].map((page) => page.waitForTimeout(150)));
    await compareAt(A.page, B.page, PAIRS_ANIMATED.cards, TIMES, problems, `filtro ${index}`);
  }
  await Promise.all([A.context.close(), B.context.close()]);
  expect(problems.slice(0, 20)).toEqual([]);
});
