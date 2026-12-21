How did the price of Yes change in the hour before an event? Suppose the midpoint was 54% an hour ago. With a best bid of 0.59 and a best ask of 0.61, the midpoint is now 60%, up six percentage points. If the earlier quote was missing or stale, the hourly change stays empty.

Version `0.1.0` requires Node.js 24, a PostgreSQL archive and TradeJS `3.1.31-beta.358` or later with support for market IDs in request paths. The plugin runs only in `observe` mode and leaves trading decisions unchanged.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Add `@tradejs/plugin-predictasiax` to the provider list in `tradejs.config.ts`. |
| `dataInputs` | — | Pass the result of `createObserveInputs(link, options)` to the strategy for the selected outcome. |
| `maxAgeMs` | `120000` | Maximum quote age in milliseconds. |
| `maxSpreadPp` | `5` | Maximum difference between best ask and best bid in percentage points. |
| `reconstructionDelayMs` | — | For historical data, set a delay of 1 to 86,400,000 milliseconds. |
| `candleInterval` | — | To include closed candles, specify the delay and choose `1m`, `5m`, `15m`, `30m`, `1h`, `4h` or `1d`. |

## Start observing an outcome

Verify the question, settlement rules and market close time. Choose `Yes` or `No` and specify the event time. The [setup example](https://github.com/TradeJS-Dev/TradeJS-Plugin-PredictAsiaX#choose-the-outcome) shows how to record these details and schedule order book checks.

Registration alone starts no requests. Call `planCollection` once a minute. When it returns a job, run `data:sync` for `predictasiax.outcomeQuotes`. Observation stops at the event or the market close, whichever comes first.

Use `data:backfill` to load historical prices and closed candles. Set `diagnostic: true` to read them. Reconstructed data never fills order book gaps. Credit [PredictAsiaX](https://docs.predictasiax.com/api-terms) when displaying prices.
