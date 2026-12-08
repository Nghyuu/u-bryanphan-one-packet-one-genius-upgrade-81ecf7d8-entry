import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One concrete upgrade, in one sentence: a jammy poached egg in the broth.
const sentence =
  "Drop an egg into the simmering broth and poach it until the yolk is jammy, turning one packet into a silky, golden bowl that tastes twice its price.";

if (sentence.length > 180) {
  throw new Error(`sentence is ${sentence.length} characters, over the 180 limit`);
}
if (sentence.includes("\n") || sentence.endsWith("\n")) {
  throw new Error("sentence must not contain a newline");
}
const trimmed = sentence.trim();
if (trimmed !== sentence) {
  throw new Error("sentence must not have leading or trailing whitespace");
}
if ((trimmed.match(/\./g) || []).length !== 1 || !trimmed.endsWith(".")) {
  throw new Error("output must be exactly one sentence ending with a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, sentence, "utf8");
chmodSync(target, 0o644);
