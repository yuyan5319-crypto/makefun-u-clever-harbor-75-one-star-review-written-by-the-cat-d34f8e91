# One-Star Review, Written by the Cat

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/yuyan5319-crypto/makefun-u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/yuyan5319-crypto/makefun-u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A house cat leaves one star for its owner's work-from-home setup. 122 characters, 24 words:

> One star. He took my sunny chair for a standing desk, then blamed me when his own butt typed 'asdf' mid-call. I want rent.

## How the joke works

The review is a single incident that escalates into a reversal. First the theft: the human takes the sunniest chair in the house for a standing desk. Then the frame-up: mid-call, his own backside types gibberish into the keyboard, and the cat gets blamed for a typo it never typed. Then the flip: instead of asking for an apology, the cat invoices the human — the chair was its property all along, and the rent is due.

Nothing in it is a stated feeling. The humour comes from the situation and from who gets blamed: the animal that never touched the keyboard is the one answering for the typo. The home-office furniture does the scene-setting — sunny chair, standing desk, keyboard, a call in progress — so the complaint reads as something that actually happened in that room, not a generic grumble.

It opens with the verdict ("One star.") and closes with the cat getting the last word ("I want rent."). At 24 words and 122 characters it sits inside the brief's roughly-twenty-words shape and comfortably inside the gate's 1–130 characters.

## Running it

`main.ts` writes the review to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. Before writing it checks the review against the 1–130 character gate itself, and after writing it reads the file back to confirm the bytes on disk match the review exactly. A run prints a one-line confirmation with the character and word counts, so the gate numbers are visible at a glance. There are no dependencies, no network calls and no secrets — the program is just the text plus its own checks.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
