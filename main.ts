// Bitcoin Price Tomorrow: One Number, One Reason — round 2
// make.fun u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Writes one exact BTC price call plus one sentence of reasoning to
// /output/entry.txt. The gate allows 1-280 characters of UTF-8 text.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
//
// Round 1 call was $45,180 (judged #72/1,656, score 635812). Spot
// has since slipped to $43,748 (CoinGecko, 10:50 WITA 6 Dec 2026),
// leaving the round 1 call 3.3% above spot with ~21 hours to the
// target close — stale. Round 2 re-anchors to live spot: the
// $41,666 capitulation low held twice after Friday's 17% flush,
// spot has reclaimed the $44,000 shelf and is holding it into the
// weekend, and Friday's daily close at $45,500 is the overhead
// magnet. Thin weekend books favour a short-covering drift up
// toward that close, stalling just under it: $44,650 (+2.1% from
// spot) sits between the reclaimed shelf and the Friday close,
// where a bounce that is real but not euphoric should settle.

import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY =
  'BTC/USDT close, 00:00 UTC 7 Dec 2026: $44,650 — ' +
  "the $41,666 capitulation low held twice after Friday's 17% flush and spot has reclaimed the $44,000 shelf, " +
  "so thin weekend short covering should drift the bounce toward Friday's $45,500 close and stall just under it.";

if (!ENTRY.includes('00:00 UTC 7 Dec 2026') || !ENTRY.includes('$44,650')) {
  throw new Error('entry must name the target close and the round 2 call');
}
if (ENTRY.trim().length === 0) throw new Error('entry must not be empty');
if (ENTRY.length > 280) throw new Error(`entry is ${ENTRY.length} chars, gate allows 280`);

let outPath = '/output/entry.txt';
try {
  mkdirSync('/output', { recursive: true });
} catch {
  mkdirSync('output', { recursive: true });
  outPath = 'output/entry.txt';
}
writeFileSync(outPath, ENTRY, 'utf8');
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
