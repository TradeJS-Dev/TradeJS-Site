Shark follows five turning points labelled O–X–A–B–C. In the bullish pattern, price rises from O to X, pulls back to A, breaks above X at B and returns close to O at C. The bearish pattern reverses the sequence.

## How to read the chart

A–B must be 1.13–1.618 times the length of X–A, and B–C must be 1.618–2.24 times A–B. The distance from X to C can range from 88.6% to 113% of O–X. This allows C to fall on either side of the starting price at O.

<!-- signal-chart -->

## Entry and exit

By default, two candles after C must confirm the turn. A confirmed low at C can lead to a long entry and a high to a short entry. The target is halfway back from C to B. The stop sits beyond C by 10% of the O–X distance.

<!-- exit-example -->

## Configuration keys

| Group | Keys | Purpose |
| --- | --- | --- |
| Pattern | `SHARK_PIVOT_LENGTH` | Candles on each side required to confirm a turning point. |
| Pattern | `SHARK_MIN_AB_XA_EXTENSION`, `SHARK_MAX_AB_XA_EXTENSION` | Allowed A–B distance relative to X–A. |
| Pattern | `SHARK_MIN_BC_AB_EXTENSION`, `SHARK_MAX_BC_AB_EXTENSION` | Allowed B–C distance relative to A–B. |
| Pattern | `SHARK_MIN_XC_OX_RATIO`, `SHARK_MAX_XC_OX_RATIO` | Range for X–C relative to O–X that defines the zone for C. |
| Entry | `SHARK_MAX_ENTRY_AFTER_C_BARS` | Maximum wait for entry in candles after C. |
| Exit | `SHARK_TARGET_BC_RETRACEMENT_PCT` | Percentage of the way from C to B used for the target. |
| Exit | `SHARK_STOP_OX_PCT` | Stop distance beyond C as a percentage of O–X. |
| Exit | `SHARK_EXIT_ON_OPPOSITE_PATTERN` | Close an open position when an opposite Shark confirms. |

## Backtest {#backtest}

Use the high and low of each candle to check the pattern. Compare the signal time with the confirmation of C.

<!-- backtest-commands -->
