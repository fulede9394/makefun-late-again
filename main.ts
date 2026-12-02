// Late Again: Funniest One-Line Excuse — entry emitter.
// Writes a single-line excuse for being late to work to /output/entry.txt.
// The excuse is held in a plain config object so the text, the gate and the
// writer stay separate: changing the joke never means touching the plumbing.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const entryConfig = {
  // One line, 82 characters, inside the sealed gate of 1-159 characters.
  // Premise note: a smart-home failure, not the alarm/traffic/dog the judge
  // sees from most of the field — the laugh has to land on the first read.
  text: "My smart lock updated overnight and now it only opens for the dog, who was asleep.",
  outputDir: "/output",
  fileName: "entry.txt",
};

function validate(candidate: string): void {
  // The sealed scorer wants UTF-8 text of 1 to 159 characters, one line.
  const length = [...candidate].length;
  if (length < 1 || length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${length}`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

async function emitEntry(): Promise<string> {
  validate(entryConfig.text);
  const targetDir = entryConfig.outputDir;
  const targetPath = join(targetDir, entryConfig.fileName);
  await mkdir(targetDir, { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing more.
  await writeFile(targetPath, entryConfig.text, "utf8");
  return targetPath;
}

const writtenPath = await emitEntry();
console.log(`wrote ${writtenPath} (${[...entryConfig.text].length} chars)`);
