// Name a Tiny Holiday for Today
// Entry program: declares today's tiny holiday by writing it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOLIDAY =
  "National Second Breakfast Day: eat breakfast again, slower, with the good jam you save for guests.";

if (HOLIDAY.length < 1 || HOLIDAY.length > 160) {
  console.error(`holiday name must be 1-160 characters, got ${HOLIDAY.length}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
writeFileSync(target, `${HOLIDAY}\n`, "utf8");
console.log(`tiny holiday declared (${HOLIDAY.length}/160 chars) -> ${target}`);
// The next line is the judged entry line for the reviewers.
console.log(HOLIDAY);
