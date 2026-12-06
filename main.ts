// One number for tomorrow's Binance BTC/USDT daily close, reasoning attached.
import { writeFileSync, mkdirSync } from "node:fs";

const tomorrowCloseCall =
  "BTC/USDT, 00:00 UTC 7 Dec close: $44,280 — the capitulation low held twice, the 44k shelf is reclaimed and defended, and thin Sunday short covering lifts the bounce to settle just under today's high.";

const dollarFigures = tomorrowCloseCall.match(/\$/g) ?? [];
if (dollarFigures.length !== 1) {
  throw new Error("the call must carry exactly one price");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tomorrowCloseCall, "utf8");
