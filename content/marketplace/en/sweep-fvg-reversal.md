SweepFvgReversal looks for a reversal after a failed break of an hourly low or high. It waits for three events on 15-minute candles in order. Price must reclaim the level, move sharply in the opposite direction and return to a price gap.

## How to read the chart

In this long example the gold line marks a confirmed hourly low. The purple line marks the last confirmed 15-minute swing high known before the failed break.

The blue zone is a fair value gap (FVG). In a sequence of three candles the middle candle rises sharply, leaving the low of the third candle above the high of the first. The space between those prices forms the zone.

<!-- signal-chart -->

## When the strategy enters

1. After reclaiming the hourly low, price has eight candles to close above the local high. The first candle to do so must have a body at least as large as the average true range (ATR) of the previous 14 candles.
2. The next candle must confirm the gap. The strategy then waits up to 12 candles for the first touch of its upper edge.
3. The candle touching the gap must close above its open and above the entire zone. Reaching the lower edge or failing to confirm on that first touch cancels the setup.

For a short, the rules reverse after a failed break of an hourly high.

## How the trade closes

For the long shown here, the stop sits 0.2 ATR below the low of the failed break. The target lies twice as far from the signal price as the stop. A fill at a different price changes that ratio.

<!-- exit-example -->

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Default signal candle interval. |
| `SWEEP_FVG_BREAK_MAX_BARS` | `8` | Maximum wait for the local swing break. |
| `SWEEP_FVG_RETEST_MAX_BARS` | `12` | Maximum wait for a retest once the gap is confirmed. |
| `SWEEP_FVG_STOP_ATR_BUFFER` | `0.2` | Stop buffer beyond the sweep extreme, in ATR units. |
| `SWEEP_FVG_TARGET_R` | `2` | Target distance in units of initial risk at the signal price. |
| `SWEEP_FVG_IMPULSE_MIN_ATR` | `1` | Minimum body size of the breakout candle in ATR units. |

## Backtest {#backtest}

Use continuous 15-minute history. The strategy builds each UTC hour from four candles. Confirming an hourly swing takes two complete hours on either side. A gap in the data resets the search for levels. The [package instructions](https://github.com/TradeJS-Dev/TradeJS-Strategy-Sweep-Fvg-Reversal#readme) include a test configuration for both directions.
