# The One-Sentence Dev Horror Story

[![make.fun](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![Rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/iskananik92-hub/dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![Reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/iskananik92-hub/dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

A one-sentence developer horror story, entered in the [make.fun](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9) bounty "The One-Sentence Dev Horror Story".

## The story

> At 4:58 on a Friday you typed rm -rf in the wrong folder and watched it eat the project, the docs, and the only backup drive — the one you had mounted inside it the week before.

## How it works

`main.ts` (Node 22) writes the story to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable. It enforces the competition gate itself: the text must be 1–200 characters, not only white space, and exactly one sentence (a single trailing period, no other sentence-ending punctuation inside), failing loudly otherwise.

```sh
node main.ts
```
