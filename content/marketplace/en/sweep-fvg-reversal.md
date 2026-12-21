SweepFvgReversal looks for a move through a confirmed hourly high or low followed by a close back across it. It then uses closed 15-minute candles to check whether the reversal holds.

## Entry and exit

After the sweep, price must break a local swing with an impulse candle that leaves a three-candle price gap, or fair value gap (FVG). Entry requires price to revisit the near edge of the gap and close back outside it on the reversal side. The setup expires if either the break or the retest takes too long.

The stop goes beyond the original sweep extreme with an ATR buffer. The default target is twice the distance from the signal price to the initial stop. The reward-to-risk ratio can differ when the fill price differs from the signal price.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Default signal candle interval. |
| `SWEEP_FVG_BREAK_MAX_BARS` | `8` | Maximum wait for the local swing break. |
| `SWEEP_FVG_RETEST_MAX_BARS` | `12` | Maximum wait for a retest once the gap is confirmed. |
| `SWEEP_FVG_STOP_ATR_BUFFER` | `0.2` | Stop buffer beyond the sweep extreme, in ATR units. |
| `SWEEP_FVG_TARGET_R` | `2` | Target distance in units of initial risk at the signal price. |
