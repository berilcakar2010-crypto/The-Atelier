/**
 * Prints the Differential Geometry note specs, the lab-game rounds (slider
 * values of every tune round on its own grid, and the sort, match and pick
 * lists), and the practical models' outputs as JSON, for
 * differential_geometry_check.py.
 * Run with: npx vite-node docs/verification/dump_dg_notes.ts
 */
import { DG_NOTES } from '../../src/data/seed/notes/dgAll';
import { DG_BENCHES_1 } from '../../src/bench/specs/dg1';
import { DG_BENCHES_2 } from '../../src/bench/specs/dg2';
import { angleSum, capDegrees, ELLIPSE_LENGTH, polygonLength, SPHERE_POINTS, sphereRun, transport } from '../../src/practicals/experiments/dg';

const benches = [...DG_BENCHES_1, ...DG_BENCHES_2].map((b) => ({
  id: b.id,
  tunes: b.rounds.flatMap((r, i) => {
    if (r.kind !== 'tune') return [];
    const c = r.control;
    const grid: [number, number][] = [];
    for (let v = c.min; v <= c.max + c.step / 2; v += c.step) grid.push([v, r.value(v)]);
    return [{ round: i, target: r.target, tol: r.tolerance, start: c.start, startValue: r.value(c.start), grid }];
  }),
  lists: b.rounds.flatMap((r, i) => (r.kind === 'sort' ? [{ round: i, kind: 'sort', bins: r.bins, items: r.items }] : r.kind === 'match' ? [{ round: i, kind: 'match', pairs: r.pairs }] : r.kind === 'pick' ? [{ round: i, kind: 'pick', options: r.options }] : [])),
}));

const practicals = {
  ellipse: ELLIPSE_LENGTH,
  polygons: [4, 8, 16, 32].map((n) => ({ n, length: polygonLength(n) })),
  triangles: [30, 60, 90, 120].map((c) => ({ colat: c, angleSum: angleSum(c), ...sphereRun(c, 1) })),
  points: SPHERE_POINTS,
  transport: [30, 45, 60, 75].map((c) => ({ colat: c, turn: transport(c), cap: capDegrees(c) })),
};

process.stdout.write(JSON.stringify({ notes: DG_NOTES, benches, practicals }));
