FiveZero looks for a 5-0 pattern with five turning points. In the bullish version, B falls below X, C rises above A, and the pullback ends near the middle of B–C. The bearish version reverses these directions.

## How to read the chart

Measure the lengths between wick extremes. A–B must be 1.13–1.618 times X–A, and B–C must be 1.618–2.24 times A–B. The last leg, C–D, retraces 45–55% of B–C.

<!-- signal-chart -->

## Entry and exit

The default settings require two candles after D to confirm the turn. The strategy skips a late entry if price has already covered more than 80% of the distance back to C. The target is C. The stop sits beyond D by 10% of the C–D distance.

<!-- exit-example -->

## Configuration keys

| Group | Keys | Purpose |
| --- | --- | --- |
| Pattern | `FIVE_ZERO_PIVOT_LENGTH` | Candles on either side of a turning point required to confirm it. |
| Pattern | `FIVE_ZERO_MIN_AB_XA_EXTENSION`, `FIVE_ZERO_MAX_AB_XA_EXTENSION` | Range for the length of A–B relative to X–A. |
| Pattern | `FIVE_ZERO_MIN_BC_AB_EXTENSION`, `FIVE_ZERO_MAX_BC_AB_EXTENSION` | Range for the length of B–C relative to A–B. |
| Pattern | `FIVE_ZERO_MIN_CD_BC_RETRACEMENT`, `FIVE_ZERO_MAX_CD_BC_RETRACEMENT` | Fraction of B–C that price must retrace to reach D. |
| Entry | `FIVE_ZERO_MAX_ENTRY_AFTER_D_BARS` | Maximum wait for entry in candles after D. |
| Entry | `FIVE_ZERO_MAX_REVERSAL_DISTANCE_CD_RATIO` | Maximum move away from D as a fraction of C–D. |
| Exit | `FIVE_ZERO_TARGET_CD_PCT`, `FIVE_ZERO_STOP_CD_PCT` | Target and stop distances from D as percentages of C–D. |
| Exit | `FIVE_ZERO_EXIT_ON_OPPOSITE_PATTERN` | Close the position when an opposite 5-0 pattern confirms. |

## Backtest {#backtest}

Check the candle that confirms D and how much room remains to the target at C.

<!-- backtest-commands -->
