/**
 * Prints the Inorganic Chemistry note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * inorganic_chemistry_check.py.
 * Run with: npx vite-node docs/verification/dump_inor_notes.ts
 */
import { INOR_NOTES } from '../../src/data/seed/notes/inorAll';
import { INOR_BENCHES_1 } from '../../src/bench/specs/inor1';
import { INOR_BENCHES_2 } from '../../src/bench/specs/inor2';
import { C_TRUE, MAD, MAG, MIX, madRun, magRun, mixRun } from '../../src/practicals/experiments/inor';

const benches = [...INOR_BENCHES_1, ...INOR_BENCHES_2].map((b) => ({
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
  mix: [0, 4, 8, 16].map((d) => {
    const g = mixRun(d);
    return { gap: g.gap, lo: g.lo, hi: g.hi, stab: g.stab, destab: g.destab, pctA: g.pctA, pctB: g.pctB };
  }),
  mag: [0, 200, 600, 1200].map((t) => {
    const g = magRun(t);
    return { tipPpm: g.tipPpm, mu300: g.mu300, n300: g.n300, errN300: g.errN300, nCurie: g.nCurie, nCurieRms: g.nCurieRms, slopeBias: g.slopeBias };
  }),
  mad: [1, 2, 3, 5].map((n) => {
    const g = madRun(n);
    return { n: g.n, points: g.points, direct: g.direct, directErr: g.directErr, directSigned: g.directSigned, evjen: g.evjen, evjenErr: g.evjenErr };
  }),
  MIX, MAG, MAD, C_TRUE,
};

process.stdout.write(JSON.stringify({ notes: INOR_NOTES, benches, practicals }));
