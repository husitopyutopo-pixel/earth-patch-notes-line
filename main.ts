// Planet Earth v2.0 Patch Notes — single-line patch-note entry.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only whitespace, and a single line.
// Determinism: this program reads no input, uses no network, no
// randomness and no clock, and always writes the same fixed text.
// Verification: running `node main.ts` locally writes entry.txt,
// and the output is checked for UTF-8, character count, non-blank
// content and a single line before the entry is submitted.
// The fixed text names a shipped fix first, then a regression,
// keeping a straight changelog voice throughout the one line.
// No trailing newline is added, so the file holds exactly one line
// and its character count is the length of the patch note itself.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: sat-navs now find the shortcut around traffic; regression: all drivers took it at once, and the shortcut is now traffic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
