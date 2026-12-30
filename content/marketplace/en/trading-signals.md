The blue line tracks the mean closing price of the last 9 candles. The yellow line covers 21 candles. Both use [trading-signals](https://github.com/bennycode/trading-signals). Select **Entry** in the [trade replay](#backtest-report) to inspect both values on the signal candle.

This JavaScript example uses 672 closed 15-minute candles. Check the moving average crossover below, then [open the same backtest in Lightweight Charts](/marketplace/lightweight-charts) to inspect the 18 closed trades. The remaining position was still open at the end of the sample.

## Show the averages

Append the package to `indicators` in `tradejs.config.ts` and keep your other modules in place. Restart TradeJS. Enable **Trading Signals · SMA 9** and **Trading Signals · SMA 21** in the chart indicator menu. Each line starts once its full window is available.

In TradeJS 3.1.30 the chart history returns up to 50 recent values per line. The replay below includes the full week.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `indicators` | `[]` | Add `@tradejs/plugin-trading-signals` to calculate the averages and plot both lines. |
| `strategies` | `[]` | Add `@tradejs/plugin-trading-signals/example` only if you want to run the backtest. |
| `MAX_LOSS_VALUE` | `10` | Risk request per entry in USDT for the example. |
| `INTERVAL` | `15` | Candle length in minutes for the example. |

## Check the lines without a database

Install the plugin, then save [trading-signals.json](/marketplace/reports/trading-signals.json) in the project directory. Run this command there with Node.js 24. It uses the 21 preceding closes and checks both averages against the chart for all 672 candles. The expected output is `Verified candles 672`.

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { movingAverages, fastKey, slowKey } from '@tradejs/plugin-trading-signals';

const report = JSON.parse(readFileSync('trading-signals.json', 'utf8'));
const bars = report.warmupCloses.map(close => ({ close }));
for (const [i, candle] of report.candles.entries()) {
  bars.push({ close: candle[4] });
  const sma = movingAverages(bars);
  assert.deepEqual([sma[fastKey], sma[slowKey]], report.averages[i]);
}
console.log('Verified candles', report.candles.length);
JS
```

## Reproduce the backtest

Install the extra package for position sizing and add the example to your project configuration. The complete snippet works in a separate demo project with TradeJS connectors installed.

```sh
npm install --save-exact @tradejs/strategy-kit@3.0.7
```

```ts
import { defineConfig } from '@tradejs/core/config';

export default defineConfig({
  connectors: ['@tradejs/connectors'],
  indicators: ['@tradejs/plugin-trading-signals'],
  strategies: ['@tradejs/plugin-trading-signals/example'],
});
```

[TradingSignalsCross](https://github.com/TradeJS-Dev/TradeJS-Plugin-Trading-Signals/blob/main/src/example.ts) runs only in backtest mode. Comparing both averages on two closed candles requires 22 consecutive bars. A cross above the slow average signals a long, a cross below signals a short. The strategy skips further signals while a position is open.

The simulator enters on the next open. The stop is 1% from the reference price and the target is 2% away. For BTCUSDT the initial stop distance times the filled quantity gives 8.09–8.10 USDT of price risk. With the cost reserve the planned loss is 10 USDT for both directions. Price gaps can increase realized losses.

The test used TradeJS CLI `3.1.31-beta.365` and a local build of the plugin. Its compiled files match the published `0.1.1` package byte for byte. The file check above also works with stable TradeJS `3.1.30`.

The replay covers one Bybit contract from 29 November through 5 December 2026 UTC. To repeat the run, cache candles from 30 September onward for warm-up. Expand **Run conditions and reproduction** for the commands and the file containing the test week's candles.
