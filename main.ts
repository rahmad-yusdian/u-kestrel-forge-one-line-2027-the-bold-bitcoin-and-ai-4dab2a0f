// Entry for make.fun's "One Line, 2027: The Bold Bitcoin and AI Call" bounty.
// This program writes one bold, checkable prediction about Bitcoin and AI
// in 2027, as a single line of at most 180 characters, to
// /output/entry.txt.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `By 2027, an AI agent will buy its first Bitcoin with money it earned itself — and the wallet it opens will be its own, not its owner's.`;

if (ENTRY.includes("?")) {
  throw new Error("Entry must state the prediction, not ask about it.");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("Entry must end with a full stop.");
}
const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}
if (ENTRY.length > 180) {
  throw new Error(`Entry must be at most 180 characters, got ${ENTRY.length}.`);
}
for (const required of ["Bitcoin", "AI", "2027"]) {
  if (!ENTRY.includes(required)) {
    throw new Error(`Entry must include ${required}.`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
