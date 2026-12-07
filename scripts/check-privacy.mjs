// Fails if tracked files or dist contain internal references or non-noreply emails.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { findPlanningIds, OTHER_RULES } from './lib/planning-ids.mjs';

const SELF = new Set(['scripts/check-privacy.mjs', 'scripts/check-commit-messages.mjs', 'scripts/lib/planning-ids.mjs']);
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
const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

const bad = [];
for (const f of files) {
  if (SELF.has(f) || f === 'package-lock.json' || f.startsWith('node_modules/')) continue;
  if (!TEXT.test(f) || !existsSync(f)) continue;
  const s = readFileSync(f, 'utf8');
  for (const id of new Set(findPlanningIds(s))) bad.push(`${f}: planning id (${id})`);
  for (const [re, name] of OTHER_RULES) { const m = s.match(re); if (m) bad.push(`${f}: ${name} (${m[0].trim()})`); }
  // Bundled third-party code and the demo's license notices hold the authors' public emails. Only e-mail addresses are
  // exempt, and only in these built files; planning ids, secrets and local paths are still checked everywhere.
  const vendor = /^dist\/.*\.(js|css|wasm)$/.test(f) || f === 'dist/demo/THIRD_PARTY_NOTICES.txt' || f === 'dist/demo/font-licenses.txt';
  for (const m of vendor ? [] : s.matchAll(email)) {
    if (/noreply/i.test(m[0])) continue;
    if (/\.(png|jpe?g|webp|avif|gif|svg|woff2?|css|js)$/i.test(m[0]) || /^[^@]+@\d/.test(m[0])) continue; // e.g. image@2x.png
    bad.push(`${f}: email (${m[0]})`);
  }
}
if (bad.length) { console.error('Privacy check failed:\n' + bad.join('\n')); process.exit(1); }
console.log(`check-privacy: ok (${files.size} files)`);
