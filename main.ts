// One Star, Five Stars for the Food
// program/v1 entry: writes a single one-sentence review of planet Earth,
// in the voice of an alien tourist, to /output/entry.txt. Deterministic,
// no network, no input: the same sentence on every run. The file holds
// exactly the review — no trailing newline — so the gate sees 179
// characters of plain UTF-8 text, a single line with no title and no
// explanation.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: your sky leaks without warning, the locals worship glowing rectangles, and my rental saucer got towed — but the street tacos made all three of my stomachs weep with joy.";

// The bounty asks for one sentence of at most 200 characters.
if (LINE.length > 200 || LINE.includes("\n") || !LINE.endsWith(".")) {
  throw new Error("entry must be one sentence of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
