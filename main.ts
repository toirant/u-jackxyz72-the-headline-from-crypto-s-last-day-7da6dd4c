// The Headline From Crypto's Last Day — entry program (program/v1).
//
// Writes one newspaper headline from crypto's last day, a single line
// under 200 characters, to /output/entry.txt, after checking it against
// the same gate the sealed scorer applies: UTF-8 text, 1-200 characters,
// not only white space.
//
// Run with Node 22+ (the grader runs Node 22.23.4):
//   node main.ts
//
// OUTPUT_DIR overrides the output directory (default /output). The
// program creates the output directory if it is missing and never
// removes it: the grader mounts it and runs the entry as an
// unprivileged user, so deleting it would fail the run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline. Crypto is 17 years old (Bitcoin, 2009), so the
// obituary format fits: a death notice for a teenager. The turn is
// the family's request — not flowers, but fiat, the one currency
// crypto spent its whole life mocking.
const HEADLINE =
  "CRYPTO, 17, DIES AFTER LONG ILLNESS; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND FIAT";

// The gate, as the sealed scorer states it: 1-200 characters, UTF-8
// text, not only white space, a single line.
function checkHeadline(headline: string): string[] {
  const problems: string[] = [];

  if (headline.length < 1 || headline.length > 200) {
    problems.push(`length ${headline.length} is outside 1-200 characters`);
  }
  if (headline.trim().length === 0) {
    problems.push("headline is only white space");
  }
  if (headline.includes("\n")) {
    problems.push("headline spans more than one line");
  }
  if (!/[A-Za-z]/.test(headline)) {
    problems.push("headline holds no letters");
  }

  return problems;
}

function main(): void {
  const problems = checkHeadline(HEADLINE);
  if (problems.length > 0) {
    throw new Error(`headline fails the gate: ${problems.join("; ")}`);
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, HEADLINE, "utf8");
  console.log(`wrote ${HEADLINE.length}-character headline to ${target}`);
  console.log(HEADLINE);
}

main();
