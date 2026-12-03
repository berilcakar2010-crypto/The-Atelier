/**
 * Prints the Foundations of Mathematics note specs, the slider values of
 * every lab-game tune round on its own grid, and the practical models'
 * outputs as JSON, for foundations_of_mathematics_check.py.
 * Run with: npx vite-node docs/verification/dump_fm_notes.ts
 */
import { FM_NOTES } from '../../src/data/seed/notes/fmAll';
import { FM_BENCHES_1 } from '../../src/bench/specs/fm1';
import { FM_BENCHES_2 } from '../../src/bench/specs/fm2';
import { compound, euclidLead, euclidRun, euclidSteps, pntDensity, primeCount, scaledGap } from '../../src/practicals/experiments/fm';

const benches = [...FM_BENCHES_1, ...FM_BENCHES_2].map((b) => ({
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
  primes: [100, 1000, 10000, 100000].map((N) => ({ N, count: primeCount(N), density: pntDensity(N) })),
  euclid: [10, 100, 1000, 10000, 100000].map((N) => ({ N, lead: euclidLead(N), mean: euclidRun(N, 1).mean })),
  euclidPairs: [[252, 198], [21, 13], [1071, 462], [89, 55]].map(([a, b]) => ({ a, b, steps: euclidSteps(a, b) })),
  compound: [1, 12, 365, 100000].map((n) => ({ n, value: compound(n), gap: scaledGap(n) })),
};

process.stdout.write(JSON.stringify({ notes: FM_NOTES, benches, practicals }));
