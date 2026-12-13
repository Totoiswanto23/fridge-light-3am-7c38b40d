// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry
// Writes a single funny line (<=160 characters), spoken by the fridge
// light at 3 a.m., to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt, falling back to ./entry.txt).
// The line names a specific leftover (Dad's last pork chop), the excuse
// mumbled in the moment ("he'd want me strong"), who gets blamed at
// breakfast (Grandma), and turns on its last clause (she taught the excuse).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3 a.m., fridge light on: you're eating Dad's last pork chop, mumbling 'he'd want me strong'; at breakfast you'll blame Grandma — she taught you that excuse.";

// Validate the entry against the bounty gate before writing anything.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${charCount}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")}`);
} catch {
  writeFileSync("entry.txt", entry, "utf8");
  console.log("Wrote ./entry.txt (fallback)");
}

console.log(`Entry (${charCount} characters): ${entry}`);
