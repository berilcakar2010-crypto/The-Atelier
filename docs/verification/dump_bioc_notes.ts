/**
 * Prints the Biochemistry note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models’ outputs as JSON, for
 * biochemistry_check.py.
 * Run with: npx vite-node docs/verification/dump_bioc_notes.ts
 */
import { BIOC_NOTES } from '../../src/data/seed/notes/biocAll';
import { BIOC_BENCHES_1 } from '../../src/bench/specs/bioc1';
import { BIOC_BENCHES_2 } from '../../src/bench/specs/bioc2';
import { KIN, KM_APP, PATH, PROTONS, YIELD, kinRun, pathRun, yieldRun } from '../../src/practicals/experiments/bioc';

const benches = [...BIOC_BENCHES_1, ...BIOC_BENCHES_2].map((b) => ({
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
  kin: [50, 100, 300, 1000].map((s) => kinRun(s)),
  yield: [2.7, 3, 3.33, 4].map((h) => yieldRun(h)),
  path: [0.2, 0.5, 1, 4].map((e) => pathRun(e)),
  KIN, KM_APP, YIELD, PROTONS, PATH,
};

process.stdout.write(JSON.stringify({ notes: BIOC_NOTES, benches, practicals }));
