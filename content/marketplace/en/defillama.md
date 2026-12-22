Compare a network's stablecoin supply with worldwide supply, or check whether its decentralized exchanges traded more than usual. The public API works without a key.

## Installation

Install `@tradejs/plugin-defillama` from npm in your TradeJS project and add it to `dataProviders`. Use Node.js 24, PostgreSQL and a TradeJS build with data provider API v1 and `data:sync`. The plugin requires `@tradejs/types` in the `^3.1.31-beta.348` range. TradeJS 3.1.30 lacks the required data provider API.

## Read the daily figures

For `SOLUSDT` and `RAYUSDT` the plugin uses Solana. If yesterday's DEX volume was $120 million and the previous seven days averaged $80 million, `dexVolumeVs7d` is 1.5. The stablecoin series reports a percentage change over seven days in `stableSupplyChange7dPct`.

Use `data:sync` for `defillama.stableSupply` with `solana` and `global` separately. Collect `defillama.dexVolume` for `solana`. The plugin needs eight consecutive completed UTC days.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Set this to `observeInputs` from the plugin on the candle strategy you want to observe. |
| `dataProviderScope` | — | Use a stable archive identifier when the project directory can change. Otherwise TradeJS uses its path. |

## Check the date

Look at `periodEnd` in the saved decision. It marks the end of the last complete day shared by the selected series. A missing day or zero denominator leaves the ratio unknown. After 48 hours the data is stale.
