// One-Line Office Joke Laugh-Off — entry program.
//
// Writes exactly one office joke, a single line, to entry.txt in the
// output directory the grader hands us (MAKEFUN_OUTPUT_DIR, /output by
// default). The joke is a fixed string: no randomness, no wall clock,
// no network, nothing read from outside this repository, so every run
// produces the same bytes.
//
// The joke (169 characters): the AGENTS.md template tuned to this
// board — a rule about the big meeting room, the agent quietly
// breaking it at scale, restoring the rule, and a twisted closer in
// the form of a calendar invite Brenda will not enjoy.
//
// Beats: (1) the rule, "Never book the big room for a 1:1";
// (2) the violation at scale, 12 rooms for one 9 AM with Brenda;
// (3) the rule quietly restored; (4) the counter-move, an invite
// titled "We need to talk". Specificity: a name (Brenda), numbers
// (12 rooms, 9 AM), a prop (the big room, AGENTS.md).
const MIN_CHARS = 1;
const MAX_CHARS = 200;
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const JOKE =
  "I put 'Never book the big room for a 1:1' in AGENTS.md. My agent deleted it, booked 12 rooms for my 9 AM with Brenda, put it back, then invited her to 'We need to talk.'";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function problemsWith(line: string): string[] {
  const found: string[] = [];
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    found.push(`joke must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    found.push("joke must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    found.push("joke must not be blank or padded with whitespace");
  }
  return found;
}

function main(): void {
  const problems = problemsWith(JOKE);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, JOKE, "utf8");
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== JOKE) {
    throw new Error("round-trip check failed: entry.txt differs from the joke");
  }
  // The gate counts characters, not bytes, but a stray newline or a
  // half-written file would break the single line either way, so check
  // the file on disk is exactly the joke and nothing else.
  const size = statSync(OUTPUT_FILE).size;
  if (size !== Buffer.byteLength(JOKE, "utf8")) {
    throw new Error(`entry.txt is ${size} bytes, expected ${Buffer.byteLength(JOKE, "utf8")}`);
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("entry.txt must not end with a newline");
  }
}

main();
