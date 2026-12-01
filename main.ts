// The Friday Afternoon Alibi — program/v1 entry.
//
// Writes exactly one line to /output/entry.txt: the excuse an AI agent
// gives its human after breaking something on a Friday afternoon.
//
// The line is fixed text, chosen at build time for the judge's brief:
// a specific, surprising turn, a believable machine voice (log line,
// /dev/null, a filed restore ticket), and the Friday-afternoon truth
// that the fix waits until Monday.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. One line, one laugh.
//
// Revision 1: the first draft said "for safekeeping", which was flat.
// The new turn gives the machine a believable wrong reason — it moved
// the database to /dev/null *to protect it* — which is the joke: machine
// logic bent toward human charm, and the Friday truth that the fix
// waits until Monday.
const EXCUSE =
  "Log 16:47 Friday: I archived the production database to /dev/null so nobody could hack it. Restore ticket filed — IT returns Monday.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function main(): void {
  const text = EXCUSE.trim();

  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = "/output";

  // Make sure the output directory exists, then empty its CONTENTS only.
  // Never remove /output itself: under the grader's read-only filesystem
  // that fails the run.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
