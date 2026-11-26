import { test, expect } from '@playwright/test';
import { openSite, settle, captureChunks, clickWithoutScroll } from '../helpers/page.js';
import { compareShots } from '../helpers/compare.js';
import { proto, mine, PROJECTS } from '../helpers/sites.js';

/**
 * Vista de detalle (caso de estudio) de los 15 proyectos: prototipo vs implementación,
 * recorriendo la hoja completa en tramos. Se repite en escritorio, tablet y móvil.
 */
const VIEWPORT_SETS = [
  { name: 'escritorio', width: 1440, height: 900 },
  { name: 'ipad', width: 820, height: 1180 },
  { name: 'iphone', width: 390, height: 844 }
];

async function captureDetail(browser, site, viewport, project) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await openSite(page, site.url, { settleScroll: false });
  await page.evaluate(() => document.fonts.ready);
  await clickWithoutScroll(page, `[aria-label="${project.label}"]`);
  await page.waitForSelector(site.sheet);
  await settle(page, { scroller: site.sheet });
  const shots = await captureChunks(page, { scroller: site.sheet });
  await context.close();
  return shots;
}

for (const viewport of VIEWPORT_SETS) {
  for (const project of PROJECTS) {
    test(`detalle ${project.id} · ${viewport.name}`, async ({ browser }, testInfo) => {
      const [expected, actual] = await Promise.all([
        captureDetail(browser, proto, viewport, project),
        captureDetail(browser, mine, viewport, project)
      ]);
      compareShots(testInfo, `${viewport.name}-${project.id}`, expected, actual, {
        outDir: 'test-results/visual/detail'
      });
    });
  }
}
