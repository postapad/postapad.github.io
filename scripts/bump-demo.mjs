// Moves the demo pin (demo.lock.json) to the head of an app branch (default main) and records its web version.
//   node scripts/bump-demo.mjs [--branch <name>] [--commit <64-hex>]   write the new pin
//   node scripts/bump-demo.mjs --report                                print how far the pin is behind main (never fails)
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fail, fetchCommit, git, readLock, remoteHead, writeLock } from './lib/demo.mjs';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const lock = existsSync(new URL('../demo.lock.json', import.meta.url)) ? readLock() : { repository: 'https://github.com/postapad/postapad' };
const tmp = mkdtempSync(join(tmpdir(), 'demo-bump-'));
const checkout = (commit, name) => { const d = join(tmp, name); fetchCommit(lock.repository, commit, d); return d; };

try {
  if (args.includes('--report')) {
    try {
      const main = remoteHead(lock.repository);
      if (main === lock.commit) console.log('demo pin is at app main');
      else {
        const when = (c, n) => new Date(git(['-C', checkout(c, n), 'log', '-1', '--format=%cI'])).getTime();
        const days = Math.max(0, Math.round((when(main, 'main') - when(lock.commit, 'pin')) / 864e5));
        console.log(`::notice title=Demo pin::The demo pin is ${days} day(s) behind app main (${lock.commit.slice(0, 12)} vs ${main.slice(0, 12)}). Run: npm run demo:bump`);
      }
    } catch (e) { console.log(`::notice title=Demo pin::age report skipped (${e.message})`); }
  } else {
    const branch = opt('--branch') || 'main';
    const commit = opt('--commit') || remoteHead(lock.repository, branch);
    const dir = checkout(commit, 'app');
    const webVersion = JSON.parse(readFileSync(join(dir, 'apps', 'web', 'package.json'), 'utf8')).version;
    writeLock({ repository: lock.repository, commit, webVersion });
    console.log(`demo pin -> ${commit.slice(0, 12)} (web ${webVersion}, branch ${branch})`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
