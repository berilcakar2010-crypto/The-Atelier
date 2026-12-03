/**
 * Prints the Mathematical Statistics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * mathematical_statistics_check.py.
 * Run with: npx vite-node docs/verification/dump_ms_notes.ts
 */
import { MS_NOTES } from '../../src/data/seed/notes/msAll';
import { MS_BENCHES_1 } from '../../src/bench/specs/ms1';
import { MS_BENCHES_2 } from '../../src/bench/specs/ms2';
import { binomPower, coverage, COVER_P, uniformMse } from '../../src/practicals/experiments/ms';

const benches = [...MS_BENCHES_1, ...MS_BENCHES_2].map((b) => ({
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
  coverage: [10, 20, 50, 100].map((n) => ({ n, p: COVER_P, wald: coverage(n, COVER_P, 'wald'), wilson: coverage(n, COVER_P, 'wilson') })),
  uniform: [2, 5, 10, 20].map((n) => ({ n, ...uniformMse(n) })),
  power: [0.5, 0.6, 0.7, 0.8, 0.9].map((p) => ({ p, power: binomPower(p) })),
};

process.stdout.write(JSON.stringify({ notes: MS_NOTES, benches, practicals }));
