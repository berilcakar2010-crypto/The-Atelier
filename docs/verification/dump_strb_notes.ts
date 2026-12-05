/**
 * Prints the Structural Biology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick and
 * order lists), and the practical models’ outputs as JSON, for
 * structural_biology_check.py.
 * Run with: npx vite-node docs/verification/dump_strb_notes.ts
 */
import { STRB_NOTES } from '../../src/data/seed/notes/strbAll';
import { STRB_BENCHES_1 } from '../../src/bench/specs/strb1';
import { STRB_BENCHES_2 } from '../../src/bench/specs/strb2';
import { phaseRun, averageRun, modelRun, PH, AV, HM } from '../../src/practicals/experiments/strb';

const benches = [...STRB_BENCHES_1, ...STRB_BENCHES_2].map((b) => ({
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
  phase: [15, 30, 45, 60].map((s) => {
    const g = phaseRun(s);
    return { sigmaDeg: s, rhoA: g.rhoA, rhoB: g.rhoB, rhoH: g.rhoH, rhoE: g.rhoE, hybridWithA: g.hybridWithA, hybridWithB: g.hybridWithB, noisyWithA: g.noisyWithA };
  }),
  average: [100, 400, 1600, 3200].map((n) => {
    const g = averageRun(n);
    return { n, corr: g.corr, snr: g.snr, snrTheory: g.snrTheory, signalSd: g.signalSd };
  }),
  model: [20, 40, 60, 80].map((p) => {
    const g = modelRun(p);
    return { identityPct: p, target: g.target, sigma: g.sigma, rmsd: g.rmsd, within: g.within };
  }),
  PH, AV, HM,
};

process.stdout.write(JSON.stringify({ notes: STRB_NOTES, benches, practicals }));
