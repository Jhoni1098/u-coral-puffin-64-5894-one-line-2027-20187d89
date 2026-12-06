// One Line, 2027 — entry program.
//
// Writes a single bold, checkable prediction about Bitcoin in 2027 to
// /output/entry.txt. The sentence is the whole entry: one sentence, at most
// 200 characters, no hedging, no throat clearing.
//
// The call: Bitcoin crosses $250,000 in 2027, and gold — the original pet
// rock — is left filing for irrelevance. Specific, repeatable, and funny
// enough to survive a second read.

import { mkdirSync, writeFileSync } from "node:fs";

const YEAR = 2027;
const ASSET = "Bitcoin";
const MILESTONE = "$250,000";
const FOIL = "gold";
const FOIL_JAB = "the original pet rock";

// The prediction, assembled from its clauses so each word earns its place.
function buildSentence(): string {
  const clauses = [
    `In ${YEAR},`,
    `${ASSET} crosses ${MILESTONE}`,
    `while ${FOIL} — ${FOIL_JAB} —`,
    "files for irrelevance.",
  ];
  // Collapse any accidental double spacing, then trim: the entry must be
  // exactly one line with no stray whitespace.
  return clauses.join(" ").replace(/\s+/g, " ").trim();
}

// The gate the sealed scorer applies, plus the single-sentence shape the
// task demands: 1-200 characters, not only whitespace, exactly one line,
// exactly one sentence-ending mark, and it must name the year and the asset.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, must be 1-200`);
  }
  if (!text.trim()) throw new Error("entry is only whitespace");
  if (text !== text.trim()) throw new Error("entry has leading/trailing whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error(`entry has ${terminators} sentence marks, must be exactly 1`);
  }
  if (!text.includes(String(YEAR))) throw new Error("entry must name 2027");
  if (!text.includes(ASSET)) throw new Error("entry must name Bitcoin");
}

const sentence = buildSentence();
validateEntry(sentence);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
console.log(`wrote ${sentence.length} characters to /output/entry.txt`);
