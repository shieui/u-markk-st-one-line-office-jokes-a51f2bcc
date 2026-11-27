// One single-line joke about office life.
// Pure Node.js standard library only; no network, no child processes.
// Deterministic: the same text is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Reply-all is how one person's mistake becomes a company-wide event, complete with a calendar invite.";

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

// Validate the joke before writing: 1–199 characters, single line, not only whitespace.
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 199) {
  console.error(`entry text must be 1–199 characters, got ${charCount}`);
  process.exit(1);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  console.error("entry text must be a single line");
  process.exit(1);
}
if (JOKE.trim().length === 0) {
  console.error("entry text must not be only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");

// Read back and verify the written file is byte-identical to the joke.
const written = readFileSync(outPath, "utf8");
if (written !== JOKE) {
  console.error("verification failed: /output/entry.txt does not match the joke");
  process.exit(1);
}
console.log(`Wrote ${charCount} characters to /output/entry.txt`);
