/**
 * Pares [prototipo, implementación] de elementos que se animan, agrupados por escenario.
 * Se usan en las pruebas de animaciones por etapas.
 */
export const PAIRS_ANIMATED = {
  // Entrada de la página
  home: [
    ['.role .eng', '.hero__role-eng'],
    ['.line > span', '.hero__line > span'],
    ['.stage', '.stage'],
    ['.float', '.stage__float'],
    ['.hero-b', '.hero__bottom'],
    ['.dock', '.dock'],
    ['.card', '.project-card'],
    ['.mc', '.mini-card']
  ],
  // Revelado con desenfoque al entrar cada sección
  reveal: [
    ['.rv', '.reveal'],
    ['.mk', '.highlight'],
    ['.job', '.job'],
    ['.card', '.project-card'],
    ['.mc', '.mini-card']
  ],
  // Detalle: overlay, hoja, contenido y galerías
  detail: [
    ['.ov', '.overlay'],
    ['.sheet', '.sheet'],
    ['.swap', '.sheet__content'],
    ['.gp', '.gallery__phone'],
    ['.gbr', '.gallery__browser'],
    ['.tmain', '.tablet--main'],
    ['.tside', '.tablet--side'],
    ['.wbr', '.web-frame']
  ],
  // Stack
  stack: [
    ['.pin', '.stack-panel__in'],
    ['.panel', '.stack-panel']
  ],
  // Filtros: tarjetas que aparecen
  cards: [
    ['.card', '.project-card'],
    ['.mc', '.mini-card'],
    ['.fempty', '.empty-state']
  ]
};
