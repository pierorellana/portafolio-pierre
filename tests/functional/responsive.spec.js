import { test, expect } from '@playwright/test';
import { mine as site, PROJECTS, VIEWPORTS, LANDSCAPE_VIEWPORTS } from '../helpers/sites.js';

/**
 * Auditoría responsive de la implementación en todas las resoluciones de referencia:
 *  - sin scroll horizontal (página y hoja de detalle)
 *  - ningún elemento visible se sale del viewport salvo los carruseles de scroll horizontal previstos
 *    y los adornos 3D del hero (que deben seguir visibles dentro del área útil)
 */
test.use({ reducedMotion: 'reduce' });

/** Elementos que sobresalen del ancho disponible sin estar dentro de un contenedor con scroll propio. */
const findOffenders = () => {
  const vw = document.documentElement.clientWidth;
  const scrollable = (el) => {
    for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
      const { overflowX } = getComputedStyle(node);
      if (/(auto|scroll)/.test(overflowX)) return true;
    }
    return false;
  };
  const root = document.querySelector('#sheet') || document.body;
  return Array.from(root.querySelectorAll('*'))
    .filter((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return false;
      const style = getComputedStyle(el);
      if (style.position === 'fixed' || style.visibility === 'hidden' || style.display === 'none')
        return false;
      return (rect.right > vw + 0.5 || rect.left < -0.5) && !scrollable(el);
    })
    .map((el) => {
      const rect = el.getBoundingClientRect();
      return `${el.tagName.toLowerCase()}.${String(el.className).trim().replace(/\s+/g, '.')} [${Math.round(rect.left)}→${Math.round(rect.right)}] de ${vw}`;
    });
};

for (const viewport of [...VIEWPORTS, ...LANDSCAPE_VIEWPORTS]) {
  test(`página principal sin desbordes · ${viewport.name} ${viewport.width}x${viewport.height}`, async ({
    page
  }) => {
    await page.setViewportSize(viewport);
    await page.goto(site.url);
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, 'scroll horizontal de la página').toBeLessThanOrEqual(0);
    const offenders = await page.evaluate(findOffenders);
    expect(offenders).toEqual([]);
  });
}

// Detalles: resoluciones representativas (móvil pequeño, móvil, tablet, laptop, ultrawide)
const DETAIL_VIEWPORTS = VIEWPORTS.filter((v) =>
  ['movil-pequeno', 'iphone', 'tablet', 'laptop', 'ultrawide'].includes(v.name)
);

for (const viewport of DETAIL_VIEWPORTS) {
  test(`detalles sin desbordes · ${viewport.name} ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(site.url);
    for (const project of PROJECTS) {
      await page.locator(`[aria-label="${project.label}"]`).evaluate((el) => el.click());
      await expect(page.locator('#sheet')).toBeVisible();
      const metrics = await page.evaluate(() => {
        const sheet = document.querySelector('#sheet');
        return {
          sheet: sheet.scrollWidth - sheet.clientWidth,
          page: document.documentElement.scrollWidth - document.documentElement.clientWidth
        };
      });
      expect(metrics, `${project.id}: scroll horizontal`).toEqual({ sheet: 0, page: 0 });
      const offenders = await page.evaluate(findOffenders);
      expect(offenders, project.id).toEqual([]);
      await page.keyboard.press('Escape');
      await expect(page.locator('.overlay')).toHaveCount(0);
    }
  });
}
