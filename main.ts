// SOL Tomorrow: The Sharpest Call Wins
// make.fun bounty u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// Writes a single one-sentence SOL/USD call for tomorrow (5 December 2026)
// to /output/entry.txt. No network, no secrets, no input files: the call
// text is fixed.
//
// Price basis (checked 2026-12-04 ~09:47 UTC): SOL ~$66.73 (CoinGecko),
// +2.0% in 24h, after the violent Dec 3 plunge to a $62.35 low (open
// $70.56, close $68.76) that flushed leveraged longs in the NSA
// post-quantum-warning de-risking. The bounce is weak: still under $70,
// SOL -28% in a month, -7.7% in 7 days. Call: the low gets retested and
// the Dec 5 close lands at $63.50, below the crowded $66-70 cluster of
// entries. The invalidation is a daily close above $70, the Dec 3 open.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes Dec 5 at $63.50. The Dec 3 plunge to $62.35 flushed " +
  "leveraged longs, and today's weak bounce off that low — still under " +
  "$70 — shows dip-buyers are exhausted while the NSA quantum-warning " +
  "de-risking keeps sellers in control. A daily close above $70 voids " +
  "the call.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 300 characters,
// not only whitespace. Fail loudly here rather than shipping a bad entry.
// The scorer counts characters, so check both the character count and
// that the text round-trips as valid UTF-8.
const entryBytes = Buffer.byteLength(ENTRY, "utf8");
if (
  ENTRY.length < 1 ||
  ENTRY.length > 300 ||
  ENTRY.trim().length === 0 ||
  Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY
) {
  throw new Error(
    `entry is ${ENTRY.length} chars / ${entryBytes} bytes, outside the 1-300 gate`,
  );
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
