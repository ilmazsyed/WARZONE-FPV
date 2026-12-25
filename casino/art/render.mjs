// Renders tiles.js into public/brand/tiles/*.webp. Usage: node casino/art/render.mjs [name ...]
// Needs the root `npm install` (three) plus Playwright with Chromium.
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '../..');
const TYPES = { html: 'text/html', js: 'text/javascript', png: 'image/png', svg: 'image/svg+xml' };
const srv = createServer((q, r) => {
  try {
    const p = decodeURIComponent(q.url.split('?')[0]);
    r.setHeader('content-type', TYPES[p.split('.').pop()] ?? 'application/octet-stream');
    r.end(readFileSync(join(root, p)));
  } catch { r.statusCode = 404; r.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
p.on('pageerror', (e) => console.error(e.message));
await p.goto(`http://localhost:${srv.address().port}/casino/art/tiles.html`);
await p.waitForFunction('window.ready', null, { timeout: 60000 });
const want = process.argv.slice(2);
mkdirSync(join(root, 'public/brand/tiles'), { recursive: true });
for (const n of want.length ? want : await p.evaluate('names')) {
  const url = await p.evaluate((x) => {
    shoot(x);
    const c = Object.assign(document.createElement('canvas'), { width: 640, height: 640 });
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(document.querySelector('canvas'), 0, 0, 640, 640);
    return c.toDataURL('image/webp', 0.88);
  }, n);
  writeFileSync(join(root, `public/brand/tiles/${n}.webp`), Buffer.from(url.split(',')[1], 'base64'));
  console.log(n);
}
await b.close();
srv.close();
