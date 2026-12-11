/**
 * Prints the Physical Chemistry note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * physical_chemistry_check.py.
 * Run with: npx vite-node docs/verification/dump_pchem_notes.ts
 */
import { PCHEM_NOTES } from '../../src/data/seed/notes/pchemAll';
import { PCHEM_BENCHES_1 } from '../../src/bench/specs/pchem1';
import { PCHEM_BENCHES_2 } from '../../src/bench/specs/pchem2';
import { vantHoffFit, heatCapacity, franckCondon, exactLnK, meanEnergy, VH, CV, FC } from '../../src/practicals/experiments/pchem';

const benches = [...PCHEM_BENCHES_1, ...PCHEM_BENCHES_2].map((b) => ({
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
  vantHoff: [10, 25, 50, 100].map((h) => {
    const g = vantHoffFit(h);
    return { half: g.half, rms: g.rms, mean: g.mean, bias: g.bias, theory: g.theory, fitted: g.fitted, ts: g.ts, y0: g.y0 };
  }),
  heatCap: [300, 1000, 2000, 4000].map((t) => {
    const g = heatCapacity(t);
    return { t: g.t, cvOverR: g.cvOverR, vibPart: g.vibPart, ratio: g.ratio, reachedPct: g.reachedPct };
  }),
  franck: [10, 20, 35, 50].map((d) => {
    const g = franckCondon(d);
    return { drPm: g.drPm, s: g.s, peakV: g.peakV, peakFraction: g.peakFraction, ratio10: g.ratio10, factors: g.factors.slice(0, 16) };
  }),
  lnK298: exactLnK(298),
  lnK348: exactLnK(348),
  energy1000: meanEnergy(1000),
  VH, CV, FC,
};

process.stdout.write(JSON.stringify({ notes: PCHEM_NOTES, benches, practicals }));
