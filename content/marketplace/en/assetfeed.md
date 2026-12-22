Compare daily Bitcoin mentions with the previous 28 days. If the selected day had 120 mentions against a daily average of 40, the multiple is 3. The sentiment index is a separate series.

## Installation

Install `@tradejs/plugin-assetfeed` from npm in your TradeJS project and add it to `dataProviders`. Use Node.js 24, PostgreSQL and compatible versions of `@tradejs/node`, `@tradejs/infra` and `@tradejs/types` in the `^3.1.31-beta.352` range.

For Bybit, set `dataInputs` to `[bybitMentionsInput(2)]` with a free key to read the day before yesterday. Paid plans use `[bybitMentionsInput(1)]` for yesterday. Import the function from the plugin.

## Collect daily observations

Set `TRADEJS_DATA_ASSETFEED_API_KEY` and the PostgreSQL connection variables (`PG_*`) in the collector environment. For a free key, run `npx tradejs-assetfeed sync --plan free --symbols BTCUSDT --maxRequests 10` from the project directory. The request limit applies per UTC day. Add `--sentiment` to collect the separate index using additional requests.

Read `mentions1d`, `mentionsBaseline` and `mentionsMultiple` in the saved decision. A missing day or zero baseline leaves the multiple unknown. A sentiment score of zero is a valid observation.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Choose `bybitMentionsInput` for your plan. Add `bybitSentimentInput` for the separate sentiment series. |
| `days` | `"auto"` | The API chooses how many days to return. The ratio needs 29 consecutive days of observations. |
| `baselineDays` | `28` | Number of complete days used for the average, excluding the day under comparison. |
| `reconstructionDelayMs` | — | Explicit delay in milliseconds for diagnostic history. Use observed snapshots for exact replay. |

## Review potential skips

Use `reportSpikes` on saved decisions to count potential skips. The default setup leaves entries unchanged. An optional `createEntryGate` hook checks both the minimum count and the multiple for new entries. It leaves increases, protection and exits alone.
