/**
 * Prints the Atomic & Molecular Physics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * atomic_molecular_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_amp_notes.ts
 */
import { AMP_NOTES } from '../../src/data/seed/notes/ampAll';
import { AMP_BENCHES_1 } from '../../src/bench/specs/amp1';
import { AMP_BENCHES_2 } from '../../src/bench/specs/amp2';
import { einsteinRates, morseExact, morseFD, rotThermo } from '../../src/practicals/experiments/amp';

const benches = [...AMP_BENCHES_1, ...AMP_BENCHES_2].map((b) => ({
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
  morseExact: morseExact(),
  morse: [50, 100, 200, 400].map((n) => ({ n, ...morseFD(n) })),
  rot: [20, 77, 300, 1000].map((t) => ({ t, ...rotThermo(t) })),
  ein: [300, 1000, 3000, 10000].map((t) => ({ t, ...einsteinRates(t) })),
};

process.stdout.write(JSON.stringify({ notes: AMP_NOTES, benches, practicals }));
