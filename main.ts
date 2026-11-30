import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my weekend self for a Monday plan. It answered in a single token: no. I've forwarded that to management.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
