// "The Reading of the Manual" — the backup plan escalates from
// candlelight to probate law in a single sentence.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const stages = [
  "we light a candle",
  "open the board game we swore we hated",
  "within ten minutes someone is solemnly reading the router manual aloud like a will",
];
const plan = `When the Wi-Fi dies, ${stages[0]}, ${stages[1]}, and ${stages[2]}.`;

const sentenceCount = plan.split(". ").length;
if (sentenceCount !== 1 || plan.includes("\n")) {
  throw new Error("the backup plan must be exactly one sentence");
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(out, { recursive: true });
await writeFile(join(out, "entry.txt"), plan, "utf8");
console.log(`entry.txt written (${plan.length} chars)`);
