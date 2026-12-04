/**
 * Prints the Mathematical Modeling note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * mathematical_modeling_check.py.
 * Run with: npx vite-node docs/verification/dump_mod_notes.ts
 */
import { MOD_NOTES } from '../../src/data/seed/notes/modAll';
import { MOD_BENCHES_1 } from '../../src/bench/specs/mod1';
import { MOD_BENCHES_2 } from '../../src/bench/specs/mod2';
import { birthDeath, logisticOrbit, walkSpread } from '../../src/practicals/experiments/mod';

const benches = [...MOD_BENCHES_1, ...MOD_BENCHES_2].map((b) => ({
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
  map: [2.8, 3.2, 3.5, 3.9].map((r) => ({ r, ...logisticOrbit(r) })),
  walk: [16, 64, 256, 1024].map((n) => ({ n, ...walkSpread(n) })),
  bd: [0.2, 0.4, 0.6, 0.8].map((mu) => ({ mu, ...birthDeath(mu) })),
};

process.stdout.write(JSON.stringify({ notes: MOD_NOTES, benches, practicals }));
