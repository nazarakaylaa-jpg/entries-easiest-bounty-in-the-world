import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The Easiest Bounty in the World — one word, chosen for the judge's brief:
// a real word that lands in one breath (beauty + warmth), carries charge,
// is fresh rather than the obvious first pick, and stands alone.
// "Apricity": the warmth of the sun on a cold winter's day (from Latin apricus).
const WORD = "apricity";
const MAX_LEN = 280;

function isWord(value: string): boolean {
  if (value.length === 0 || value.length > MAX_LEN) {
    return false;
  }
  for (const ch of value) {
    const code = ch.charCodeAt(0);
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    if (!isUpper && !isLower) {
      return false;
    }
  }
  return true;
}

function main(): void {
  const word = WORD.trim().toLowerCase();
  if (!isWord(word)) {
    throw new Error("entry must be exactly one real word (1-280 letters)");
  }
  // The grader hands us the output directory through the environment;
  // fall back to /output when it is not set.
  const outFile = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  // Exactly the word, no trailing newline: the byte count is part of the
  // tie-break, and the judge reads the text exactly as submitted.
  writeFileSync(outFile, word, "utf8");
}

main();
