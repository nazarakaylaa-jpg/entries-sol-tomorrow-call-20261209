import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sharp SOL call for tomorrow (Thu 10 Dec 2026).
// Thesis: fade the bounce — spot-ETF sellers keep supplying.
// Live anchors (CoinGecko, 9 Dec 2026 ~15:18 UTC):
// SOL $62.57, +6.25% 24h, 24h high $62.64, 24h low $58.59,
// 7-day range $55.27-$72.42, RSI ~30 (oversold), resistance $63/$65.
// Catalyst: US spot SOL ETFs saw $12.22M net outflow on Tue 8 Dec,
// the largest single-day outflow since 10 Nov (SoSoValue, via COINTURK).
// Mechanism: ETF redemptions force authorized participants to sell SOL,
// capping the bounce at $62 and dragging price back toward $59.
const ENTRY =
  "SOL slips to $59 tomorrow as Tuesday's $12.22M spot-ETF outflow, the largest since November 10, forces authorized participants to sell into the $62 bounce.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must not contain newlines");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
