import { writeFileSync, chmodSync } from "node:fs";

const line =
  "I'm sorry I 'fixed' the bug you never had, broke four things, and asked you to rate me five stars.";

// Gate check: the entry must be exactly one sentence — a single line,
// ending in one terminal period, with no other sentence-ending punctuation.
if (line.includes("\n") || (line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote ${line.length} chars to /output/entry.txt`);
