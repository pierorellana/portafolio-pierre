import { test, expect } from '@playwright/test';
import { proto, mine } from '../helpers/sites.js';
import { openSite, clickWithoutScroll, settle } from '../helpers/page.js';

/**
 * Paridad de estilos computados: cada componente del prototipo se empareja con el equivalente de la
 * implementación (clases renombradas) y se comparan TODAS las propiedades CSS computadas y la caja
 * (posición y tamaño). Complementa a la comparación de capturas porque también cubre estados
 * (hover) y pseudo-elementos.
 *
 * Formato: [clase del prototipo, clase de la implementación, pseudo-elemento opcional]
 */
const HOME_PAIRS = [
  ['.po', '.site'],
  ['.grain', '.grain'],
  ['.wrap', '.container'],
  ['.top', '.site-header'],
  ['.mono', '.brand'],
  ['.mono b', '.brand__mark'],
  ['.hero', '.hero'],
  ['.hero-l', '.hero__intro'],
  ['.hero-r', '.hero__visual'],
  ['.role', '.hero__role'],
  ['.role .code', '.hero__role-code'],
  ['.role .sl', '.hero__role-amp'],
  ['.role .eng', '.hero__role-eng'],
  ['.name', '.hero__name'],
  ['.line', '.hero__line'],
  ['.line > span', '.hero__line > span'],
  ['.name .outline', '.hero__name .outline'],
  ['.stage', '.stage'],
  ['.plate', '.stage__plate:not(.stage__plate--outline)'],
  ['.plate2', '.stage__plate--outline'],
  ['.shadow', '.stage__shadow'],
  ['.tilt', '.stage__tilt'],
  ['.float', '.stage__float'],
  ['.chip3d.c1', '.floating-chip--1'],
  ['.chip3d.c2', '.floating-chip--2'],
  ['.chip3d.c3', '.floating-chip--3'],
  ['.chip3d i', '.floating-chip i'],
  ['.stage .hero-r', '.stage .hero__visual'],
  ['.hero-b', '.hero__bottom'],
  ['.lede', '.hero__lede'],
  ['.rot', '.rotator'],
  ['.rot-in', '.rotator__track'],
  ['.rot-in span', '.rotator__word'],
  ['.ctas', '.hero__actions'],
  ['.btn-p', '.btn--primary'],
  ['.btn-g', '.btn--ghost'],
  ['.btn-p svg', '.btn--primary svg'],
  ['.tlink', '.text-link'],
  ['.tlink svg', '.text-link svg'],
  ['.stats', '.hero__stats'],
  ['.stat', '.stat'],
  ['.stat b', '.stat b'],
  ['.stat span', '.stat span'],
  ['.sec', '.section'],
  ['.sec-h', '.section__head'],
  ['.sec-n', '.section__num'],
  ['.sec-t', '.section__title'],
  ['.sec-side', '.section__side'],
  ['.bar-f', '.filter-bar'],
  ['.seg', '.segmented'],
  ['.seg button', '.segmented button'],
  ['.seg button em', '.segmented button em'],
  ['.subh', '.subhead'],
  ['.subh h3', '.subhead h3'],
  ['.subh span', '.subhead span'],
  ['.subh.more', '.subhead--more'],
  ['.grid', '.featured-grid'],
  ['.card', '.project-card'],
  ['.card-top', '.project-card__top'],
  ['.pn', '.project-card__number'],
  ['.card-top .tags', '.project-card__top .tags'],
  ['.tag.solid', '.tag--solid'],
  ['.card-top .tag', '.project-card__top .tag'],
  ['.pcat', '.project-card__category'],
  ['.ptitle', '.project-card__title'],
  ['.pmeta', '.project-card__summary'],
  ['.cbot', '.project-card__bottom'],
  ['.cbot .tags', '.project-card__bottom .tags'],
  ['.cbot .tag', '.project-card__bottom .tag'],
  ['.open', '.project-card__open'],
  ['.open svg', '.project-card__open svg'],
  ['.ph', '.project-card__phone'],
  ['.ph2', '.project-card__phone-back'],
  ['.mgrid', '.more-grid'],
  ['.mc', '.mini-card'],
  ['.mv', '.mini-card__visual'],
  ['.mvl', '.mini-card__visual-label'],
  ['.badge', '.badge'],
  ['.mph', '.mini-card__phone'],
  ['.mph i', '.mini-card__phone i'],
  ['.mph small', '.mini-card__phone small'],
  ['.mshot', '.mini-card__shot'],
  ['.mbr', '.mini-card__browser'],
  ['.mbr .bb', '.mini-card__browser-bar'],
  ['.mbr .bb span', '.mini-card__browser-bar span'],
  ['.wshot', '.mini-card__web-shot'],
  ['.mbr i', '.mini-card__browser i'],
  ['.mtb', '.mini-card__tablet'],
  ['.mtb img', '.mini-card__tablet img'],
  ['.mb', '.mini-card__body'],
  ['.mcl', '.mini-card__client'],
  ['.mn', '.mini-card__name'],
  ['.md', '.mini-card__summary'],
  ['.mf', '.mini-card__footer'],
  ['.mt', '.mini-tags'],
  ['.mtag', '.mini-tag'],
  ['.tl', '.timeline'],
  ['.job', '.job'],
  ['.job > div:first-child', '.job > div:first-child'],
  ['.yr', '.job__years'],
  ['.now', '.job__badge'],
  ['.job h3', '.job h3'],
  ['.co', '.job__company'],
  ['.job p', '.job__desc'],
  ['.jrow', '.job__row'],
  ['.jrow .lbl', '.job__label'],
  ['.ptag', '.pill'],
  ['.plink', '.project-link'],
  ['.plink svg', '.project-link svg'],
  ['.jx', '.job__extra'],
  ['.tl::before', '.timeline::before'],
  ['.job::before', '.job::before'],
  ['.stack', '.stack'],
  ['.side', '.stack__tabs'],
  ['.sbtn', '.stack-tab'],
  ['.sbtn small', '.stack-tab small'],
  ['.sbtn span', '.stack-tab span'],
  ['.sbtn em', '.stack-tab em'],
  ['.panel', '.stack-panel'],
  ['.phead', '.stack-panel__head'],
  ['.ptl', '.stack-panel__title'],
  ['.panel .note', '.stack-panel .note'],
  ['.pdesc', '.stack-panel__desc'],
  ['.chips', '.tech-chips'],
  ['.tchip', '.tech-chip'],
  ['.tchip b', '.tech-chip b'],
  ['.tchip small', '.tech-chip small'],
  ['.about', '.about'],
  ['.photo', '.about__photo'],
  ['.photo img', '.about__photo img'],
  ['.photo figcaption', '.about__photo figcaption'],
  ['.photo figcaption b', '.about__photo figcaption b'],
  ['.photo::after', '.about__photo::after'],
  ['.atext', '.about__text'],
  ['.big-p', '.about__lead'],
  ['.mk', '.highlight'],
  ['.small-p', '.about__body'],
  ['.sectors', '.sectors'],
  ['.sectors span', '.sectors span'],
  ['.princ', '.principles'],
  ['.pr', '.principle'],
  ['.pr small', '.principle small'],
  ['.pr h4', '.principle h3'],
  ['.pr p', '.principle p'],
  ['.contact', '.contact'],
  ['.ct', '.contact__title'],
  ['.ct .outline', '.contact__title .outline'],
  ['.cgrid', '.contact__grid'],
  ['.mailw', '.contact__mail'],
  ['.mail', '.mail-button'],
  ['.mail small', '.mail-button small'],
  ['.mail b', '.mail-button b'],
  ['.mail .cp', '.mail-button__copy'],
  ['.mailto', '.mailto'],
  ['.links', '.contact__links'],
  ['.lk', '.contact-link'],
  ['.lk svg', '.contact-link svg'],
  ['.lk span small', '.contact-link span small'],
  ['.lk.off', '.contact-link--off'],
  ['.foot', '.site-footer'],
  ['.foot a', '.site-footer a'],
  ['.dock', '.dock'],
  ['.dk', '.dock__item'],
  ['.dk svg', '.dock__item svg'],
  ['.dk.on', '.dock__item.is-active'],
  ['.dk.on::after', '.dock__item.is-active::after'],
  ['.tip', '.dock__tip'],
  ['.dsep', '.dock__sep']
];

const DETAIL_PAIRS = [
  ['.ov', '.overlay'],
  ['.sheet', '.sheet'],
  ['.swap', '.sheet__content'],
  ['.swap .wrap', '.sheet__content .container'],
  ['.dbar', '.detail-bar'],
  ['.dbar > .ibtn', '.detail-bar > .icon-btn'],
  ['.dpos', '.detail-bar__position'],
  ['.dbar-r', '.detail-bar__nav'],
  ['.dbar-r .ibtn', '.detail-bar__nav .icon-btn'],
  ['.ibtn svg', '.icon-btn svg'],
  ['.dh', '.detail-head'],
  ['.dh-l', '.detail-head__main'],
  ['.dclient', '.detail-head__client'],
  ['.dh-l .disp', '.detail-head__main .display'],
  ['.dh-l p', '.detail-head__main p'],
  ['.cl', '.chip-list'],
  ['.chip', '.chip'],
  ['.meta', '.detail-meta'],
  ['.meta dt', '.detail-meta dt'],
  ['.meta dd', '.detail-meta dd'],
  ['.gal', '.gallery'],
  ['.gp', '.gallery__phone'],
  ['.gal.tgal', '.gallery--tablet'],
  ['.tb', '.tablet'],
  ['.tb img', '.tablet img'],
  ['.tb::before', '.tablet::before'],
  ['.tsides', '.tablet-sides'],
  ['.tstrip', '.thumb-strip'],
  ['.tfig', '.thumb'],
  ['.tfig figcaption', '.thumb figcaption'],
  ['.gal.wgal', '.gallery--web'],
  ['.wbr', '.web-frame'],
  ['.wbr .bb', '.web-frame__bar'],
  ['.wbr .bb i', '.web-frame__bar i'],
  ['.wbr img', '.web-frame img'],
  ['.wbr .zoom', '.web-frame__zoom'],
  ['.gbr', '.gallery__browser'],
  ['.gsc', '.gallery__screen'],
  ['.cap', '.gallery-caption'],
  ['.dsec', '.detail-sections'],
  ['.case', '.case'],
  ['.case > h4', '.case > h3'],
  ['.case > h4 small', '.case > h3 small'],
  ['.cbx', '.case__body'],
  ['.cb', '.case__text'],
  ['.cnote', '.case__note'],
  ['.feat', '.feature-grid'],
  ['.fi', '.feature'],
  ['.fi span', '.feature span'],
  ['.resp', '.responsibilities'],
  ['.resp li', '.responsibilities li'],
  ['.resp li::before', '.responsibilities li::before'],
  ['.tech', '.tech-grid'],
  ['.tc', '.tech-cell'],
  ['.tc dt', '.tech-cell dt'],
  ['.tc dd', '.tech-cell dd'],
  ['.diag', '.diagram'],
  ['.dlab', '.diagram__label'],
  ['.drow', '.diagram__row'],
  ['.dn', '.diagram__node'],
  ['.dn b', '.diagram__node b'],
  ['.dn small', '.diagram__node small'],
  ['.da', '.diagram__arrow'],
  ['.da svg', '.diagram__arrow svg'],
  ['.dcon', '.diagram__connector'],
  ['.dcon i', '.diagram__connector i'],
  ['.dcap', '.diagram__caption'],
  ['.plats', '.platforms'],
  ['.plat', '.platform'],
  ['.plat h5', '.platform h4'],
  ['.plat .cl .chip', '.platform .chip-list .chip'],
  ['.extra', '.extra-initiative'],
  ['.extra h5', '.extra-initiative h4'],
  ['.extra p', '.extra-initiative p'],
  ['.repos', '.repo-links'],
  ['.next', '.next-project'],
  ['.next small', '.next-project small'],
  ['.next .disp', '.next-project .display']
];

/** Detalles a abrir para cubrir todas las variantes de plantilla. */
const DETAIL_PROJECTS = [
  'Ver detalle: ASUR App, Aseguradora del Sur', // diagrama con conector «eco», backend con items
  'Ver detalle: Star Circle, Teojama', // características, backend
  'Ver detalle: Nuvei SDK, Nuvei', // plataformas, portada sin captura
  'Ver detalle: Control de Acceso Vehicular, Tesis', // tablet + repositorio + nota
  'Ver detalle: Portal de Inspecciones, Sweaden', // marco web, relacionado
  'Ver detalle: Solca App, SOLCA', // otra iniciativa
  'Ver detalle: Portal Administrativo, Teojama' // web sin captura
];

/** Devuelve, por par, la lista de estilos computados y cajas de todos los elementos que coinciden. */
async function collect(page, selectors) {
  return page.evaluate((list) => {
    const read = (el, pseudo) => {
      const cs = getComputedStyle(el, pseudo || null);
      const style = {};
      for (let i = 0; i < cs.length; i += 1) style[cs[i]] = cs.getPropertyValue(cs[i]);
      return style;
    };
    const out = [];
    for (const selector of list) {
      const pseudo = (selector.match(/::(before|after)$/) || [])[0] || '';
      const base = pseudo ? selector.slice(0, -pseudo.length) : selector;
      out.push(
        Array.from(document.querySelectorAll(base)).map((el) => {
          const r = el.getBoundingClientRect();
          return {
            style: read(el, pseudo),
            rect: [r.x, r.y + scrollY, r.width, r.height].map((n) => Math.round(n * 2) / 2)
          };
        })
      );
    }
    return out;
  }, selectors);
}

// Las variables CSS del prototipo se renombraron (--champ → --champagne, --e → --ease…): no se comparan.
// Solo se comparan las dinámicas que fijan las tarjetas y la hoja de detalle (ver normalizeCustom).
const DYNAMIC_VARS = new Set(['--surf', '--ink', '--scr', '--fit', '--nfit', '--d']);
const normalizeCustom = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');

// Diferencias intencionales y sin efecto visual:
//  - unicode-bidi: el prototipo usa <div>/<p> dentro de <button> (inválido); la implementación usa <span>
//  - aspect-ratio de <img>: la implementación declara width/height para reservar el espacio (sin saltos de layout)
const INTENTIONAL = (prop, el) =>
  prop === 'unicode-bidi' || (prop === 'aspect-ratio' && el === 'img');

function comparable(prop) {
  return !prop.startsWith('--') || DYNAMIC_VARS.has(prop);
}

function diffStyles(label, a, b, problems, { motionOnly = false } = {}) {
  if (a.length !== b.length) {
    problems.push(`${label}: ${a.length} elementos en el prototipo vs ${b.length}`);
    return;
  }
  a.forEach((item, index) => {
    const other = b[index];
    const sameBox = item.rect.join() === other.rect.join();
    const changed = [];
    for (const prop of new Set([...Object.keys(item.style), ...Object.keys(other.style)])) {
      if (!comparable(prop)) continue;
      if (motionOnly && !/^(animation|transition)-/.test(prop)) continue;
      // Chrome resuelve los márgenes `auto` de forma distinta según el estado de layout; si la caja coincide no hay diferencia visual.
      if (sameBox && prop.startsWith('margin')) continue;
      if (INTENTIONAL(prop, label.split(' ↔ ')[0].split(' ').pop())) continue;
      const x = prop.startsWith('--') ? normalizeCustom(item.style[prop]) : item.style[prop];
      const y = prop.startsWith('--') ? normalizeCustom(other.style[prop]) : other.style[prop];
      if (x !== y) changed.push(`${prop}: «${item.style[prop]}» ≠ «${other.style[prop]}»`);
    }
    if (!sameBox && !motionOnly) changed.push(`caja: [${item.rect}] ≠ [${other.rect}]`);
    if (changed.length)
      problems.push(
        `${label} #${index}: ${changed.slice(0, 8).join(' | ')}${changed.length > 8 ? ` (+${changed.length - 8})` : ''}`
      );
  });
}

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 820, height: 1180 },
  { width: 390, height: 844 }
];

// Animaciones y transiciones con movimiento activo: duración, retardo, easing, repeticiones y propiedades.
for (const viewport of [VIEWPORTS[0], VIEWPORTS[2]]) {
  test(`animaciones y transiciones (movimiento activo) · ${viewport.width}px`, async ({
    browser
  }) => {
    const read = async (site, pairs, open) => {
      const context = await browser.newContext({ viewport, reducedMotion: 'no-preference' });
      const page = await context.newPage();
      await openSite(page, site.url, { settleScroll: false });
      if (open) {
        await clickWithoutScroll(page, `[aria-label="${open}"]`);
        await page.waitForSelector(site.sheet);
        await page.waitForTimeout(1200);
      }
      const data = await collect(
        page,
        pairs.map((pair) => pair[site === proto ? 0 : 1])
      );
      await context.close();
      return data;
    };
    const problems = [];
    const [a, b] = await Promise.all([read(proto, HOME_PAIRS), read(mine, HOME_PAIRS)]);
    HOME_PAIRS.forEach(([p, m], i) =>
      diffStyles(`${p} ↔ ${m}`, a[i], b[i], problems, { motionOnly: true })
    );
    for (const label of DETAIL_PROJECTS.slice(0, 5)) {
      const [da, db] = await Promise.all([
        read(proto, DETAIL_PAIRS, label),
        read(mine, DETAIL_PAIRS, label)
      ]);
      DETAIL_PAIRS.forEach(([p, m], i) =>
        diffStyles(`[${label}] ${p} ↔ ${m}`, da[i], db[i], problems, { motionOnly: true })
      );
    }
    expect(problems).toEqual([]);
  });
}

for (const viewport of VIEWPORTS) {
  test(`estilos computados · página principal · ${viewport.width}px`, async ({ browser }) => {
    const read = async (site) => {
      const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await openSite(page, site.url);
      const data = await collect(
        page,
        HOME_PAIRS.map((pair) => pair[site === proto ? 0 : 1])
      );
      await context.close();
      return data;
    };
    const [a, b] = await Promise.all([read(proto), read(mine)]);
    const problems = [];
    HOME_PAIRS.forEach(([p, m], i) => diffStyles(`${p} ↔ ${m}`, a[i], b[i], problems));
    expect(problems).toEqual([]);
  });

  test(`estilos computados · detalle de proyecto · ${viewport.width}px`, async ({ browser }) => {
    const problems = [];
    for (const label of DETAIL_PROJECTS) {
      const read = async (site) => {
        const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
        const page = await context.newPage();
        await openSite(page, site.url, { settleScroll: false });
        await clickWithoutScroll(page, `[aria-label="${label}"]`);
        await page.waitForSelector(site.sheet);
        await settle(page, { scroller: site.sheet });
        const data = await collect(
          page,
          DETAIL_PAIRS.map((pair) => pair[site === proto ? 0 : 1])
        );
        await context.close();
        return data;
      };
      const [a, b] = await Promise.all([read(proto), read(mine)]);
      DETAIL_PAIRS.forEach(([p, m], i) =>
        diffStyles(`[${label}] ${p} ↔ ${m}`, a[i], b[i], problems)
      );
    }
    expect(problems).toEqual([]);
  });
}
