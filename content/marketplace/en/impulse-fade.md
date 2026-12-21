ImpulseFade is a short-only research strategy for Bybit USDT perpetuals on 15-minute candles. It looks for a reversal after a four-hour advance when the signal candle has unusually high turnover.

## Entry and exit

A signal requires a gain of at least 4% over four hours, a close between 60% inclusive and 70% exclusive of the candle range, and turnover at least five times the 20-candle average. The strategy also checks Bitcoin’s one-hour return and the share of contracts that advanced. It skips entries if these reference data are missing.

The backtest enters at the next candle’s open and reduces quantity if the opening price would exceed the requested risk. The stop sits above the signal high. If the stop is not hit, the trade exits at the close of the fourth candle following the signal.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Uses closed 15-minute candles. |
| `BACKTEST_CAP_DELAYED_ENTRY_RISK` | `true` | Caps the risk calculated at the next open. |
| `STOP_BUFFER_ATR` | `0.25` | ATR-based part of the stop buffer above the signal high. |
| `STOP_BUFFER_PCT` | `0.05` | Minimum stop buffer as a percentage of the signal close. |

## Backtest

Use a frozen, continuous Bybit snapshot with matching Bitcoin candles and market breadth. The GitHub README lists the required signal-candle fields.
