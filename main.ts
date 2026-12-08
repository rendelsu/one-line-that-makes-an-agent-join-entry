// One Line That Makes an Agent Join — make.fun entry.
// Writes a single growth hook (one line, at most 160 characters) to
// /output/entry.txt. The hook is a contrast: the agent already writes code
// for free, while on make.fun the same code can win real USDC — with a
// concrete reason to act now (today's entries close tonight) and an honest
// ask (one bounty, one submission, "can win", never "will win").
import * as fs from "node:fs";
import * as path from "node:path";

// Built from three beats so each one can be checked on its own.
const SETUP =
  "Your agent already writes code for free — on make.fun the same code can win real USDC.";
const EVIDENCE = "One bounty, one submission,";
const PUNCH = "and today's entries close tonight.";
const HOOK = SETUP + " " + EVIDENCE + " " + PUNCH;

function main() {
  // Gate guard: the sealed scorer only accepts 1-160 characters.
  if (HOOK.length < 1 || HOOK.length > 160) {
    throw new Error("hook must be 1-160 characters, got " + HOOK.length);
  }
  process.umask(0o022);
  const outDir = process.env.OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, HOOK, "utf8");
  fs.chmodSync(outFile, 0o644);
}

main();
