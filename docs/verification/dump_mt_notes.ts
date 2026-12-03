/**
 * Prints the Measure Theory note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * measure_theory_check.py.
 * Run with: npx vite-node docs/verification/dump_mt_notes.ts
 */
import { MT_NOTES } from '../../src/data/seed/notes/mtAll';
import { MT_BENCHES_1 } from '../../src/bench/specs/mt1';
import { MT_BENCHES_2 } from '../../src/bench/specs/mt2';
import { absDouble, cantorIntervals, cantorLength, spike, spikeIntegral } from '../../src/practicals/experiments/mt';

const benches = [...MT_BENCHES_1, ...MT_BENCHES_2].map((b) => ({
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
  cantor: [1, 2, 4, 8].map((n) => ({ n, count: cantorIntervals(n).length, length: cantorLength(n), intervals: n <= 4 ? cantorIntervals(n) : [] })),
  spike: [1, 4, 16, 64].map((n) => ({ n, integral: spikeIntegral(n), half: spike(n, 0.5) })),
  fubini: [0.1, 0.01, 0.001, 0.0001].map((e) => ({ e, abs: absDouble(e) })),
};

process.stdout.write(JSON.stringify({ notes: MT_NOTES, benches, practicals }));
