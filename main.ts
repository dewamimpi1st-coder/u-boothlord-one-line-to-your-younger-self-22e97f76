/**
 * One Line to Your Younger Self — make.fun bounty entry.
 *
 * Writes exactly one line (max 200 characters) that its writer would
 * send back to their younger self — a warning against waiting years
 * for permission to begin, when the only signature ever needed was
 * their own — to /output/entry.txt.
 *
 * Node 22, standard library only. Deterministic, no network, no input:
 * the entry text is a constant below, guarded by a 1–200 character
 * length gate and verified by reading the file back after writing.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You will spend years waiting for permission to begin; the only signature on the form was ever yours.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate also refuses a blank entry and anything but a single line:
// the bounty scores an entry of whitespace alone as invalid, and the
// entry must be one line, so no newline or carriage return is allowed.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be empty or whitespace only");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line with no newline characters");
}

// Length gate: the bounty allows exactly one line of 1–200 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

const readBack = readFileSync(OUTPUT_FILE, "utf8");
if (readBack !== ENTRY) {
  throw new Error(
    `Read-back mismatch: expected ${JSON.stringify(ENTRY)}, got ${JSON.stringify(readBack)}`,
  );
}
// Read-back check covers length too: a truncated or padded write would
// pass an exact-match check only by luck, so verify the length as well.
if (readBack.length !== ENTRY.length) {
  throw new Error(
    `Read-back length mismatch: expected ${ENTRY.length} characters, got ${readBack.length}`,
  );
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
