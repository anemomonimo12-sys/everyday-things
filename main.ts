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
//
// The analogy, stated in one place: a queue is a human train. What it
// maps: a line moves only as fast as the person at the front, the way
// train cars are pulled along by the one engine ahead of them. What it
// leaves out: train cars cannot step out of line and wander off, while
// people in a queue can — the train is fixed to its track, the queue
// is not.
const LINE1 =
  "A queue is a human train: everyone stands bumper to bumper, waiting for the engine at the front to move.";
const LINE2 =
  "It maps how a line can only move as fast as the person at the front, but leaves out that train cars cannot step out of line and wander off, while people in a queue can.";

const entry = `${LINE1}\n${LINE2}`;

// validate_entry: the gate, as one named function — the whole entry must
// be 1-400 UTF-8 characters, exactly two lines, and not only whitespace.
// It throws on the first violated condition, so a bad entry never reaches
// the output file.
function validate_entry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 400) {
    throw new Error(`entry is ${chars.length} characters, outside 1-400`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.split("\n").length !== 2) {
    throw new Error("entry must be exactly two lines");
  }
  // Valid UTF-8: encoding to bytes and decoding back must reproduce the
  // text exactly.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

validate_entry(entry);

const outPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
