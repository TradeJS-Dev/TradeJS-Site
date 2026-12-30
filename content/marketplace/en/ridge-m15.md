RidgeM15 compares signals across symbols at the same candle close. [TradingPatterns](/marketplace/trading-patterns) uses hourly candles. [TrendFollow](/marketplace/trend-follow), [DoubleTap](/marketplace/double-tap), [HeadAndShoulders](/marketplace/head-and-shoulders), [LiquidityTails](/marketplace/liquidity-tails) and [TrendShift](/marketplace/trend-shift) use 15-minute candles.

## How the portfolio selects entries

A fixed ridge regression model ranks signals by estimated net return per unit of risk. Signals approved by their source strategy have priority. The portfolio allows up to five open positions and one per symbol.

A TradingPatterns signal with one target can get a second check if its quality score was too low for the original filter. Its score must still be at least 2, the structural checks must pass and the estimated net return must reach 0.5 units of risk.

<!-- signal-chart -->

The next 15-minute candle must close in the trade direction without touching either the stop or the target. At the following open, the portfolio checks for a free slot and sufficient reward relative to risk after costs. These additional entries use half the normal risk budget.

## How the trade closes

An additional entry keeps the original pattern’s stop and target. Touching either level during the confirmation candle cancels the setup. Once the trade opens, those same levels govern the position. In this example price first moves in the trade’s favor and then reverses to the stop.

<!-- exit-example -->

## Configuration keys

| Group | Keys | Purpose |
| --- | --- | --- |
| Portfolio | `INTERVAL` | Required base interval in minutes. TradingPatterns also needs hourly candles. |
| Portfolio | `UNIVERSE` | The model requires the crypto universe. |
| Portfolio | `MAX_LOSS_VALUE` | Positive risk budget per regular entry in USDT. A budget of 10 gives an additional entry 5 USDT including estimated costs at the stop. |

## Portfolio replay {#backtest}

Register the package once. Enable only `RidgeM15` in the deployment’s `strategies` map. The package loads its six sources internally. Check their required versions in the [package manifest](https://github.com/TradeJS-Dev/TradeJS-Strategy-RidgeM15/blob/main/package.json).

For a replay, prepare a Bybit USDT snapshot with 15-minute and hourly candles, BTCUSDT reference data and historical funding rates. Follow the [portfolio replay example](https://github.com/TradeJS-Dev/TradeJS-Strategy-RidgeM15#replay-a-deployment) with your own deployment ID.
