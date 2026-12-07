// Fails if built pages load resources from other hosts. Plain <a href> links are allowed.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SELF = 'postapad.github.io';
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|css)$/.test(n)) files.push(p);
  }
})('dist');

const isExternal = (u) => {
  u = u.trim().replace(/^['"]|['"]$/g, '');
  if (/^data:|^#/.test(u)) return false;
  const m = u.match(/^(?:https?:)?\/\/([^/?#:]+)/i);
  return !!m && m[1].toLowerCase() !== SELF;
};

const bad = [];
for (const f of files) {
  const s = readFileSync(f, 'utf8');
  if (f.endsWith('.css')) {
    for (const m of s.matchAll(/url\(\s*([^)]+?)\s*\)/gi)) if (isExternal(m[1])) bad.push(`${f}: url(${m[1]})`);
    for (const m of s.matchAll(/@import\s+(?:url\()?\s*['"]?([^'")\s;]+)/gi)) if (isExternal(m[1])) bad.push(`${f}: @import ${m[1]}`);
    continue;
  }
  for (const m of s.matchAll(/<(script|img|iframe|source|video|audio|embed|object|link|track)\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const get = (a) => attrs.match(new RegExp(`\\s${a}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
    const val = (a) => { const x = get(a); return x ? (x[2] ?? x[3] ?? x[4]) : null; };
    let u = [];
    if (tag === 'link') {
      const rel = (val('rel') || '').toLowerCase();
      if (/(stylesheet|preload|prefetch|modulepreload|icon|manifest|preconnect|dns-prefetch)/.test(rel)) u.push(val('href'));
    } else {
      u.push(val('src'), val('data'));
      const ss = val('srcset');
      if (ss) ss.split(',').forEach((p) => u.push(p.trim().split(/\s+/)[0]));
    }
    for (const x of u) if (x && isExternal(x)) bad.push(`${f}: <${tag}> ${x}`);
  }
  for (const m of s.matchAll(/url\(\s*([^)]+?)\s*\)/gi)) if (isExternal(m[1].replace(/&quot;/g, ''))) bad.push(`${f}: url(${m[1]})`);
}
if (bad.length) { console.error('External resource references found:\n' + bad.join('\n')); process.exit(1); }
console.log(`check-external: ok (${files.length} files)`);
