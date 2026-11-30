// Defend Your Weirdest Food Combo in One Line
// Entry program: writes a single-line defense of a strange food pairing
// to /output/entry.txt (1-199 chars, UTF-8, per the competition gate).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Peanut butter and pickles. Don't knock it until you've tried it at 2 a.m. — the crunch is the point.";

const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_DIR = "/output"; // the sandbox output dir the grader reads

// The gate: 1 to 199 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
// No trailing newline: the judged text must be exactly the line.
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
console.log(ENTRY);
