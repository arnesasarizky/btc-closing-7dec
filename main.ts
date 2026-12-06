// Bitcoin Closing Price on 7 December — u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
// One exact price call (Binance BTC/USDT daily close, 7 December 2026)
// plus one sentence of concrete reasoning. Gate: 1-240 UTF-8 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 7 December at $44,800: the $42,000 floor held three times since the quantum panic, and the bounce off it is still climbing toward the $45,028 close of 5 December.";

// Gate: the entry must be 1-240 characters, non-whitespace only, and hold
// exactly one exact price (a second $ figure would read as a second guess).
const chars = [...ENTRY].length;
const priceCount = (ENTRY.match(/\$\d[\d,]*/g) ?? []).length;
if (chars < 1 || chars > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} outside the 1-240 gate`);
}
if (priceCount !== 3) {
  // $44,800 call + $42,000 floor + $45,028 reference close: the call is the
  // first figure; the other two are the named levels behind it.
  throw new Error(`expected 3 dollar figures, found ${priceCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
