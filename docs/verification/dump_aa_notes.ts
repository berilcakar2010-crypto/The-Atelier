/**
 * Prints the Abstract Algebra note specs, the slider values of
 * every lab-game tune round on its own grid, and the practical models'
 * outputs as JSON, for abstract_algebra_check.py.
 * Run with: npx vite-node docs/verification/dump_aa_notes.ts
 */
import { AA_NOTES } from '../../src/data/seed/notes/aaAll';
import { AA_BENCHES_1 } from '../../src/bench/specs/aa1';
import { AA_BENCHES_2 } from '../../src/bench/specs/aa2';
import { burnside, classCount, commuteExact, commuteRun, GROUPS, necklaceOrbits, primitiveRun, primitiveShare } from '../../src/practicals/experiments/aa';

const benches = [...AA_BENCHES_1, ...AA_BENCHES_2].map((b) => ({
  id: b.id,
  tunes: b.rounds.flatMap((r, i) => {
    if (r.kind !== 'tune') return [];
    const c = r.control;
    const grid: [number, number][] = [];
    for (let v = c.min; v <= c.max + c.step / 2; v += c.step) grid.push([v, r.value(v)]);
    return [{ round: i, target: r.target, tol: r.tolerance, start: c.start, startValue: r.value(c.start), grid }];
  }),
}));

const practicals = {
  necklaces: [4, 6, 8, 10].map((n) => ({ n, orbits: necklaceOrbits(n), burnside: burnside(n) })),
  primitive: [11, 101, 1009, 10007].map((p) => ({ p, exact: primitiveShare(p), share: primitiveRun(p, 1).share })),
  commuting: [1, 2, 3, 4].map((c) => ({ c, order: GROUPS[c].elements.length, classes: classCount(GROUPS[c].elements), exact: commuteExact(c), share: commuteRun(c, 1).share })),
};

process.stdout.write(JSON.stringify({ notes: AA_NOTES, benches, practicals }));
