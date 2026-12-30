import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { componentTitle, examples, featuredPlugins, nextExamples } from '../lib/marketplace-examples.ts';

const json = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const bundled = json('content/marketplace/plugin-releases.json').map(plugin => plugin.id);
const slugs = new Set([...bundled, ...readdirSync(new URL('../content/marketplace/en/', import.meta.url))
  .filter(file => file.endsWith('.md')).map(file => file.slice(0, -3))]);

test('featured examples are bilingual and point to published Marketplace pages', () => {
  for (const id of featuredPlugins) {
    assert.ok(slugs.has(id), id);
    assert.ok(examples[id].en && examples[id].ru);
    assert.ok(componentTitle(id, examples[id].name, 'plugins').includes(examples[id].name));
  }
  const report = json('public/marketplace/reports/trading-signals.json');
  assert.equal(report.closed, 18);
  assert.equal(report.trades.length, report.closed);
  assert.equal(report.openAtEnd, 1);
  assert.equal(report.candles.length, 672);
  assert.equal(Number(report.interval), 15);
  assert.equal(report.averages.length, report.candles.length);
});

test('related examples have real destinations, no self-links and a path from replay to signals', () => {
  for (const id of slugs) {
    for (const category of ['strategies', 'plugins', 'connectors']) {
      const links = nextExamples(id, category);
      assert.ok(links.length);
      for (const link of links) {
        assert.ok(slugs.has(link.id), link.id);
        assert.notEqual(link.id, id);
        assert.ok(link.en && link.ru);
      }
    }
  }
  assert.ok(nextExamples('trading-signals', 'plugins').some(link => link.id === 'lightweight-charts'));
  assert.ok(nextExamples('lightweight-charts', 'plugins')
    .some(link => link.href === '/marketplace/trading-signals#backtest-report'));
});
