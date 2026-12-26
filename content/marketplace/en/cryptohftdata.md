Compare changes in open interest with trades and liquidations on Bybit USDT perpetuals. For example, at 13:00 UTC the plugin compares the last updates in 12:45–13:00 and 11:45–12:00. If either interval has no usable update, the change stays unknown.

## Import two hours

Add the package to `dataProviders` in your TradeJS configuration. Registration leaves your entry rules unchanged. The [public archive](https://www.cryptohftdata.com/exchanges/bybit) accepts anonymous requests.

With local provider storage ready, run the following command.

```sh
yarn exec tradejs data:backfill --dataset cryptohftdata.openInterest --subjects BTCUSDT --from 1788346800000 --to 1788354000000 --maxRequests 4
```

This example imports 11:00–13:00 UTC on 2 September 2026. Check the same interval with `data:coverage`.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Add `@tradejs/plugin-cryptohftdata` to register the provider. |
| `params` | `{}` | These datasets use no extra parameters. |
| `maxRequests` | — | Set a request budget for the import, allowing one file per symbol and hour plus any retries. |

## Read the data

| Dataset | What it measures |
| --- | --- |
| `cryptohftdata.openInterest` | Open interest in base units and its one-hour change in units and percent. |
| `cryptohftdata.trades` | Observed buy and sell notional in USDT by aggressor side. |
| `cryptohftdata.liquidations` | Liquidation messages by reported side, valued at the reported price. |
| `cryptohftdata.markPrice` | Mark price, index price and indicative funding rate. |
| `cryptohftdata.ticker` | Last price and rolling volumes. |

## Check timing

Each 15-minute interval closes before the next one starts. Both exchange time and the archive collector's receive time must fall inside the interval. Your own system may receive the data later. A missing file leaves a gap. The provider operates in observation mode.

The repository also includes a local Codex plugin for inspecting individual signals and cached files.
