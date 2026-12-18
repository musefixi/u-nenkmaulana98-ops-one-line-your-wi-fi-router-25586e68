import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line confession from a Wi-Fi router that has finally had enough.
const line =
  "Confession: I don't drop your Wi-Fi by accident — I reboot when you call me 'the internet box' in front of guests.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
