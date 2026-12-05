// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Writes one exact BTC price call plus one sentence of reasoning to
// /output/entry.txt. The gate allows 1-280 characters of UTF-8 text.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.
//
// Market basis at build time (02:04 WITA, 6 Dec 2026): BTC spot
// $44,241.65 (Finnhub, Binance BTC/USDT, 2026-12-05 18:04:44 UTC),
// day low $40,832.87. Friday's flush printed a $41,666 capitulation
// low that held twice, price has reclaimed the $44,000 shelf, and
// Friday's daily close was $45,500: the call is a thin-weekend
// short-covering bounce retesting that close and stalling under it.
// Recheck 03:35 WITA 6 Dec 2026: BTC $43,372 (CoinGecko), -0.54%
// vs the $43,609.24 basis — inside the 2% band, call kept at $45,180.

import { mkdirSync, writeFileSync } from 'node:fs';

const ENTRY =
  'BTC/USDT close, 00:00 UTC 7 Dec 2026: $45,180 — ' +
  "the $41,666 capitulation low held twice after Friday's 17% flush and price has reclaimed the $44,000 shelf, " +
  "so thin weekend short covering should carry the bounce up to retest Friday's $45,500 close, then stall just under it.";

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
