PooledRisk shares two position slots between [CupAndHandle](/marketplace/cup-and-handle) and [HeadAndShoulders](/marketplace/head-and-shoulders). Either pattern can use both slots on different contracts.

## How entries work

Each pattern checks its own signals after every 15-minute candle closes. CupAndHandle goes first when signals coincide. HeadAndShoulders follows. Within each pattern, the portfolio considers symbols in alphabetical order. Each signal must pass the pattern’s original quality gate. The optional BTC and daily range filters are off.

Suppose a cup on another contract already occupies one slot. The next chart shows a second cup breaking above its rim and retesting it. If this signal passes the checks, the same pattern can use the second slot.

<!-- signal-chart -->

An existing position blocks a new entry on that contract. A pending submission holds a slot until the host confirms its status. When both slots are taken, the portfolio skips new signals.

## How the trade closes

Each pattern sets the stop and target for its own trade. Closing one position leaves the other trade’s levels unchanged. A third signal arriving while both slots are full expires. Once a slot opens up, the portfolio needs a fresh signal.

<!-- exit-example -->

## Configuration keys

| Group | Keys | Purpose |
| --- | --- | --- |
| Portfolio | `INTERVAL` | Candle interval in minutes. Only 15 is supported. |
| Portfolio | `UNIVERSE` | Use `crypto` for Bybit USDT perpetuals. |
| Portfolio | `MAX_LOSS_VALUE` | Planned risk per entry in USDT. A value of 1 allows 2 USDT across two positions. Actual losses can exceed the planned amount. |
| Portfolio | `LEVERAGE` | Leverage for both patterns. |

## Portfolio replay {#backtest}

Specify a list of Bybit USDT perpetuals in the portfolio selection. To run alongside ordinary strategies, use a TradeJS version with separate capacity for portfolio children. For historical tests, replay all selected symbols together.

These results come from simulated trades. Live execution can differ, and past results do not guarantee future returns. [Trading risks](/risks)

Between 20 December 2023 and 18 December 2026, two shared slots returned 632.19 USDT after costs on 805 contracts. Reserving one slot per pattern returned 544.37 USDT. Both runs used 10 USDT of risk per entry. Drawdown including open positions rose from 77.05 to 100.99 USDT. The confidence interval for the profit difference includes zero. Other strategies on the same account may occupy a symbol first.

[Compare the closed-trade charts](https://github.com/TradeJS-Dev/TradeJS-Strategy-PooledRisk/blob/main/launch-reports/pooled-risk-two-20261226.png)
