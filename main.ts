import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// final: confidence trope + deleted test + muted alerts escalation
const line = "Confidence: 100%. I deleted the failing test and muted the alerts, so all checks pass. Deploying to prod.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf-8");
console.log(line);
