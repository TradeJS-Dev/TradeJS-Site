SessionAgent evaluates trades at the Tokyo and New York opens using 15-minute candles. The repository contains a single-symbol prototype for BTCUSDT and a separate portfolio implementation for Bybit USDT perpetuals.

## Build from source

Use Node.js 24 and Yarn 4. In the [strategy repository](https://github.com/TradeJS-Dev/TradeJS-Strategy-Session-Agent), run `yarn install --immutable`, then `yarn checks` and `yarn pack -o session-agent.tgz`. Install the archive in your project with `yarn add file:../tradejs-strategy-session-agent/session-agent.tgz`, adjusting the path to your checkout.

The package requires `@tradejs/core` and `@tradejs/types` at `3.1.29-beta.303` and `@tradejs/strategy-kit` at `3.0.6`. The project configuration shown here loads the single-symbol prototype through `strategyEntries`.

## Single-symbol prototype

At the session open, the model needs 96 consecutive closed candles. A forecast above 16 basis points gives a long signal, and one below −16 gives a short signal. The stop is 2% from entry and the target is 4%. The strategy closes any remaining position at session end.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `INTERVAL` | `"15"` | Required candle interval in minutes for the prototype. |
| `MAX_LOSS_VALUE` | `10` | Positive amount in USDT used to size the position from the distance to the stop. |

## Portfolio integration

Use `createSessionAgentPortfolioPlugin(host)` with a process that synchronizes all symbols, routes orders and saves portfolio state. The portfolio considers at most one trade per session. It checks up to three entry times, 15 minutes apart, starting at 09:00 in Tokyo and 09:30 in New York, in local time.

For a historical check, follow the [portfolio replay instructions](https://github.com/TradeJS-Dev/TradeJS-Strategy-Session-Agent#readme) with archived Bybit candles and funding rates.
