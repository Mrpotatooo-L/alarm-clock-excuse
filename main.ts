// The alarm clock's own excuse, after a snooze too many.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Nine snoozes. Even I started dreaming.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
