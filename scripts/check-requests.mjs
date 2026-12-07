// Runtime check: serve dist/, open every built page in Chromium and fail on
// any request to another origin, any console error or any CSP violation.
// Needs playwright-core (a devDependency). PLAYWRIGHT_CORE_PATH can point at a copy.
import { createServer } from 'node:http';
import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const PORT = Number(process.env.CHECK_PORT || 4521);
const ORIGIN = `http://localhost:${PORT}`;
if (!existsSync('dist')) { console.error('check-requests: dist/ missing, run the build first'); process.exit(1); }

const pages = [];
let hasDemo = false;
const SCENES = ['empty', 'editor', 'palette', 'panels', 'board', 'dates', 'labels', 'search', 'settings', 'dashboard']; // the demo's scenes
const demoRequired = process.env.DEMO_REQUIRED === '1';
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { if (n !== 'pagefind') walk(p); continue; }
    if (!n.endsWith('.html')) continue;
    let url = '/' + p.slice('dist'.length + 1).split(sep).join('/');
    url = url.replace(/index\.html$/, '');
    if (!url.startsWith('/demo/')) pages.push(url); // the demo is checked below, scene by scene
    else hasDemo = true;
  }
})('dist');

const pw = await import(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const chromium = pw.chromium ?? pw.default.chromium;

// A small static server for dist/ (astro preview allows one instance per project, which breaks parallel runs).
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', woff: 'font/woff', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8', xml: 'application/xml', wasm: 'application/wasm' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, ORIGIN).pathname);
  let file = resolve('dist', '.' + path);
  if (!file.startsWith(resolve('dist'))) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  let status = 200;
  if (!existsSync(file)) { file = resolve('dist', '404.html'); status = 404; }
  res.writeHead(status, { 'content-type': TYPES[file.split('.').pop()] || 'application/octet-stream' });
  res.end(existsSync(file) ? readFileSync(file) : 'not found');
}).listen(PORT, 'localhost');
const stop = () => { server.closeAllConnections(); server.close(); };

const bad = [];
let browser;
/** Watches one page: other origins, errors, CSP violations; `inDemo` also flags same-origin requests outside /demo/. */
function watch(page, label, inDemo) {
  const note = (msg) => bad.push(`${label}: ${msg}`);
  page.on('request', (r) => {
    const u = r.url();
    if (u.startsWith('data:') || u.startsWith('blob:')) return;
    if (!u.startsWith(ORIGIN)) note(`request to ${u}`);
    else if (inDemo && !u.startsWith(ORIGIN + '/demo/')) note(`request outside /demo/: ${u}`);
  });
  page.on('response', (r) => { if (r.url().startsWith(ORIGIN) && r.status() >= 400) note(`HTTP ${r.status()} ${r.url()}`); });
  page.on('console', (m) => { if (m.type() === 'error') note(`console error: ${m.text()}`); });
  page.on('pageerror', (e) => note(`page error: ${e.message}`));
  return note;
}
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(ORIGIN + '/')).ok) break; } catch { /* not up yet */ }
    if (i === 59) throw new Error('preview server did not start');
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch();
  const ctx = await browser.newContext();
  for (const path of pages) {
    if (process.env.CHECK_VERBOSE) console.log(path);
    const page = await ctx.newPage();
    const note = (msg) => bad.push(`${path}: ${msg}`);
    page.on('request', (r) => { if (!r.url().startsWith(ORIGIN) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) note(`request to ${r.url()}`); });
    page.on('console', (m) => { if (m.type() === 'error') note(`console error: ${m.text()}`); });
    page.on('pageerror', (e) => note(`page error: ${e.message}`));
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) => console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`));
    });
    const res = await page.goto(ORIGIN + path, { waitUntil: 'networkidle' });
    // The 404 page is served with status 404 by design.
    if (res && res.status() >= 400 && !/404/.test(path)) note(`HTTP ${res.status()}`);
    await page.close();
  }

  if (!hasDemo) {
    const msg = 'dist/demo/index.html is missing (run: npm run demo:build)';
    if (demoRequired) bad.push(msg); else console.warn(`check-requests: warning: ${msg}; the demo was not checked`);
  } else {
    const init = () => document.addEventListener('securitypolicyviolation', (e) => console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`));
    // Every scene, top level, both languages.
    const dctx = await browser.newContext();
    await dctx.addInitScript(init);
    for (const scene of SCENES) for (const lang of ['en', 'ko']) {
      const page = await dctx.newPage();
      const note = watch(page, `/demo/?scene=${scene}&lang=${lang}`, true);
      const res = await page.goto(`${ORIGIN}/demo/?scene=${scene}&lang=${lang}&theme=${scene === 'editor' ? 'dark' : 'light'}`, { waitUntil: 'networkidle' });
      if (!res || !res.ok()) note(`HTTP ${res && res.status()}`);
      try { await page.waitForFunction(() => (document.getElementById('app')?.childElementCount ?? 0) > 0, null, { timeout: 10000 }); } catch { note('the app did not render'); }
      await page.close();
    }
    // Framed once, the way the manual uses it.
    const page = await dctx.newPage();
    const note = watch(page, '/manual/board/ (framed demo)', false);
    await page.goto(ORIGIN + '/manual/board/', { waitUntil: 'networkidle' });
    await page.locator('.demo-try:visible').first().click();
    try { await page.locator('.demo-stage.is-ready').first().waitFor({ timeout: 40000 }); } catch { note('the demo never reported ready'); }
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    try { await page.locator('.demo-expand').first().click({ timeout: 5000 }); } catch (e) {
      note('Expand button not clickable: ' + (String(e.message).split('\n').find((l) => /intercepts/.test(l)) || e.message));
      if (process.env.CHECK_SHOT) await page.screenshot({ path: process.env.CHECK_SHOT });
    }
    await page.keyboard.press('Escape');
    await page.close();
    // Nothing was kept on this origin.
    const probe = await dctx.newPage();
    await probe.goto(ORIGIN + '/', { waitUntil: 'load' });
    const kept = await probe.evaluate(async () => {
      const out = [];
      const dbs = indexedDB.databases ? await indexedDB.databases() : [];
      if (dbs.length) out.push(`indexedDB: ${dbs.map((d) => d.name).join(', ')}`);
      const keys = Object.keys(localStorage).filter((k) => /postapad/i.test(k));
      if (keys.length) out.push(`localStorage: ${keys.join(', ')}`);
      const regs = await navigator.serviceWorker.getRegistrations();
      if (regs.length) out.push(`service workers: ${regs.length}`);
      const caches_ = await caches.keys();
      if (caches_.length) out.push(`caches: ${caches_.join(', ')}`);
      const root = await navigator.storage.getDirectory();
      let n = 0; for await (const _ of root.keys()) n++;
      if (n) out.push(`OPFS entries: ${n}`);
      return out;
    });
    for (const k of kept) bad.push(`demo left data behind: ${k}`);
    await dctx.close();
  }
} finally {
  if (browser) await browser.close();
  stop();
}
if (bad.length) { console.error('Request check failed:\n' + [...new Set(bad)].join('\n')); process.exit(1); }
console.log(`check-requests: ok (${pages.length} pages${hasDemo ? `, demo: ${SCENES.length * 2} scenes + framed` : ''})`);
