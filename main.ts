// SOL Tomorrow: The Sharpest Call Wins
// Writes one Solana price call for tomorrow (5 Dec 2026) to /output/entry.txt.
// The call is built on the live SOL price (~$64.35 on 4 Dec 2026, down ~6.8%
// on the day, 24h range $63.92-$69.92, Dec 3 low $62.35): a mean-reversion
// bounce off the $63.92 low as the leveraged-long liquidation flush is
// absorbed and shorts cover, with a tight $66.50-$67.20 target and a
// checkable invalidation (hourly close below the Dec 3 low of $62.35).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SOL rebounds to $66.50-$67.20 tomorrow as the $63.92 low absorbs the leveraged-long liquidation flush and triggers short-covering. Invalidated by any hourly close below the Dec 3 low of $62.35.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 300 characters.
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`Entry is ${ENTRY.length} chars, outside the 1-300 gate`);
}
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
