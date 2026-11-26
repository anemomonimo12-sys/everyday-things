// Everyday Things, Two Lines — entry program.
// Writes one two-line explanation to /output/entry.txt:
// line 1 explains a queue to a 10-year-old with a single vivid analogy,
// line 2 says in one sentence what the analogy maps and what it leaves out.
//
// The text below is an original explanation, written for this entry.
// It is deterministic: the same entry is produced on every run.
// No network, no files read outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a queue explained as a human train.
const LINE1 =
  "A queue is a human train: everyone stands bumper to bumper, waiting for the engine at the front to move.";
const LINE2 =
  "It maps how a line can only move as fast as the person at the front, but leaves out that train cars cannot step out of line and wander off, while people in a queue can.";

const entry = `${LINE1}\n${LINE2}`;

// The gate, checked locally before writing: the whole entry must be
// 1-400 UTF-8 characters and not only whitespace.
const chars = [...entry];
if (chars.length < 1 || chars.length > 400) {
  throw new Error(`entry is ${chars.length} characters, outside 1-400`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (entry.split("\n").length !== 2) {
  throw new Error("entry must be exactly two lines");
}

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
