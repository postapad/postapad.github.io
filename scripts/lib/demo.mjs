// Shared helpers for the demo scripts: the pin file and fetching the app (a SHA-256 git repository) by commit.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const LOCK = join(SITE, 'demo.lock.json');
export const CACHE = resolve(process.env.DEMO_CACHE || join(SITE, '.demo-cache'));
const COMMIT = /^[0-9a-f]{64}$/;

export const git = (args, opts = {}) =>
  execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts }).trim();

export function readLock() {
  if (!existsSync(LOCK)) fail('demo.lock.json is missing');
  const lock = JSON.parse(readFileSync(LOCK, 'utf8'));
  if (!/^https:\/\//.test(lock.repository || '')) fail('demo.lock.json: "repository" must be an https URL');
  if (!COMMIT.test(lock.commit || '')) fail('demo.lock.json: "commit" must be a 64-character SHA-256 commit id');
  return lock;
}

export function fail(msg) {
  console.error(`demo: ${msg}`);
  process.exit(1);
}

/** Fetches one commit (shallow, no token, public repository) into `dir`; a no-op when it is already there. */
export function fetchCommit(repository, commit, dir) {
  if (existsSync(join(dir, '.git')) && gitSafe(['-C', dir, 'rev-parse', 'HEAD']) === commit) return;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  try {
    git(['init', '-q', '--object-format=sha256', dir]);
    git(['-C', dir, 'fetch', '-q', '--depth=1', repository, commit]);
    git(['-C', dir, 'checkout', '-q', '--detach', 'FETCH_HEAD']);
  } catch (e) {
    rmSync(dir, { recursive: true, force: true });
    fail(`could not fetch commit ${commit.slice(0, 12)} from ${repository}. Is it pushed? ${String(e.stderr || e.message).trim().split('\n')[0]}`);
  }
}

const gitSafe = (args) => { try { return git(args); } catch { return ''; } };

/** Head commit of a branch on the app repository. */
export function remoteHead(repository, branch = 'main') {
  const out = git(['ls-remote', repository, `refs/heads/${branch}`]);
  const id = out.split(/\s+/)[0];
  if (!COMMIT.test(id || '')) fail(`branch "${branch}" not found on ${repository}`);
  return id;
}

export function writeLock(lock) {
  writeFileSync(LOCK, JSON.stringify(lock, null, 2) + '\n');
}
