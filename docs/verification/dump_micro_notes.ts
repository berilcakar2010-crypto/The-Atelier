/**
 * Prints the Microbiology note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models’ outputs as JSON, for
 * microbiology_check.py.
 * Run with: npx vite-node docs/verification/dump_micro_notes.ts
 */
import { MICRO_NOTES } from '../../src/data/seed/notes/microAll';
import { MICRO_BENCHES_1 } from '../../src/bench/specs/micro1';
import { MICRO_BENCHES_2 } from '../../src/bench/specs/micro2';
import { dilutionRun, fluctuationRun, oneStepRun, LD, OS, PC } from '../../src/practicals/experiments/micro';

const benches = [...MICRO_BENCHES_1, ...MICRO_BENCHES_2].map((b) => ({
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
  dilution: [1e5, 1e6, 1e7, 1e8].map((d) => {
    const g = dilutionRun(d);
    return { d, lam: g.lam, mean: g.mean, cv: g.cv, cvTheory: g.cvTheory, countable: g.countable };
  }),
  onestep: [50, 100, 200, 400].map((b) => {
    const g = oneStepRun(b);
    return { burst: b, estBurst: g.estBurst, latent: g.latent, final: g.final };
  }),
  fluctuation: [0.25e-9, 0.5e-9, 1e-9, 2e-9].map((mu) => {
    const g = fluctuationRun(mu);
    return { mu, mean: g.mean, varr: g.varr, ratio: g.ratio, zero: g.zero, p0Mu: g.p0Mu, maxCount: g.maxCount };
  }),
  PC, OS, LD,
};

process.stdout.write(JSON.stringify({ notes: MICRO_NOTES, benches, practicals }));
