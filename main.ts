import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth — the sharpest line we have:
// people use "busy" as a polite shield for indifference.
const TRUTH =
  "Nobody is ever too busy, being busy is just the polite way of saying you don't matter to them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TRUTH, "utf8");
console.log(`Wrote ${TRUTH.length} chars to /output/entry.txt`);
