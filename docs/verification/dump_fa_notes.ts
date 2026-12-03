/**
 * Prints the Functional Analysis note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * functional_analysis_check.py.
 * Run with: npx vite-node docs/verification/dump_fa_notes.ts
 */
import { FA_NOTES } from '../../src/data/seed/notes/faAll';
import { FA_BENCHES_1 } from '../../src/bench/specs/fa1';
import { FA_BENCHES_2 } from '../../src/bench/specs/fa2';
import { absFitError, minKernelTop, squareCoeff, squareShare } from '../../src/practicals/experiments/fa';

const benches = [...FA_BENCHES_1, ...FA_BENCHES_2].map((b) => ({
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
  projection: [0, 2, 4, 8].map((n) => ({ n, error: absFitError(n) })),
  square: [1, 3, 9, 27].map((n) => ({ n, share: squareShare(n), coeffs: [1, 2, 3, 4, 5].map(squareCoeff) })),
  kernel: [5, 10, 20, 40].map((n) => ({ n, top: minKernelTop(n) })),
};

process.stdout.write(JSON.stringify({ notes: FA_NOTES, benches, practicals }));
