/**
 * Prints the Cell Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * cell_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_cbio_notes.ts
 */
import { CBIO_NOTES } from '../../src/data/seed/notes/cbioAll';
import { CBIO_BENCHES_1 } from '../../src/bench/specs/cbio1';
import { CBIO_BENCHES_2 } from '../../src/bench/specs/cbio2';
import { bindRun, stepRun, walkRun, RW, KS, RB } from '../../src/practicals/experiments/cbio';

const benches = [...CBIO_BENCHES_1, ...CBIO_BENCHES_2].map((b) => ({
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
  walk: [0.1, 0.5, 1, 2].map((d) => ({ d, ...walkRun(d) })),
  step: [10, 50, 200, 1000].map((atp) => ({ atp, ...stepRun(atp) })),
  bind: [0.5, 1, 2, 5].map((kd0) => ({ kd0, ...bindRun(kd0) })),
  RW, KS, RB,
};

process.stdout.write(JSON.stringify({ notes: CBIO_NOTES, benches, practicals }));
