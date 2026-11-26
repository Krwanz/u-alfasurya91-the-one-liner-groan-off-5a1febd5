// The One-Liner Groan-Off — entry program (main.ts).
// Writes one original one-line dad joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader mounts that directory at /output). No network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My son asked why the Wi-Fi is down. I said, 'Because I'm the router of all our problems.'";

// Self-check the gate before writing: the sealed scorer only accepts
// UTF-8 text of 1 to 140 characters, not only white space, on one line.
if (JOKE.length < 1 || JOKE.length > 140 || !JOKE.trim() || JOKE.includes("\n")) {
  throw new Error(`Entry fails the gate: ${JOKE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(outDir, "entry.txt")}`);
