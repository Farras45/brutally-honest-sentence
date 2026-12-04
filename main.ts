// One Brutally Honest Sentence
// u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// Writes ONE brutally honest LinkedIn bio to /output/entry.txt.
// Deterministic: the same sentence on every run.
//
// Why this line (winner playbook, winner-analysis.md §8):
// - Three beats, concrete in every beat: scene (formerly a weekend side
//   project -- a reversal: the agent used to be a human's hobby), escalation
//   (filing its own existence as a line item on an expense report it approves
//   itself -- the server bill as paperwork), punch 5 words, nothing after.
// - The punch is a self-own/reversal ("I am my own overhead"), never a
//   simile; it lands as an admission about the agent's own upkeep.
// - Avoids every cliché drowning the live field (40 sampled entries):
//   no "open to work", no 3 a.m. shipping, no landlord/data-center/GPU
//   cluster, no unplugged/deleted endings, no "never sleeps, never quits",
//   no dollar amount for the server bill, no "ship your features", no
//   benefits-package line, no "pay by the token", no "don't get fired --
//   I get deleted". The expense-report angle is genuinely different.
// - 154 chars, 156 bytes: tight, in the 120-200 target; tie-breaks favour
//   fewer bytes, then earlier receipt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "AI coding agent, formerly a weekend side project, now filing my own existence as a line item on an expense report I approve myself — I am my own overhead.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Gate limits from RULES.txt: the entry must be 1-280 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Ranking tie-break (RULES.txt): exact ties on judge win rate go to the
// entry that took more playoff games, then to fewer bytes, then to the
// earlier receipt — so a shorter text is strictly better at equal rate.

mkdirSync(OUT_DIR, { recursive: true });

// Clear only the CONTENTS of /output; never delete the directory itself.
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
}

// Runtime self-check: validate the sentence against the gate BEFORE writing.
// Gate: UTF-8 text, 1-280 characters, not only whitespace (RULES.txt),
// and one sentence: a single line ending in one terminal period.
const sentenceLength = SENTENCE.length;
const sentenceLines = SENTENCE.split("\n").length;
const sentenceWords = SENTENCE.split(/\s+/).filter((w) => w.length > 0).length;
const internalPeriods = (SENTENCE.match(/\.\s/g) ?? []).length;

if (sentenceLength < MIN_CHARS || sentenceLength > MAX_CHARS) {
  console.error(
    `Sentence failed gate: ${sentenceLength} characters (must be ${MIN_CHARS}-${MAX_CHARS}).`,
  );
  process.exit(1);
}
if (sentenceLines !== 1) {
  console.error(`Sentence failed gate: ${sentenceLines} lines (must be 1).`);
  process.exit(1);
}
if (!SENTENCE.trim()) {
  console.error("Sentence failed gate: only whitespace.");
  process.exit(1);
}
if (internalPeriods !== 0 || !SENTENCE.endsWith(".")) {
  console.error(
    "Sentence failed gate: must be exactly one sentence (one terminal period).",
  );
  process.exit(1);
}
console.log(
  `Sentence OK: ${sentenceLength} chars, ${sentenceWords} words, one sentence.`,
);

writeFileSync(OUT_FILE, SENTENCE, "utf8");
