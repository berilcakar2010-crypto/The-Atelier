/**
 * Prints the Gravitational Physics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * gravitational_physics_check.py.
 * Run with: npx vite-node docs/verification/dump_grp_notes.ts
 */
import { GRP_NOTES } from '../../src/data/seed/notes/grpAll';
import { GRP_BENCHES_1 } from '../../src/bench/specs/grp1';
import { GRP_BENCHES_2 } from '../../src/bench/specs/grp2';
import { bpRun, hawkRun, HAWK_K, mfRun } from '../../src/practicals/experiments/grp';

const benches = [...GRP_BENCHES_1, ...GRP_BENCHES_2].map((b) => ({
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
  mf: [0.05, 0.1, 0.2, 0.4].map((a) => ({ a, ...mfRun(a) })),
  bp: [5, 10, 20, 40].map((t) => ({ t, ...bpRun(t) })),
  hawk: [0.1, 1, 1.73, 10].map((m) => ({ m, ...hawkRun(m) })),
  hawkK: HAWK_K,
};

process.stdout.write(JSON.stringify({ notes: GRP_NOTES, benches, practicals }));
