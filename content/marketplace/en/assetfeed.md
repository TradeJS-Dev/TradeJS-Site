Compare yesterday's Bitcoin mentions with the previous 28 days. If yesterday had 120 mentions against a daily average of 40, the multiple is 3. The sentiment index is a separate series.

## Collect daily observations

For `BTCUSDT` use the `bitcoin` subject. Give the collector `TRADEJS_DATA_ASSETFEED_API_KEY` and run `data:sync` for `assetfeed.mentions` and `assetfeed.sentiment` separately. The current UTC day is excluded. A summary received at 00:17 first becomes usable after receipt.

Read `mentions1d`, `mentionsBaseline` and `mentionsMultiple` in the saved decision. A missing day or zero baseline leaves the multiple unknown. A sentiment score of zero is a valid observation.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `days` | `30` | Number of days requested. Supported depths are 7, 30, 90 and 365, subject to your plan. |
| `baselineDays` | `28` | Number of complete days used for the average, excluding the day under comparison. |
| `reconstructionDelayMs` | — | Explicit delay in milliseconds for diagnostic history. Use observed snapshots for exact replay. |

## Review potential skips

Use `reportSpikes` on saved decisions to count potential skips. The default setup leaves entries unchanged. An optional `createEntryGate` hook checks both the minimum count and the multiple for new entries. It leaves increases, protection and exits alone.
