/**
 * Prints the General Relativity note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * general_relativity_check.py.
 * Run with: npx vite-node docs/verification/dump_gr_notes.ts
 */
import { GR_NOTES } from '../../src/data/seed/notes/grAll';
import { GR_BENCHES_1 } from '../../src/bench/specs/gr1';
import { GR_BENCHES_2 } from '../../src/bench/specs/gr2';
import { bendRun, chirpRun, precessRun } from '../../src/practicals/experiments/gr';

const benches = [...GR_BENCHES_1, ...GR_BENCHES_2].map((b) => ({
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
  precess: [10, 20, 50, 100].map((p) => ({ p, ...precessRun(p) })),
  bend: [1, 2, 5, 10].map((b) => ({ b, ...bendRun(b) })),
  chirp: [1.2, 5, 15, 28.1].map((m) => ({ m, ...chirpRun(m) })),
};

process.stdout.write(JSON.stringify({ notes: GR_NOTES, benches, practicals }));
