import { test, expect } from '@playwright/test';
import { proto, mine, PROJECTS } from '../helpers/sites.js';
import { openSite, clickWithoutScroll, settle } from '../helpers/page.js';

/**
 * Paridad de contenido: todo el texto visible, los enlaces y las imágenes de la implementación deben
 * coincidir con los del prototipo (sin textos perdidos, cambiados ni inventados).
 */
const normalize = (text) =>
  text
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();

// El texto `.sr-only` (solo lectores de pantalla) es una mejora intencional de la implementación: se excluye.
const visibleText = (page, selector) =>
  page
    .evaluate((sel) => {
      document.querySelectorAll('.sr-only').forEach((el) => (el.style.display = 'none'));
      return document.querySelector(sel).innerText;
    }, selector)
    .then(normalize);

async function withBoth(browser, fn, viewport = { width: 1440, height: 900 }) {
  const run = async (site) => {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await openSite(page, site.url);
    try {
      return await fn(page, site);
    } finally {
      await context.close();
    }
  };
  return Promise.all([run(proto), run(mine)]);
}

test('texto visible de la página principal', async ({ browser }) => {
  const [a, b] = await withBoth(browser, (page) => visibleText(page, 'body'));
  expect(b).toBe(a);
});

test('enlaces e imágenes de la página principal', async ({ browser }) => {
  const [a, b] = await withBoth(browser, (page) =>
    page.evaluate(() => ({
      links: Array.from(document.querySelectorAll('a[href]')).map((el) => [
        el.getAttribute('href'),
        el.target,
        el.getAttribute('aria-label') || el.textContent.trim().slice(0, 40)
      ]),
      images: Array.from(document.images)
        .map((img) => img.getAttribute('src'))
        .sort(),
      title: document.title,
      meta: Array.from(document.querySelectorAll('meta[name]'))
        .map((m) => [m.name, m.content])
        .sort()
    }))
  );
  expect(b.links).toEqual(a.links);
  expect(b.images).toEqual(a.images);
  expect(b.title).toBe(a.title);
  for (const entry of a.meta) expect(b.meta).toContainEqual(entry);
});

for (const [index, label] of ['Mobile', 'Web'].entries()) {
  test(`texto con el filtro ${label}`, async ({ browser }) => {
    const [a, b] = await withBoth(browser, async (page, site) => {
      await clickWithoutScroll(page, site.filter, index + 1);
      return visibleText(page, '#proyectos');
    });
    expect(b).toBe(a);
  });
}

test('pestañas del Stack: texto de pestañas, panel y contadores', async ({ browser }) => {
  const [a, b] = await withBoth(browser, async (page, site) => {
    const out = [];
    for (let i = 0; i < 5; i += 1) {
      await clickWithoutScroll(page, site.stackTab, i);
      out.push(await visibleText(page, '#stack'));
    }
    return out;
  });
  expect(b).toEqual(a);
});

test('texto, enlaces e imágenes del detalle de los 15 proyectos', async ({ browser }) => {
  const [a, b] = await withBoth(browser, async (page, site) => {
    const out = {};
    for (const project of PROJECTS) {
      await clickWithoutScroll(page, `[aria-label="${project.label}"]`);
      await page.waitForSelector(site.sheet);
      await settle(page, { scroller: site.sheet });
      out[project.id] = await page.evaluate((sheetSelector) => {
        const sheet = document.querySelector(sheetSelector);
        return {
          aria: sheet.getAttribute('aria-label'),
          text: sheet.innerText,
          links: Array.from(sheet.querySelectorAll('a[href]')).map((el) => [
            el.getAttribute('href'),
            el.target,
            el.getAttribute('aria-label')
          ]),
          images: Array.from(sheet.querySelectorAll('img')).map((img) => [
            img.getAttribute('src'),
            img.getAttribute('alt')
          ])
        };
      }, site.sheet);
      out[project.id].text = normalize(out[project.id].text);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(40);
      await page.waitForSelector(site.sheet, { state: 'detached' });
    }
    return out;
  });
  for (const project of PROJECTS) {
    expect(b[project.id], project.id).toEqual(a[project.id]);
  }
});
