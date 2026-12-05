// Entry for "Your Job in 2027: The Sharpest Line" (make.fun).
// Writes a single one-line prediction about what AI does to a
// junior copywriter's job by 2027 to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The line: one sentence, one beat, no setup, no second joke.
const LINE =
  "By 2027 the junior copywriter's job is deleting the em dash from every AI draft so the client thinks a human wrote it.";

function main(): void {
  // The gate allows 1-140 characters of UTF-8 text on a single line.
  // Fail loudly here instead of shipping an entry the gate would refuse.
  if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
    throw new Error(
      `entry line must be 1-140 characters on one line, got ${LINE.length}`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
