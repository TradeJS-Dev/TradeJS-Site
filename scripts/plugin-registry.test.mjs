import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { discoverPlugins } from '../lib/plugin-registry.ts';

const snapshot = JSON.parse(await readFile(new URL('../content/marketplace/plugin-releases.json', import.meta.url)));
const card = snapshot[0].card;
const name = '@tradejs/plugin-demo';
const version = '0.1.10';
const tag = {
  name, version, tradejsMarketplace: card,
  homepage: 'https://tradejs.dev/marketplace/demo',
  repository: { type: 'git', url: 'git+https://github.com/TradeJS-Dev/TradeJS-Plugin-Demo.git' },
  peerDependencies: { '@tradejs/core': '^3.1.30' },
};
const manifest = { ...tag, gitHead: 'c'.repeat(40) };

function mock({ latest = version, npm = manifest, github = tag, failed = false } = {}) {
  return async url => {
    if (url === 'https://registry.npmjs.org/-/org/tradejs/package') return {
      [name]: 'write',
      '@someone/plugin-demo': 'write',
      '@tradejs/plugin-constructor': 'write',
      '@tradejs/plugin-../demo': 'write',
      '@tradejs/plugin-trading-signals': 'write',
      '@tradejs/plugin-incomplete': 'write',
    };
    if (url === 'https://registry.npmjs.org/@tradejs%2fplugin-demo') return {
      'dist-tags': { latest }, versions: { [version]: npm }, time: { [version]: '2026-01-01T00:00:00Z' },
    };
    if (url === 'https://raw.githubusercontent.com/TradeJS-Dev/TradeJS-Plugin-Demo/v0.1.10/package.json' && !failed) return github;
    throw new Error('Unavailable');
  };
}

const reserved = new Set(['trading-signals']);
test('discovers a new public plugin, never replacing a curated page', async () => {
  const calls = [];
  const read = mock();
  const result = await discoverPlugins(url => { calls.push(url); return read(url); }, reserved, []);
  assert.deepEqual(result.map(p => p.id), ['demo']);
  assert.equal(result[0].metadata.version, version);
  assert.equal(result[0].metadata.source, 'https://github.com/TradeJS-Dev/TradeJS-Plugin-Demo');
  assert.equal(calls.length, 4);
});

test('rejects prereleases, incorrect repositories, invalid translations and unverified tags', async () => {
  for (const fixture of [
    { latest: version + '-beta.1' },
    { npm: { ...manifest, repository: { url: 'git+https://github.com/Other/TradeJS-Plugin-Demo.git' } } },
    { npm: { ...manifest, tradejsMarketplace: { ...card, summary: { en: 'Missing translation' } } } },
    { npm: { ...manifest, deprecated: 'obsolete' } },
    { github: { ...tag, version: '0.1.9' } },
    { github: { ...tag, tradejsMarketplace: { ...card, example: 'changed' } } },
    { failed: true },
  ]) assert.deepEqual(await discoverPlugins(mock(fixture), reserved, []), []);
});

test('preserves verified releases during outages and merges newer versions numerically', async () => {
  const [demo] = await discoverPlugins(mock(), reserved, []);
  const older = { ...demo, metadata: { ...demo.metadata, version: '0.1.9' } };
  const newer = { ...demo, metadata: { ...demo.metadata, version: '0.2.0' } };
  assert.deepEqual(await discoverPlugins(mock(), reserved, [older]), [demo]);
  assert.deepEqual(await discoverPlugins(mock(), reserved, [newer]), [newer]);
  assert.deepEqual(await discoverPlugins(mock({ failed: true }), reserved, snapshot), snapshot);
  assert.deepEqual(await discoverPlugins(mock(), new Set(['demo', ...reserved]), [demo]), []);
});
