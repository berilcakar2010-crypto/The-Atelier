/**
 * Prints the Biophysics note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match and order lists),
 * and the practical models’ outputs as JSON, for biophysics_check.py.
 * Run with: npx vite-node docs/verification/dump_bphy_notes.ts
 */
import { BPHY_NOTES } from '../../src/data/seed/notes/bphyAll';
import { BPHY_BENCHES_1 } from '../../src/bench/specs/bphy1';
import { BPHY_BENCHES_2 } from '../../src/bench/specs/bphy2';
import { CHAIN, GC, KT_MV, KT_PN, MOTOR, STALL, chainRun, gcRun, motorRun } from '../../src/practicals/experiments/bphy';

const benches = [...BPHY_BENCHES_1, ...BPHY_BENCHES_2].map((b) => ({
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
    : r.kind === 'order' ? [{ round: i, kind: 'order', steps: r.steps }]
    : []),
}));

const practicals = {
  gc: [10, 25, 50, 100].map((p) => gcRun(p)),
  chain: [50, 70, 85, 95].map((x) => chainRun(x)),
  motor: [0, 1, 2, 2.3].map((f) => motorRun(f)),
  GC, CHAIN, MOTOR, STALL, KT_PN, KT_MV,
};

process.stdout.write(JSON.stringify({ notes: BPHY_NOTES, benches, practicals }));
