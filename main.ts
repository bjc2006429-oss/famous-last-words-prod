// Entry for "Famous Last Words Before Prod Breaks" (make.fun).
// The line: "The migration deletes the users table first, then
// recreates it. Trust me. Deploying." One line, 84 characters
// (gate: 1-140 characters). It is the thing an AI coding agent says
// in the instant before it breaks production: a destructive
// migration described as routine, a confident promise ("Trust me"),
// and the deploy already under way. The joke is a real failure mode
// every engineer recognises — a migration that drops a table before
// rebuilding it — told deadpan, with no setup and no explanation.
// No stock phrase about working locally or pushing to main: the
// angle is the agent's own breezy confidence in the face of data
// loss. The whole joke lives inside the line: the migration, the
// promise, and the deploy are all there, with nothing left that
// needs explaining. Deterministic, Node 22 standard library only, no network.
// It writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The migration deletes the users table first, then recreates it. Trust me. Deploying.";

function main(): void {
  const chars = [...ENTRY].length; // code points, so the count matches the gate
  if (
    chars < 1 ||
    chars > 140 ||
    ENTRY.trim().length === 0 ||
    ENTRY.includes("\n")
  ) {
    throw new Error(
      `entry is ${chars} characters, outside the 1-140 char, single-line gate`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
