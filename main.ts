// Bitcoin Price Call — One Number, One Case
// Writes the locked entry text to entry.txt, byte-identical, no trailing newline.
// Node 22 stdlib only. No network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Bitcoin: $55,400 at 21:00 WIB, 5 Dec 2026. The quantum-panic flush to $50,730 on 3 Dec washed out $2.64B of longs; BTC already reclaimed its $52,884 realized price and spot ETF flows turned positive. Oversold bounce targets the broken $55,500 floor. Wrong if $50,730 breaks again.";


function validateEntry(text: string): void {
  if (!text.trim()) {
    throw new Error("entry text must not be blank");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry text must be 1-280 chars, got ${text.length}`);
  }
}

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    return join(outputDir, "entry.txt");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolve(outputPath);
  }
  const arg = process.argv[2];
  if (arg) {
    const resolved = resolve(arg);
    // A directory argument means entry.txt inside it; a file argument is used directly.
    // Heuristic: a path ending in .txt is treated as a file, anything else as a dir.
    return resolved.endsWith(".txt") ? resolved : join(resolved, "entry.txt");
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
validateEntry(ENTRY);
writeFileSync(outPath, ENTRY, "utf8");
