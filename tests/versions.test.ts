import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const list = JSON.parse(readFileSync('versions/list.json', 'utf8')) as { version: string }[];
const own = (JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }).version.split('.').slice(0, 2).join('.');

/** Runs the cleanup of a service worker and returns the names of the stores that it deletes. */
async function deleted(code: string, stores: string[]): Promise<string[]> {
  const on: Record<string, (e: { waitUntil(p: Promise<unknown>): void }) => void> = {}, gone: string[] = [];
  const self = { addEventListener: (name: string, f: never) => { on[name] = f; }, clients: { claim: async () => undefined }, skipWaiting: () => undefined };
  const caches = { keys: async () => stores, delete: async (k: string) => gone.push(k) };
  new Function('self', 'caches', code)(self, caches);
  let work: Promise<unknown> = Promise.resolve();
  on['activate']!({ waitUntil: (p) => { work = p; } });
  await work;
  return gone;
}

describe('versions', () => {
  it('has the newest version not in the archive', () => expect(list.map((v) => v.version)).not.toContain(own));
  it('the newest version deletes only its own old stores', async () => {
    const code = readFileSync('tools/sw.template.js', 'utf8').replace('__VERSION__', 'abc').replace('__FILES__', '[]');
    expect(await deleted(code, ['roman-raider@new-abc', 'roman-raider@new-old', 'roman-raider@0.1-abc', 'bee-stinger@new-abc'])).toEqual(['roman-raider@new-old']);
  });
  for (const { version } of list) it(`v${version} is complete and deletes only its own old stores`, async () => {
    expect(existsSync(`versions/v${version}/index.html`)).toBe(true);
    const mine = `roman-raider@${version}-old`;
    expect(await deleted(readFileSync(`versions/v${version}/sw.js`, 'utf8'), ['roman-raider@new-abc', 'roman-raider@9.9-abc', 'bee-stinger@new-abc', mine])).toEqual([mine]);
  });
});
