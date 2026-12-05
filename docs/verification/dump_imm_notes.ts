/**
 * Prints the Immunology note specs, the lab-game rounds (slider values of
 * every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models’ outputs as JSON, for
 * immunology_check.py.
 * Run with: npx vite-node docs/verification/dump_imm_notes.ts
 */
import { IMM_NOTES } from '../../src/data/seed/notes/immAll';
import { IMM_BENCHES_1 } from '../../src/bench/specs/imm1';
import { IMM_BENCHES_2 } from '../../src/bench/specs/imm2';
import { elisaRun, repertoireRun, trialRun, EL, RP, VT } from '../../src/practicals/experiments/imm';

const benches = [...IMM_BENCHES_1, ...IMM_BENCHES_2].map((b) => ({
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
  elisa: [0.1, 1, 10, 100].map((kd) => {
    const g = elisaRun(kd);
    return { kd, conc: g.conc, reads: g.reads, bMean: g.bMean, bSd: g.bSd, lodAbs: g.lodAbs, lodConc: g.lodConc, fitKd: g.fitKd, err: g.err };
  }),
  repertoire: [20000, 50000, 100000, 200000].map((n) => {
    const g = repertoireRun(n);
    return { n, distinct: g.distinct, singles: g.singles, maxCount: g.maxCount, expDistinct: g.expDistinct, expSingles: g.expSingles, coverage: g.coverage };
  }),
  trial: [0, 0.3, 0.6, 0.9].map((ve) => {
    const g = trialRun(ve);
    return { ve, mean: g.mean, sd: g.sd, bias: g.bias, power: g.power, zeroCase: g.zeroCase };
  }),
  EL, RP, VT,
};

process.stdout.write(JSON.stringify({ notes: IMM_NOTES, benches, practicals }));
