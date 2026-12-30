SessionAgent evaluates price moves at the Tokyo and New York opens. Registering the package through `strategyEntries` runs the single-symbol prototype. The charts show how it works on BTCUSDT. A separate portfolio implementation chooses among multiple contracts.

## How to read the chart

At 09:00 in Tokyo and 09:30 in New York, the prototype checks the last 96 closed 15-minute candles. The model uses returns over one hour, four hours and a day, the close’s position within the daily range, the width of that range and trading volume in the last hour.

<!-- signal-chart -->

## When the strategy enters

One basis point equals 0.01%. A forecast above +16 basis points gives a long signal, and one below −16 gives a short signal. The prototype skips the session for any forecast between −16 and +16 inclusive. A gap in the 96-candle history also rules out entry.

## How the trade closes

In this long example, gold marks the reference entry price. The purple stop is 2% below it and the blue target is 4% above it. A short reverses those directions. Any remaining position closes at 15:30 in Tokyo or 16:00 in New York, in local time.

<!-- exit-example -->

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Required candle interval in minutes for the prototype. |
| `MAX_LOSS_VALUE` | `10` | Positive amount in USDT used to size the position from the distance to the stop. |

## Build from source

Use Node.js 24 and Yarn 4. In the [strategy repository](https://github.com/TradeJS-Dev/TradeJS-Strategy-Session-Agent), run `yarn install --immutable`, then `yarn checks` and `yarn pack -o session-agent.tgz`. Install the archive in your project with `yarn add file:../tradejs-strategy-session-agent/session-agent.tgz`, adjusting the path to your checkout.

The package requires `@tradejs/core` and `@tradejs/types` at `3.1.29-beta.303` and `@tradejs/strategy-kit` at `3.0.6`. The project configuration shown here loads the single-symbol prototype through `strategyEntries`.

## How the portfolio differs

Use `createSessionAgentPortfolioPlugin(host)` with a process that synchronizes all symbols, routes orders and saves portfolio state. The portfolio takes at most one trade per session. It checks up to three entry times, 15 minutes apart, starting at the session open.

In New York the portfolio considers the top 12 contracts by turnover. A signal approved at 09:30 requires the contract to remain in the top 12 and pass a second check in the same direction at 09:45. Tokyo considers the top 24 and skips the session if the first proposal is a short.

## Backtest {#backtest}

For a portfolio test, prepare archived candles and funding rates for Bybit USDT perpetuals. The [replay instructions](https://github.com/TradeJS-Dev/TradeJS-Strategy-Session-Agent#readme) cover the full portfolio. Testing the BTCUSDT prototype alone checks only the single-symbol rules.
