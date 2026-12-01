/**
 * Writes the entry's one-line robot-vacuum dating bio to /output/entry.txt.
 *
 * The bio is a single line of 1-160 characters (counted in code points).
 * Validation runs before anything is written, so a bad line fails loudly
 * instead of producing an entry the gate would reject.
 */
import { mkdirSync, writeFileSync } from "node:fs";

/** The chosen bio: a vacuum that mistakes its navigation errors for destiny. */
const BIO =
  "I keep bumping into the same table leg and calling it fate. Swipe right if you believe in second chances and open floor plans.";

const MAX_CHARS = 160;

/** Where the grader reads the entry from. */
const OUTPUT_PATH = "/output/entry.txt";

/** Writes a validated entry line to the grader's output path. */
function writeEntry(line: string): number {
  const chars = validateEntry(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  return chars;
}

/** Throws unless `line` is a single non-blank line of 1-MAX_CHARS characters. */
function validateEntry(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return chars;
}

try {
  const chars = writeEntry(BIO);
  console.log(`wrote ${chars} characters to ${OUTPUT_PATH}`);
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
