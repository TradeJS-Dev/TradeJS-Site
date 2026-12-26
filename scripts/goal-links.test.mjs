import test from 'node:test';
import assert from 'node:assert/strict';
import { linkGoal, reachYandexMetrikaGoal } from '../lib/yandex-metrika.ts';

const site = 'https://tradejs.dev';
test('only report TradeJS GitHub links without queries or fragments', () => {
  assert.deepEqual(linkGoal('https://github.com/TradeJS-Dev/TradeJS/tree/main?x=a#tag', site),
    { name: 'open_github', params: { repo: 'tradejs' } });
  for (const url of ['https://github.com/other/project', 'https://github.com/TradeJS-Dev-extra',
    'https://github.com.evil.example/tradejs-dev/TradeJS', 'bad URL']) {
    assert.equal(linkGoal(url, site), undefined);
  }
});

test('record the public chart link but not the data download or page anchor', () => {
  const chart = '/marketplace/reports/lightweight-charts.html';
  assert.equal(linkGoal(site + chart, site).name, 'open_backtest');
  assert.equal(linkGoal('https://example.org' + chart, site), undefined);
  assert.equal(linkGoal(site + '/marketplace/reports/trading-signals.json', site), undefined);
  assert.equal(linkGoal(site + '/marketplace/trading-signals#backtest-report', site), undefined);
});

test('tag errors do not make a successful clipboard action fail', () => {
  globalThis.window = { ym() { throw Error('Analytics unavailable'); } };
  try { assert.doesNotThrow(() => reachYandexMetrikaGoal('copy_plugin_install')); }
  finally { delete globalThis.window; }
});
