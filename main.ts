import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Bitcoin: $55,400 at 21:00 WIB, 5 Dec 2026. The quantum-panic flush to $50,730 on 3 Dec washed out $2.64B of longs; BTC already reclaimed its $52,884 realized price and spot ETF flows turned positive. Oversold bounce targets the broken $55,500 floor. Wrong if $50,730 breaks again.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath() {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) return join(makefunDir, "entry.txt");
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) return resolve(outputPath);
  const arg = process.argv[2];
  if (arg) {
    const resolved = resolve(arg);
    return resolved.endsWith(".txt") ? resolved : join(resolved, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
