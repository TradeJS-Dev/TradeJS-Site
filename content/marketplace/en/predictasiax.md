Suppose you want to track how the market prices a drop in BTCUSDT to a given level. With a best bid of 0.26 and a best ask of 0.27, the indicator shows 26.5%, the midpoint of the chosen outcome. If the midpoint was 30% an hour ago, the change is −3.5 percentage points.

## Installation

Install [PredictAsiaX 0.1.2](https://www.npmjs.com/package/@tradejs/plugin-predictasiax/v/0.1.2) in a project with Node.js 24 and PostgreSQL. For the indicator and strategy inputs, use [TradeJS with `indicatorInputs`](https://github.com/TradeJS-Dev/TradeJS/commit/fddfaf95cd0d3603e385b765ffc0c3d2dff0060b) or a later compatible build. TradeJS 3.1.30 lacks this support. Set a stable `dataProviderScope` for the archive.

[Choose an event and outcome](https://github.com/TradeJS-Dev/TradeJS-Plugin-PredictAsiaX#readme), start collecting quotes and select **Indicators → PredictAsiaX** in Dashboard. The line appears below the candles. Move the cursor to see the spread, quote time and changes over one and 24 hours. Missing quotes leave gaps in the line.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Add `@tradejs/plugin-predictasiax` to the provider list in `tradejs.config.ts`. |
| `indicators` | `[]` | Register the same package as an indicator to plot the series. |
| `indicatorInputs` | `[]` | Set `[createQuoteInput(link)]` for the reviewed event. |
| `dataInputs` | — | Configure strategy inputs separately. Use `createObserveInputs(link)` for observation. |
| `maxAgeMs` | `120000` | Maximum quote age in milliseconds. |
| `maxSpreadPp` | `5` | Maximum difference between best ask and best bid in percentage points. |
| `reconstructionDelayMs` | — | For historical data, set a delay of 1 to 86,400,000 milliseconds. |
| `candleInterval` | — | To include closed candles, specify the delay and choose `1m`, `5m`, `15m`, `30m`, `1h`, `4h` or `1d`. |

## Start observing an outcome

Verify the question, settlement rules and market close time. Choose `Yes` or `No` and specify the event time. The [setup example](https://github.com/TradeJS-Dev/TradeJS-Plugin-PredictAsiaX#choose-the-outcome) shows how to record these details and schedule order book checks.

Registration alone starts no requests. Call `planCollection` once a minute. When it returns a job, run `data:sync` for `predictasiax.outcomeQuotes`. Observation stops at the event or the market close, whichever comes first.

Use `data:backfill` to load historical prices and closed candles. Set `diagnostic: true` to read them. Reconstructed data never fills order book gaps. Credit [PredictAsiaX](https://docs.predictasiax.com/api-terms) when displaying prices.

## Test an entry filter

Selecting the chart indicator leaves strategy decisions unchanged. To read the midpoint, declare `quoteRequirement('outcomeMidPct')` in `contextRequirements.dataProviders`. In `optional` mode, the strategy can keep its original rule when a quote is missing. In `required` mode, TradeJS blocks a new entry if a required value is unavailable.

Pass the inputs with `--dataInputs`. For replay, keep the exact package versions and supply the saved archive snapshot with `--dataSnapshot`. Check each field in `dataSummary.coverage`. The current midpoint can be available before a full day of history has accumulated.
