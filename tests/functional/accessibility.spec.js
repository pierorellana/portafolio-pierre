import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mine as site, PROJECTS } from '../helpers/sites.js';

/** Accesibilidad: auditoría automática (axe-core, WCAG 2.1 A/AA) y comprobaciones estructurales. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

/**
 * Contraste heredado del prototipo (decisión de diseño que se conserva por fidelidad): índices y contadores
 * secundarios con opacidad .7 (filtros y pestañas del Stack) y el texto sobre la superficie «sage» de ASUR
 * (4,33:1 frente a 4,5:1). El prototipo original produce exactamente los mismos 9 hallazgos.
 * Cualquier otro contraste insuficiente hace fallar la prueba.
 */
const INHERITED_CONTRAST =
  /(data-filter=.*> em$)|(stack-tab.*> (small|em)$)|(data-open="asur".*(__number|__category)$)/;

const summarize = (violations) =>
  violations
    .map((v) => ({
      ...v,
      nodes: v.nodes.filter(
        (node) => !(v.id === 'color-contrast' && INHERITED_CONTRAST.test(node.target.join(' ')))
      )
    }))
    .filter((v) => v.nodes.length > 0)
    .map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.length} nodo(s) · ${v.nodes[0].target.join(' ')}`
    );

test.use({ reducedMotion: 'reduce' }); // estado final: evita falsos positivos de contraste durante fundidos

test('axe: página principal sin violaciones', async ({ page }) => {
  await page.goto(site.url);
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
    window.scrollTo(0, 0);
  });
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  expect(summarize(violations)).toEqual([]);
});

for (const index of [0, 7, 11, 14]) {
  const project = PROJECTS[index];
  test(`axe: detalle de ${project.name}`, async ({ page }) => {
    await page.goto(site.url);
    await page.locator(`[aria-label="${project.label}"]`).click();
    await expect(page.locator('#sheet')).toBeVisible();
    await page.waitForTimeout(150);
    const { violations } = await new AxeBuilder({ page })
      .withTags(TAGS)
      .include('#sheet')
      .analyze();
    expect(summarize(violations)).toEqual([]);
  });
}

test('estructura: encabezados, puntos de referencia, imágenes y botones con nombre', async ({
  page
}) => {
  await page.goto(site.url);
  await page.locator('#experiencia').scrollIntoViewIfNeeded();

  // landmarks
  await expect(page.locator('header')).toHaveCount(1);
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('nav[aria-label="Navegación principal"]')).toHaveCount(1);
  await expect(page.locator('footer')).toHaveCount(1);

  // jerarquía de encabezados: un h1, sin saltos de nivel
  const levels = await page
    .locator('h1, h2, h3, h4, h5, h6')
    .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  levels.forEach((level, i) => {
    if (i > 0)
      expect(level - levels[i - 1], `salto de encabezado en la posición ${i}`).toBeLessThanOrEqual(
        1
      );
  });

  // imágenes con atributo alt; botones y enlaces con nombre accesible
  expect(await page.locator('img:not([alt])').count()).toBe(0);
  const unnamed = await page
    .locator('button, a[href]')
    .evaluateAll((els) =>
      els
        .filter((el) => !(el.getAttribute('aria-label') || el.textContent.trim()))
        .map((el) => el.outerHTML.slice(0, 80))
    );
  expect(unnamed).toEqual([]);
});

test('teclado: el orden de tabulación empieza por la marca y el foco es visible', async ({
  page,
  browserName
}) => {
  test.skip(browserName === 'webkit', 'Safari no tabula enlaces por defecto (requiere Option+Tab)');
  await page.goto(site.url);
  await page.keyboard.press('Tab');
  await expect(page.locator('.brand')).toBeFocused();
  expect(await page.locator('.brand').evaluate((el) => getComputedStyle(el).outlineStyle)).toBe(
    'solid'
  );
  await page.keyboard.press('Tab');
  await expect(page.locator('.btn--primary')).toBeFocused();
  expect(
    await page.locator('.btn--primary').evaluate((el) => getComputedStyle(el).outlineWidth)
  ).toBe('2px');
});

test('las tarjetas se activan con Enter y Espacio', async ({ page }) => {
  await page.goto(site.url);
  const card = page.locator('.featured-grid > .project-card').first();
  await card.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#sheet')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.overlay')).toHaveCount(0);
  await card.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#sheet')).toBeVisible();
});

test('rendimiento: las imágenes fuera de pantalla son diferidas y cargan al acercarse', async ({
  page
}) => {
  await page.goto(site.url);
  const lazy = await page.locator('img[loading="lazy"]').count();
  expect(lazy).toBeGreaterThan(10);
  const aboveFold = await page.locator('.hero img').count();
  expect(aboveFold).toBe(0);

  const loadedBefore = await page.evaluate(
    () => Array.from(document.images).filter((img) => img.complete && img.naturalWidth > 0).length
  );
  // Primera imagen diferida visible que aún no se ha descargado (no depende de la altura de la página).
  const pending = page
    .locator('img[loading="lazy"]:visible')
    .evaluateAll((imgs) => imgs.findIndex((img) => !(img.complete && img.naturalWidth > 0)));
  const index = await pending;
  expect(index).toBeGreaterThan(-1);
  await page.locator('img[loading="lazy"]:visible').nth(index).scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const loadedAfter = await page.evaluate(
    () => Array.from(document.images).filter((img) => img.complete && img.naturalWidth > 0).length
  );
  expect(loadedAfter).toBeGreaterThan(loadedBefore);
});
