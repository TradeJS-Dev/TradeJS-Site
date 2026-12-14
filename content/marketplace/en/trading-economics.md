Compare a US economic release with the last forecast recorded before it came out. If employers added 175,000 jobs against a forecast of 160,000, the difference is +15,000 jobs. A later revision leaves the original comparison intact.

## Collect the calendar

Set `TRADEJS_DATA_TRADING_ECONOMICS_API_KEY` for the collector and sync `trading-economics.calendar` for `global`. Confirm that your license covers storing forecasts and revisions. The calendar includes monthly core CPI, core PCE, nonfarm payrolls and the upper bound of the Fed's target rate.

Start in `observe` mode. The strategy keeps its usual news feed while TradeJS saves a comparison in the decision record.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `dataProviderScope` | — | Keep a separate archive identity for each project and license. |

## Compare the news inputs

Check `decision.inputs['trading-economics.calendar'].newsComparison`. Compare `baseline` and `enriched` and review any conflicts. To see the price of a particular rate decision before the announcement, use [Polymarket](/marketplace/polymarket).
