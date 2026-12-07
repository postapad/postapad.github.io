// Runtime check: serve dist/ with `astro preview`, open every built page in Chromium and fail on
// any request to another origin, any console error or any CSP violation.
// Needs playwright-core (CI installs it with --no-save). PLAYWRIGHT_CORE_PATH can point at a copy.
import { spawn } from 'node:child_process';
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, sep } from 'node:path';

const PORT = Number(process.env.CHECK_PORT || 4521);
const ORIGIN = `http://localhost:${PORT}`;
if (!existsSync('dist')) { console.error('check-requests: dist/ missing, run the build first'); process.exit(1); }

const pages = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { if (n !== 'pagefind') walk(p); continue; }
    if (!n.endsWith('.html')) continue;
    let url = '/' + p.slice('dist'.length + 1).split(sep).join('/');
    url = url.replace(/index\.html$/, '');
    pages.push(url);
  }
})('dist');

const pw = await import(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const chromium = pw.chromium ?? pw.default.chromium;

const server = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--host', 'localhost'], {
  stdio: 'ignore', shell: process.platform === 'win32',
});
const stop = () => { try { process.platform === 'win32' ? spawn('taskkill', ['/pid', String(server.pid), '/t', '/f'], { stdio: 'ignore' }) : server.kill(); } catch { /* already gone */ } };

const bad = [];
let browser;
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(ORIGIN + '/')).ok) break; } catch { /* not up yet */ }
    if (i === 59) throw new Error('preview server did not start');
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch();
  const ctx = await browser.newContext();
  for (const path of pages) {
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
} finally {
  if (browser) await browser.close();
  stop();
}
if (bad.length) { console.error('Request check failed:\n' + [...new Set(bad)].join('\n')); process.exit(1); }
console.log(`check-requests: ok (${pages.length} pages)`);
