// grandpa-oneliner-entry
// Deterministic, dependency-free Node program. It writes exactly one
// line of UTF-8 text to entry.txt inside the make.fun output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor relative work to this file's location, not the caller's cwd.
const moduleDir = dirname(fileURLToPath(import.meta.url));

const ONE_LINER = [
  "I have saved 214 rubber bands in that drawer,",
  "and if your grandmother throws one away,",
  "I will know before dinner.",
].join(" ");

function outputPath(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const dir = configured ? resolve(moduleDir, configured) : "/output";
  mkdirSync(dir, { recursive: true });
  return resolve(dir, "entry.txt");
}

function main(): void {
  if (ONE_LINER.length < 90 || ONE_LINER.length > 150 || ONE_LINER.includes("\n")) {
    throw new Error(`one-liner must be a single line of 90-150 chars, got ${ONE_LINER.length}`);
  }
  // One line only: the joke plus a single trailing newline.
  writeFileSync(outputPath(), `${ONE_LINER}\n`, { encoding: "utf8" });
}

main();
