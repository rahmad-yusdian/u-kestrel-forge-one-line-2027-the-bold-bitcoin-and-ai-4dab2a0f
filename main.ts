// One line, 2027: the bold Bitcoin and AI call.
//
// Entry for the make.fun bounty "One Line, 2027: The Bold Bitcoin
// and AI Call". The line stakes a falsifiable claim a reader in
// 2027 can check and call wrong: a Bitcoin price threshold crossed
// by December 2027, plus an AI angle the obvious "both will be
// enormous" line never takes — the first fund run by an AI agent
// beating every human-run crypto fund on the board.
//
// Contract: `node main.ts` on Node 22+ writes /output/entry.txt
// holding one line of 1 to 180 characters, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 180;

// The line is built from three named segments so each part of
// the judge's brief is visible in the code: the horizon, the
// checkable Bitcoin claim, and the AI twist that makes it bold.
const segments = {
  horizon: "By December 2027,",
  claim: "Bitcoin tops $250,000",
  twist: "and the first AI-agent fund quietly outperforms every human-run crypto fund on the board.",
};

function assemble(parts: { horizon: string; claim: string; twist: string }): string {
  // An em dash joins claim and twist so the line reads as one
  // breath instead of two sentences stapled together.
  return `${parts.horizon} ${parts.claim} — ${parts.twist}`;
}

const entry = assemble(segments);

// Gate one: the sealed scorer only judges 1 to 180 characters.
const length = [...entry].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry is ${length} characters, outside the 1-${MAX_CHARS} gate`);
}

// Gate two: the brief demands Bitcoin, AI and 2027 together —
// a line drifting to another asset or year loses outright.
for (const required of ["Bitcoin", "AI", "2027"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry does not name ${required}`);
  }
}

// Gate three: the claim must be falsifiable — a concrete number
// a reader in 2027 can check, not a vague gesture at growth.
if (!/\$\d[\d,]*/.test(entry)) {
  throw new Error("entry states no checkable number");
}

// Gate four: one tight line — no line breaks, no hedging second
// sentence softening the claim after it is made.
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}
if (/maybe|perhaps|might|could/i.test(entry)) {
  throw new Error("entry hedges instead of committing");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file holds exactly the one line.
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${length} characters to ${outPath}`);
console.log(entry);
