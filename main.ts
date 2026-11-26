import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback: one line, written byte-for-byte to /output/entry.txt.
const ENTRY =
  "Error 0xBEEF: I have jammed on purpose. You thump me once more and I print your browser history.";

// Gate guard: the sealed scorer only accepts 1-240 characters of
// non-whitespace UTF-8 text. Fail loudly instead of writing an invalid entry.
const length = [...ENTRY].length;
if (length < 1 || length > 240) {
  throw new Error(
    `entry length ${length} is outside the 1-240 character gate; refusing to write`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace; refusing to write");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line; refusing to write");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
