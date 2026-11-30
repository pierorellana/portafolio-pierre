#!/usr/bin/env node
/**
 * Build de producción → ./dist (sitio 100 % estático, sin frameworks en el resultado).
 *
 *   1. SCSS  → dist/css/main.css  (Dart Sass, comprimido)
 *   2. JS    → dist/js/main.js    (esbuild: ES modules empaquetados y minificados en un script clásico,
 *                                  por lo que el sitio también funciona abriendo index.html con doble clic)
 *   3. assets/ → dist/assets/     (fuentes, imágenes e iconos tal cual)
 *   4. index.html → dist/index.html (rutas de producción + versión de caché en CSS/JS)
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const started = Date.now();

const hash = (content) => crypto.createHash('sha1').update(content).digest('hex').slice(0, 8);
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
const report = [];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'css'), { recursive: true });
fs.mkdirSync(path.join(dist, 'js'), { recursive: true });

// 1 — Estilos
const { css } = compile(path.join(root, 'src/scss/main.scss'), { style: 'compressed' });
fs.writeFileSync(path.join(dist, 'css/main.css'), css);
report.push(['css/main.css', css]);

// 2 — JavaScript
const result = await build({
  entryPoints: [path.join(root, 'src/js/main.js')],
  outfile: path.join(dist, 'js/main.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  // El CSS del prototipo ya requiere Safari 16+ (container queries, color-mix) y Chrome/Edge 111+.
  target: ['es2022', 'chrome105', 'safari16', 'firefox110'],
  legalComments: 'none',
  write: false
});
const js = result.outputFiles[0].text;
fs.writeFileSync(path.join(dist, 'js/main.js'), js);
report.push(['js/main.js', js]);

// 3 — Recursos
fs.cpSync(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });

// 4 — HTML
let page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scriptTag = '<script type="module" src="src/js/main.js"></script>';
if (!page.includes(scriptTag) || !page.includes('href="css/main.css"')) {
  throw new Error('index.html: no se encontraron las referencias a css/main.css o src/js/main.js');
}
// El currículum no se versiona en git: si no está en assets/cv/, el enlace se sustituye por el aviso original.
const CV_FILE = 'assets/cv/Curriculum-Vitae-Pierre-Orellana.pdf';
if (!fs.existsSync(path.join(root, CV_FILE))) {
  const pending =
    '<div class="contact-link contact-link--off"><span>Currículum (PDF)<small>Enlace de descarga pendiente</small></span>' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"></path></svg></div>';
  const link = /<a [^>]*data-cv[^>]*>[\s\S]*?<\/a>/;
  if (!link.test(page))
    throw new Error('index.html: no se encontró el enlace del currículum (data-cv)');
  page = page.replace(link, pending);
  console.warn(
    `\n⚠ Falta ${CV_FILE}: el sitio mostrará «Enlace de descarga pendiente» en lugar del enlace de descarga.`
  );
}

page = page
  .replace('href="css/main.css"', `href="css/main.css?v=${hash(css)}"`)
  .replace(scriptTag, `<script defer src="js/main.js?v=${hash(js)}"></script>`)
  .replace(/<!--[\s\S]*?-->/g, '') // comentarios (incluye los de documentación del CV)
  .replace(/^[ \t]+/gm, '') // sangría
  .replace(/\n{2,}/g, '\n');
fs.writeFileSync(path.join(dist, 'index.html'), page);
report.push(['index.html', page]);

// Informe
console.log('\nBuild de producción → dist/');
for (const [name, content] of report) {
  const size = Buffer.byteLength(content);
  console.log(
    `  ${name.padEnd(14)} ${kb(size).padStart(9)}   gzip ${kb(zlib.gzipSync(content).length).padStart(8)}`
  );
}
const countFiles = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(dir, e.name)) : 1), 0);
console.log(`  ${countFiles(dist)} archivos en dist/ · ${Date.now() - started} ms\n`);
