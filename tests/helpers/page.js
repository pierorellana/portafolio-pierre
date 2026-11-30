/** Utilidades compartidas por las pruebas. */

/** Detiene la flotación infinita del teléfono del hero (fase arbitraria → ruido en capturas). */
export async function freezeLooping(page) {
  await page.addStyleTag({
    content:
      '.float, .stage__float { animation: none !important; } *{caret-color:transparent !important}'
  });
}

/** Espera a fuentes, recorre la página para activar imágenes diferidas y espera a que carguen. */
export async function settle(page, { scroller = null } = {}) {
  await page.evaluate(async (selector) => {
    await document.fonts.ready;
    const target = selector ? document.querySelector(selector) : null;
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const total = () => (target ? target.scrollHeight : document.documentElement.scrollHeight);
    const to = (y) => (target ? (target.scrollTop = y) : window.scrollTo(0, y));
    const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < total(); y += step) {
      to(y);
      await wait(70);
    }
    to(0);
    const withTimeout = (promise, ms) =>
      Promise.race([promise, new Promise((resolve) => setTimeout(resolve, ms))]);
    const rendered = Array.from(document.images).filter((img) => img.getClientRects().length > 0);
    await Promise.all(
      rendered.map((img) =>
        withTimeout(
          new Promise((resolve) => {
            if (img.complete) resolve();
            else {
              img.addEventListener('load', resolve);
              img.addEventListener('error', resolve);
            }
          }),
          4000
        )
      )
    );
  }, scroller);
  // El prototipo decodifica las imágenes de forma síncrona; la implementación usa decoding="async".
  // En las capturas de página completa se fuerza decodificación síncrona para que ambas coincidan.
  await page.evaluate(async () => {
    const withTimeout = (promise, ms) =>
      Promise.race([promise, new Promise((resolve) => setTimeout(resolve, ms))]);
    document.querySelectorAll('img').forEach((img) => (img.decoding = 'sync'));
    await Promise.all(
      Array.from(document.images)
        .filter((img) => img.complete && img.getClientRects().length > 0 && img.decode)
        .map((img) =>
          withTimeout(
            img.decode().catch(() => {}),
            1500
          )
        )
    );
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.waitForTimeout(250);
}

/** Abre la página, congela bucles infinitos y deja todo cargado. */
export async function openSite(page, url, { settleScroll = true } = {}) {
  await page.goto(url, { waitUntil: 'load' });
  await freezeLooping(page);
  await restoreOriginalCvBlock(page);
  if (settleScroll) await settle(page);
}

/**
 * La implementación enlaza el currículum (el prototipo lo marcaba «pendiente»). Para que las pruebas de
 * fidelidad comparen el resto de la página con el prototipo, se restituye aquí el bloque original.
 * Es la única diferencia intencional de contenido; la prueba funcional verifica el enlace real.
 */
async function restoreOriginalCvBlock(page) {
  await page.evaluate(() => {
    const link = document.querySelector('a[data-cv]');
    if (!link) return;
    link.outerHTML =
      '<div class="contact-link contact-link--off"><span>Currículum (PDF)<small>Enlace de descarga pendiente</small></span>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"></path></svg></div>';
  });
}

/** Errores de consola / red recogidos durante la prueba. */
export function trackProblems(page) {
  const problems = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console.error: ${message.text()}`);
  });
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  page.on('requestfailed', (request) => problems.push(`requestfailed: ${request.url()}`));
  return problems;
}

/**
 * Espera dos fotogramas y a que las imágenes visibles estén cargadas y decodificadas, para que la
 * captura no dependa de la carga/decodificación diferida (con viewports enormes y varios navegadores en paralelo).
 */
export const nextFrames = (page) =>
  page.evaluate(async () => {
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const cap = (promise, ms) =>
      Promise.race([promise, new Promise((resolve) => setTimeout(resolve, ms))]);
    const visible = () =>
      Array.from(document.images).filter((img) => {
        const rect = img.getBoundingClientRect();
        return (
          rect.width > 0 &&
          rect.bottom > 0 &&
          rect.top < innerHeight &&
          rect.right > 0 &&
          rect.left < innerWidth
        );
      });
    const deadline = performance.now() + 4000;
    while (
      performance.now() < deadline &&
      visible().some((img) => !img.complete || img.naturalWidth === 0)
    ) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    await Promise.all(
      visible().map((img) =>
        img.decode
          ? cap(
              img.decode().catch(() => {}),
              1500
            )
          : null
      )
    );
    await frame();
    await frame();
  });

/**
 * Captura una región vertical recorriéndola en tramos de una pantalla (como lo vería una persona).
 * @param {object} options
 * @param {string|null} options.scroller  selector de un contenedor con scroll propio (p. ej. la hoja de detalle); null = ventana
 * @param {string|null} options.section   selector de un elemento de la página: solo se capturan sus límites
 */
export async function captureChunks(page, { scroller = null, section = null } = {}) {
  const { start, end, step } = await page.evaluate(
    ([scrollerSelector, sectionSelector]) => {
      const box = scrollerSelector ? document.querySelector(scrollerSelector) : null;
      if (box) return { start: 0, end: box.scrollHeight, step: box.clientHeight };
      const el = sectionSelector ? document.querySelector(sectionSelector) : null;
      const rect = el ? el.getBoundingClientRect() : null;
      return {
        start: rect ? Math.max(0, Math.round(rect.top + scrollY)) : 0,
        end: rect ? Math.round(rect.bottom + scrollY) : document.documentElement.scrollHeight,
        step: window.innerHeight
      };
    },
    [scroller, section]
  );

  const shots = [];
  for (let y = start; y < end; y += step) {
    await page.evaluate(
      ([scrollerSelector, top]) => {
        const box = scrollerSelector ? document.querySelector(scrollerSelector) : null;
        if (box) box.scrollTop = top;
        else window.scrollTo(0, top);
      },
      [scroller, y]
    );
    await nextFrames(page);
    shots.push(await page.screenshot());
  }
  return shots;
}

/** Ejecuta un clic sin desplazar la página (la posición de scroll queda como está). */
export const clickWithoutScroll = (page, selector, index = 0) =>
  page.evaluate(([sel, i]) => document.querySelectorAll(sel)[i].click(), [selector, index]);
