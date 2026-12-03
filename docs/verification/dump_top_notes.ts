/**
 * Prints the Topology note specs, the slider values of every lab-game tune
 * round on its own grid, and the practical models' outputs as JSON, for
 * topology_check.py.
 * Run with: npx vite-node docs/verification/dump_top_notes.ts
 */
import { TOP_NOTES } from '../../src/data/seed/notes/topAll';
import { TOP_BENCHES_1 } from '../../src/bench/specs/top1';
import { TOP_BENCHES_2 } from '../../src/bench/specs/top2';
import { blockError, cantorRun, CODEWORDS, enumerateTopologies, hammingRun } from '../../src/practicals/experiments/top';

const benches = [...TOP_BENCHES_1, ...TOP_BENCHES_2].map((b) => ({
  id: b.id,
  tunes: b.rounds.flatMap((r, i) => {
    if (r.kind !== 'tune') return [];
    const c = r.control;
    const grid: [number, number][] = [];
    for (let v = c.min; v <= c.max + c.step / 2; v += c.step) grid.push([v, r.value(v)]);
    return [{ round: i, target: r.target, tol: r.tolerance, start: c.start, startValue: r.value(c.start), grid }];
  }),
}));

const practicals = {
  topologies: [1, 2, 3, 4].map((n) => ({ n, ...enumerateTopologies(n) })),
  cantor: [2, 4, 6, 8].map((k) => ({ k, ...cantorRun(k, 1) })),
  codewords: CODEWORDS,
  hamming: [0.01, 0.05, 0.1, 0.2].map((p) => ({ p, exact: blockError(p), share: hammingRun(p, 1).share })),
};

process.stdout.write(JSON.stringify({ notes: TOP_NOTES, benches, practicals }));
