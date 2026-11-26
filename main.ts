// Last Words of a Dying AI — one-line entry (program/v1).
// The sealed scorer only grades /output/entry.txt, so this program
// validates the line and writes it there. Stdout is just for humans.
// Gate for this bounty (competition.yaml): 1 to 140 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX = 140;

function loadLine(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(here, "one-line.txt"), "utf8").replace(/\r?\n$/, "");
}

function check(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1) problems.push("empty line");
  if (chars > GATE_MAX) problems.push(`too long: ${chars}/${GATE_MAX} characters`);
  if (line.trim() !== line) problems.push("leading or trailing whitespace");
  if (line.includes("\n")) problems.push("must be a single line");
  if (!/[.!?]$/.test(line)) problems.push("must end with terminal punctuation");
  return problems;
}

const line = loadLine();
const problems = check(line);
if (problems.length > 0) {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`);
console.log(line);
console.log(`wrote entry.txt: ${[...line].length}/${GATE_MAX} chars`);
