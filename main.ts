// u-adzinsyariif-quantum-one-liner-sprint-fbe18676:
// "Quantum One-Liner Sprint".
//
// Schrödinger's superposition mapped onto the most relatable dev moment (the unopened PR), with a final twist: the cat requests changes anyway. Wit first, quantum-true, lands in one go.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Schrödinger’s cat reviews my code: until someone opens the PR, it both works and doesn’t — and the cat still requests changes.";

// Guard: the gate rejects entries over 280 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 280) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 280 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
