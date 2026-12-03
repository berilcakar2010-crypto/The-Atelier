/**
 * Prints the Advanced Graph Theory note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models' outputs as JSON, for
 * advanced_graph_theory_check.py.
 * Run with: npx vite-node docs/verification/dump_agt_notes.ts
 */
import { AGT_NOTES } from '../../src/data/seed/notes/agtAll';
import { AGT_BENCHES_1 } from '../../src/bench/specs/agt1';
import { AGT_BENCHES_2 } from '../../src/bench/specs/agt2';
import { bipartiteGraph, cycleData, greedyMatching, largestShare, maximumMatching, zeta } from '../../src/practicals/experiments/agt';

const benches = [...AGT_BENCHES_1, ...AGT_BENCHES_2].map((b) => ({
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
  giant: [0.5, 1.5, 2, 3].map((c) => ({ c, share: largestShare(c), zeta: zeta(c) })),
  matching: [1, 2, 3, 5].map((d) => {
    const adj = bipartiteGraph(d);
    return { d, adj, greedy: greedyMatching(adj), maximum: maximumMatching(adj) };
  }),
  cycles: [6, 8, 12, 16].map((n) => {
    const [mu2, h] = cycleData(n);
    return { n, mu2, h };
  }),
};

process.stdout.write(JSON.stringify({ notes: AGT_NOTES, benches, practicals }));
