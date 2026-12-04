/**
 * Prints the Quantum Field Theory note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * quantum_field_theory_check.py.
 * Run with: npx vite-node docs/verification/dump_qft_notes.ts
 */
import { QFT_NOTES } from '../../src/data/seed/notes/qftAll';
import { QFT_BENCHES_1 } from '../../src/bench/specs/qft1';
import { QFT_BENCHES_2 } from '../../src/bench/specs/qft2';
import { casimirSum, kgPacket, z0Coefficients, z0Run } from '../../src/practicals/experiments/qft';

const benches = [...QFT_BENCHES_1, ...QFT_BENCHES_2].map((b) => ({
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
  kg: [0, 0.25, 0.5, 1].map((m) => {
    const { snaps: _s, ...rest } = kgPacket(m);
    return { m, ...rest };
  }),
  casimir: [5, 10, 20, 40].map((L) => ({ L, ...casimirSum(L) })),
  z0coef: z0Coefficients(),
  z0: [0.1, 0.2, 0.3, 0.5].map((lam) => ({ lam, ...z0Run(lam) })),
};

process.stdout.write(JSON.stringify({ notes: QFT_NOTES, benches, practicals }));
