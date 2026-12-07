// Fails if commit messages in a range contain planning ids, internal references, paths or secrets.
// Usage: node scripts/check-commit-messages.mjs [<range>]   (default: all of HEAD)
//        node scripts/check-commit-messages.mjs --file <path>   (used by the commit-msg hook)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { findPlanningIds, OTHER_RULES } from './lib/planning-ids.mjs';

function problems(text) {
  const out = findPlanningIds(text).map((x) => `planning id (${x})`);
  for (const [re, name] of OTHER_RULES) { const m = text.match(re); if (m) out.push(`${name} (${m[0].trim()})`); }
  return out;
}

const args = process.argv.slice(2);
const bad = [];
if (args[0] === '--file') {
  // Ignore git's own comment lines.
  const text = readFileSync(args[1], 'utf8').split('\n').filter((l) => !l.startsWith('#')).join('\n');
  for (const p of problems(text)) bad.push(`new commit message: ${p}`);
} else {
  const range = args[0] && !/^0+\.\.|^0+$/.test(args[0]) ? args[0] : 'HEAD';
  let log = '';
  try {
    log = execFileSync('git', ['log', '--format=%H%x1f%B%x1e', range], { encoding: 'utf8' });
  } catch {
    // Range not available (shallow clone, forced push): fall back to the full history.
    log = execFileSync('git', ['log', '--format=%H%x1f%B%x1e', 'HEAD'], { encoding: 'utf8' });
  }
  for (const rec of log.split('\x1e')) {
    const [sha, body] = rec.trim().split('\x1f');
    if (!sha || body == null) continue;
    for (const p of problems(body)) bad.push(`${sha.slice(0, 9)}: ${p}`);
  }
}
if (bad.length) { console.error('Commit message check failed:\n' + bad.join('\n')); process.exit(1); }
console.log('check-commit-messages: ok');
