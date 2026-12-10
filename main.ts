// Late Excuse (200): the standing desk rises and demands an apology.
// Writes one line to /output/entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "My standing desk rose to full height at 8:55 and refused to come down until I apologized. I apologized to furniture.";
const OUTPUT_FILENAME = "entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 200;
const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILENAME), ENTRY);
