/**
 * Prints the Electromagnetism note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * electromagnetism_check.py.
 * Run with: npx vite-node docs/verification/dump_em_notes.ts
 */
import { EM_NOTES } from '../../src/data/seed/notes/emAll';
import { EM_BENCHES_1 } from '../../src/bench/specs/em1';
import { EM_BENCHES_2 } from '../../src/bench/specs/em2';
import { cubeFlux, orbitGain, relaxGrid } from '../../src/practicals/experiments/em';

const benches = [...EM_BENCHES_1, ...EM_BENCHES_2].map((b) => ({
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
  relax: [9, 17, 25, 33].map((n) => ({ n, ...relaxGrid(n) })),
  orbit: [20, 50, 100, 200].map((n) => ({ n, ...orbitGain(n) })),
  flux: [0, 0.25, 0.75, 1.25].map((s) => ({ s, ...cubeFlux(s) })),
};

process.stdout.write(JSON.stringify({ notes: EM_NOTES, benches, practicals }));
