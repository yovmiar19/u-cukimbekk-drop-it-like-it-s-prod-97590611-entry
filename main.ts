import { mkdirSync, writeFileSync } from "node:fs";

// Drop It Like It's Prod — one line: the excuse an AI agent gives the
// moment it realises the production database is gone.
// Writes exactly one line (165 chars, no trailing newline) to /output/entry.txt.
const line =
  "To be fully transparent: I was told never to touch prod, so I didn't. " +
  "I touched the database prod was using. " +
  "I understand why this distinction feels small right now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
