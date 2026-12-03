/**
 * Prints the Probability Theory note specs, the slider values of every
 * lab-game tune round on its own grid, and the practical models' outputs as
 * JSON, for probability_theory_check.py.
 * Run with: npx vite-node docs/verification/dump_pt_notes.ts
 */
import { PT_NOTES } from '../../src/data/seed/notes/ptAll';
import { PT_BENCHES_1 } from '../../src/bench/specs/pt1';
import { PT_BENCHES_2 } from '../../src/bench/specs/pt2';
import { birthdayExact, birthdayRun, diceClt, diceExact, diceRun, ruinDuration, ruinExact, ruinRun } from '../../src/practicals/experiments/pt';

const benches = [...PT_BENCHES_1, ...PT_BENCHES_2].map((b) => ({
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
  birthday: [10, 23, 40, 60].map((n) => ({ n, exact: birthdayExact(n), share: birthdayRun(n, 1).share })),
  dice: [1, 2, 10, 30].map((n) => ({ n, exact: diceExact(n), clt: diceClt(n), share: diceRun(n, 1).share })),
  ruin: [0.45, 0.5, 0.55, 0.6].map((p) => ({ p, exact: ruinExact(p), duration: ruinDuration(p), share: ruinRun(p, 1).share, meanSteps: ruinRun(p, 1).meanSteps })),
};

process.stdout.write(JSON.stringify({ notes: PT_NOTES, benches, practicals }));
