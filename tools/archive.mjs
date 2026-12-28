/**
 * Keeps a finished version of the game for ever: `node tools/archive.mjs 0.1 2026-12-28 "The first raid"`.
 * It copies the folder dist to versions/v0.1. The build puts that folder on the web page as /v0.1/.
 * Run it on the release commit after `npm run build`, before the work on the next version starts.
 */
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const [version, date, title] = process.argv.slice(2);
if (!/^\d+\.\d+$/.test(version ?? '') || !/^\d{4}-\d\d-\d\d$/.test(date ?? '') || !title) throw new Error('Use: node tools/archive.mjs <1.0> <2026-12-31> <title>');
const own = JSON.parse(readFileSync('package.json', 'utf8')).version.split('.').slice(0, 2).join('.');
if (own !== version) throw new Error(`package.json says ${own}. Build and archive the release commit of ${version}.`);
const to = `versions/v${version}`;
if (existsSync(to)) throw new Error(`${to} exists. An archived version never changes.`);
cpSync('dist', to, { recursive: true, filter: (f) => !/dist[\\/](v\d+\.\d+|_headers)/.test(f) });

// The stored files of this version get their own name, so that no other version deletes them.
let sw = readFileSync(`${to}/sw.js`, 'utf8');
sw = sw.replaceAll('/^roman-raider(@new)?-/.test(k)', `k.startsWith('roman-raider@${version}-')`).replaceAll('roman-raider@new-', `roman-raider@${version}-`);
if (!sw.includes(`const CACHE = 'roman-raider@${version}-`) || sw.includes('@new')) throw new Error('The service worker has no store name that this tool knows.');
writeFileSync(`${to}/sw.js`, sw);

const list = JSON.parse(readFileSync('versions/list.json', 'utf8'));
list.unshift({ version, date, title });
writeFileSync('versions/list.json', `${JSON.stringify(list, null, 2)}\n`);
console.log(`${to} is ready`);
