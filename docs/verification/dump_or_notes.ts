/**
 * Prints the Optimization & OR note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * optimization_check.py.
 * Run with: npx vite-node docs/verification/dump_or_notes.ts
 */
import { OR_NOTES } from '../../src/data/seed/notes/orAll';
import { OR_BENCHES_1 } from '../../src/bench/specs/or1';
import { OR_BENCHES_2 } from '../../src/bench/specs/or2';
import { knapInstance, knapSolve, newsvendor, sgdData, sgdMeanExcess } from '../../src/practicals/experiments/or';

const benches = [...OR_BENCHES_1, ...OR_BENCHES_2].map((b) => ({
  id: b.id,
  tunes: b.rounds.flatMap((r, i) => {
    if (r.kind !== 'tune') return [];
    const c = r.control;
    const grid: [number, number][] = [];
    for (let k = 0; c.min + k * c.step <= c.max + c.step / 2; k++) {
      const v = c.min + k * c.step;
      grid.push([v, r.value(v)]);
    }
    return [{ round: i, target: r.target, tol: r.tolerance, start: c.start, startValue: r.value(c.start), grid }];
  }),
  lists: b.rounds.flatMap((r, i) =>
    r.kind === 'sort' ? [{ round: i, kind: 'sort', bins: r.bins, items: r.items }]
    : r.kind === 'match' ? [{ round: i, kind: 'match', pairs: r.pairs }]
    : r.kind === 'pick' ? [{ round: i, kind: 'pick', options: r.options }]
    : r.kind === 'order' ? [{ round: i, kind: 'order', steps: r.steps }]
    : []),
}));

const practicals = {
  knap: [10, 15, 20, 25].map((n) => ({ n, ...knapInstance(n), ...knapSolve(knapInstance(n)) })),
  sgdData: sgdData(),
  sgd: [1, 4, 16, 64].map((b) => ({ b, excess: sgdMeanExcess(b) })),
  news: [8, 6, 4, 2].map((c) => ({ c, ...newsvendor(c) })),
};

process.stdout.write(JSON.stringify({ notes: OR_NOTES, benches, practicals }));
