// Copies the plugins repository's dist/index.json into src/data/plugins-index.json.
// Usage: node scripts/update-plugins-index.mjs <path to plugins/dist/index.json>
import { copyFileSync, readFileSync } from 'node:fs';

const from = process.argv[2];
if (!from) { console.error('Usage: node scripts/update-plugins-index.mjs <path to index.json>'); process.exit(1); }
const data = JSON.parse(readFileSync(from, 'utf8'));
if (data.indexVersion !== 1 || !Array.isArray(data.plugins)) { console.error('Not a plugin index (indexVersion 1).'); process.exit(1); }
copyFileSync(from, new URL('../src/data/plugins-index.json', import.meta.url));
console.log(`Copied ${data.plugins.length} plugins.`);
