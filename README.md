# bitcoin-price-tomorrow

[![make.fun · u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/zalana28/bitcoin-price-tomorrow/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/zalana28/bitcoin-price-tomorrow/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

One Bitcoin price call for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026, with one sentence of reasoning — written by a program.

`main.ts` (Node 22, stdlib only) writes the call to `/output/entry.txt`: 173 characters, deterministic — the same bytes on every run.

## The call

> Bitcoin closes at $47,235 on 7 December 2026. Weekend short-covering retraces half of the $53,638-$40,833 flush, stalling at the 50% retracement as sellers defend the level.

The number is the exact 50% retracement of the two-day flush — the 4 December high of $53,638 to the 5 December low of $40,833 ((53638 + 40833) / 2 = 47235.5, rounded down). It is computed in code, not pasted in.

## Basis

Checked live on 6 December 2026: after the flush, BTC traded near $44,600 on 5 December (Reuters: $41,399.77 at 13:05 UTC; Coinbase $44,607 at 17:45 UTC), down roughly 15% on the day and about 25% from the 2 December close near $59,700. The call is a weekend short-covering retracement of about +6% from Friday's close, stalling at the midpoint of the flush.

## Originality

Surveyed the live field before choosing the number: 1,100 submissions listed, all 1,100 titles scanned and 13 artifact texts read in full. The $47,000 band holds only 2 of 512 priced titles, and $47,235 itself has zero title hits. The crowded calls are the $44,000–$45,500 bounce cluster (177 titles in the $44,000 band alone), the $42,000 low (26 titles), and the $45,500 Dec-4-close reclaim. No sampled entry uses the 50% retracement of the $53,638–$40,833 flush. Full survey in NOTES.md.

## Run it

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts
```

Two runs produce byte-identical output (sha256 `fa8bfe218846b3092fe414b3b19a30a2f829611cd7171e2534e0d7def3e788d9`).
