/**
 * Prints the Plasma Physics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * plasma_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_pla_notes.ts
 */
import { PLA_NOTES } from '../../src/data/seed/notes/plaAll';
import { PLA_BENCHES_1 } from '../../src/bench/specs/pla1';
import { PLA_BENCHES_2 } from '../../src/bench/specs/pla2';
import { gradBDrift, mirrorRun, picRun } from '../../src/practicals/experiments/pla';

const benches = [...PLA_BENCHES_1, ...PLA_BENCHES_2].map((b) => ({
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

const strip = <T extends { path?: unknown; trace?: unknown }>(o: T) => {
  const { path: _p, trace: _t, ...rest } = o;
  return rest;
};

const practicals = {
  gradb: [5, 10, 20, 40].map((L) => ({ L, ...strip(gradBDrift(L)) })),
  mirror: [2, 4, 8, 16].map((R) => ({ R, ...mirrorRun(R) })),
  pic: [0.25, 1, 2.25, 4].map((n0) => ({ n0, ...strip(picRun(n0)) })),
};

process.stdout.write(JSON.stringify({ notes: PLA_NOTES, benches, practicals }));
