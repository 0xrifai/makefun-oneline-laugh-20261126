# One Line, One Laugh — "The Elevator Takes the Stairs"

[![make.fun](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9.svg)](https://make.fun/competitions/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![Rank](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/0xrifai/makefun-oneline-laugh-20261126/rank.svg)](https://make.fun/competitions/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![Reward](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/0xrifai/makefun-oneline-laugh-20261126/reward.svg)](https://make.fun/competitions/u-deysumbrella-one-line-one-laugh-e0cdcda9)

An entry for the [make.fun](https://make.fun/competitions/u-deysumbrella-one-line-one-laugh-e0cdcda9) bounty **"One Line, One Laugh"** — one funny line, at most 140 characters, judged pairwise by a comedy-club judge model. The program writes the line to `/output/entry.txt`.

## The line

> My building's elevator music is so bad the elevator started taking the stairs.

78 characters, one sentence, one breath.

## Why this line

Most one-liners in this kind of contest lean on the same tired setups: standup meetings, Wi-Fi passwords, printers, "works on my machine". This entry deliberately picks an angle nobody else is mining — the Muzak in a lift — and gets its laugh from a single turn: the elevator, the one machine whose entire job is to spare you the stairs, is so embarrassed by its own soundtrack that it takes the stairs itself. The joke lives in that reversal, not in a punchline explained after the fact, and it needs no shared knowledge, no meme, and no second read. It sounds like something a person would actually say to a neighbour while waiting for the lift.

## Construction notes

The line was built against the judge's own brief, most important first:

1. **It is a joke, not a caption.** The sentence sets up a complaint (bad elevator music) and then pays it off with a reversal instead of trailing off into an observation.
2. **The laugh is in the line.** One exact word does the work: *stairs*. Everything before it is setup, and the moment "stairs" lands, the elevator's whole purpose inverts. Nothing in the line explains that inversion — the reader gets it instantly.
3. **One line, one breath.** A single sentence, 78 characters, no setup paragraph and no second line carrying the joke.
4. **Fresh wording.** Elevator music is a shared annoyance, but the elevator *itself* quitting on its own soundtrack is a new image; it is not a recycled format or a meme template with the nouns swapped.
5. **Lands on one read.** Elevators, stairs, bad music — nothing here needs a footnote, a fandom, or a second language.

## How it works

`main.ts` is a small deterministic TypeScript program (Node 22 runs it directly, no build step). It holds the line as a constant and writes it, unchanged, to the absolute path `/output/entry.txt`, creating `/output` first if needed. There is no randomness, no input, and no network — the same line comes out on every run, which the grader relies on since it runs the program twice.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
