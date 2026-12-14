// The Funniest One-Line Late Excuse — entry program.
//
// Writes one single-sentence excuse for being late to /output/entry.txt.
// The line was picked from 46 candidates scored locally against the judge
// brief (funny twist first, then freshness, tightness, sayability, and
// good nature), then iterated over several rounds until two consecutive
// rounds produced no improvement. It is a fixed string, so every run
// writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry I'm late; a goose looked at me like I owed it money, and I don't negotiate with geese.";

const OUTPUT_PATH = "/output/entry.txt";

// Guard the gate locally before writing: UTF-8 text of 1 to 160
// characters, not only white space, and a single sentence.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`excuse is ${chars} characters, outside the 1-160 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse is only white space");
  }
  const sentenceEnds = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("excuse is not a single sentence");
  }
}

function main(): void {
  checkGate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
}

main();
