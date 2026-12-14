Estimate how a market order might have filled on a Bybit USDT perpetual. If the book offers two units at 100 and one at 103, buying three costs 101 per unit on average before fees. For a fourth unit the price is unknown until there is more depth.

## Import a trading day

Register the plugin in `dataProviders`. It runs through the replay commands, with no strategy `dataInputs`. Check the historical contract specifications and your storage rights. The first day of a month is available as a sample. Other days require `TRADEJS_DATA_TARDIS_API_KEY` in the collector environment.

Use `data:backfill` to import `tardis.bookL2` and `tardis.trades` separately for the same instrument and UTC day. Keep the files in `data/providers` together with the PostgreSQL archive.

## Configuration keys

| Key | Default value | Purpose |
| --- | --- | --- |
| `dataProviders` | `[]` | Registers the provider package in `tradejs.config.ts`. Collection runs separately. |
| `storageAllowed` | — | Set to `true` in the import parameters once you have confirmed the right to store the data. |
| `maxBytes` | — | Limit the combined size of the compressed file, replay blocks and index for one job. |
| `expectedSha256` | — | Check the downloaded file against a known checksum. |

## Inspect a replay

Check `data:coverage` for gaps. Put the returned `snapshot` and order timings in the replay specification. Run `data:replay` on `tardis.bookL2`. Check the unfilled quantity and any uncertainty about event order before comparing costs.
