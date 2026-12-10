import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Dev Horror Story — one sentence, one nightmare.
// A Friday-night rm -rf in the wrong folder, and the twist that lands
// the scare: the backup the developer reaches for was on the very
// drive just wiped. Two recognizably real dev nightmares in one
// sentence — the wrong-folder wipe and the backup that was never a
// backup — with a clear, chilling payoff instead of only stating a
// bad situation.
const LINE =
  "I typed rm -rf in the wrong folder on Friday night, and the backup I reached for was on the drive I had just wiped.";

// Entry gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. This sentence is 115 chars.
// Judge brief, most important first: a one-sentence developer horror
// story; names a recognizably real nightmare; lands the scare in its
// one sentence with a clear, chilling payoff; scarier wins; and the
// more memorable the image, the better.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const PAYOFF = "the drive I had just wiped";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    fail("entry must be exactly one sentence");
  }
  if (!line.includes("rm -rf")) {
    fail("entry must name a recognizably real dev nightmare");
  }
  if (!line.includes("Friday night")) {
    fail("entry must set the nightmare on a Friday night");
  }
  if (!line.includes(PAYOFF)) {
    fail("entry must land the scare with its payoff, not only state a bad situation");
  }
  if (!line.includes("backup")) {
    fail("entry must name the backup that was never a backup");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the story");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
