#!/usr/bin/env node
/**
 * Servidor estático ligero (sin dependencias de runtime) para desarrollo y vista previa.
 *
 *   node scripts/serve.mjs --dev                 → raíz del proyecto, compila SCSS al vuelo + recarga automática
 *   node scripts/serve.mjs --preview             → sirve ./dist (resultado de `npm run build`)
 *   node scripts/serve.mjs --root=<dir> [--port=n]  → sirve cualquier carpeta estática (p. ej. el prototipo de referencia)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, value = true] = arg.replace(/^--/, '').split('=');
    return [key, value];
  })
);

const isDev = Boolean(args.dev);
const isPreview = Boolean(args.preview);
const root = path.resolve(projectRoot, args.root || (isPreview ? 'dist' : '.'));
const port = Number(args.port || process.env.PORT || (isPreview ? 4173 : isDev ? 5173 : 8080));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf'
};

const RELOAD_SNIPPET =
  '<script>new EventSource("/__livereload").onmessage=function(){location.reload()}</script>';

/* ---------- SCSS al vuelo (solo --dev) ---------- */
let cssCache = null;
const scssEntry = path.join(projectRoot, 'src/scss/main.scss');
function compileScss() {
  try {
    const result = compile(scssEntry, {
      style: 'expanded',
      sourceMap: true,
      sourceMapIncludeSources: true
    });
    const map = Buffer.from(JSON.stringify(result.sourceMap)).toString('base64');
    cssCache = `${result.css}\n/*# sourceMappingURL=data:application/json;base64,${map} */`;
  } catch (error) {
    console.error('\n[sass] ' + error.message);
    const message = JSON.stringify(error.message.split('\n')[0]);
    cssCache = `body::before{content:${message};position:fixed;inset:0 0 auto;z-index:99999;padding:12px;background:#b00020;color:#fff;font:14px monospace}`;
  }
}

/* ---------- Recarga automática (solo --dev) ---------- */
const clients = new Set();
function watchDev() {
  let timer = null;
  const onChange = (file) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!file || file.endsWith('.scss')) compileScss();
      clients.forEach((res) => res.write('data: reload\n\n'));
    }, 60);
  };
  for (const target of ['src', 'assets', 'index.html']) {
    const full = path.join(projectRoot, target);
    if (fs.existsSync(full))
      fs.watch(full, { recursive: true }, (_event, file) => onChange(String(file || '')));
  }
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    'Cache-Control': isDev ? 'no-store' : 'public, max-age=0, must-revalidate',
    ...headers
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);

  if (isDev && pathname === '/__livereload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-store',
      Connection: 'keep-alive'
    });
    res.write('retry: 500\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }

  if (isDev && pathname === '/css/main.css') {
    if (!cssCache) compileScss();
    return send(res, 200, cssCache, { 'Content-Type': MIME['.css'] });
  }

  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = path.normalize(path.join(root, pathname));
  if (!file.startsWith(root + path.sep) && file !== root) return send(res, 403, 'Forbidden');

  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile())
      return send(res, 404, 'Not found', { 'Content-Type': MIME['.txt'] });
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    if (isDev && file.endsWith('index.html')) {
      const html = fs.readFileSync(file, 'utf8').replace('</body>', `${RELOAD_SNIPPET}</body>`);
      return send(res, 200, html, { 'Content-Type': type });
    }
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stat.size,
      'Cache-Control': isDev ? 'no-store' : 'public, max-age=0, must-revalidate'
    });
    fs.createReadStream(file).pipe(res);
  });
});

server.listen(port, () => {
  if (isDev) {
    compileScss();
    watchDev();
  }
  const mode = isDev ? 'dev' : isPreview ? 'preview' : 'static';
  console.log(`[${mode}] ${path.relative(projectRoot, root) || '.'}  →  http://localhost:${port}`);
});
