/**
 * Prints the Astrophysics note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * astrophysics_check.py.
 * Run with: npx vite-node docs/verification/dump_aph_notes.ts
 */
import { APH_NOTES } from '../../src/data/seed/notes/aphAll';
import { APH_BENCHES_1 } from '../../src/bench/specs/aph1';
import { APH_BENCHES_2 } from '../../src/bench/specs/aph2';
import { jetRun, laneRun, slabRun } from '../../src/practicals/experiments/aph';

const benches = [...APH_BENCHES_1, ...APH_BENCHES_2].map((b) => ({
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
  lane: [1, 1.5, 3, 4].map((n) => ({ n, ...laneRun(n) })),
  slab: [0.5, 1, 2, 5].map((tau) => ({ tau, ...slabRun(tau) })),
  jet: [2, 5, 10, 30].map((th) => ({ th, ...jetRun(th) })),
};

process.stdout.write(JSON.stringify({ notes: APH_NOTES, benches, practicals }));
