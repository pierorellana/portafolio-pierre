import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import { mine as site, PROJECTS } from '../helpers/sites.js';
import { trackProblems } from '../helpers/page.js';

/**
 * Funcionalidad de la implementación: carga, navegación, filtros, detalle de proyectos,
 * teclado, interacción rápida y redimensionado. Se ejecuta en Chromium, Firefox y WebKit.
 */
test.describe('carga', () => {
  test('sin errores de consola ni recursos 404', async ({ page }) => {
    const problems = trackProblems(page);
    await page.goto(site.url, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
    });
    expect(problems).toEqual([]);
  });

  test('metadatos originales y contenido principal', async ({ page }) => {
    await page.goto(site.url);
    await expect(page).toHaveTitle('Pierre Orellana — Mobile Developer & Software Engineer');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Portafolio de Pierre Orellana, Mobile Developer y Software Engineer en Guayaquil, Ecuador. Apps móviles con Flutter, desarrollo nativo, web y backend.'
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.featured-grid > .project-card')).toHaveCount(4);
    await expect(page.locator('.more-grid > .mini-card')).toHaveCount(11);
    await expect(page.locator('.job')).toHaveCount(3);
    await expect(page.locator('.stack-tab')).toHaveCount(5);
    await expect(page.locator('.dock__item')).toHaveCount(8);
  });

  test('enlaces externos originales', async ({ page }) => {
    await page.goto(site.url);
    const hrefs = await page
      .locator('a[target="_blank"]')
      .evaluateAll((links) => links.map((a) => [a.href, a.rel]));
    const urls = hrefs.map(([href]) => href);
    expect(urls).toContain('https://www.linkedin.com/in/pierre-orellana');
    expect(urls).toContain('https://github.com/pierorellana');
    hrefs.forEach(([, rel]) => expect(rel).toContain('noopener'));
    await expect(page.locator('a.mailto')).toHaveAttribute(
      'href',
      'mailto:pierorellanao6@gmail.com'
    );
  });

  test('currículum: enlace de descarga (o aviso si el PDF no está en el build)', async ({
    page,
    request
  }) => {
    const cvPath = 'assets/cv/Curriculum-Vitae-Pierre-Orellana.pdf';
    await page.goto(site.url);
    if (!fs.existsSync(cvPath)) {
      // Sin PDF (p. ej. repositorio recién clonado) el sitio muestra el aviso original, nunca un enlace roto.
      await expect(page.locator('.contact-link--off')).toContainText(
        'Enlace de descarga pendiente'
      );
      await expect(page.locator('a[download]')).toHaveCount(0);
      return;
    }
    const link = page.locator('a[data-cv]');
    await expect(link).toHaveAttribute('href', cvPath);
    await expect(link).toHaveAttribute('download', 'Curriculum Vitae - Pierre Orellana.pdf');
    await expect(link).toContainText('Descargar');
    const response = await request.get(`${site.url}/${cvPath}`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    // La descarga usa el nombre original del archivo
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe('Curriculum Vitae - Pierre Orellana.pdf');
  });
});

test.describe('navegación', () => {
  test('el dock marca la sección activa y desplaza a cada sección', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(site.url);
    await expect(page.locator('.dock__item.is-active')).toHaveAttribute('data-dock-link', 'inicio');

    for (const id of ['proyectos', 'experiencia', 'stack', 'metodo', 'sobre', 'contacto']) {
      await page.locator(`.dock a[data-dock-link="${id}"]`).click();
      await expect(page.locator('.dock__item.is-active')).toHaveAttribute('data-dock-link', id, {
        timeout: 8000
      });
      await expect(page.locator('.dock__item.is-active')).toHaveAttribute(
        'aria-current',
        'location'
      );
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1 });
    }
    await page.locator('.dock a[data-dock-link="inicio"]').click();
    await expect(page.locator('.dock__item.is-active')).toHaveAttribute(
      'data-dock-link',
      'inicio',
      {
        timeout: 8000
      }
    );
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  });

  test('el final de la página activa «contacto»', async ({ page }) => {
    await page.goto(site.url);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('.dock__item.is-active')).toHaveAttribute(
      'data-dock-link',
      'contacto'
    );
  });

  test('las secciones se revelan al entrar en pantalla', async ({ page }) => {
    await page.goto(site.url);
    await expect(page.locator('#experiencia')).not.toHaveClass(/is-visible/);
    await page.locator('#experiencia').scrollIntoViewIfNeeded();
    await expect(page.locator('#experiencia')).toHaveClass(/is-visible/);
  });
});

test.describe('filtros de proyectos', () => {
  test('Todos / Mobile / Web', async ({ page }) => {
    await page.goto(site.url);
    const buttons = page.locator('.segmented button');
    await expect(buttons).toHaveText(['Todos15', 'Mobile13', 'Web2']);
    await expect(buttons.nth(0)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-more-count]')).toHaveText('11 · 9 Mobile · 2 Web');

    await buttons.nth(2).click(); // Web
    await expect(buttons.nth(2)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.featured-grid > .project-card')).toHaveCount(0);
    await expect(page.locator('.empty-state')).toBeVisible();
    await expect(page.locator('.more-grid > .mini-card')).toHaveCount(2);
    await expect(page.locator('[data-featured-count]')).toHaveText('00');
    await expect(page.locator('[data-more-count]')).toHaveText('02');

    await page.locator('.empty-state button').click(); // «Ver destacados»
    await expect(buttons.nth(0)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.featured-grid > .project-card')).toHaveCount(4);

    await buttons.nth(1).click(); // Mobile
    await expect(page.locator('.featured-grid > .project-card')).toHaveCount(4);
    await expect(page.locator('.more-grid > .mini-card')).toHaveCount(9);
    await expect(page.locator('[data-featured-count]')).toHaveText('04 · Mobile');
    await expect(page.locator('[data-more-count]')).toHaveText('09');
  });
});

test.describe('detalle de proyecto', () => {
  test('cada proyecto abre su detalle y se puede cerrar', async ({ page }) => {
    const problems = trackProblems(page);
    await page.goto(site.url);
    for (const project of PROJECTS) {
      await page.locator(`[aria-label="${project.label}"]`).click();
      const sheet = page.locator('#sheet');
      await expect(sheet).toBeVisible();
      await expect(sheet).toHaveAttribute('aria-label', `Detalle del proyecto: ${project.name}`);
      await expect(sheet.locator('h2')).toHaveText(project.name);
      await expect(sheet.locator('.detail-sections .case').first()).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('.overlay')).toHaveCount(0);
    }
    expect(problems).toEqual([]);
  });

  test('cierre por botón, fondo y Escape; foco, scroll y bloqueo del fondo', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(site.url);
    const opener = page.locator('.more-grid > .mini-card').nth(2);
    // el elemento queda centrado en pantalla: Playwright no necesita desplazar la página para actuar
    await opener.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await opener.focus();
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await opener.press('Enter');

    await expect(page.locator('#sheet')).toBeFocused();
    await expect(page.locator('html')).toHaveClass(/is-scroll-locked/);
    await expect(page.locator('[data-page]')).toHaveAttribute('inert', '');
    await expect(page.locator('.dock')).toHaveAttribute('inert', '');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe(
      'hidden'
    );
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);

    const reopen = () => opener.evaluate((el) => el.click()); // sin desplazamientos implícitos

    // 1) botón «Proyectos»
    await page.locator('.detail-bar > .icon-btn').click();
    await expect(page.locator('.overlay')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/is-scroll-locked/);
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
    await expect(page.locator('[data-page]')).not.toHaveAttribute('inert', '');

    // 2) botón de cierre
    await reopen();
    await page.locator('.icon-btn[aria-label="Cerrar"]').click();
    await expect(page.locator('.overlay')).toHaveCount(0);

    // 3) clic en el fondo (margen visible alrededor de la hoja)
    await reopen();
    await page.locator('.overlay').click({ position: { x: 4, y: 300 } });
    await expect(page.locator('.overlay')).toHaveCount(0);

    // 4) Escape
    await reopen();
    await page.keyboard.press('Escape');
    await expect(page.locator('.overlay')).toHaveCount(0);
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollBefore);
  });

  test('anterior / siguiente recorren los 15 proyectos y vuelven al inicio', async ({ page }) => {
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    await expect(page.locator('.detail-bar__position')).toHaveText('01 / 15');

    for (let i = 1; i <= 15; i += 1) {
      await page.locator('.icon-btn[aria-label="Proyecto siguiente"]').click();
      const expected = `${String((i % 15) + 1).padStart(2, '0')} / 15`;
      await expect(page.locator('.detail-bar__position')).toHaveText(expected);
      await expect(page.locator('#sheet h2')).toHaveText(PROJECTS[i % 15].name);
    }
    await page.locator('.icon-btn[aria-label="Proyecto anterior"]').click();
    await expect(page.locator('#sheet h2')).toHaveText(PROJECTS[14].name);

    // «Siguiente proyecto» al final del detalle
    await page.locator('.next-project').scrollIntoViewIfNeeded();
    await page.locator('.next-project').click();
    await expect(page.locator('#sheet h2')).toHaveText(PROJECTS[0].name);
    await expect(page.locator('#sheet')).toBeFocused();
    expect(await page.locator('#sheet').evaluate((el) => el.scrollTop)).toBe(0);
  });

  test('proyectos relacionados y enlaces de la experiencia abren el detalle', async ({ page }) => {
    await page.goto(site.url);
    await page.locator('.project-link', { hasText: 'Sweaden Inspección' }).click();
    await expect(page.locator('#sheet h2')).toHaveText('Sweaden Inspección');
    await page.locator('.case', { hasText: 'Mismo dominio' }).getByRole('button').click();
    await expect(page.locator('#sheet h2')).toHaveText('Portal de Inspecciones');
    await page.keyboard.press('Escape');
    await expect(page.locator('.overlay')).toHaveCount(0);
  });

  test('el foco permanece dentro del diálogo al tabular', async ({ page }) => {
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    await expect(page.locator('#sheet')).toBeFocused();
    const insideSheet = () =>
      page.evaluate(
        () =>
          new Promise((resolve) =>
            // un fotograma después de tabular: la red de seguridad del foco ya actuó
            requestAnimationFrame(() =>
              requestAnimationFrame(() =>
                resolve(Boolean(document.activeElement.closest('#sheet')))
              )
            )
          )
      );
    for (let i = 0; i < 40; i += 1) {
      await page.keyboard.press('Tab');
      expect(await insideSheet()).toBe(true);
    }
    for (let i = 0; i < 10; i += 1) {
      await page.keyboard.press('Shift+Tab');
      expect(await insideSheet()).toBe(true);
    }
  });
});

test.describe('interacción rápida y estados', () => {
  test('abrir y cerrar muchas veces no deja overlays ni listeners duplicados', async ({ page }) => {
    const problems = trackProblems(page);
    await page.goto(site.url);
    const card = page.locator(`[aria-label="${PROJECTS[2].label}"]`);
    for (let i = 0; i < 12; i += 1) {
      await card.click();
      await expect(page.locator('.overlay')).toHaveCount(1);
      await page.keyboard.press('Escape');
      await page.keyboard.press('Escape'); // doble Escape durante la animación de salida
    }
    await expect(page.locator('.overlay')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/is-scroll-locked/);

    // Un solo apertura debe producir un solo overlay incluso tras muchos ciclos
    await card.click();
    await expect(page.locator('.overlay')).toHaveCount(1);
    await expect(page.locator('#sheet')).toHaveCount(1);
    expect(problems).toEqual([]);
  });

  test('reabrir durante la animación de salida cancela el cierre', async ({ page }) => {
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    await page.evaluate(() => {
      document.querySelector('[data-close]').click();
      // vuelve a abrir antes de que termine el cierre (320 ms)
      setTimeout(() => document.querySelector('.next-project, [data-open]').click(), 60);
    });
    await page.waitForTimeout(700);
    await expect(page.locator('.overlay')).toHaveCount(1);
    await expect(page.locator('.overlay')).not.toHaveClass(/is-closing/);
  });

  test('navegar rápidamente entre proyectos mantiene un único estado coherente', async ({
    page
  }) => {
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    await page.evaluate(() => {
      const next = document.querySelector('.icon-btn[aria-label="Proyecto siguiente"]');
      for (let i = 0; i < 20; i += 1) next.click();
    });
    await expect(page.locator('.detail-bar__position')).toHaveText('06 / 15');
    await expect(page.locator('#sheet h2')).toHaveText(PROJECTS[5].name);
    await expect(page.locator('.overlay')).toHaveCount(1);
  });

  test('redimensionar con el detalle abierto mantiene la hoja dentro de la pantalla', async ({
    page
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // se mide con la hoja asentada (sin animación de entrada)
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[11].label}"]`).click(); // tablet: la galería más compleja
    for (const [width, height] of [
      [390, 844],
      [820, 1180],
      [320, 568],
      [1920, 1080],
      [768, 1024]
    ]) {
      await page.setViewportSize({ width, height });
      // el layout se asienta de forma asíncrona tras redimensionar: se sondea hasta que cumpla
      await expect
        .poll(
          () =>
            page.evaluate(() => {
              const sheet = document.querySelector('#sheet');
              const box = sheet.getBoundingClientRect();
              const root = document.documentElement;
              return {
                inside:
                  box.left >= -0.5 &&
                  box.right <= innerWidth + 0.5 &&
                  box.bottom <= innerHeight + 0.5 &&
                  box.width > 0,
                pageOverflow: root.scrollWidth - root.clientWidth,
                sheetOverflow: sheet.scrollWidth - sheet.clientWidth
              };
            }),
          { message: `${width}x${height}` }
        )
        .toEqual({ inside: true, pageOverflow: 0, sheetOverflow: 0 });
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('.overlay')).toHaveCount(0);
  });

  test('las galerías con scroll horizontal son accesibles por teclado en móvil', async ({
    page
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    const gallery = page.locator('#sheet .gallery');
    await expect(gallery).toHaveAttribute('tabindex', '0');
    await expect(gallery).toHaveAttribute('role', 'group');
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(gallery).not.toHaveAttribute('tabindex', '0');
  });
});

test.describe('ciclo de vida', () => {
  test('destroy() retira listeners, timers y estado del detalle sin errores', async ({ page }) => {
    const problems = trackProblems(page);
    await page.goto(site.url);
    await page.locator(`[aria-label="${PROJECTS[0].label}"]`).click();
    await expect(page.locator('#sheet')).toBeVisible();

    await page.evaluate(() => window.__portfolio.destroy());
    // con el detalle abierto, destroy() lo cierra y libera el bloqueo
    await expect(page.locator('.overlay')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/is-scroll-locked/);
    await expect(page.locator('[data-page]')).not.toHaveAttribute('inert', '');

    // ya no hay manejadores: pulsar tarjetas, filtros o pestañas no hace nada
    await page.locator(`[aria-label="${PROJECTS[1].label}"]`).click();
    await page.locator('.segmented button').nth(2).click();
    await page.locator('.stack-tab').nth(3).click();
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(300);
    await expect(page.locator('.overlay')).toHaveCount(0);
    await expect(page.locator('.segmented button').nth(2)).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.stack-tab').nth(3)).toHaveAttribute('aria-selected', 'false');
    expect(problems).toEqual([]);
  });
});

test.describe('stack', () => {
  test('cada pestaña muestra su grupo y el teclado funciona', async ({ page }) => {
    await page.goto(site.url);
    const tabs = page.locator('.stack-tab');
    const titles = ['Mobile', 'Web', 'Backend', 'Bases de datos', 'Arquitectura y herramientas'];
    for (let i = 0; i < titles.length; i += 1) {
      await tabs.nth(i).click();
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('.stack-panel__title')).toHaveText(titles[i]);
    }
    // Teclado: flechas, Inicio y Fin
    await tabs.nth(4).focus();
    await page.keyboard.press('Home');
    await expect(page.locator('.stack-panel__title')).toHaveText('Mobile');
    await expect(tabs.nth(0)).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('.stack-panel__title')).toHaveText('Web');
    await page.keyboard.press('End');
    await expect(page.locator('.stack-panel__title')).toHaveText('Arquitectura y herramientas');
  });

  test('las plataformas no muestran contador y las tecnologías sí', async ({ page }) => {
    await page.goto(site.url);
    const chip = (name) =>
      page.locator('.tech-chip', { has: page.locator('b', { hasText: new RegExp(`^${name}$`) }) });
    await expect(chip('Flutter').locator('small')).toHaveText(/^En \d+ proyectos$/);
    await expect(chip('Android').locator('small')).toHaveText('Plataforma');
    await expect(chip('Kotlin').locator('small')).toHaveText('Lenguaje'); // no aparece en ningún proyecto
    await page.locator('.stack-tab').nth(2).click();
    await expect(chip('Node.js').locator('small')).toHaveText(/^En \d+ proyectos?$/);
  });
});

test.describe('contacto', () => {
  test('copiar correo muestra confirmación temporal', async ({ page, context, browserName }) => {
    if (browserName === 'chromium')
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(site.url);
    const label = page.locator('.mail-button__copy');
    await expect(label).toHaveText('Copiar');
    await page.locator('.mail-button').click();
    await expect(label).toHaveText(/Copiado ✓|Selecciona y copia/);
    if (browserName === 'chromium') {
      await expect(label).toHaveText('Copiado ✓');
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        'pierorellanao6@gmail.com'
      );
    }
    await expect(label).toHaveText('Copiar', { timeout: 4000 });
  });
});

test.describe('animaciones de JavaScript (sin movimiento reducido)', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('rol descifrado, contadores, rotador e inclinación 3D', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    // registra los valores que toma la primera cifra desde el arranque (la página los anima en ~2,5 s)
    await page.addInitScript(() => {
      window.__statValues = [];
      document.addEventListener('DOMContentLoaded', () => {
        const stat = document.querySelector('[data-hero-stat]');
        const record = () => window.__statValues.push(stat.textContent);
        new MutationObserver(record).observe(stat, {
          childList: true,
          characterData: true,
          subtree: true
        });
      });
    });
    await page.goto(site.url);

    // contadores: parten de 0 y terminan en 4+ / 15 / 13 pasando por valores intermedios
    const stats = page.locator('.stat b');
    await expect(stats).toHaveText(['4+', '15', '13'], { timeout: 8000 });
    const seen = await page.evaluate(() => window.__statValues);
    expect(seen[0]).toBe('0+');
    expect(seen[seen.length - 1]).toBe('4+');
    // pasó por al menos un valor intermedio (el número de fotogramas depende del navegador)
    expect(new Set(seen).size).toBeGreaterThanOrEqual(3);

    // rol: durante la animación contiene glifos aleatorios y termina en el texto final
    const code = page.locator('.hero__role-code');
    await expect(code).toHaveText('MOBILE DEVELOPER', { timeout: 6000 });

    // rotador: avanza cada 2,6 s
    const track = page.locator('[data-rotator-track]');
    const first = await track.evaluate((el) => el.style.transform);
    await expect
      .poll(() => track.evaluate((el) => el.style.transform), { timeout: 5000 })
      .not.toBe(first);
    await expect(page.locator('[data-rotator]')).toHaveCSS('overflow', 'hidden');

    // tilt: el puntero inclina el teléfono y al salir vuelve a 0
    const stage = page.locator('[data-stage]');
    const box = await stage.boundingBox();
    await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.1);
    const tilt = page.locator('[data-stage-tilt]');
    const angles = () =>
      tilt.evaluate((el) => (el.style.transform.match(/-?\d+(\.\d+)?/g) || []).map(Number));
    await expect.poll(angles).not.toEqual([0, 0]);
    const [rx, ry] = await angles();
    expect(rx).toBeGreaterThan(0); // puntero arriba → inclinación hacia delante
    expect(ry).toBeGreaterThan(0); // puntero a la derecha
    await page.mouse.move(5, 5);
    await expect.poll(angles).toEqual([0, 0]);
  });
});

test.describe('movimiento reducido', () => {
  test.use({ reducedMotion: 'reduce' });

  test('estado final inmediato y sin rotación', async ({ page }) => {
    await page.goto(site.url);
    await expect(page.locator('.stat b')).toHaveText(['4+', '15', '13']);
    await expect(page.locator('.hero__role-code')).toHaveText('MOBILE DEVELOPER');
    const before = await page.locator('[data-rotator-track]').evaluate((el) => el.style.transform);
    await page.waitForTimeout(3200);
    expect(await page.locator('[data-rotator-track]').evaluate((el) => el.style.transform)).toBe(
      before
    );
    // las secciones son visibles sin depender del scroll
    await expect(page.locator('.reveal').first()).toHaveCSS('opacity', '1');
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  });
});
