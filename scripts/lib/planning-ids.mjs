// Shared patterns for the privacy and commit-message checks.
// Built from pieces so this file does not match its own rules.
const prefixes = ['GEN', 'ED', 'PROC', 'CD', 'DR', 'SF', 'TS', 'TD', 'TX'].join('|');
const parts = [
  'T\\d[0-9A-Z]?-[A-Z]?[0-9]+', // task ids
  'D-\\d{3}', // decisions
  'Q-\\d{3}', // questions
  'I-\\d{1,2}', // invariants
  'AC-\\d+(?:\\.\\d+)?', // criteria
  'CI-R\\d+', // CI rows
  'FB\\d+-\\d+', // feedback-wave ids
  `(?:${prefixes})-[A-Z0-9]+`, // requirement, CI row, review ids
];
// Names that look like ids but are not.
export const ALLOW = new Set(['UTF-8', 'SHA-256', 'SHA-1', 'SHA-512']);
export const PLANNING_ID = new RegExp(`\\b(?:${parts.join('|')})\\b`, 'g');

export function findPlanningIds(text) {
  return [...text.matchAll(PLANNING_ID)].map((m) => m[0]).filter((x) => !ALLOW.has(x));
}

const ci = (s) => new RegExp(s, 'i');
const BS = String.fromCharCode(92);
// Other things that must never reach the public repo or site.
export const OTHER_RULES = [
  [ci('internal[-_ ]docs'), 'internal docs reference'],
  [ci('brainstorm'), 'brainstorm reference'],
  [/\bsamples\//, 'samples/ path'],
  [new RegExp(`[A-Za-z]:${BS}${BS}Users${BS}${BS}`), 'local Windows path'],
  [/(?:^|[^A-Za-z0-9])\/[a-z]\/Users\//, 'local Git Bash path'],
  [/(?:^|[^A-Za-z0-9.])\/Users\/[A-Za-z0-9._-]+\//, 'local macOS path'],
  [/(?:^|[^A-Za-z0-9.])\/home\/[A-Za-z0-9._-]+\//, 'local Linux path'],
  [/\bghp_[A-Za-z0-9]{20,}/, 'GitHub token'],
  [/\bgithub_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/\bsk-ant-[A-Za-z0-9_-]{10,}/, 'API key'],
  [/\bsk-[A-Za-z0-9]{20,}/, 'API key'],
];
