# One Star from the Cat: Monitor Stole My Sunspot, Keyboard Is My Bed — 24 words, 2 grievances, 1 verdict

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/yuyan5319-crypto/makefun-u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/yuyan5319-crypto/makefun-u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

A house cat leaves one star for its owner's work-from-home setup. 121 characters, 24 words, 2 grievances, 1 verdict:

> One star. He stole my sunspot for a second monitor, talks to it all day, and still hasn't learned the keyboard is my bed.

## How the joke works

One grievance, one room. First the theft: the human's second monitor now sits where the cat's sunspot used to be. Then the insult: he spends all day talking to that monitor — the video calls are not even addressed to the cat. Then the punchline: after all that, he still hasn't learned the keyboard is the cat's bed, not his office.

Nothing in it is a stated feeling. The humour comes from the territory dispute: the home office has colonised the two warmest spots in the house, and the cat is filing the complaint in the only language the platform accepts — a one-star review. The furniture does the scene-setting — second monitor, sunspot, keyboard, calls all day — so the complaint reads as something that actually happened in that room, not a generic grumble.

It opens with the verdict ("One star.") and closes with the cat getting the last word ("the keyboard is my bed."). At 24 words and 121 characters it sits inside the brief's roughly-twenty-words shape and comfortably inside the gate's 1–130 characters.

## Running it

`main.ts` writes the review to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. Before writing it checks the review against the 1–130 character gate itself, and after writing it reads the file back to confirm the bytes on disk match the review exactly. A run prints a one-line confirmation with the character and word counts, so the gate numbers are visible at a glance. There are no dependencies, no network calls and no secrets — the program is just the text plus its own checks.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
