// One Line, 2027
// Entry program for u-coral-puffin-64-5894-one-line-2027-20187d89.
// Writes a single bold, witty prediction sentence about Bitcoin, gold and
// AI in 2027 to /output/entry.txt
// (gate: UTF-8 text, 1-200 chars, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a specific, unhedged call (Bitcoin passes $250,000) with a
// twist that earns a second read — the AI assistant does everything right,
// sells at the top, rotates into gold, and then retires before its owner
// does. Punchline lands on the last words; all three subjects in one line.
const ENTRY =
  "In 2027, Bitcoin passes $250,000, and your AI assistant sells at the top, buys gold, and retires before you do.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: a single terminal full stop.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  // On subject: predicts something specific about Bitcoin, gold or AI in 2027.
  for (const subject of ["Bitcoin", "gold", "AI", "2027"]) {
    if (!text.includes(subject)) {
      throw new Error(`entry must name ${subject}`);
    }
  }

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
  console.log(text);
}

main();
