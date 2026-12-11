/**
 * Prints the Ecology note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models’ outputs as JSON, for ecology_check.py.
 * Run with: npx vite-node docs/verification/dump_eco_notes.ts
 */
import { ECO_NOTES } from '../../src/data/seed/notes/ecoAll';
import { ECO_BENCHES_1 } from '../../src/bench/specs/eco1';
import { ECO_BENCHES_2 } from '../../src/bench/specs/eco2';
import { markRecapture, cycleRun, speciesArea, MR, PP, SA } from '../../src/practicals/experiments/eco';

const benches = [...ECO_BENCHES_1, ...ECO_BENCHES_2].map((b) => ({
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
  recapture: [10, 25, 50, 100].map((m) => {
    const g = markRecapture(m);
    return { marked: g.marked, medErrPct: g.medErrPct, cv: g.cv, biasPct: g.biasPct, zeroPct: g.zeroPct, expectedK: g.expectedK, mean: g.mean };
  }),
  cycle: [0.25, 0.5, 1, 2].map((r) => {
    const g = cycleRun(r);
    return { rate: g.rate, period: g.period, theory: g.theory, ratio: g.ratio, cycles: g.cycles, nStar: g.nStar, pStar: g.pStar };
  }),
  area: [0.02, 0.05, 0.15, 0.4].map((sp) => {
    const g = speciesArea(sp);
    return { spread: g.spread, z: g.z, c: g.c, total: g.total, counts: g.counts.map((x) => ({ a: x.a, s: x.s, n: x.n })) };
  }),
  MR, PP, SA,
};

process.stdout.write(JSON.stringify({ notes: ECO_NOTES, benches, practicals }));
