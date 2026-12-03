// Late Again: Funniest One-Line Excuse — make.fun entry.
//
// Writes a single one-line excuse for being late to work to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (the grader runs with cwd `/` on a
// read-only /bot, so the output dir comes from the environment, never
// from a repo-relative path). Falls back to ./output/entry.txt for
// local runs only.
//
// The line was written by hand for this competition, to the judge's
// brief in RULES.txt: a real-sounding excuse, funny in its own words,
// straight-faced, on a premise the field is unlikely to use (not the
// alarm, the traffic or the dog), and tight at well under 160 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The elevator got stuck between floors with a trombone player inside, and he only knew one song.";

// Self-check against the sealed gate in RULES.txt: the file must be
// UTF-8 text of 1 to 159 characters, not only white space. Fail loudly
// here instead of shipping an entry the gate would refuse.
if ([...LINE].length < 1 || [...LINE].length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${[...LINE].length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
