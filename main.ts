// Standup Alibi Sprint — make.fun entry
// A single-sentence excuse for missing the morning standup, written to
// entry.txt inside the output folder. The program is fully deterministic:
// every run writes exactly the same line, with no network and no randomness.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi: a robot vacuum that treats the living room like a sprint
// board and takes the laptop charger hostage over the definition of done.
// (The charger, the sofa, and 5am are the concrete details; the twist is
// that the vacuum is the one demanding an agile ceremony.)
const LINE =
  "Sorry, I'll miss standup — my Roomba mapped the living room as a sprint board at 5am, dragged my laptop charger under the sofa, and is now refusing to dock until we agree on the definition of done.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output folder when it is missing. Never remove the folder
// itself (the grader mounts it), only clear what is already inside it,
// one entry at a time.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// One sentence, one breath: the line must contain exactly one sentence
// terminator before its final full stop, so the grader always sees a
// single-sentence excuse.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1) {
  throw new Error(`expected exactly one sentence, found ${terminators} terminators`);
}
console.log(LINE);
console.log(`Characters: ${LINE.length}`);
