/**
 * Prints the Real Analysis note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * real_analysis_check.py.
 * Run with: npx vite-node docs/verification/dump_ra_notes.ts
 */
import { RA_NOTES } from '../../src/data/seed/notes/raAll';
import { RA_BENCHES_1 } from '../../src/bench/specs/ra1';
import { RA_BENCHES_2 } from '../../src/bench/specs/ra2';
import { bernstein, bernsteinError, darboux, GAUSS_INTEGRAL, leibniz } from '../../src/practicals/experiments/ra';

const benches = [...RA_BENCHES_1, ...RA_BENCHES_2].map((b) => ({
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
  gauss: GAUSS_INTEGRAL,
  darboux: [4, 8, 16, 32].map((n) => ({ n, ...darboux(n) })),
  leibniz: [10, 100, 1000, 10000].map((n) => ({ n, sum: leibniz(n) })),
  bernstein: [4, 16, 64, 256].map((n) => ({ n, error: bernsteinError(n), quarter: bernstein((x) => Math.abs(x - 0.5), n, 0.25) })),
};

process.stdout.write(JSON.stringify({ notes: RA_NOTES, benches, practicals }));
