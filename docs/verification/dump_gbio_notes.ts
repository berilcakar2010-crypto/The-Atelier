/**
 * Prints the General Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * general_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_gbio_notes.ts
 */
import { GBIO_NOTES } from '../../src/data/seed/notes/gbioAll';
import { GBIO_BENCHES_1 } from '../../src/bench/specs/gbio1';
import { GBIO_BENCHES_2 } from '../../src/bench/specs/gbio2';
import { driftRun, logisticRun, mmRun, WF, MM, LOG } from '../../src/practicals/experiments/gbio';

const benches = [...GBIO_BENCHES_1, ...GBIO_BENCHES_2].map((b) => ({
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
  drift: [10, 25, 50, 100].map((n) => ({ n, ...driftRun(n) })),
  mm: [0.5, 1, 2, 4].map((km0) => ({ km0, ...mmRun(km0) })),
  logistic: [0.2, 0.5, 1, 2].map((rate) => ({ rate, ...logisticRun(rate) })),
  WF, MM, LOG,
};

process.stdout.write(JSON.stringify({ notes: GBIO_NOTES, benches, practicals }));
