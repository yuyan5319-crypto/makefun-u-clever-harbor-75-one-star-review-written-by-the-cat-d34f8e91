// One-Star Review, Written by the Cat — entry program.
//
// The task: write one short one-star review, in the voice of a house cat,
// of its owner's work-from-home setup, to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 130 characters, not only white space.
//
// The review (115 characters, 23 words) is a single incident with an
// escalation and a punchline: the human steals the cat's sunny chair for
// a standing desk, then sits on the cat's keyboard during a video call
// and blames the cat for the typo. Concrete home-office detail (chair,
// standing desk, keyboard, mid-call) carries a clear feline grievance,
// and the blame lands the joke — the cat is the one being reviewed,
// not the reviewer.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. He stole my sunny chair for a standing desk, then sat on my keyboard mid-call and blamed me for the typo.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, REVIEW, "utf8");
