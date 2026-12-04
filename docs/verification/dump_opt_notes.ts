/**
 * Prints the Optics & Photonics note specs, the lab-game rounds (slider values
 * of every tune round on its own grid, and the sort, match, pick and order
 * lists), and the practical models' outputs as JSON, for
 * optics_photonics_check.py.
 * Run with: npx vite-node docs/verification/dump_opt_notes.ts
 */
import { OPT_NOTES } from '../../src/data/seed/notes/optAll';
import { OPT_BENCHES_1 } from '../../src/bench/specs/opt1';
import { OPT_BENCHES_2 } from '../../src/bench/specs/opt2';
import { doubletDip, malusFit, youngFringe } from '../../src/practicals/experiments/opt';

const benches = [...OPT_BENCHES_1, ...OPT_BENCHES_2].map((b) => ({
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
  young: [450, 532, 633, 700].map((l) => {
    const g = youngFringe(l);
    return { l, y: g.y, theory: g.theory, ratio: g.ratio };
  }),
  doublet: [250, 500, 1000, 2000].map((n) => {
    const g = doubletDip(n);
    return { n, dip: g.dip, mid: g.mid, top: g.top, rayleigh: g.rayleigh };
  }),
  malus: [100, 1000, 10000, 100000].map((n) => ({ n, ...malusFit(n) })),
};

process.stdout.write(JSON.stringify({ notes: OPT_NOTES, benches, practicals }));
