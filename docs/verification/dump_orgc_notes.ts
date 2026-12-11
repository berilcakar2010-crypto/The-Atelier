/**
 * Prints the Organic Chemistry note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * organic_chemistry_check.py.
 * Run with: npx vite-node docs/verification/dump_orgc_notes.ts
 */
import { ORGC_NOTES } from '../../src/data/seed/notes/orgcAll';
import { ORGC_BENCHES_1 } from '../../src/bench/specs/orgc1';
import { ORGC_BENCHES_2 } from '../../src/bench/specs/orgc2';
import { titrationFit, orderRun, abRun, exactPh, TI, SB, AB } from '../../src/practicals/experiments/orgc';

const benches = [...ORGC_BENCHES_1, ...ORGC_BENCHES_2].map((b) => ({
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
  titration: [0.2, 0.1, 0.05, 0.02].map((s) => {
    const g = titrationFit(s);
    return { sigma: g.sigma, rms: g.rms, mean: g.mean, theory: g.theory, noiseFreeBias: g.noiseFreeBias, points: g.points, exact: g.exact };
  }),
  order: [0.0005, 0.002, 0.01, 0.05].map((k) => {
    const g = orderRun(k);
    return { k2: g.k2, order: g.order, exactLocal: g.exactLocal, f2: g.f2, invPct: g.invPct, halfNu: g.halfNu, rLo: g.rLo, rHi: g.rHi };
  }),
  ab: [60, 100, 300, 600].map((f) => {
    const g = abRun(f);
    return { fieldMhz: g.fieldMhz, dNu: g.dNu, c: g.c, naive: g.naive, errPct: g.errPct, abEst: g.abEst, abErrPct: g.abErrPct, ratio: g.ratio, found: g.found, jMeasured: g.jMeasured, peaks: g.peaks.map((p) => p.x) };
  }),
  phHalf: exactPh(0.5),
  TI, SB, AB,
};

process.stdout.write(JSON.stringify({ notes: ORGC_NOTES, benches, practicals }));
