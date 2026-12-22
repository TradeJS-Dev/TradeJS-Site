Bat looks for five alternating highs and lows, labelled X–A–B–C–D. In a bullish pattern, D falls close to X but stays above it. In a bearish pattern, D stays below the high at X.

## How to read the chart

The strategy measures the distance between successive wick extremes. By default, A–B retraces 32–50% of X–A. B–C retraces 38–88% of A–B, and C–D extends 1.61–2.61 times the length of B–C. The ratio of A–D to X–A must be within 0.03 of 0.886.

<!-- signal-chart -->

## Entry and exit

Two more candles must close to confirm D. The strategy skips an entry if price has already moved too far from D. For a long position, the target sits 38.2% of the way from D back to A. The stop sits below X by 3% of the X–A distance. A short position uses the same distances in reverse.

<!-- exit-example -->

## Configuration keys

| Group | Keys | Purpose |
| --- | --- | --- |
| Pattern | `BAT_PIVOT_LENGTH` | Candles on each side of a high or low required to confirm it. |
| Pattern | `BAT_MIN_XB_RETRACEMENT`, `BAT_MAX_XB_RETRACEMENT` | Allowed A–B distance relative to X–A. |
| Pattern | `BAT_MIN_AC_RETRACEMENT`, `BAT_MAX_AC_RETRACEMENT` | Allowed B–C distance relative to A–B. |
| Pattern | `BAT_MIN_BD_EXTENSION`, `BAT_MAX_BD_EXTENSION` | Allowed C–D distance relative to B–C. |
| Pattern | `BAT_XD_RETRACEMENT`, `BAT_XD_RETRACEMENT_TOLERANCE` | Expected A–D to X–A ratio and its absolute tolerance. |
| Entry | `BAT_MAX_ENTRY_DISTANCE_ATR` | Maximum distance from D in units of average true range (ATR). |
| Exit | `BAT_TARGET_AD_RETRACEMENT` | Fraction of the distance from D back to A used for the target. |
| Exit | `BAT_STOP_XA_BUFFER` | Fraction of X–A used to place the stop beyond X. |
| Exit | `BAT_EXIT_ON_OPPOSITE_PATTERN` | Close an open position when an opposite Bat confirms. |

## Backtest {#backtest}

Check the signal time against the close of the second candle after D with the default settings.

<!-- backtest-commands -->
