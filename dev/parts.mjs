// How many triangles each figure has, near and far, and how long it takes to make it: node dev/parts.mjs [names of figures] [--parts]
import { createServer } from 'vite';
const s = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' }), load = (p) => s.ssrLoadModule(p);
const { manGeometry } = await load('/src/view/men.ts'), { Builder } = await load('/src/view/build.ts'), E = await load('/src/view/empires.ts'), { dressOf } = await load('/src/view/wardrobe.ts'), { horseGeometry, elephantGeometry } = await load('/src/view/beasts.ts');
const all = { hero: dressOf({}, []).look, legion: E.LEGION, archer: E.ARCHER, rider: E.RIDER, king: E.kingLook(0), ...E.BOSS_LOOK };
for (const e of ['Bandits', 'Gauls', 'Carthage', 'Egypt', 'Sparta', 'Vikings', 'Persia', 'Dark']) for (const k of ['sword', 'spear', 'bow', 'shield', 'brute', 'horseman']) all[`${e}.${k}`] = E.foeLook(e, k, 0);
const names = process.argv.slice(2).filter((a) => !a.startsWith('--')), detail = process.argv.includes('--parts');
const merge = Builder.prototype.build;
Builder.prototype.build = function (w) { if (detail) { const n = new Map(); for (const p of this.parts) { const t = (p.g.index?.count ?? p.g.attributes.position.count) / 3, k = `bone ${p.bone} kind ${p.kind} x ${t}`; n.set(k, (n.get(k) ?? 0) + t); } console.log([...n].sort((a, b) => b[1] - a[1]).slice(0, 24).map(([k, t]) => `   ${Math.round(t)}  ${k}`).join('\n')); } return merge.call(this, w); };
const tri = (g) => g.index.count / 3;
for (const [n, l] of Object.entries(all)) { if (names.length && !names.includes(n)) continue; const t0 = performance.now(), a = manGeometry(l), t1 = performance.now(), b = manGeometry(l, 1), c = manGeometry(l, 2), t2 = performance.now(); console.log(n.padEnd(20), tri(a), tri(b), tri(c), `${Math.round(t1 - t0)} ms ${Math.round(t2 - t1)} ms`); }
if (!names.length) { console.log('horse', tri(horseGeometry(E.OUR_HORSE)), tri(horseGeometry(E.OUR_HORSE, 2))); console.log('elephant', tri(elephantGeometry(1, 2, false)), tri(elephantGeometry(1, 2, false, 2))); }
await s.close();
