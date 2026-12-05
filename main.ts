// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The entry is a single price call for the Binance BTC/USDT daily close at
// 00:00 UTC on 7 December 2026, plus one sentence of reasoning. The program
// writes that call to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
//
// The call: $47,235 — the exact 50% retracement of the two-day flush from
// the 4 December high of $53,638 to the 5 December low of $40,833
// ((53638 + 40833) / 2 = 47235.5, rounded down to the dollar).
// Basis (checked live, 6 December 2026): BTC traded near $44,600 on 5 Dec
// after the flush (Reuters: $41,399.77 at 13:05 UTC 5 Dec; Coinbase
// $44,607 at 17:45 UTC 5 Dec), so the call is a weekend short-covering
// retracement of about +6% from Friday's close, stalling at the midpoint
// of the flush where sellers defend the level.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FLUSH_HIGH = 53638; // 4 December 2026 high, Binance BTC/USDT
const FLUSH_LOW = 40833; // 5 December 2026 low, Binance BTC/USDT
const PRICE = Math.floor((FLUSH_HIGH + FLUSH_LOW) / 2); // 50% retracement

const CALL =
  `Bitcoin closes at $${PRICE.toLocaleString("en-US")} on 7 December 2026. ` +
  "Weekend short-covering retraces half of the $53,638-$40,833 flush, " +
  "stalling at the 50% retracement as sellers defend the level.";

// The sealed gate rejects anything outside 1-280 characters, so fail
// loudly here instead of shipping an entry the judge never sees.
if (CALL.length < 1 || CALL.length > 280) {
  throw new Error(`entry is ${CALL.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${CALL.length} chars)`);
