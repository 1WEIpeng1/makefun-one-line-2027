// One Line, 2027 — make.fun entry.
// Writes one sharp, bold sentence predicting Bitcoin in 2027 to
// /output/entry.txt (gate: 1-200 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 Bitcoin crosses $150,000 — not because Wall Street finally believes in it, but because it ran out of excuses not to buy it.";

// Gates from the competition: 1-200 characters, one sentence predicting
// Bitcoin, gold or AI in 2027. Guard keeps a safety margin under the cap.
const MAX_CHARS = 195;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
