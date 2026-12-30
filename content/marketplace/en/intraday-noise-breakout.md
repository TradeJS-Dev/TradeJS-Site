IntradayNoiseBreakout checks whether a Bybit USDT perpetual has moved farther from the daily open than usual for this time of day. It checks every half hour from 00:30 through 23:30 UTC.

## How to read the chart

Gold marks the midnight UTC open. For each half-hour slot, the strategy averages the absolute percentage move from the open to that time over the previous 14 days. The blue lines show that distance above and below today’s open.

For example, if the day opens at 100 USDT and the typical move by 10:00 is 1.5%, the bands at 10:00 are 98.50 and 101.50 USDT. At 10:30 they may be different.

<!-- signal-chart -->

## When the strategy enters

For a long, the previous half-hour close must be at or below both the previous and current upper bands. The new half-hour must close strictly above the current upper band. Shorts reverse the test at the lower band. This prevents a narrowing band alone from triggering an entry.

The backtest submits the order at the next 15-minute open. Each contract gets one attempt per UTC day. Even a rejected order uses that attempt.

## How the trade closes

The stop distance from the fill is 1% of the signal price. There is no fixed profit target. If the stop holds, the position closes on the final 15-minute candle of the day.

<!-- exit-example -->

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Uses two closed candles for each half-hour decision. |
| `BAND_MODE` | `"time-of-day"` | Use historical movement at the same time of day. The control modes are `daily-atr` and `rolling-range`. |
| `LONG.enable` | `true` | Enables signals through the upper band. |
| `SHORT.enable` | `true` | Enables signals through the lower band. |

## Backtest {#backtest}

Allow 15 complete UTC days of 96 candles each before the first test day. Fourteen days supply the range estimates and the extra day provides the prior close for `daily-atr`. A missing candle restarts the warmup at the next available UTC midnight. See the [calculations for all three modes](https://github.com/TradeJS-Dev/TradeJS-Strategy-Intraday-Noise-Breakout#readme).
