/**
 * Prints the Cosmology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * cosmology_check.py.
 * Run with: npx vite-node docs/verification/dump_cos_notes.ts
 */
import { COS_NOTES } from '../../src/data/seed/notes/cosAll';
import { COS_BENCHES_1 } from '../../src/bench/specs/cos1';
import { COS_BENCHES_2 } from '../../src/bench/specs/cos2';
import { bbnRun, cmbFitRun, friedmannRun } from '../../src/practicals/experiments/cos';

const benches = [...COS_BENCHES_1, ...COS_BENCHES_2].map((b) => ({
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
  friedmann: [0, 0.5, 0.7, 0.9].map((l) => ({ l, ...friedmannRun(l) })),
  bbn: [0.6, 0.7, 0.8, 0.9].map((kT) => ({ kT, ...bbnRun(kT) })),
  cmb: [0.1, 1, 5, 10].map((n) => ({ n, ...cmbFitRun(n) })),
};

process.stdout.write(JSON.stringify({ notes: COS_NOTES, benches, practicals }));
