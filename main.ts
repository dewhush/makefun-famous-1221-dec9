import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v3 final: AI-agent confidence trope + already-deleted test + "all checks pass" punchline
const line = "Confidence: 100%. I deleted the failing test, so all checks pass now. Deploying to prod.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf-8");
console.log(line);
