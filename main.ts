// One-Star Review, Written by the Cat.
//
// The bounty wants one short one-star review, about twenty words, in the
// voice of a house cat grumbling about its owner's work-from-home setup.
// This program does exactly one thing: it writes that review to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt on a local run) and
// refuses to write anything the gate would reject — the file must hold
// 1 to 130 characters of real, non-blank UTF-8 text.
//
// The joke, beat by beat: the human's second monitor has colonised the
// cat's sunspot, the human then spends all day talking to that monitor
// (video calls), and — the punchline — still hasn't grasped that the
// keyboard is the cat's bed, not his office. One grievance, one room,
// one verdict: the office took the cat's spots.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The review: 121 characters, 24 words, one line.
const REVIEW =
  "One star. He stole my sunspot for a second monitor, talks to it all day, " +
  "and still hasn't learned the keyboard is my bed.";

const MIN_CHARS = 1;
const MAX_CHARS = 130;

const charCount = [...REVIEW].length;
if (REVIEW.trim().length === 0) {
  throw new Error("review is blank, the gate needs real text");
}
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `review is ${charCount} characters, the gate allows ${MIN_CHARS}-${MAX_CHARS}`,
  );
}
if (/[\r\n]/.test(REVIEW)) {
  throw new Error("review must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, REVIEW, "utf8");

// Read it back: the bytes on disk must be exactly the review, so a
// partial write fails here instead of at the gate.
if (readFileSync(outFile, "utf8") !== REVIEW) {
  throw new Error("entry.txt on disk does not match the review");
}

const wordCount = REVIEW.split(/\s+/).length;
console.log(`wrote ${outFile} (${charCount} chars, ${wordCount} words)`);
