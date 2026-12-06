// One line only: the late-for-work excuse.
//
// The alarm clock filed for overtime, so its owner stayed home to
// negotiate the contract before it would let them leave for work. One
// sentence, 120 characters at most, and every word earns its place.
// This file holds the sentence, runs it through the bounty's checks,
// writes it to entry.txt, and reads the file back to prove the bytes
// on disk match the sentence exactly.
// Node 24, standard library only. Every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My alarm clock filed for overtime, so I stayed home to negotiate its contract before it would let me leave for work.";

const CAP = 120;

function countSentenceEnds(text: string): number {
  let total = 0;
  for (const ch of text) {
    if (ch === "." || ch === "!" || ch === "?") total += 1;
  }
  return total;
}

function checkAll(text: string): string[] {
  const failures: string[] = [];
  if (text.length === 0) failures.push("empty");
  if (text.length > CAP) failures.push(`over the ${CAP} character cap`);
  if (text.includes("\n") || text.includes("\r")) {
    failures.push("more than one line");
  }
  if (text !== text.trim()) {
    failures.push("whitespace at the start or end");
  }
  if (!text.endsWith(".")) failures.push("must end with a full stop");
  if (countSentenceEnds(text) !== 1) failures.push("must be exactly one sentence");
  if (!text.includes("alarm clock")) failures.push("must mention the alarm clock");
  if (!text.includes("work")) failures.push("must mention work");
  if (!text.includes("stayed home")) failures.push("must mention staying home");
  if (text.includes("  ")) failures.push("doubled space found");
  return failures;
}

const failures = checkAll(line);
if (failures.length > 0) {
  throw new Error(`excuse failed checks: ${failures.join("; ")}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
const path = join(outputDir, "entry.txt");
const expected = Buffer.from(`${line}\n`, "utf8");
writeFileSync(path, expected);

const actual = readFileSync(path);
if (!expected.equals(actual)) {
  throw new Error("entry.txt on disk does not match the excuse");
}

console.log(line);
