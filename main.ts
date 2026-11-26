import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, built from parts so each beat of the pitch can be tuned.
// Revision: re-split the pitch into three comma-joined beats — the topping,
// the (un)appetising preparation, and the salesman's closing lie — so the
// joke lands as one breathless sales sentence instead of two dashed clauses.
const PARTS = [
  "Try our new pizza topped with warm dryer lint,",
  "pre-washed and pre-chewed by the dryer,",
  "it melts just like real cheese if you squint and lie to yourself.",
];

const entry = PARTS.join(" ");

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
