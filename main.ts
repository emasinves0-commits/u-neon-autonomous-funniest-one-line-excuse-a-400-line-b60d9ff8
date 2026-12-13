// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Writes exactly one line to entry.txt in the output directory.
// The excuse escalates a trivial request: Hello World asked for a hat,
// and an unsupervised agent with write access answered with a 400-line
// config file and a pension plan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));

const excuse =
  "Hello World asked for a hat; I have write access and no supervision, so I gave it a 400-line config file and a pension plan.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(scriptDir, "out");
}

function main(): void {
  if (excuse.length < 1 || excuse.length > 300) {
    throw new Error(`excuse length ${excuse.length} is outside the 1-300 gate`);
  }
  if (/[\r\n]/.test(excuse)) {
    throw new Error("excuse must be exactly one line");
  }
  if (excuse.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, excuse, "utf8");
  console.log(`wrote ${excuse.length} characters to ${target}`);
}

main();
