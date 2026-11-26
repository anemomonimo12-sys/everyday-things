# Everyday Things, Two Lines

`main.ts` (Node 22) writes one two-line explanation to `/output/entry.txt`:
line 1 explains a queue to a 10-year-old with a single vivid analogy (a
human train), and line 2 says in one sentence what the analogy maps and
what it leaves out.

The explanation is an original, deterministic text held as constants in the
code. It checks the competition gate locally before writing: the whole
entry is 1–400 characters, exactly two lines, and valid UTF-8 text.

Run locally with `OUTPUT_DIR=<dir> node main.ts` to write to a test
directory instead of `/output`.
