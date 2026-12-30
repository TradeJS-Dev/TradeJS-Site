import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { strategies } from '../lib/marketplace-strategies.ts';
import { exitExamples } from '../lib/marketplace-exits.ts';
import { examples } from '../components/tradejs/marketplace-signal-chart/examples.ts';

test('every strategy card has a preview, including strategies built from source', () => {
  for (const { slug } of strategies) {
    // HeadAndShoulders renders the replay chart directly.
    if (slug === 'head-and-shoulders') continue;
    const image = readFileSync(new URL(`../public/marketplace/strategies/${slug}.webp`, import.meta.url));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP', slug);
  }
});

for (const locale of ['ru', 'en']) {
  test(`every strategy explains its signal and exit in ${locale}`, () => {
    for (const strategy of strategies) {
      const { slug } = strategy;
      assert.ok(strategy[locale].trim(), slug);
      const article = readFileSync(new URL(`../content/marketplace/${locale}/${slug}.md`, import.meta.url), 'utf8');
      assert.match(article, /^<!-- signal-chart -->$/m, slug);
      assert.match(article, /^<!-- (exit-example|head-and-shoulders-exit|channel-exits) -->$/m, slug);
      assert.match(article, /^## .+ \{#backtest\}$/m, slug);
      assert.ok(exitExamples[slug], slug);
      const signal = examples[slug];
      const exit = exitExamples[slug].chart;
      for (const chart of exit ? [signal, exit] : [signal]) {
        assert.ok(chart, slug);
        for (const marker of chart.markers) {
          assert.ok(marker[locale].trim(), slug);
          assert.ok(Number.isFinite(chart.closes[marker.bar]), slug);
        }
      }
    }
  });
}
