Compare daily net inflows and outflows for US spot Bitcoin ETFs. Five sessions with flows of $10 million, −$4 million, $0, $7 million and −$1 million add up to a net inflow of $12 million. Weekends and market holidays add no extra sessions.

## Follow the publication schedule

Give the collector `TRADEJS_DATA_COINGLASS_API_KEY` and sync `coinglass.usBtcEtfFlows` for `global` after the close. Check again on the next trading day for corrections. The US market calendar accounts for early closes and daylight saving time from January 11, 2024 through the end of 2027.

If Friday's total first arrives on Saturday at 01:10 UTC, a decision at 01:09 still shows `pending_publication`. Sunday uses the same Friday total.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `rosters` | `"[]"` | JSON string with dated lists of fund tickers. Include `from`, `to`, `version` and `tickers` for each period. |
| `reconstructionDelayMs` | — | Explicit delay in milliseconds for diagnostic history. Use observed snapshots for exact replay. |

## Check the totals

`netFlowUsd` shows the most recently closed session once its total is available. `netFlow5SessionsUsd` needs five consecutive sessions. Missing figures for individual funds leave the reported total usable. A mismatch against a complete breakdown excludes that session.
