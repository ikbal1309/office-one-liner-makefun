// The Office One-Liner Open — the hand-in program for the make.fun
// "The Office One-Liner Open" bounty.
// https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f
//
// The bounty asks for one original joke about office life, 1 to 280
// characters, written by this program to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line is built for the judge's own order of weights: plainly about
// office life first (the break-room coffee machine), then a setup that
// pays off in a twist nobody sees coming, then phrasing a real coworker
// would actually say out loud. The machine's three buttons are the
// hyper-specific detail — espresso, latte, and out of order — and the
// punchline reframes the broken one as the office's most dependable
// worker: the only employee here who has never called in sick.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 155 characters (1 to 280 per the gate),
// 159 bytes UTF-8 — the two em dashes are the only multi-byte characters.
const LINE =
  "Our coffee machine has three buttons — espresso, latte, and out of order — and the out-of-order one is the only employee here who has never called in sick.";

// The gate the house scorer enforces: UTF-8 text of 1 to 280
// characters, not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(target, LINE, "utf8");
  // Read back and confirm the file holds exactly the validated line.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
  console.log(LINE);
}

main();
