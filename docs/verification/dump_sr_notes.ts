/**
 * Prints the Special Relativity note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * special_relativity_check.py.
 * Run with: npx vite-node docs/verification/dump_sr_notes.ts
 */
import { SR_NOTES } from '../../src/data/seed/notes/srAll';
import { SR_BENCHES_1 } from '../../src/bench/specs/sr1';
import { SR_BENCHES_2 } from '../../src/bench/specs/sr2';
import { muonSurvival, pionDecays, rocket } from '../../src/practicals/experiments/sr';

const benches = [...SR_BENCHES_1, ...SR_BENCHES_2].map((b) => ({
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
  muon: [0.9, 0.99, 0.995, 0.999].map((b) => ({ b, ...muonSurvival(b) })),
  rocket: [0.5, 1, 2, 4].map((t) => ({ tau: t, ...rocket(t) })),
  pion: [200, 500, 1000, 5000].map((e) => ({ e, ...pionDecays(e) })),
};

process.stdout.write(JSON.stringify({ notes: SR_NOTES, benches, practicals }));
