/**
 * Prints the Nuclear & Particle Physics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * nuclear_particle_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_np_notes.ts
 */
import { NP_NOTES } from '../../src/data/seed/notes/npAll';
import { NP_BENCHES_1 } from '../../src/bench/specs/np1';
import { NP_BENCHES_2 } from '../../src/bench/specs/np2';
import { alphaWkb, decayChain, trackFit } from '../../src/practicals/experiments/np';

const benches = [...NP_BENCHES_1, ...NP_BENCHES_2].map((b) => ({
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
  chain: [0.25, 0.5, 2, 4].map((r) => ({ r, ...decayChain(r) })),
  alpha: [4.27, 5, 6, 7].map((q) => ({ q, ...alphaWkb(q) })),
  track: [0.5, 1, 2, 5].map((p) => ({ p, ...trackFit(p) })),
};

process.stdout.write(JSON.stringify({ notes: NP_NOTES, benches, practicals }));
