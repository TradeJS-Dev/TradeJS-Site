IntradayNoiseBreakout tracks how far Bybit USDT perpetual prices typically move from their midnight UTC open. It builds a separate band for each half-hour from the same time slot in the previous 14 days.

## Entry and exit

A signal requires a half-hour close to cross the band in either direction. A change in the band alone cannot trigger an entry. Each symbol gets one eligible entry attempt per UTC day. The strategy needs 15 consecutive complete UTC days to start and resets after a gap.

The backtest requests entry at the next candle’s open. The stop is set from the fill using 1% of the signal price as the distance. Any position still open at midnight UTC exits with the last 15-minute candle of the day.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Uses two closed candles for each half-hour decision. |
| `BAND_MODE` | `"time-of-day"` | Use historical movement at the same time of day. The control modes are `daily-atr` and `rolling-range`. |
| `LONG.enable` | `true` | Enables signals through the upper band. |
| `SHORT.enable` | `true` | Enables signals through the lower band. |
