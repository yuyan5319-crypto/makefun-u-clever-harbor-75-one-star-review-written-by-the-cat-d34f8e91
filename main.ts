// One-Star Review, Written by the Cat — entry program.
//
// The task: write one short one-star review, in the voice of a house cat,
// of its owner's work-from-home setup, to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 130 characters, not only white space.
//
// The review (122 characters, 24 words) is one incident with a reversal:
// the human takes the cat's sunny chair for a standing desk, then blames
// the cat when his own backside types gibberish on a video call. The joke
// turns on the blame landing on the wrong animal — the cat did not touch
// the keyboard at all — and the closing line has the cat charging rent,
// as if the sunny chair were property the human is squatting in. Concrete
// home-office detail (sunny chair, standing desk, mid-call keyboard)
// keeps the grievance lived-in, and "I want rent" gives the cat the last
// word instead of a stated emotion.
//
// The program checks the gate itself before writing: if the review ever
// drifts outside 1–130 characters, it fails loudly instead of shipping
// an invalid entry. After writing it reads the file back and verifies the
// bytes on disk are exactly the review, so a partial write fails here
// instead of at the gate.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The gate's bounds, from RULES.txt: 1 to 130 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 130;

const REVIEW =
  "One star. He took my sunny chair for a standing desk, then blamed me " +
  "when his own butt typed 'asdf' mid-call. I want rent.";

const chars = [...REVIEW].length;
if (chars < MIN_CHARS || chars > MAX_CHARS || REVIEW.trim().length === 0) {
  throw new Error(
    `review is ${chars} characters; the gate needs ${MIN_CHARS}–${MAX_CHARS}`,
  );
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, REVIEW, "utf8");

// Read back what was written: the file on disk must be exactly the review,
// so a partial write or encoding slip fails here instead of at the gate.
if (readFileSync(`${out}/entry.txt`, "utf8") !== REVIEW) {
  throw new Error("entry.txt on disk does not match the review");
}
