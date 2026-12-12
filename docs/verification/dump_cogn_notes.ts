/**
 * Prints the Cognitive Neuroscience note specs, the lab-game rounds
 * (slider values of every tune round on its own grid, and the sort,
 * match and order lists), and the practical models’ outputs as JSON,
 * for cognitive_neuroscience_check.py.
 * Run with: npx vite-node docs/verification/dump_cogn_notes.ts
 */
import { COGN_NOTES } from '../../src/data/seed/notes/cognAll';
import { COGN_BENCHES_1 } from '../../src/bench/specs/cogn1';
import { COGN_BENCHES_2 } from '../../src/bench/specs/cogn2';
import { DDM, FMRI, SDT, ddmRun, fmriRun, hrf, sdtRun } from '../../src/practicals/experiments/cogn';

const benches = [...COGN_BENCHES_1, ...COGN_BENCHES_2].map((b) => ({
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
    : r.kind === 'order' ? [{ round: i, kind: 'order', steps: r.steps }]
    : []),
}));

const hrfCurve: [number, number][] = [];
for (let t = 0; t <= 32.0000001; t += 0.001) hrfCurve.push([Number(t.toFixed(3)), hrf(t)]);

const practicals = {
  fmri: [0, 1, 2, 3.5].map((j) => {
    const g = fmriRun(j);
    return { jitter: g.jitter, eff: g.eff, sd: g.sd, placed: g.placed };
  }),
  sdt: [-1, -0.5, 0, 0.5].map((c) => sdtRun(c)),
  ddm: [0.8, 1.2, 1.6, 2.4].map((a) => ddmRun(a)),
  hrfPeak: hrfCurve.reduce((a, b) => (b[1] > a[1] ? b : a))[0],
  hrfTrough: hrfCurve.reduce((a, b) => (b[1] < a[1] ? b : a))[0],
  hrfRatio: hrfCurve.reduce((a, b) => (b[1] < a[1] ? b : a))[1] / hrfCurve.reduce((a, b) => (b[1] > a[1] ? b : a))[1],
  kernel: hrfCurve.filter((x) => Number.isInteger(x[0]) && x[0] < FMRI.kernel).map((x) => x[1]),
  FMRI, SDT, DDM,
};

process.stdout.write(JSON.stringify({ notes: COGN_NOTES, benches, practicals }));
