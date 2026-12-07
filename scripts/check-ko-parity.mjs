// Fails if a page exists in only one language: src/content/docs/<path> vs src/content/docs/ko/<path>.
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = 'src/content/docs';
const list = (dir, skipKo) => {
  const out = [];
  if (!existsSync(dir)) return out;
  (function walk(d) {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (skipKo && d === dir && n === 'ko') continue;
      statSync(p).isDirectory() ? walk(p) : out.push(relative(dir, p).split(sep).join('/').replace(/\.mdx?$/, ''));
    }
  })(dir);
  return out;
};
const en = new Set(list(root, true));
const ko = new Set(list(join(root, 'ko'), false));
const bad = [];
for (const f of en) if (!ko.has(f)) bad.push(`missing Korean page: ko/${f}`);
for (const f of ko) if (!en.has(f)) bad.push(`Korean page without English page: ko/${f}`);
if (bad.length) { console.error('Korean parity check failed:\n' + bad.join('\n')); process.exit(1); }
console.log(`check-ko-parity: ok (${en.size} pages)`);
