/**
 * Prints the Genetics & Genomics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models’ outputs as JSON, for
 * genetics_genomics_check.py.
 * Run with: npx vite-node docs/verification/dump_ggen_notes.ts
 */
import { GGEN_NOTES } from '../../src/data/seed/notes/ggenAll';
import { GGEN_BENCHES_1 } from '../../src/bench/specs/ggen1';
import { GGEN_BENCHES_2 } from '../../src/bench/specs/ggen2';
import { driveRun, linkageRun, truncationRun, LK, TS, GD } from '../../src/practicals/experiments/ggen';

const benches = [...GGEN_BENCHES_1, ...GGEN_BENCHES_2].map((b) => ({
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
  linkage: [0.5, 0.45, 0.4, 0.3].map((r) => ({ r, ...linkageRun(r) })),
  trunc: [0.2, 0.4, 0.6, 0.8].map((h2) => ({ h2, ...truncationRun(h2) })),
  drive: [0, 0.5, 0.8, 0.95].map((e) => ({ e, ...driveRun(e) })),
  LK, TS, GD,
};

process.stdout.write(JSON.stringify({ notes: GGEN_NOTES, benches, practicals }));
