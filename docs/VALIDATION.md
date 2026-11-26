# Informe de validación

Todas las comprobaciones se ejecutaron realmente con Playwright (Chromium, Firefox y WebKit) contra el prototipo
original (`reference/prototype`, servido en `:4100`) y contra la implementación (servidor de desarrollo y build de
producción). Para reproducirlas: `npm test` (ver README).

## Resultado de la última ejecución completa (servidor de desarrollo)

**330 pruebas correctas · 8 omitidas por diseño · 3 intermitentes · 1 fallo de prueba** — los 3 intermitentes fueron
*timeouts* de WebKit al capturar páginas largas con 4 navegadores en paralelo (superaron en el reintento; el límite
se amplió a 420 s) y el fallo era una comprobación de scroll mal planteada en Firefox (Playwright desplazaba el
elemento antes de pulsar; la página no cambia el scroll). Ambos se corrigieron en las **pruebas** (no en el sitio) y se
volvieron a ejecutar en verde en los tres navegadores. Las 8 omitidas son comprobaciones específicas de un motor
(CLS y avisos de precarga solo existen en Chromium; Safari no tabula enlaces por defecto; la prueba `file://` solo
corre con `SITE=dist`).

## Comparación visual con el prototipo (píxel a píxel)

| Prueba | Alcance | Resultado |
|---|---|---|
| Página completa | 14 resoluciones de referencia + 3 horizontales (320×568 … 3440×1440), recorrida por tramos de pantalla con el dock fijo | **0 píxeles de diferencia** en las 17 |
| Misma comparación en Firefox y WebKit | las 17 resoluciones, mismo motor en ambos lados | correcta |
| Detalle de proyectos | 15 proyectos × (escritorio 1440, iPad 820, iPhone 390), hoja completa | 45/45 · 0 px salvo 4–14 px de antialiasing en esquinas de elementos con `rotateY` (tesis, IPAC) |
| Estados | 22 *hover*, foco de teclado (12 pasos), filtros Mobile/Web/Todos (escritorio y móvil), 5 pestañas del Stack ×3 anchos, navegación del dock, copiar correo, hover/navegación/cierre dentro del detalle | 38/38 · 0 px |

Se evitó `fullPage` (introduce artefactos de rasterización de 1 px) y se neutralizó solo en las capturas la flotación
infinita del teléfono del hero y la decodificación asíncrona de imágenes; todo lo demás se compara tal cual.

## Paridad estructural

- **Estilos computados:** ~300 pares prototipo ↔ implementación × 3 anchos (1440, 820, 390) y 7 variantes de detalle, incluyendo
  pseudo-elementos: todas las propiedades CSS y la caja coinciden. Únicas excepciones documentadas: `unicode-bidi`
  (`<span>` en lugar de `<div>` dentro de botones) y `aspect-ratio` de las capturas web (se declaran `width`/`height`).
- **Animaciones y transiciones con movimiento activo:** `animation-*` y `transition-*` (duración, retardo, easing, repeticiones,
  propiedades) idénticos en toda la página y en 5 detalles, a 1440 y 390 px.
- **`@keyframes`:** los 16 del prototipo existen con fotogramas idénticos.
- **Animaciones por etapas:** con todas las animaciones congeladas y reposicionadas en 0, 150, 400, 750, 1200, 2000 y 4000 ms se
  comparan opacidad, transform, translate, filter, sombras y colores en: carga (hero, tarjetas, dock), revelado de las 5 secciones,
  apertura/cambio/cierre del detalle (mobile, tablet, web), cambio de pestaña del Stack y filtros. Idénticas.
- **Contenido:** texto visible de la home, de los filtros, de las 5 pestañas del Stack y del detalle de los 15 proyectos, más enlaces
  e imágenes (`src`/`alt`): idénticos (se excluye el texto `.sr-only` añadido).

## Funcionalidad (Chromium · Firefox · WebKit)

Carga sin errores de consola ni 404 · metadatos originales · enlaces externos con `rel="noopener"` y CV sin enlace inventado ·
dock (activo, `aria-current`, fin de página) · revelado por scroll · filtros y estado vacío · apertura/cierre de los 15 detalles
(botón, fondo, Escape) · foco inicial y restauración · scroll restaurado · fondo `inert` y bloqueado · foco atrapado ·
anterior/siguiente en ciclo completo · relacionados y enlaces de la experiencia · 12 aperturas/cierres seguidos con doble
Escape · reabrir durante la salida · 20 «siguiente» seguidos · redimensionar con el detalle abierto (5 tamaños) · carruseles
enfocables · pestañas del Stack con teclado · copiar correo (portapapeles y respaldo) · rol descifrado, contadores,
rotador e inclinación 3D · movimiento reducido · `destroy()` sin listeners ni errores · dispositivos táctiles (iPhone 14,
Pixel 7: `hover: none`, dock móvil, toques, scroll-snap) · CLS < 0,1 · fuentes precargadas usadas.

## Responsive y accesibilidad

- Sin scroll horizontal y sin elementos fuera del viewport (salvo carruseles previstos) en las 17 resoluciones y en el detalle de los
  15 proyectos a 320, 390, 768, 1280 y 3440 px. Revisión visual adicional a 320 px: sin textos cortados.
- axe-core (WCAG 2.1 A/AA): página principal y 4 detalles sin violaciones, **salvo 9 contrastes heredados del prototipo**
  (índices/contadores con opacidad .7 y texto sobre «sage»), que se conservaron por fidelidad — ver [DIFFERENCES.md](DIFFERENCES.md) §6.
- Estructura: 1 `h1`, sin saltos de nivel, landmarks, todas las imágenes con `alt`, todos los botones/enlaces con nombre.

## Build de producción

`npm run build`: CSS 50,5 kB (10,0 kB gzip) · JS 58,1 kB (17,6 kB gzip) · HTML 14,4 kB · 56 archivos. Las suites de home visual, contenido,
`@keyframes` y funcionales se repiten contra `dist/` (`SITE=dist`): **239 correctas, 6 omitidas por diseño**; las 2 que fallaron en la
primera pasada se resolvieron y se volvieron a ejecutar en verde: un *crash* puntual de Firefox por memoria (el test pasa con 0 px) y la
apertura por `file://` (doble clic), que reveló que Chrome rechaza el `<link rel="preload" crossorigin>` de las fuentes con origen
`null` (solo ruido en consola: las fuentes sí cargan por `@font-face`, ahora verificado en Chromium y Firefox).

## Limitaciones

- No se dispone de Safari real ni de dispositivos físicos: Safari/iOS se validó con el motor WebKit de Playwright y emulación
  táctil. Conviene una pasada manual en iPhone/iPad (blur, safe areas, barra de direcciones dinámica).
- Las capturas comparan Chromium contra Chromium (y Firefox/WebKit contra sí mismos en la home): no se comparan motores distintos entre sí.
- La preferencia «Tabulación sobre enlaces» de Safari no se probó (por defecto desactivada).
