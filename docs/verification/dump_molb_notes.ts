/**
 * Prints the Molecular Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * molecular_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_molb_notes.ts
 */
import { MOLB_NOTES } from '../../src/data/seed/notes/molbAll';
import { MOLB_BENCHES_1 } from '../../src/bench/specs/molb1';
import { MOLB_BENCHES_2 } from '../../src/bench/specs/molb2';
import { burstRun, qpcrRun, shotgunRun, QP, TB, SG } from '../../src/practicals/experiments/molb';

const benches = [...MOLB_BENCHES_1, ...MOLB_BENCHES_2].map((b) => ({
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
  qpcr: [0.8, 0.9, 0.95, 1].map((e) => ({ e, ...qpcrRun(e) })),
  burst: [0.05, 0.1, 0.3, 1].map((kon) => ({ kon, ...burstRun(kon) })),
  shotgun: [1, 2, 4, 8].map((c) => ({ c, ...shotgunRun(c) })),
  QP, TB, SG,
};

process.stdout.write(JSON.stringify({ notes: MOLB_NOTES, benches, practicals }));
