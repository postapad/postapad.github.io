// Fails if tracked files or dist contain internal references or non-noreply emails.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SELF = 'scripts/check-privacy.mjs';
const files = new Set();
try {
  const out = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8' });
  out.split('\0').filter(Boolean).forEach((f) => files.add(f));
} catch { /* not a git checkout: rely on dist + walk below */ }
if (!files.size) {
  (function walk(d) {
    for (const n of readdirSync(d)) {
      if (['node_modules', '.git', 'dist', '.astro'].includes(n)) continue;
      const p = join(d, n);
      statSync(p).isDirectory() ? walk(p) : files.add(p.replace(/\\/g, '/'));
    }
  })('.');
}
if (existsSync('dist')) {
  (function walk(d) {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      statSync(p).isDirectory() ? walk(p) : files.add(p.replace(/\\/g, '/'));
    }
  })('dist');
}

const TEXT = /\.(md|mdx|html|css|js|mjs|ts|json|yml|yaml|txt|xml|svg|astro|webmanifest|gitignore|gitattributes|nvmrc)$|(^|\/)(LICENSE|\.[a-z]+)$/i;
const rules = [
  [/internal-docs/i, 'internal-docs'],
  [/brainstorms/i, 'brainstorms'],
  [/\b(T\d+-[A-Z]?\d+|D-\d{3}|Q-\d{3}|I-\d{1,2}|AC-[\dA-Z]+(\.\d+)?)\b/, 'planning id'],
];
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

const bad = [];
for (const f of files) {
  if (f === SELF || f === 'package-lock.json' || f.startsWith('node_modules/')) continue;
  if (!TEXT.test(f) || !existsSync(f)) continue;
  const s = readFileSync(f, 'utf8');
  for (const [re, name] of rules) { const m = s.match(re); if (m) bad.push(`${f}: ${name} (${m[0]})`); }
  const vendor = /^dist\/.*\.(js|css|wasm)$/.test(f); // bundled third-party code: license headers hold author emails
  for (const m of vendor ? [] : s.matchAll(email)) {
    if (/noreply/i.test(m[0])) continue;
    if (/\.(png|jpe?g|webp|avif|gif|svg|woff2?|css|js)$/i.test(m[0]) || /^[^@]+@\d/.test(m[0])) continue; // e.g. image@2x.png
    bad.push(`${f}: email (${m[0]})`);
  }
}
if (bad.length) { console.error('Privacy check failed:\n' + bad.join('\n')); process.exit(1); }
console.log(`check-privacy: ok (${files.size} files)`);
