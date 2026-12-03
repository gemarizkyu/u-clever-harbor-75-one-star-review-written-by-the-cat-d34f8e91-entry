// One-Star Review, Written by the Cat — make.fun entry (program/v1).
// Writes one original one-star review, in the voice of a house cat, to
// /output/entry.txt.
//
// The joke: the cat's owner "upgraded" its mouse — the computer kind,
// which never runs — and spends all day talking to a box (video calls).
// The cat wants its real mouse back.
//
// Deterministic: the same line, byte for byte, on every run.
// No randomness, no network, no clock, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. He swapped my mouse for one that doesn't run, then talks to a box all day. I want my mouse back.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  // The gate measures the file as written, so validate the exact text
  // that lands in entry.txt (line plus its trailing newline): it must be
  // UTF-8 text of 1-130 characters, not only whitespace.
  const text = LINE + "\n";
  if (text.length < 1 || text.length > 130 || LINE.trim().length === 0) {
    throw new Error(`entry text must be 1-130 characters, got ${text.length}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), text, "utf8");
}

main();
