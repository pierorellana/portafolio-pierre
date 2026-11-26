import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, expect, devices } from '@playwright/test';
import { mine as site, PROJECTS } from '../helpers/sites.js';
import { trackProblems } from '../helpers/page.js';

/** Dispositivos táctiles (reglas @media (hover: none)) y estabilidad de layout. */

// El perfil de iPhone incluye `defaultBrowserType`, que no puede cambiarse dentro de un test.
const { defaultBrowserType, ...iPhone } = devices['iPhone 14'];
const { defaultBrowserType: _ignored, ...android } = devices['Pixel 7'];

for (const [name, profile] of [
  ['iPhone 14', iPhone],
  ['Pixel 7', android]
]) {
  test.describe(`táctil · ${name}`, () => {
    test.use({ ...profile, reducedMotion: 'reduce' });

    test('hover: none activa la etiqueta «Ampliar» y el dock móvil ocupa el ancho', async ({
      page
    }) => {
      await page.goto(site.url);
      expect(await page.evaluate(() => matchMedia('(hover: none)').matches)).toBe(true);

      // dock móvil: a ancho completo con 12 px de margen
      const dock = await page.locator('.dock').boundingBox();
      const viewport = page.viewportSize();
      expect(dock.x).toBeGreaterThanOrEqual(11.5);
      expect(Math.round(dock.x + dock.width)).toBeGreaterThanOrEqual(viewport.width - 13);

      // detalle del portal web: la etiqueta «Ampliar» es visible sin hover
      const portal = PROJECTS.find((p) => p.id === 'portalsweaden');
      await page.locator(`[aria-label="${portal.label}"]`).tap();
      await expect(page.locator('#sheet')).toBeVisible();
      await expect(page.locator('.web-frame:not(.web-frame--small) .web-frame__zoom')).toHaveCSS(
        'opacity',
        '1'
      );
    });

    test('tocar abre y cierra el detalle; el fondo queda bloqueado', async ({ page }) => {
      await page.goto(site.url);
      await page.locator(`[aria-label="${PROJECTS[2].label}"]`).tap();
      await expect(page.locator('#sheet')).toBeVisible();
      await expect(page.locator('html')).toHaveClass(/is-scroll-locked/);
      await page.locator('.icon-btn[aria-label="Proyecto siguiente"]').tap();
      await expect(page.locator('#sheet h2')).toHaveText(PROJECTS[3].name);
      await page.locator('.icon-btn[aria-label="Cerrar"]').tap();
      await expect(page.locator('.overlay')).toHaveCount(0);
      await expect(page.locator('html')).not.toHaveClass(/is-scroll-locked/);
    });

    test('las galerías de teléfonos se desplazan horizontalmente con scroll-snap', async ({
      page
    }) => {
      await page.goto(site.url);
      await page.locator(`[aria-label="${PROJECTS[0].label}"]`).tap();
      const gallery = page.locator('#sheet .gallery');
      await expect(gallery).toHaveCSS('scroll-snap-type', /x mandatory/);
      expect(await gallery.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
    });
  });
}

test.describe('estabilidad de layout y arranque', () => {
  test('sin saltos de layout (CLS) al cargar y recorrer la página', async ({
    page,
    browserName
  }) => {
    test.skip(browserName !== 'chromium', 'PerformanceObserver layout-shift solo en Chromium');
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.__cls += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(site.url, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
    });
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.1);
  });

  test('las fuentes precargadas se usan y no hay avisos de precarga', async ({
    page,
    browserName
  }) => {
    test.skip(
      browserName !== 'chromium',
      'Los avisos de precarga se leen de la consola de Chromium'
    );
    const warnings = [];
    page.on('console', (message) => {
      if (message.type() === 'warning' && /preload/i.test(message.text()))
        warnings.push(message.text());
    });
    await page.goto(site.url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    expect(warnings).toEqual([]);
    const fonts = await page.evaluate(() =>
      Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => `${f.family} ${f.weight}`)
    );
    expect(fonts.join()).toContain('Anton');
    expect(fonts.join()).toContain('Poppins');
  });
});

test('el build de producción funciona abriendo index.html directamente (file://)', async ({
  page,
  browserName
}) => {
  test.skip(process.env.SITE !== 'dist', 'Solo con SITE=dist (requiere `npm run build`)');
  test.skip(browserName === 'webkit', 'WebKit bloquea scripts locales en file:// dentro del arnés');
  const problems = trackProblems(page);
  await page.goto(pathToFileURL(path.resolve('dist/index.html')).href);
  await expect(page.locator('.featured-grid > .project-card')).toHaveCount(4);
  await page.locator('.featured-grid > .project-card').first().click();
  await expect(page.locator('#sheet')).toBeVisible();
  // Con file:// Chrome rechaza solo el <link rel="preload" crossorigin> de las fuentes (CORS de origen «null»);
  // las fuentes se cargan igualmente por @font-face, lo que se comprueba abajo. Cualquier otro problema falla.
  expect(
    problems.filter(
      (p) => !p.includes('favicon') && !p.includes('.woff2') && !p.includes('ERR_FAILED')
    )
  ).toEqual([]);
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    Array.from(document.fonts)
      .filter((f) => f.status === 'loaded')
      .map((f) => f.family)
  );
  expect(loaded.join()).toContain('Anton');
  expect(loaded.join()).toContain('Poppins');
});
