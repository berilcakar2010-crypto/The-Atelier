/**
 * Prints the Quantum Information note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * quantum_information_check.py.
 * Run with: npx vite-node docs/verification/dump_qin_notes.ts
 */
import { QIN_NOTES } from '../../src/data/seed/notes/qinAll';
import { QIN_BENCHES_1 } from '../../src/bench/specs/qin1';
import { QIN_BENCHES_2 } from '../../src/bench/specs/qin2';
import { bb84Run, chshRun, groverRun } from '../../src/practicals/experiments/qin';

const benches = [...QIN_BENCHES_1, ...QIN_BENCHES_2].map((b) => ({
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
  chsh: [15, 30, 45, 60].map((d) => ({ d, ...chshRun(d) })),
  grover: [4, 6, 8, 10].map((n) => ({ n, ...groverRun(n) })),
  bb84: [0, 0.25, 0.5, 1].map((f) => ({ f, ...bb84Run(f) })),
};

process.stdout.write(JSON.stringify({ notes: QIN_NOTES, benches, practicals }));
