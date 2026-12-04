/**
 * Prints the Stochastic Processes note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * stochastic_processes_check.py.
 * Run with: npx vite-node docs/verification/dump_sp_notes.ts
 */
import { SP_NOTES } from '../../src/data/seed/notes/spAll';
import { SP_BENCHES_1 } from '../../src/bench/specs/sp1';
import { SP_BENCHES_2 } from '../../src/bench/specs/sp2';
import { brownianMaxima, edgeRuinSim, queueSim } from '../../src/practicals/experiments/sp';

const benches = [...SP_BENCHES_1, ...SP_BENCHES_2].map((b) => ({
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
  ruin: [2, 4, 6, 8].map((i) => ({ i, ...edgeRuinSim(i) })),
  queue: [1.25, 1.5, 2, 3].map((mu) => ({ mu, ...queueSim(mu) })),
  maxima: brownianMaxima(),
};

process.stdout.write(JSON.stringify({ notes: SP_NOTES, benches, practicals }));
