/**
 * Prints the Complex Analysis note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * complex_analysis_check.py.
 * Run with: npx vite-node docs/verification/dump_ca_notes.ts
 */
import { CA_NOTES } from '../../src/data/seed/notes/caAll';
import { CA_BENCHES_1 } from '../../src/bench/specs/ca1';
import { CA_BENCHES_2 } from '../../src/bench/specs/ca2';
import { QUARTIC_EXACT, quarticIntegral, trapezoidCauchy, windingDegrees } from '../../src/practicals/experiments/ca';

const benches = [...CA_BENCHES_1, ...CA_BENCHES_2].map((b) => ({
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
  trapezoid: [2, 3, 4, 6].map((n) => ({ n, value: trapezoidCauchy(n) })),
  winding: [0.5, 1, 1.5, 2].map((R) => ({ R, degrees: windingDegrees(R) })),
  quartic: { exact: QUARTIC_EXACT, rows: [1, 2, 5, 20].map((R) => ({ R, integral: quarticIntegral(R) })) },
};

process.stdout.write(JSON.stringify({ notes: CA_NOTES, benches, practicals }));
