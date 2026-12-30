ImpulseFade tests for a pullback after a sharp rise in a Bybit USDT perpetual. This backtest-only strategy takes short positions and holds them for at most one hour.

## How to read the chart

The bars below the candles show turnover in USDT. Signal turnover must be at least five times the average of the last 20 candles, including the current one. The tallest bar lines up with the signal candle.

<!-- signal-chart -->

## When the strategy enters

Price must gain at least 4% in four hours (16 candles). The last close must be at least 60% but less than 70% of the way from the candle’s low to its high. For example, with a low of 100 and a high of 110, a close of 106 qualifies and 107 falls outside the range.

Two market checks must pass at the same close.

- Bitcoin must have moved less than 1% in either direction over the last hour.
- More than 35% and fewer than 65% of eligible contracts must have risen over the last 15 minutes.

Missing market data rules out the trade. BTCUSDT serves only as a reference. The backtest enters at the next open and reduces the quantity if the opening price would put the trade over its risk budget.

## How the trade closes

The stop sits above the signal high. Its buffer is the larger of 0.25 times the 14-candle average true range (ATR) and 0.05% of the signal close. There is no fixed profit target. If the stop holds, the trade exits at the close of the fourth candle after the signal.

<!-- exit-example -->

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Uses closed 15-minute candles. |
| `BACKTEST_CAP_DELAYED_ENTRY_RISK` | `true` | Caps the risk calculated at the next open. |
| `STOP_BUFFER_ATR` | `0.25` | ATR-based part of the stop buffer above the signal high. |
| `STOP_BUFFER_PCT` | `0.05` | Minimum stop buffer as a percentage of the signal close. |

## Backtest {#backtest}

Prepare a continuous Bybit snapshot with 96 prior candles, the previous day’s turnover baseline and matching BTCUSDT candles. Attach the [four required fields](https://github.com/TradeJS-Dev/TradeJS-Strategy-Impulse-Fade#readme) to each signal candle. A single contract’s prices and volumes alone cannot supply the market checks.
