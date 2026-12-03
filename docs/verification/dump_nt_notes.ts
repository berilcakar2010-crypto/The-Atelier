/**
 * Prints the Number Theory note specs, the slider values of every lab-game
 * tune round on its own grid, and the practical models' outputs as JSON,
 * for number_theory_check.py.
 * Run with: npx vite-node docs/verification/dump_nt_notes.ts
 */
import { NT_NOTES } from '../../src/data/seed/notes/ntAll';
import { NT_BENCHES_1 } from '../../src/bench/specs/nt1';
import { NT_BENCHES_2 } from '../../src/bench/specs/nt2';
import { coprimeExact, coprimeRun, liarFormula, liarRun, liarShare, primeRace, threeShare } from '../../src/practicals/experiments/nt';

const benches = [...NT_BENCHES_1, ...NT_BENCHES_2].map((b) => ({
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
  race: [1000, 10000, 100000, 1000000].map((N) => ({ N, ...primeRace(N), share: threeShare(N) })),
  coprime: [10, 100, 1000, 1000000].map((N) => ({ N, exact: coprimeExact(N), share: coprimeRun(N, 1).share })),
  liars: [91, 341, 561, 1105].map((n) => ({ n, exact: liarShare(n), formula: liarFormula(n), share: liarRun(n, 1).share })),
};

process.stdout.write(JSON.stringify({ notes: NT_NOTES, benches, practicals }));
