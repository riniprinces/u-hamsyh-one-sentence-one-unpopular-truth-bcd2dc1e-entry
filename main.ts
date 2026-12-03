// ============================================================================
// One Sentence, One Unpopular Truth
// make.fun bounty: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// ============================================================================
//
// WHY THIS LINE
// -----------
// A meeting is the only room in a company where talking counts as working.
// The emptier someone's contribution, the longer they tend to talk — because
// a meeting is the cheapest stage on which to perform importance without
// shipping anything. The people doing the real work know it, sit through it
// in silence, and quietly lose an hour they can never reclaim. Nobody admits
// it in the room itself, which is the whole point: the truth is unpopular
// precisely because everyone recognises it and nobody wants to be the one
// who says it. One sentence, plain words, no padding — a line you could
// repeat to a colleague the next morning and watch them nod before they
// catch themselves.
//
// THE ENTRY
// ---------
// Exactly one sentence, written to /output/entry.txt. Nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const TRUTH =
  "Most meetings exist so people with nothing to say can feel important, while everyone with actual work quietly loses an hour of their life they will never get back.";

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(TRUTH);
console.log(TRUTH);
