Check whether a scheduled one-time release of locked tokens falls within the next seven days. The plugin covers `ARBUSDT` (Arbitrum) and `OPUSDT` (Optimism).

## Collect the schedule

Give the collector `TRADEJS_DATA_TOKENOMIST_API_KEY`. Check that your plan covers the requested dates and permits storage. Sync `tokenomist.cliffUnlocks` for `arbitrum` or `optimism`. Allow for the token directory request and all pages of results.

Use the same options in `--params` and `createObserveInputs(options)` when you restrict the date range.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `accessVersion` | `1` | Increase when the set of events visible under your plan changes. |
| `historyDays` | — | How far back the collector may look, in days from midnight UTC. |
| `futureDays` | — | How many days ahead the collector may request. |

## Interpret an empty week

With full coverage and no scheduled release, `unlock7dTokens` is zero and `hoursToNextUnlock` is empty. The allocation to the team and private investors, `teamAndPrivateSharePct`, is unknown if the breakdown is missing. A gap in coverage cannot establish that the week is empty.
