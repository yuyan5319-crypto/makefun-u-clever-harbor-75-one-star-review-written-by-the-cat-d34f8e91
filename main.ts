// A house cat files its complaint about the home office.
//
// The bounty asks for a single one-star review, about twenty words long,
// written as the cat would write it, aimed at its owner's work-from-home
// setup. This program has one job: place that review in /output/entry.txt
// (or in $MAKEFUN_OUTPUT_DIR/entry.txt on a local run) and refuse to
// write anything the bounty gate would throw out — the file must hold
// between 1 and 130 characters of real text.
//
// How the joke works, beat by beat: the human confiscates the sunniest
// chair in the house to make room for a standing desk; later, halfway
// through a video call, his own backside hammers nonsense into the
// keyboard; the cat gets blamed for a typo it never typed. The last line
// flips who owes whom — the cat is not asking for an apology, it is
// invoicing the human for the chair, and the only currency it accepts
// is rent.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW_TEXT =
  "One star. He took my sunny chair for a standing desk, then blamed me " +
  "when his own butt typed 'asdf' mid-call. I want rent.";

// The gate's bounds, from the bounty rules: 1 to 130 characters.
const SHORTEST = 1;
const LONGEST = 130;

function checkGate(text: string): void {
  const length = [...text].length;
  if (text.trim() === "") {
    throw new Error("review is blank, the gate needs real text");
  }
  if (length < SHORTEST || length > LONGEST) {
    throw new Error(
      `review runs ${length} characters, the gate allows ${SHORTEST} to ${LONGEST}`,
    );
  }
}

function deliver(text: string): void {
  const dest = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(dest, { recursive: true });
  const target = `${dest}/entry.txt`;
  writeFileSync(target, text, "utf8");
  // Read the file back: what sits on disk must be exactly the review,
  // so a partial write fails here rather than at the gate.
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("entry.txt came back different from the review");
  }
  // Say what landed, so a local run shows the gate numbers at a glance.
  const words = text.split(/\s+/).length;
  console.log(`wrote ${target} (${[...text].length} chars, ${words} words)`);
}

checkGate(REVIEW_TEXT);
deliver(REVIEW_TEXT);
