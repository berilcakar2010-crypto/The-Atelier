/**
 * Prints the Discrete Mathematics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * discrete_mathematics_check.py.
 * Run with: npx vite-node docs/verification/dump_dm_notes.ts
 */
import { DM_NOTES } from '../../src/data/seed/notes/dmAll';
import { DM_BENCHES_1 } from '../../src/bench/specs/dm1';
import { DM_BENCHES_2 } from '../../src/bench/specs/dm2';
import { countDerangements, countNo11, countSpanningTrees, no11Ratio } from '../../src/practicals/experiments/dm';

const benches = [...DM_BENCHES_1, ...DM_BENCHES_2].map((b) => ({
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
  derangements: [3, 4, 6, 8].map((n) => ({ n, count: countDerangements(n) })),
  strings: [4, 8, 12, 16].map((n) => ({ n, count: countNo11(n), prev: countNo11(n - 1), ratio: no11Ratio(n) })),
  trees: [3, 4, 5, 6].map((n) => ({ n, ...countSpanningTrees(n) })),
};

process.stdout.write(JSON.stringify({ notes: DM_NOTES, benches, practicals }));
