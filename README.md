# Portafolio — Pierre Orellana

Implementación del portafolio diseñado en Claude Design, en **HTML5 + SCSS + JavaScript vanilla (ES modules)**.
Sin frameworks, sin dependencias de runtime y desplegable como sitio 100 % estático.

El resultado se verificó contra el prototipo original con comparación píxel a píxel
(ver [docs/VALIDATION.md](docs/VALIDATION.md)).

## Inicio rápido

```bash
npm install          # dependencias de desarrollo (Sass, esbuild, Playwright…)
npm run dev          # http://localhost:5173 — compila SCSS al vuelo y recarga al guardar
npm run build        # genera ./dist (CSS y JS minificados, assets, index.html)
npm run preview      # http://localhost:4173 — sirve ./dist tal como se desplegará
npm test             # pruebas funcionales, visuales y de paridad con el prototipo (Playwright)
```

Requisitos: **Node.js ≥ 18**. Para las pruebas, una vez: `npx playwright install chromium firefox webkit`.

> **Abrir `dist/index.html` con doble clic también funciona**: el build empaqueta el JavaScript como script
> clásico, no como módulo, así que no necesita servidor. (Con `file://` Chrome muestra avisos de CORS solo por el
> *preload* de fuentes; las fuentes cargan igualmente. Desde un hosting `http(s)` no ocurre.)

## Estructura

```text
.
├── index.html                  Marcado semántico (hero, secciones, dock) con puntos de montaje data-*
├── assets/
│   ├── fonts/                  Anton 400 · Poppins 300/400/500/600 (woff2, latin + latin-ext)
│   ├── img/                    42 capturas anonimizadas + foto de «Sobre mí» (webp)
│   └── icons/favicon.svg       Favicon original
├── src/
│   ├── scss/
│   │   ├── main.scss           Punto de entrada (@use)
│   │   ├── abstracts/          Variables, breakpoints (1080/720/420) y mixins
│   │   ├── base/               @font-face, reset, raíz + Custom Properties, tipografía
│   │   ├── animations/         Los 16 @keyframes del prototipo
│   │   ├── components/         botones, chips, tarjetas, mockups, navegación, galería, modal
│   │   └── sections/           hero, proyectos, experiencia, stack, sobre mí, contacto, detalle
│   └── js/
│       ├── main.js             Arranque: inicializa cada módulo
│       ├── data/               projects.js · experience.js · stack.js · site.js (todo el contenido)
│       ├── components/         Funciones que devuelven HTML: phone, projectCard, projectDetail, gallery, icons
│       ├── modules/            navigation · animations · projects · experience · stack · modals · gallery · contact · responsive
│       └── utils/              html (plantillas con escape) · morph (reconciliación del DOM) · dom · motion · format
├── scripts/
│   ├── serve.mjs               Servidor ligero (dev con SCSS al vuelo + recarga · preview · carpeta cualquiera)
│   ├── build.mjs               Build de producción → dist/
│   └── report.mjs              Resume la salida JSON de Playwright
├── tests/                      Playwright: visual/ · parity/ · functional/
├── reference/prototype/        Prototipo original extraído del ZIP (referencia de las pruebas, no se modifica)
├── docs/                       INVENTORY.md · DIFFERENCES.md · VALIDATION.md
└── dist/                       Salida de `npm run build`
```

Los archivos originales (`portafolio-pierre-orellana (1).zip` y `.html`) se conservan intactos en la raíz.
`dist/` y el PDF del currículum no se versionan (ver `.gitignore`); `netlify.toml` configura el despliegue.

## Cómo está construido

- **Contenido separado de la presentación.** Los 15 proyectos, la experiencia y el stack viven en `src/js/data/`.
  Las tarjetas, el detalle, la línea de tiempo y el panel de stack se generan desde esos datos con funciones
  que devuelven HTML (`src/js/components/`). Editar un texto o añadir un proyecto es tocar un solo archivo de datos.
- **Reconciliación del DOM (`utils/morph.js`).** Igual que el runtime del prototipo, al cambiar un filtro,
  una pestaña o de proyecto solo se modifican los nodos que cambian. Así se conservan transiciones en curso,
  foco y scroll, y las animaciones de entrada solo corren en nodos nuevos.
- **Tokens de diseño.** Paleta, easing, tipografías y capas están en `abstracts/_variables.scss` y se exponen como
  Custom Properties (`--bg`, `--pearl`, `--champagne`, `--ease`…). Los colores por proyecto
  (`--surf`, `--ink`, `--scr`) se inyectan como valores dinámicos.
- **Un solo lugar para los keyframes** (`animations/_keyframes.scss`), con los mismos nombres del prototipo.
- **Módulos independientes.** Cada módulo JS se inicializa por separado, usa delegación de eventos y devuelve su
  función de limpieza; no hay variables globales (solo `window.__portfolio.destroy()` para pruebas).
- **Sin frameworks.** Sass y esbuild son herramientas de desarrollo; el sitio publicado es HTML + CSS + un
  script vanilla (~18 kB gzip) más las fuentes e imágenes locales.

## Despliegue (hosting estático)

Sube el contenido de `dist/` a cualquier hosting estático:

| Servicio | Configuración |
|---|---|
| Netlify / Cloudflare Pages / Vercel | Build command `npm run build` · publish directory `dist` |
| GitHub Pages | Publicar `dist/` (p. ej. con una acción que ejecute `npm ci && npm run build`) |
| Servidor propio (Nginx, Apache, S3 + CDN) | Copiar `dist/`; todas las rutas son relativas, funciona en la raíz o en un subdirectorio |

Recomendado: servir `assets/` con `Cache-Control: public, max-age=31536000, immutable` y `index.html` sin caché
prolongada (el build añade `?v=<hash>` a `css/main.css` y `js/main.js`).

## Pruebas

| Suite | Qué comprueba | Navegadores |
|---|---|---|
| `tests/visual/` | Capturas píxel a píxel prototipo ↔ implementación: página completa en 17 resoluciones/orientaciones, detalle de los 15 proyectos en escritorio/iPad/iPhone, hover, foco, filtros, pestañas, dock, detalle | Chromium |
| `tests/parity/` | Estilos computados (todas las propiedades y cajas) de ~300 pares de componentes, hover, pseudo-elementos y paridad de los 16 `@keyframes` | Chromium |
| `tests/functional/` | Navegación, filtros, apertura/cierre, foco, scroll, interacción rápida, redimensionado, animaciones JS, movimiento reducido, accesibilidad (axe-core), consola y 404 | Chromium · Firefox · WebKit |

```bash
npm test                                    # todo
npx playwright test tests/functional        # solo funcionales (los 3 navegadores)
npx playwright test tests/visual --project=chromium
SITE=dist npx playwright test               # contra el build de producción (requiere `npm run build`)
```

Las capturas con diferencias se guardan en `test-results/visual/` (prototipo, implementación y mapa de diferencias).

## Accesibilidad y SEO

HTML semántico (`header`, `main`, `nav`, `section`, `footer`), jerarquía de encabezados sin saltos, texto alternativo
en capturas y foto, nombres accesibles en botones con icono, estados de foco visibles, detalle como
`role="dialog"` con foco atrapado, `Escape`, fondo `inert` y bloqueo de scroll, pestañas del stack con teclado
(flechas, Inicio, Fin), galerías con scroll enfocables, `prefers-reduced-motion`. Metadatos originales (título,
descripción, `theme-color`) más Open Graph y JSON-LD con los datos ya publicados en la página (sin URLs de producción
inventadas).

## Compatibilidad

Chrome, Edge, Firefox, Safari y Safari iOS/iPadOS actuales; Chrome para Android. El CSS del prototipo usa container
queries, `color-mix()` y `:has()`, por lo que el mínimo es Chrome/Edge 111, Safari 16.2 y Firefox 121.
Se respetan las áreas seguras (`env(safe-area-inset-*)`) y las reglas `hover: hover` / `hover: none` originales.

## Integraciones pendientes

- **Currículum (PDF).** El sitio enlaza `assets/cv/Curriculum-Vitae-Pierre-Orellana.pdf` (descarga con el nombre
  «Curriculum Vitae - Pierre Orellana.pdf»). **El PDF no se sube a git** (`.gitignore`). Si el archivo no existe al
  compilar (p. ej. un clon nuevo o el build de Netlify desde GitHub), `npm run build` sustituye el enlace por el aviso
  original «Enlace de descarga pendiente» y lo avisa en consola: nunca se publica un enlace roto.
  Para que la descarga funcione en producción el PDF debe llegar al despliegue por otra vía (ver «Despliegue en Netlify»).
- **URL canónica / imagen social.** No se definieron porque no hay dominio de producción. Al publicar, añade
  `<link rel="canonical">`, `og:url` y `og:image` en el `<head>`.

## Diferencias respecto al prototipo

Ver [docs/DIFFERENCES.md](docs/DIFFERENCES.md): nombres de clases, mejoras de semántica/accesibilidad y CSS sin uso
eliminado. Visualmente la implementación es idéntica.
