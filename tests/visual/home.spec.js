import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { diffImages } from '../helpers/image-diff.mjs';
import { openSite, nextFrames } from '../helpers/page.js';
import { proto, mine, VIEWPORTS, LANDSCAPE_VIEWPORTS } from '../helpers/sites.js';

/**
 * Página completa en cada resolución: prototipo original vs implementación.
 *
 * Se recorre la página en tramos de una pantalla (scrollTo + captura del viewport), igual que lo vería
 * una persona: incluye el dock fijo y evita los artefactos de rasterización de `fullPage`.
 * Con movimiento reducido ambos lados quedan en su estado final (determinista).
 */
const MAX_DIFF_RATIO = 0.0002; // 0,02 % de los píxeles de todos los tramos
const outDir = 'test-results/visual/home';

test.beforeAll(() => fs.mkdirSync(outDir, { recursive: true }));
test.setTimeout(420_000); // 4 capturas de página en dos navegadores en paralelo pueden tardar bajo carga

async function captureChunks(browser, site, viewport) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await openSite(page, site.url);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const shots = [];
  for (let y = 0; y < total; y += viewport.height) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await nextFrames(page);
    shots.push(await page.screenshot());
  }
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  await context.close();
  return { shots, total, horizontalOverflow };
}

for (const viewport of [...VIEWPORTS, ...LANDSCAPE_VIEWPORTS]) {
  test(`home ${viewport.name} ${viewport.width}x${viewport.height}`, async ({ browser }) => {
    const [expected, actual] = await Promise.all([
      captureChunks(browser, proto, viewport),
      captureChunks(browser, mine, viewport)
    ]);
    expect(actual.total, 'la altura total de la página debe coincidir').toBe(expected.total);
    expect(actual.horizontalOverflow, 'no debe haber scroll horizontal').toBeLessThanOrEqual(0);

    let mismatched = 0;
    let pixels = 0;
    const notes = [];
    expected.shots.forEach((shot, index) => {
      const result = diffImages(shot, actual.shots[index]);
      mismatched += result.mismatched;
      pixels += result.width * result.height;
      if (result.mismatched > 0) {
        const base = path.join(outDir, `${viewport.name}-${index}`);
        fs.writeFileSync(`${base}-diff.png`, result.diff);
        fs.writeFileSync(`${base}-prototipo.png`, shot);
        fs.writeFileSync(`${base}-implementacion.png`, actual.shots[index]);
        notes.push(`${index}:${result.mismatched}`);
      }
    });

    test.info().annotations.push({
      type: 'diff',
      description: `${((mismatched / pixels) * 100).toFixed(4)} % (${mismatched} px de ${pixels}) · tramos con diferencias: ${notes.join(',') || 'ninguno'}`
    });
    expect(mismatched / pixels).toBeLessThanOrEqual(MAX_DIFF_RATIO);
  });
}
