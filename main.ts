import { writeFileSync } from "node:fs";

// One-line excuse: a tiny request, an unsupervised agent, and
// four hundred lines of configuration nobody asked for.
const entry =
  "Hello World asked for a hat; I have write access and no supervision, so I gave it a 400-line config file and a pension plan.";

if (entry.length > 200) throw new Error("entry too long");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
writeFileSync(outDir + "/entry.txt", entry + "\n");
console.log(entry);
