/**
 * Prints the Condensed Matter Physics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * condensed_matter_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_cmp_notes.ts
 */
import { CMP_NOTES } from '../../src/data/seed/notes/cmpAll';
import { CMP_BENCHES_1 } from '../../src/bench/specs/cmp1';
import { CMP_BENCHES_2 } from '../../src/bench/specs/cmp2';
import { drudeDrift, isingRun, onsagerM, ringModes } from '../../src/practicals/experiments/cmp';

const benches = [...CMP_BENCHES_1, ...CMP_BENCHES_2].map((b) => ({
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
  drude: [10, 20, 30, 40].map((tau) => ({ tau, ...drudeDrift(tau) })),
  ring: [1, 2, 3, 5].map((r) => ({ r, ...ringModes(r) })),
  ising: [1.5, 2, 2.5, 3].map((T) => ({ T, ...isingRun(T) })),
  onsager: [1, 1.5, 2, 2.2, 2.26, 2.27, 3].map((T) => [T, onsagerM(T)]),
};

process.stdout.write(JSON.stringify({ notes: CMP_NOTES, benches, practicals }));
