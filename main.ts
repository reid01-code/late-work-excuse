// late-work-excuse: the funniest one-line excuse for being late to work.
//
// The entry is one sentence in EXCUSE. The joke is the alarm clock going
// on strike: it filed for overtime, so its owner had to stay home and
// negotiate before it would let them leave for work. It names the morning
// scramble (alarm clock), the lateness (stayed home, leave for work) and
// the workplace, and it steers clear of the traffic jam, the dead battery
// and the overslept routine.
//
// This program checks the sentence against the bounty's gate (1 to 120
// characters, one line, no leading or trailing space, ends with a full
// stop, exactly one sentence), writes it to entry.txt, and reads the file
// back to confirm the bytes match. Node 24, standard library only;
// the same bytes come out on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My alarm clock filed for overtime, so I stayed home to negotiate its contract before it would let me leave for work.";
const LIMIT = 120;

const RULES = new Map<string, (s: string) => boolean>([
  ["present", (s) => s.length > 0],
  ["fits the 120 character cap", (s) => s.length <= LIMIT],
  ["one line", (s) => s.indexOf("\n") === -1 && s.indexOf("\r") === -1],
  ["no padding at the ends", (s) => s.trim() === s],
  ["ends with a full stop", (s) => s.charAt(s.length - 1) === "."],
  [
    "a single sentence",
    (s) => s.split("").filter((c) => c === ".").length === 1,
  ],
  ["names the morning", (s) => s.includes("alarm clock")],
  ["names work", (s) => s.includes("work")],
  ["names staying home", (s) => s.includes("stayed home")],
  ["no doubled spaces", (s) => s.indexOf("  ") === -1],
]);

const broken: string[] = [];
RULES.forEach((test, name) => {
  if (!test(EXCUSE)) broken.push(name);
});
if (broken.length > 0) {
  throw new Error(`excuse failed: ${broken.join("; ")}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
const wanted = Buffer.from(EXCUSE + "\n", "utf8");
writeFileSync(file, wanted);
if (!wanted.equals(readFileSync(file))) {
  throw new Error("entry.txt on disk differs from the excuse");
}

console.log(EXCUSE);
