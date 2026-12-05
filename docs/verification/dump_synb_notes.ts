/**
 * Prints the Synthetic Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * synthetic_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_synb_notes.ts
 */
import { SYNB_NOTES } from '../../src/data/seed/notes/synbAll';
import { SYNB_BENCHES_1 } from '../../src/bench/specs/synb1';
import { SYNB_BENCHES_2 } from '../../src/bench/specs/synb2';
import { toggleScan, burstPopulation, controlRun, TG, BU, FC } from '../../src/practicals/experiments/synb';

const benches = [...SYNB_BENCHES_1, ...SYNB_BENCHES_2].map((b) => ({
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
  toggle: [1.5, 2.5, 5, 30].map((a) => {
    const g = toggleScan(a);
    return { a, fracHigh: g.fracHigh, lowU: g.lowU, highU: g.highU, gap: g.gap, sym: g.sym, bistable: g.bistable };
  }),
  burst: [5, 20, 50, 100].map((b) => {
    const g = burstPopulation(b);
    return { b, mean: g.mean, variance: g.variance, fano: g.fano, cv: g.cv, fanoTheory: g.fanoTheory, meanTheory: g.meanTheory, zero: g.zero, max: g.max };
  }),
  control: [3, 5, 8, 12].map((n) => {
    const g = controlRun(n);
    return { n, act: g.act, flux: g.flux, measured: g.measured, predicted: g.predicted, sum: g.sum, maxControl: g.maxControl, worst: g.worst };
  }),
  TG, BU, FC,
};

process.stdout.write(JSON.stringify({ notes: SYNB_NOTES, benches, practicals }));
