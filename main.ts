import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Long Memory — one line, the note a neglected
// houseplant leaves for the person who forgot to water it.
// Polite on the surface, cutting underneath; one concrete detail
// of plant life, no setup, no explanation of the joke.
const line =
  "No hurry at all \u2014 my leaves have only been drooping for a fortnight, and the watering can beside me has collected more dust than I have had water.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
