/**
 * Prints the Thermodynamics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * thermodynamics_check.py.
 * Run with: npx vite-node docs/verification/dump_thermo_notes.ts
 */
import { THERMO_NOTES } from '../../src/data/seed/notes/thermoAll';
import { THERMO_BENCHES_1 } from '../../src/bench/specs/thermo1';
import { THERMO_BENCHES_2 } from '../../src/bench/specs/thermo2';
import { carnotCycle, ladder, vapourFit } from '../../src/practicals/experiments/thermo';

const benches = [...THERMO_BENCHES_1, ...THERMO_BENCHES_2].map((b) => ({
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
  ladder: [1, 2, 5, 20].map((n) => ({ n, ...ladder(n) })),
  carnot: [400, 500, 600, 800].map((t) => ({ t, ...carnotCycle(t) })),
  vapour: [0, 0.01, 0.03, 0.05].map((s) => {
    const f = vapourFit(s);
    return { s, L: f.L, seL: f.seL, slope: f.slope, P: f.pts.map((p) => p.P) };
  }),
};

process.stdout.write(JSON.stringify({ notes: THERMO_NOTES, benches, practicals }));
