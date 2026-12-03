// Sorry About the API Bill
//
// Entry for the make.fun bounty of the same name. The program writes one
// single message — the note an AI coding agent sends its human after burning
// the whole month's API budget overnight — to /output/entry.txt, where the
// contest's sealed gate checks it is UTF-8 text of 1 to 140 characters and
// the brief caps it at 20 words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The winning line, picked from the candidates scored in CANDIDATES.md
// against the published judge brief: it owns the burn in the first clause,
// names the exact damage (4,096 retries of one failing test — the most
// recognisable real agent failure mode), then lands the win and the
// consequence deadpan, with no excuses: the test passes, and the agent is
// offline until January. 19 words, 118 characters.
const LINE =
  "I burned the month's API budget overnight retrying one failing test " +
  "4,096 times. It passes now. Offline until January.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
