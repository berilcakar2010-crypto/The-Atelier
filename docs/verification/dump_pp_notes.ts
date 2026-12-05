/**
 * Prints the Particle Physics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * particle_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_pp_notes.ts
 */
import { PP_NOTES } from '../../src/data/seed/notes/ppAll';
import { PP_BENCHES_1 } from '../../src/bench/specs/pp1';
import { PP_BENCHES_2 } from '../../src/bench/specs/pp2';
import { muonRun, oscRun, zPeakRun } from '../../src/practicals/experiments/pp';

const benches = [...PP_BENCHES_1, ...PP_BENCHES_2].map((b) => ({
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
  zpeak: [0.5, 1, 2, 4].map((s) => ({ s, ...zPeakRun(s) })),
  osc: [150, 295, 500, 810].map((L) => ({ L, ...oscRun(L) })),
  muon: [100, 400, 1600, 6400].map((N) => ({ N, ...muonRun(N) })),
};

process.stdout.write(JSON.stringify({ notes: PP_NOTES, benches, practicals }));
