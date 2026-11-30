# Diferencias respecto al prototipo

El resultado es **visualmente idéntico** al prototipo: en todas las pruebas de comparación (17 resoluciones y
orientaciones, 45 vistas de detalle, 38 estados interactivos) la diferencia es de 0 píxeles, salvo ruido de
antialiasing de 4–14 píxeles en esquinas de elementos con rotación 3D (ver [VALIDATION.md](VALIDATION.md)).
Lo que cambia es la **estructura del código** y algunas **mejoras de semántica, accesibilidad y rendimiento** que no
alteran lo que se ve.

## 1. Arquitectura (sustituye al runtime del prototipo)

| Prototipo | Implementación |
|---|---|
| Plantillas `{{ }}`, `sc-for`, `sc-if`, `dc-import` renderizadas por `runtime.js` | HTML semántico + funciones que devuelven HTML (`src/js/components/`) + reconciliación del DOM (`utils/morph.js`) con el mismo comportamiento |
| Componentes `Main` y `Phone` incrustados como cadenas | Módulos ES con responsabilidades separadas (navegación, animaciones, proyectos, modales, galería…) |
| Estado en una única clase `Component` con `setState` | Estado local por módulo (filtro, pestaña, proyecto abierto); delegación de eventos con atributos `data-*` |
| Contenido dentro de la lógica | Contenido en `src/js/data/` (proyectos, experiencia, stack) |
| Estilos en un único bloque `<style>` | SCSS modular (`@use`/`@forward`), tokens centralizados, Custom Properties |
| Imágenes y fuentes (HTML independiente) en Base64 | Archivos reales en `assets/` (idénticos byte a byte; verificado) |

## 2. Nombres de clases

Se renombraron las clases cortas del prototipo a nombres descriptivos (estilo BEM): `.card` → `.project-card`,
`.mc` → `.mini-card`, `.dk` → `.dock__item`, `.gal` → `.gallery`, `.tc` → `.tech-cell`, etc. Las pruebas de paridad
mantienen la tabla de equivalencias (`tests/parity/computed.spec.js`) y comprueban que **todas** las propiedades CSS
computadas y las cajas de ~300 pares de componentes son iguales en tres anchos de pantalla.
Los `@keyframes` conservan **exactamente** los nombres del prototipo (`pulse`, `rise`, `fadeIn`, `float`, `cardIn`,
`chipIn`, `chipIn2`, `dockIn`, `dockInM`, `ovIn`, `ovOut`, `sheetIn`, `sheetOut`, `swapIn`, `swapIn2`, `galIn`).

## 3. Marcado

- `<main>` envuelve las secciones; `<footer>` sigue dentro de la sección de contacto, como en el prototipo.
- Dentro de `<button>` se usan `<span>` en lugar de `<div>`/`<p>` (el contenido de un botón debe ser *phrasing content*).
  Los estilos reproducen la misma caja; la única diferencia computada es `unicode-bidi` (irrelevante en texto LTR).
- Encabezados: los `h4`/`h5` del prototipo pasan a `h3`/`h4` para no saltar niveles (h2 → h3 → h4).
- El monograma «PO» es un `<span>` (antes `<b>`).
- El teléfono del hero es decorativo: `aria-hidden`. Texto solo para lectores de pantalla (`.sr-only`) con la lista
  del rotador («Flutter, Swift, Java y Dart»).
- Favicon como archivo (`assets/icons/favicon.svg`, mismo SVG) en lugar de data-URI.
- Metadatos añadidos: Open Graph (título, descripción, tipo, idioma) y JSON-LD `Person` con datos ya publicados en la
  página. No se añadieron URLs de producción ni imagen social (no hay dominio definido).

## 4. Comportamiento (mejoras que no cambian el aspecto)

| Área | Prototipo | Implementación |
|---|---|---|
| Detalle abierto | El fondo seguía desplazándose y era accesible por Tab | Scroll del fondo bloqueado (`html.is-scroll-locked`; `scrollbar-gutter: stable` evita saltos de layout), fondo `inert`, foco atrapado (con red de seguridad para Safari), Escape a nivel de documento |
| Cierre | Dos clics rápidos programaban dos cierres; reabrir durante la salida se cerraba igualmente | Un único temporizador; reabrir durante la animación de salida cancela el cierre |
| Foco al cerrar | Volvía a `document.activeElement` (Safari no enfoca botones al hacer clic) | Vuelve al elemento que abrió el detalle |
| Pestañas del Stack | Solo ratón | Teclado WAI-ARIA (flechas, Inicio, Fin), `aria-controls`, tabindex itinerante |
| Galerías móviles | Carruseles con scroll sin acceso por teclado | Se vuelven enfocables (`tabindex`, `role="group"`, etiqueta) solo cuando realmente desbordan |
| Dock | Solo clase `on` | Además `aria-current="location"` |
| Copiar correo | `navigator.clipboard` o «Selecciona y copia» | Con respaldo `execCommand('copy')` si la API no está disponible (http, WebViews) |
| Contadores del hero y «Más proyectos» | Cifras fijas (`4/15/13`, `9 Mobile · 2 Web`) | Derivadas del catálogo (mismo resultado visible) |
| Movimiento reducido | Evaluado una vez | Además reacciona a cambios en caliente (rotador) |
| Imágenes | Carga inmediata, sin dimensiones | `loading="lazy"` y `decoding="async"` fuera de pantalla; `width`/`height` en capturas web para evitar saltos de layout |
| Áreas seguras | `viewport-fit=cover` sin compensación horizontal | `env(safe-area-inset-left/right)` en el contenedor y el dock móvil |
| Navegadores sin `overflow: clip` | — | Alternativa `overflow-x: hidden` |
| Barras de scroll ocultas | `scrollbar-width: none` (Safari < 18.2 las mostraba) | Mixin que añade también `::-webkit-scrollbar` |

## 4b. Currículum

El prototipo marcaba el CV como «Enlace de descarga pendiente». La implementación enlaza el PDF aportado (`download` con su nombre
original). Es la única diferencia intencional de contenido; las pruebas de fidelidad restituyen el bloque original para comparar el resto
de la página con el prototipo, y una prueba funcional verifica el enlace real. Si el PDF faltara en el build, vuelve el aviso original.

## 5. CSS y código del prototipo que no se trasladó (sin uso en la versión final)

La versión final del prototipo conserva reglas de iteraciones anteriores que ningún elemento usa. No afectan al
resultado, por lo que no se incluyeron:

- Bloque «Full Stack» completo (`.fs`, `.fs-h`, `.flow`, `.fn`, `.fa`, `.fsl`, `.fsi`) y el dato `fsList`/`fsLine` calculado pero no mostrado
  (`fsLine` se conserva en los datos).
- `.eyebrow`, `.legend`, `.shotnote`, `.mp`, la variante de marcador de `.photo` sin imagen, los envoltorios `display: contents`
  de `.mt`/`.cl` (restos del editor) y la clase `.rm` (opción de editor `reduceMotion`).
- Reloj (`time`, `tick`) y el bloque de estado «disponible» de la cabecera: el marcador no existe en la plantilla final.
  Se conserva `@keyframes pulse` + `.status-dot` porque `pulse` figura entre las animaciones a preservar.
- `period` de cada proyecto no se muestra en la UI final; se conserva en los datos.

## 6. Hallazgos que se conservaron por fidelidad

- **Contraste.** El prototipo original (y por tanto la implementación) tiene 9 elementos con contraste inferior a 4,5:1 según
  axe-core: índices y contadores secundarios con opacidad .7 en filtros y pestañas del Stack (3,6–4,0:1) y el
  texto sobre la superficie «sage» de ASUR (4,33:1). Son decisiones de diseño; se mantienen y la prueba de
  accesibilidad falla si aparece cualquier otro contraste insuficiente. Subir la opacidad de esos elementos al 100 % resolvería
  el problema con un cambio visual mínimo si se desea.
- `hover` de tarjetas y botones no está envuelto en `@media (hover: hover)` (igual que el prototipo, que solo lo hace con el
  efecto lupa del dock y deja `@media (hover: none)` para la etiqueta «Ampliar»). Se conservó tal cual.
- El texto «Quince proyectos…» y «Los cuatro proyectos destacados…» son literales del prototipo.
