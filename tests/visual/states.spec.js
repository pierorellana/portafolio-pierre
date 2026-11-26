import { test } from '@playwright/test';
import { openSite, settle, captureChunks, clickWithoutScroll } from '../helpers/page.js';
import { compareShots } from '../helpers/compare.js';
import { proto, mine, PROJECTS } from '../helpers/sites.js';

/**
 * Estados interactivos: hover, foco de teclado, filtros, pestañas del stack, navegación del dock,
 * copiado de correo y elementos interactivos del detalle. Prototipo vs implementación.
 */
const OUT = 'test-results/visual/states';
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const frames = (page) =>
  page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  );

async function withPage(browser, site, viewport, fn) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await openSite(page, site.url);
  try {
    return await fn(page);
  } finally {
    await context.close();
  }
}

const both = (browser, viewport, fn) =>
  Promise.all([
    withPage(browser, proto, viewport, (p) => fn(p, proto)),
    withPage(browser, mine, viewport, (p) => fn(p, mine))
  ]);

// ---------------------------------------------------------------------------
// Hover
// ---------------------------------------------------------------------------
/** [nombre, clave de selector, índice] */
const HOVERS = [
  ['tarjeta-destacada-ancha', 'featuredCard', 0],
  ['tarjeta-destacada-estrecha', 'featuredCard', 1],
  ['tarjeta-compacta-movil', 'miniCard', 0],
  ['tarjeta-compacta-tablet', 'miniCard', 7],
  ['tarjeta-compacta-web', 'miniCard', 9],
  ['boton-primario', '.btn-p|.btn--primary', 0],
  ['boton-fantasma', '.btn-g|.btn--ghost', 0],
  ['enlace-texto', '.tlink|.text-link', 0],
  ['marca', '.mono|.brand', 0],
  ['nombre-hero', '.name|.hero__name', 0],
  ['filtro', 'filter', 1],
  ['trabajo', 'job', 0],
  ['enlace-proyecto', 'projectLink', 3],
  ['pestana-stack', 'stackTab', 2],
  ['ficha-tecnologia', '.tchip|.tech-chip', 3],
  ['foto-sobre-mi', '.photo|.about__photo', 0],
  ['principio', 'principle', 1],
  ['boton-correo', 'copyButton', 0],
  ['enlace-contacto', 'contactLink', 0],
  ['titulo-contacto', '.ct|.contact__title', 0],
  ['dock-item', 'dockItem', 2],
  ['dock-ultimo', 'dockItem', 6]
];

const resolve = (key, site) => {
  if (key.includes('|')) return key.split('|')[site === proto ? 0 : 1];
  return site[key];
};

for (const [name, key, index] of HOVERS) {
  test(`hover · ${name}`, async ({ browser }, testInfo) => {
    const [expected, actual] = await both(browser, DESKTOP, async (page, site) => {
      const selector = resolve(key, site);
      await page.evaluate(
        ([sel, i]) => document.querySelectorAll(sel)[i].scrollIntoView({ block: 'center' }),
        [selector, index]
      );
      await frames(page);
      await page.locator(selector).nth(index).hover();
      await page.waitForTimeout(150);
      return [await page.screenshot()];
    });
    compareShots(testInfo, `hover-${name}`, expected, actual, { outDir: OUT });
  });
}

// ---------------------------------------------------------------------------
// Foco de teclado
// ---------------------------------------------------------------------------
test('foco de teclado · primeros 12 elementos', async ({ browser }, testInfo) => {
  const [expected, actual] = await both(browser, DESKTOP, async (page) => {
    const shots = [];
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(80);
      shots.push(await page.screenshot());
    }
    return shots;
  });
  compareShots(testInfo, 'foco-teclado', expected, actual, { outDir: OUT });
});

// ---------------------------------------------------------------------------
// Filtros y pestañas
// ---------------------------------------------------------------------------
for (const [label, index] of [
  ['Mobile', 1],
  ['Web', 2],
  ['Todos', 0]
]) {
  for (const viewport of [DESKTOP, MOBILE]) {
    test(`filtro ${label} · ${viewport.width}px`, async ({ browser }, testInfo) => {
      const [expected, actual] = await both(browser, viewport, async (page, site) => {
        await page.evaluate((sel) => document.querySelectorAll(sel)[1].click(), site.filter); // pasa por Mobile primero
        await clickWithoutScroll(page, site.filter, index);
        await page.waitForTimeout(100);
        await settle(page);
        return captureChunks(page, { section: '#proyectos' });
      });
      compareShots(testInfo, `filtro-${label}-${viewport.width}`, expected, actual, {
        outDir: OUT
      });
    });
  }
}

for (const viewport of [DESKTOP, { width: 820, height: 1180 }, MOBILE]) {
  test(`pestañas del stack · ${viewport.width}px`, async ({ browser }, testInfo) => {
    const [expected, actual] = await both(browser, viewport, async (page, site) => {
      const shots = [];
      for (let i = 0; i < 5; i += 1) {
        await clickWithoutScroll(page, site.stackTab, i);
        await page.waitForTimeout(80);
        shots.push(...(await captureChunks(page, { section: '#stack' })));
      }
      return shots;
    });
    compareShots(testInfo, `stack-${viewport.width}`, expected, actual, { outDir: OUT });
  });
}

// ---------------------------------------------------------------------------
// Dock y navegación
// ---------------------------------------------------------------------------
for (const viewport of [DESKTOP, MOBILE]) {
  test(`navegación del dock · ${viewport.width}px`, async ({ browser }, testInfo) => {
    const [expected, actual] = await both(browser, viewport, async (page, site) => {
      const shots = [];
      for (const id of ['proyectos', 'experiencia', 'stack', 'sobre', 'contacto', 'inicio']) {
        await page.evaluate(
          (sel) => document.querySelector(sel).click(),
          `${site.dockItem}[href="#${id}"]`
        );
        await page.waitForTimeout(250);
        await frames(page);
        shots.push(await page.screenshot());
      }
      return shots;
    });
    compareShots(testInfo, `dock-${viewport.width}`, expected, actual, { outDir: OUT });
  });
}

test('copiar correo · estado del botón', async ({ browser }, testInfo) => {
  const [expected, actual] = await both(browser, DESKTOP, async (page, site) => {
    await page.evaluate(
      (sel) => document.querySelector(sel).scrollIntoView({ block: 'center' }),
      site.copyButton
    );
    await frames(page);
    const before = await page.screenshot();
    await page.locator(site.copyButton).click();
    await page.waitForTimeout(150);
    return [before, await page.screenshot()];
  });
  compareShots(testInfo, 'copiar-correo', expected, actual, { outDir: OUT });
});

// ---------------------------------------------------------------------------
// Detalle: hover y navegación entre proyectos
// ---------------------------------------------------------------------------
test('detalle · hover en marco web, botones y siguiente proyecto', async ({
  browser
}, testInfo) => {
  const portal = PROJECTS.find((p) => p.id === 'portalsweaden');
  const [expected, actual] = await both(browser, DESKTOP, async (page, site) => {
    await clickWithoutScroll(page, `[aria-label="${portal.label}"]`);
    await page.waitForSelector(site.sheet);
    await settle(page, { scroller: site.sheet });
    const shots = [];

    await page.evaluate(() => (document.querySelector('#sheet').scrollTop = 300));
    await page
      .locator(site.sheet + ' .wbr:not(.sm), ' + site.sheet + ' .web-frame:not(.web-frame--small)')
      .first()
      .hover();
    await page.waitForTimeout(150);
    shots.push(await page.screenshot());

    await page.locator(site.closeButton).hover();
    await page.waitForTimeout(100);
    shots.push(await page.screenshot());

    await page.evaluate(
      () =>
        (document.querySelector('#sheet').scrollTop = document.querySelector('#sheet').scrollHeight)
    );
    await page.locator(site.next).hover();
    await page.waitForTimeout(150);
    shots.push(await page.screenshot());
    return shots;
  });
  compareShots(testInfo, 'detalle-hover', expected, actual, { outDir: OUT });
});

test('detalle · siguiente / anterior reutilizan la hoja y reinician el contenido', async ({
  browser
}, testInfo) => {
  const start = PROJECTS[0];
  const [expected, actual] = await both(browser, DESKTOP, async (page, site) => {
    await clickWithoutScroll(page, `[aria-label="${start.label}"]`);
    await page.waitForSelector(site.sheet);
    await settle(page, { scroller: site.sheet });
    const shots = [];
    for (const button of ['nextButton', 'nextButton', 'prevButton', 'prevButton', 'prevButton']) {
      await clickWithoutScroll(page, site[button]);
      await page.waitForTimeout(120);
      await settle(page, { scroller: site.sheet });
      shots.push(await page.screenshot());
    }
    return shots;
  });
  compareShots(testInfo, 'detalle-navegacion', expected, actual, { outDir: OUT });
});

test('detalle · estado de cierre (animación de salida) y vuelta a la página', async ({
  browser
}, testInfo) => {
  const [expected, actual] = await both(browser, DESKTOP, async (page, site) => {
    await page.evaluate(() => window.scrollTo(0, 1500));
    await frames(page);
    await page.locator(site.featuredCard).nth(1).click(); // clic real: el elemento recibe el foco
    await page.waitForSelector(site.sheet);
    await settle(page, { scroller: site.sheet });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    return [await page.screenshot()];
  });
  compareShots(testInfo, 'detalle-cierre', expected, actual, { outDir: OUT });
});
