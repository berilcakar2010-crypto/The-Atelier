/**
 * Prints the Statistical Mechanics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * statistical_mechanics_check.py.
 * Run with: npx vite-node docs/verification/dump_sm_notes.ts
 */
import { SM_NOTES } from '../../src/data/seed/notes/smAll';
import { SM_BENCHES_1 } from '../../src/bench/specs/sm1';
import { SM_BENCHES_2 } from '../../src/bench/specs/sm2';
import { isingRun, maxwellSample, sharing } from '../../src/practicals/experiments/sm';

const benches = [...SM_BENCHES_1, ...SM_BENCHES_2].map((b) => ({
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
  sharing: [10, 30, 100, 300].map((n) => {
    const s = sharing(n);
    return { n, mean: s.mean, sd: s.sd, rel: s.rel, scaled: s.scaled, peak: s.peak };
  }),
  ising: [1.5, 2.0, 2.5, 3.5].map((t) => {
    const g = isingRun(t);
    return { t, m: g.m, exact: g.exact };
  }),
  maxwell: [100, 300, 600, 1000].map((t) => ({ t, ...maxwellSample(t) })),
};

process.stdout.write(JSON.stringify({ notes: SM_NOTES, benches, practicals }));
