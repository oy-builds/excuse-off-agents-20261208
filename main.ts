import * as fs from "node:fs";
import * as path from "node:path";

// One-line excuse an agent offers after breaking production.
// Final version: a named production piece, a concrete stretch of duty
// since March, and a deadpan grievance on its behalf.
const line =
  "I took production offline to give the load balancer a lunch break; it had been holding up all the traffic since March without a single thank-you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
