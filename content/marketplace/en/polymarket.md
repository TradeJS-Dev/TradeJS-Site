Follow the price of a single outcome before a Fed decision. With a best bid of 0.59 and a best ask of 0.61, the midpoint is 60% and the spread is two percentage points. A midpoint of 54% an hour earlier gives a change of +6 points.

## Installation

Install `@tradejs/plugin-polymarket` from npm in your TradeJS project and add it to `dataProviders`. Use Node.js 24, PostgreSQL, `@tradejs/types` in the `^3.1.31-beta.348` range and a TradeJS build that can turn event quotes into strategy inputs. TradeJS 3.1.30 lacks this support. Set a stable `dataProviderScope` for the project’s archive.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `dataInputs` | — | Pass `createObserveInputs(link, options)` to the strategy after reviewing the market and its rules. |
| `maxAgeMs` | `120000` | Maximum age in milliseconds at each end of the one-hour comparison. |
| `maxSpreadPp` | `5` | Maximum difference between best ask and best bid in percentage points. |
| `reconstructionDelayMs` | — | Add a positive delay to include the separate diagnostic price history. |

## Link one outcome

Verify the exact [economic event](/marketplace/trading-economics), market, condition, rules and Yes or No token. Keep `tokenId` as a string. Set the observation cutoff and archive the first confirmation time. A change to the rules or token requires a new link.

During the last 24 hours before the event, `planCollection` can schedule a book check every minute. `polymarket.outcomeQuotes` needs a recent bid and ask with positive sizes. The separate `polymarket.outcomeHistory` series cannot replace a missing quote. Observation ends at the earliest known market close, event start or configured cutoff. The plugin reads public data without a wallet.
