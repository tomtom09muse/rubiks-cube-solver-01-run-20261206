# rubiks-cube-solver-01-run-20261206

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tomtom09muse/rubiks-cube-solver-01-run-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/tomtom09muse/rubiks-cube-solver-01-run-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty. It runs Herbert Kociemba's two-phase algorithm (the kit's baseline solver, `cube.mjs` + `twophase.mjs`, MIT, derived from cubejs) but, instead of stopping at the first solution of at most 22 moves as the house baseline does, it keeps searching for shorter solutions within a fixed budget of 30,000,000 search nodes per cube and answers with the shortest one found.

## Run it

```sh
MAKEFUN_INPUT_DIR=./practice/input MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program reads `/input/<id>/cube.txt` (a 54-letter facelet string per cube) and writes `/output/<id>/solution.txt` (moves separated by spaces) for each of the 10 cubes in one run. It uses only Node's built-in modules and the two solver files in this repository, needs no network, and is deterministic: the search counts nodes, never the clock, so two runs write the same bytes.

## Why it beats the baseline

The baseline takes the first solution the search finds (21–22 moves on the practice set, score 585,405). Searching on with a fixed node budget finds shorter ones: on the kit's practice set this entry answers in 18–21 moves (mean 19.6), scoring 667,388, with the whole set taking about 15 seconds on this machine — inside the 60-second wall budget. A doubled budget of 60,000,000 nodes per cube was tried and changed nothing (identical solutions and score), so the 30,000,000-node version is the entry. If the budget ever ran out before any solution was found, the entry would fall back to the baseline's first-solution answer, so every cube is still answered.

## Layout

- `main.ts` — the entry: reads each cube, runs the improving search, writes the solution. Written for this bounty.
- `cube.mjs` — the cubie model and face turns (kit baseline, MIT, derived from cubejs 1.3.2).
- `twophase.mjs` — the two-phase coordinates, move/pruning tables and search (kit baseline, MIT, derived from cubejs 1.3.2).
- `NOTICE` — attribution for the baseline code.
