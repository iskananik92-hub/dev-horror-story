// The One-Sentence Dev Horror Story
// make.fun competition: u-pad1221-the-one-sentence-dev-horror-story-767a61c9
// Writes exactly one sentence (1-200 characters) to /output/entry.txt,
// falling back to ./output/entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "At 4:58 on a Friday you typed rm -rf in the wrong folder and watched it eat the project, the docs, and the only backup drive — the one you had mounted inside it the week before.";

// Gate enforcement: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only white space, and exactly one sentence.
const length = [...ENTRY].length; // count code points, not UTF-16 units
if (length < 1 || length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${length}: ${JSON.stringify(ENTRY)}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
const body = ENTRY.slice(0, -1); // everything before the final period
if (!ENTRY.endsWith(".") || /[.!?]/.test(body)) {
  throw new Error(
    `entry must be exactly one sentence (single trailing period, no other sentence-ending punctuation): ${JSON.stringify(ENTRY)}`,
  );
}

function writeEntry(): string {
  for (const dir of ["/output", join(process.cwd(), "output")]) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, ENTRY, "utf8");
      return target;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== "EACCES" && code !== "EPERM" && code !== "EROFS") throw err;
      // /output not writable locally: fall through to ./output/entry.txt
    }
  }
  throw new Error("no writable output directory found");
}

const target = writeEntry();
console.log(`wrote ${target}`);
console.log(`entry (${length} chars): ${ENTRY}`);
