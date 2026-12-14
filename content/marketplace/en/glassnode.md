Track how much the combined BTC balance of exchange wallets changed over 30 days. The Point-in-Time series preserves the value calculated for each day, even when address labels change later.

## Read the weekly difference

If the 30-day change was −150 BTC a week ago and is +50 BTC today, the difference is +200 BTC. The plugin needs eight consecutive daily observations to calculate it. Adding the daily values would count the same periods repeatedly.

Pass `TRADEJS_DATA_GLASSNODE_API_KEY` to the collector. Sync `glassnode.btcExchangePosition` for `global`. The collector checks access to the daily Point-in-Time series across exchanges. A point becomes available only after the day closes, Glassnode calculates it and the archive records it.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `reconstructionDelayMs` | — | Explicit delay in milliseconds for diagnostic history. Use observed snapshots for exact replay. |

## Check freshness

Look for `exchangePositionChange30dBtc` and `exchangePositionChangeDelta7dBtc`. The data becomes stale 48 hours after the day ends. If a previously recorded value or its calculation time changes, the archive retains both versions and stops updates to the affected series for review.
