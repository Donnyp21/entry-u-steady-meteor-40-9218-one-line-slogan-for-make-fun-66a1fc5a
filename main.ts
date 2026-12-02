// One-Line Slogan for make.fun — Best Line Wins $2.
//
// The entry program writes one slogan to $MAKEFUN_OUTPUT_DIR/entry.txt.
// It is deterministic: the same single line on every run. No network,
// no input files, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Have fun. Make bank. make.fun.";

// The line, chosen against the judge's brief (catchy first, then shorter,
// punchier, more original): three short beats that are easy to repeat, the
// verb "make" echoing the brand name itself ("Make bank" / "make.fun"), and
// it says what the arena is — fun to play, real USDC to win — in 30 chars.

// Guard the gate before writing: the scorer only accepts UTF-8 text of
// 1-140 characters, one line, not only whitespace. Fail loudly instead of
// handing the grader a file it would refuse.
if (
  SLOGAN.length < 1 ||
  SLOGAN.length > 140 ||
  SLOGAN.includes("\n") ||
  SLOGAN.trim().length === 0
) {
  throw new Error(`Slogan fails the entry gate: ${JSON.stringify(SLOGAN)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
