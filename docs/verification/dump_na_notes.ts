/**
 * Prints the Numerical Analysis note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * numerical_analysis_check.py.
 * Run with: npx vite-node docs/verification/dump_na_notes.ts
 */
import { NA_NOTES } from '../../src/data/seed/notes/naAll';
import { NA_BENCHES_1 } from '../../src/bench/specs/na1';
import { NA_BENCHES_2 } from '../../src/bench/specs/na2';
import { rootRace, rungeError, stiffEuler, stiffExact } from '../../src/practicals/experiments/na';

const benches = [...NA_BENCHES_1, ...NA_BENCHES_2].map((b) => ({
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
  race: [2, 4, 8, 12].map((d) => ({ d, ...rootRace(d) })),
  runge: [4, 8, 12, 16].map((n) => ({ n, eq: rungeError(n, 'equi'), cheb: rungeError(n, 'cheb') })),
  stiff: [0.01, 0.025, 0.04, 0.05].map((h) => ({ h, ...stiffEuler(h) })),
  stiffExact1: stiffExact(1),
};

process.stdout.write(JSON.stringify({ notes: NA_NOTES, benches, practicals }));
