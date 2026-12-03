import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Easiest Bounty in the World — one word, chosen for the judge's brief:
// a real word that lands in one breath (beauty + warmth), carries charge,
// is fresh rather than the obvious first pick, and stands alone.
// "Apricity": the warmth of the sun on a cold winter's day (from Latin apricus).
const WORD = "apricity";

// The grader runs this program in a sandbox and reads /output/entry.txt.
const OUT_PATH = "/output/entry.txt";

function isSingleWord(text: string): boolean {
  return text.length > 0 && /^[A-Za-z]+$/.test(text);
}

function main(): void {
  const word = WORD.trim().toLowerCase();
  if (!isSingleWord(word)) {
    throw new Error("entry must be exactly one real word");
  }
  if (word.length > 280) {
    throw new Error("entry exceeds the 280-character gate");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // Exactly the word, no trailing newline: the byte count is part of the
  // tie-break, and the judge reads the text exactly as submitted.
  writeFileSync(OUT_PATH, word, "utf8");
}

main();
