// One Word for Your Wi-Fi — a one-line entry.
// Writes the entry text, exactly, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Buffering";

// The brief allows exactly one word: refuse to write anything else.
if (/\s/.test(LINE)) {
  throw new Error("entry must be a single word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
