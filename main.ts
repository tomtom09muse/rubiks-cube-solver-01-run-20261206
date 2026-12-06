// Rubik's cube solver: Herbert Kociemba's two-phase algorithm (the kit's MIT
// baseline solver, cube.mjs + twophase.mjs) driven to keep searching for shorter
// solutions instead of stopping at the first one.
//
// The house baseline answers with the first solution of at most 22 moves. This
// entry runs the same search with `first` off and a fixed node budget, so it
// keeps every shorter solution it finds and answers with the shortest one the
// budget reached. The search counts nodes, never the clock, so two runs write
// the same bytes. If the budget runs out before any solution is found (not
// expected: the first solution appears within a few thousand nodes), it falls
// back to the baseline's first-solution answer so every cube is still answered.
//
// Local run on the practice set:
//   mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

/** Search nodes spent improving one cube (the first solution is found far earlier). */
const NODES_PER_CUBE = 30_000_000;
/** The longest solution the search may return (God's number is 20 in the half-turn metric). */
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES_PER_CUBE });
  if (moves === null) {
    ({ moves } = solve(cube, { maxLength: MAX_LENGTH, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
