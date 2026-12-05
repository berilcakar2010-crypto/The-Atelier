/**
 * Prints the Human Physiology note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match, pick
 * and order lists), and the practical models’ outputs as JSON, for
 * human_physiology_check.py.
 * Run with: npx vite-node docs/verification/dump_hphy_notes.ts
 */
import { HPHY_NOTES } from '../../src/data/seed/notes/hphyAll';
import { HPHY_BENCHES_1 } from '../../src/bench/specs/hphy1';
import { HPHY_BENCHES_2 } from '../../src/bench/specs/hphy2';
import { thresholdRun, clearanceRun, shuntRun, HH, CL, OX } from '../../src/practicals/experiments/hphy';

const benches = [...HPHY_BENCHES_1, ...HPHY_BENCHES_2].map((b) => ({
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
  strength: [0.2, 0.5, 1, 5].map((d) => {
    const g = thresholdRun(d);
    return { dur: g.dur, iThresh: g.iThresh, charge: g.charge, peak: g.peak };
  }),
  clearance: [1, 2, 4, 8].map((n) => {
    const g = clearanceRun(n);
    return { n, mean: g.mean, sd: g.sd, cv: g.cv, lo: g.lo, hi: g.hi, width: g.width };
  }),
  shunt: [0, 5, 15, 30].map((s) => {
    const g = shuntRun(s);
    return { sPct: g.sPct, cEnd: g.cEnd, cArt: g.cArt, cVen: g.cVen, pArt: g.pArt, pVen: g.pVen, satArt: g.satArt, gradient: g.gradient, delivery: g.delivery };
  }),
  HH, CL, OX,
};

process.stdout.write(JSON.stringify({ notes: HPHY_NOTES, benches, practicals }));
