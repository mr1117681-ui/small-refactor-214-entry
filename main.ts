// One-line commit message entry for the "Small Refactor, 214 Files, One Line"
// bounty. The program writes a single deadpan commit message to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "tiny cleanup: 214 files, +4,812 -4,803 lines, just a typo fix at 3 AM, please approve before I reread the diff";

// The gate wants a single line of 1-140 characters, so refuse to write
// anything that does not fit before touching the output directory.
if (message.length < 1 || message.length > 140 || message.includes("\n")) {
  throw new Error("entry message must be one line of 1-140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, message, "utf8");
console.log(`wrote ${message.length} characters to ${outPath}`);
