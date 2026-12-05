/**
 * Prints the Developmental Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models’ outputs as JSON, for
 * developmental_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_dev_notes.ts
 */
import { DEV_NOTES } from '../../src/data/seed/notes/devAll';
import { DEV_BENCHES_1 } from '../../src/bench/specs/dev1';
import { DEV_BENCHES_2 } from '../../src/bench/specs/dev2';
import { clockRun, drifttRun, gradientRun, CW, MG, SD } from '../../src/practicals/experiments/dev';

const benches = [...DEV_BENCHES_1, ...DEV_BENCHES_2].map((b) => ({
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
  gradient: [1, 5, 10, 20].map((D) => ({ D, ...gradientRun(D) })),
  clock: [30, 60, 90, 150].map((T) => ({ T, ...clockRun(T) })),
  drift: [4, 8, 16, 32].map((N) => ({ N, ...drifttRun(N) })),
  MG, CW, SD,
};

process.stdout.write(JSON.stringify({ notes: DEV_NOTES, benches, practicals }));
