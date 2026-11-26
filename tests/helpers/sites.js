/**
 * Adaptadores de selectores: el prototipo usa clases cortas y la implementación nombres descriptivos.
 * Cada entrada describe el mismo componente en ambos lados.
 */
export const SITE_URL =
  process.env.SITE === 'dist' ? 'http://localhost:4173' : 'http://localhost:5173';
export const REFERENCE_URL = 'http://localhost:4100';

export const proto = {
  name: 'prototipo',
  url: REFERENCE_URL,
  featuredCard: '.grid > .card',
  miniCard: '.mgrid > .mc',
  filter: '.seg button',
  job: '.job',
  projectLink: '.plink',
  stackTab: '.sbtn',
  dockItem: '.dock .dk',
  dockLink: '.dock .dk[href^="#"]',
  overlay: '.ov',
  sheet: '#sheet',
  next: '.next',
  prevButton: '.dbar-r .ibtn[aria-label="Proyecto anterior"]',
  nextButton: '.dbar-r .ibtn[aria-label="Proyecto siguiente"]',
  closeButton: '.dbar-r .ibtn[aria-label="Cerrar"]',
  backButton: '.dbar > .ibtn',
  position: '.dpos',
  copyButton: '.mail',
  copyLabel: '.mail .cp',
  stage: '.stage',
  rotatorTrack: '#rot-in',
  heroCode: '.role .code',
  stats: '.stat b',
  principle: '.pr',
  contactLink: '.lk',
  floating: '.float'
};

export const mine = {
  name: 'implementación',
  url: SITE_URL,
  featuredCard: '.featured-grid > .project-card',
  miniCard: '.more-grid > .mini-card',
  filter: '.segmented button',
  job: '.job',
  projectLink: '.project-link',
  stackTab: '.stack-tab',
  dockItem: '.dock .dock__item',
  dockLink: '.dock .dock__item[href^="#"]',
  overlay: '.overlay',
  sheet: '#sheet',
  next: '.next-project',
  prevButton: '.detail-bar__nav .icon-btn[aria-label="Proyecto anterior"]',
  nextButton: '.detail-bar__nav .icon-btn[aria-label="Proyecto siguiente"]',
  closeButton: '.detail-bar__nav .icon-btn[aria-label="Cerrar"]',
  backButton: '.detail-bar > .icon-btn',
  position: '.detail-bar__position',
  copyButton: '.mail-button',
  copyLabel: '.mail-button__copy',
  stage: '.stage',
  rotatorTrack: '[data-rotator-track]',
  heroCode: '.hero__role-code',
  stats: '.stat b',
  principle: '.principle',
  contactLink: '.contact-link',
  floating: '.stage__float'
};

/** Ids de los 15 proyectos en orden (idénticos en ambos lados) con su etiqueta accesible. */
export const PROJECTS = [
  ['starcircle', 'Star Circle', 'Teojama'],
  ['courier', 'Servientrega Courier', 'Servientrega'],
  ['solca', 'Solca App', 'SOLCA'],
  ['asur', 'ASUR App', 'Aseguradora del Sur'],
  ['sweaden', 'Sweaden Inspección', 'Sweaden'],
  ['retail', 'Servientrega Retail', 'Servientrega'],
  ['ipac', 'IPAC App', 'IPAC'],
  ['nuvei', 'Nuvei SDK', 'Nuvei'],
  ['telcoai', 'TelcoAI', 'Telconet'],
  ['binova', 'BInova', 'Proyecto personal'],
  ['safeentry', 'Safe Entry Visitantes', 'Telconet'],
  ['tesis', 'Control de Acceso Vehicular', 'Tesis'],
  ['conductor', 'Conductor Teojama', 'Teojama'],
  ['portalteojama', 'Portal Administrativo', 'Teojama'],
  ['portalsweaden', 'Portal de Inspecciones', 'Sweaden']
].map(([id, name, client]) => ({ id, name, client, label: `Ver detalle: ${name}, ${client}` }));

/** Resoluciones de referencia pedidas. */
export const VIEWPORTS = [
  { name: 'movil-pequeno', width: 320, height: 568 },
  { name: 'movil-compacto', width: 375, height: 667 },
  { name: 'iphone', width: 390, height: 844 },
  { name: 'movil-estandar', width: 393, height: 852 },
  { name: 'movil-grande', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'ipad', width: 820, height: 1180 },
  { name: 'ipad-pro', width: 1024, height: 1366 },
  { name: 'laptop', width: 1280, height: 720 },
  { name: 'laptop-estandar', width: 1366, height: 768 },
  { name: 'escritorio', width: 1440, height: 900 },
  { name: 'full-hd', width: 1920, height: 1080 },
  { name: 'pantalla-grande', width: 2560, height: 1440 },
  { name: 'ultrawide', width: 3440, height: 1440 }
];

/** Orientación horizontal de móvil y tablet. */
export const LANDSCAPE_VIEWPORTS = [
  { name: 'iphone-horizontal', width: 844, height: 390 },
  { name: 'ipad-horizontal', width: 1180, height: 820 },
  { name: 'tablet-horizontal', width: 1024, height: 768 }
];
