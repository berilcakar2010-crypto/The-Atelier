/**
 * Prints the Analytical Chemistry note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * analytical_chemistry_check.py.
 * Run with: npx vite-node docs/verification/dump_anch_notes.ts
 */
import { ANCH_NOTES } from '../../src/data/seed/notes/anchAll';
import { ANCH_BENCHES_1 } from '../../src/bench/specs/anch1';
import { ANCH_BENCHES_2 } from '../../src/bench/specs/anch2';
import { CAL, LOD, RES, lodRun, matrixRun, overlapRun } from '../../src/practicals/experiments/anch';

const benches = [...ANCH_BENCHES_1, ...ANCH_BENCHES_2].map((b) => ({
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
  matrix: [0, 10, 25, 40].map((s) => {
    const g = matrixRun(s);
    return { supPct: g.supPct, extBias: g.extBias, saBias: g.saBias, extRms: g.extRms, saRms: g.saRms, extMean: g.extMean, saMean: g.saMean };
  }),
  lod: [2, 3, 5, 10].map((k) => {
    const g = lodRun(k);
    return { k: g.k, falsePos: g.falsePos, falseNegAtLimit: g.falseNegAtLimit, falseNegAtTwice: g.falseNegAtTwice, limit: g.limit };
  }),
  overlap: [0.6, 1.0, 1.5, 2.0].map((x) => {
    const g = overlapRun(x);
    return { res: g.res, dt: g.dt, valley: g.valley, area: g.area, errPct: g.errPct, valleyHeight: g.valleyHeight };
  }),
  CAL, LOD, RES,
};

process.stdout.write(JSON.stringify({ notes: ANCH_NOTES, benches, practicals }));
