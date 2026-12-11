/**
 * Prints the Evolutionary Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * evolutionary_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_evo_notes.ts
 */
import { EVO_NOTES } from '../../src/data/seed/notes/evoAll';
import { EVO_BENCHES_1 } from '../../src/bench/specs/evo1';
import { EVO_BENCHES_2 } from '../../src/bench/specs/evo2';
import { driftDecayRun, fixRun, clineRun, DR, FX, CZ } from '../../src/practicals/experiments/evo';

const benches = [...EVO_BENCHES_1, ...EVO_BENCHES_2].map((b) => ({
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
  drift: [10, 25, 50, 100].map((ne) => {
    const g = driftDecayRun(ne);
    return { ne: g.ne, hetPct: g.hetPct, theoryPct: g.theoryPct, fixedPct: g.fixedPct };
  }),
  fixation: [0, 0.01, 0.05, 0.1].map((s) => {
    const g = fixRun(s);
    return { s: g.s, pFixPct: g.pFixPct, theoryPct: g.theoryPct, fixedCount: g.fixedCount, meanGens: g.meanGens };
  }),
  cline: [0.002, 0.008, 0.02, 0.05].map((s) => {
    const g = clineRun(s);
    return { s: g.s, width: g.width, slope: g.slope, sigma: g.sigma, ratio: g.ratio, centre: g.profile[(CZ.demes - 1) / 2] };
  }),
  DR, FX, CZ,
};

process.stdout.write(JSON.stringify({ notes: EVO_NOTES, benches, practicals }));
