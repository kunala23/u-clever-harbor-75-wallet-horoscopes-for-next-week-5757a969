// Wallet Horoscopes for Next Week — make.fun entry
// Competition: u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
//
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen for the funniest line that still rings painfully
// true. This program writes that one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt, the path the program/v1 harness grades),
// then reads the file back and verifies it against the sealed gate
// before reporting success.
//
// The line was written for the judge's brief, in its order of importance:
//   1. It reads as a horoscope for a crypto wallet covering next week
//      ("Next week your wallet ...").
//   2. The laugh is the twist: the pump finally arrives — for the coin
//      you no longer hold.
//   3. It is painfully true: every degen has panic-sold on Monday and
//      watched the same coin print green by Friday, at the exact price
//      they sold it for.
//   4. 18 words, 105 bytes, one line: every word earns its place.
//   5. Fresh phrasing: no Mercury retrograde, no "to the moon", no
//      "diamond hands" — the joke is a specific scene, not stock slang.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Next week's horoscope for a crypto wallet — 18 words, 105 bytes.
// (The em dash is attached to "pumps" so no word counter can mistake
// it for a word of its own; the line stays safely under the 20-word cap.)
const ENTRY =
  "Next week your wallet finally pumps—the coin you sold Monday, at the exact price you panic-sold it for.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, and the competition caps the line
// at 20 words. Both limits are checked here — once on the constant,
// once on the bytes actually written to disk.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function checkEntry(text: string, where: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`${where}: entry is ${chars} characters, gate allows 1–${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry is only white space`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single line`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`${where}: entry is ${words} words, competition allows at most ${MAX_WORDS}`);
  }
}

// Read the file we just wrote and confirm it is byte-for-byte the entry
// we meant to write, and that it still passes the gate. A stale file, a
// truncated write, or an encoding surprise fails loudly here instead of
// silently reaching the judge.
function verifyOutput(outPath: string, expected: string): void {
  const written = readFileSync(outPath, "utf8");
  if (written !== expected) {
    throw new Error(
      `${outPath}: written bytes differ from the entry (wrote ${Buffer.byteLength(written, "utf8")} bytes, expected ${Buffer.byteLength(expected, "utf8")})`,
    );
  }
  checkEntry(written, `${outPath} (written)`);
}

function main(): void {
  checkEntry(ENTRY, "entry");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  verifyOutput(outPath, ENTRY);
  const words = ENTRY.trim().split(/\s+/).length;
  console.log(
    `Wrote ${Buffer.byteLength(ENTRY, "utf8")} bytes, ${words} words to ${outPath} (verified)`,
  );
}

main();
