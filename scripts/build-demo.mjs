// Builds the app demo at the pinned commit (demo.lock.json) and copies it to public/demo/, which Astro serves at /demo/
// and copies into dist/. The built demo is cached per pinned commit and per version of this script.
//   node scripts/build-demo.mjs
//   DEMO_SOURCE=<path to an app checkout> node scripts/build-demo.mjs   build that checkout instead of the pin (for testing)
//   DEMO_CACHE=<dir>   cache location (default .demo-cache/, git-ignored)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { CACHE, SITE, fail, fetchCommit, readLock } from './lib/demo.mjs';

const OUT = join(SITE, 'public', 'demo');
const run = (cmd, args, cwd, env = {}) =>
  execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, ELECTRON_SKIP_BINARY_DOWNLOAD: '1', ...env } });

function build(src) {
  if (!existsSync(join(src, 'node_modules')) || !process.env.DEMO_SOURCE) run('npm', ['ci', '--no-audit', '--no-fund'], src);
  try {
    run('npm', ['run', 'build:demo', '-w', '@postapad/web'], src);
  } catch {
    fail('the app build failed (does that commit have the "build:demo" script?)');
  }
  const dist = join(src, 'apps', 'web', 'dist-demo');
  if (!existsSync(join(dist, 'index.html'))) fail(`${dist}/index.html was not produced`);
  return dist;
}

let label;
let dist;
if (process.env.DEMO_SOURCE) {
  const src = resolve(process.env.DEMO_SOURCE);
  if (!existsSync(join(src, 'apps', 'web', 'package.json'))) fail(`DEMO_SOURCE is not an app checkout: ${src}`);
  label = `local checkout ${src}`;
  dist = build(src);
} else {
  const lock = readLock();
  const script = createHash('sha256').update(readFileSync(new URL(import.meta.url))).digest('hex').slice(0, 12);
  const cached = join(CACHE, 'built', `demo-${lock.commit}-${script}`);
  label = `pinned commit ${lock.commit.slice(0, 12)}`;
  if (existsSync(join(cached, 'index.html'))) {
    console.log(`demo: cache hit for ${label}`);
    dist = cached;
  } else {
    const src = join(CACHE, 'src', lock.commit);
    console.log(`demo: fetching ${label}`);
    fetchCommit(lock.repository, lock.commit, src);
    const built = build(src);
    rmSync(cached, { recursive: true, force: true });
    mkdirSync(join(CACHE, 'built'), { recursive: true });
    cpSync(built, cached, { recursive: true });
    dist = cached;
  }
}

rmSync(OUT, { recursive: true, force: true });
cpSync(dist, OUT, { recursive: true });
let bytes = 0;
(function walk(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? walk(p) : (bytes += readFileSync(p).length); } })(OUT);
console.log(`demo: ${label} -> public/demo (${(bytes / 1048576).toFixed(1)} MB)`);
