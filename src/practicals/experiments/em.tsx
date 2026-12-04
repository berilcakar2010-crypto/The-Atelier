/**
 * Electromagnetism practicals. Each one runs the real computation in the
 * browser: Laplace’s equation relaxed by Jacobi sweeps on square grids; a
 * proton’s orbit in a magnetic field stepped by forward Euler and by the
 * Boris method; and the flux of a point charge through a cube estimated by
 * seeded Monte Carlo sampling of its surface. Randomness comes from seeded
 * Park–Miller generators, so every run of a condition gives the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Relaxing Laplace’s equation                                      */
/* ================================================================== */

export const RELAX_TOL = 1e-4;
export const RELAX_V = 100;

/** Jacobi relaxation on an n × n grid, top edge at 100 V, other edges 0 V, until no value changes by RELAX_TOL. */
export function relaxGrid(n: number) {
  let g: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, () => (i === 0 ? RELAX_V : 0)));
  let sweeps = 0;
  for (;;) {
    sweeps++;
    let change = 0;
    const next = g.map((row, i) =>
      row.map((v, j) => {
        if (i === 0 || j === 0 || i === n - 1 || j === n - 1) return v;
        const u = (g[i - 1][j] + g[i + 1][j] + g[i][j - 1] + g[i][j + 1]) / 4;
        change = Math.max(change, Math.abs(u - v));
        return u;
      }),
    );
    g = next;
    if (change < RELAX_TOL || sweeps >= 100000) break;
  }
  const m = (n - 1) / 2;
  return { sweeps, centre: g[m][m], perCell: sweeps / ((n - 1) * (n - 1)), column: g.map((row) => row[m]) };
}

const relaxCache = new Map<number, ReturnType<typeof relaxGrid>>();
const relax = (n: number) => {
  if (!relaxCache.has(n)) relaxCache.set(n, relaxGrid(n));
  return relaxCache.get(n) as ReturnType<typeof relaxGrid>;
};

const RELAX_WAY = [
  { text: 'Replace every interior value by the average of its four neighbours, and repeat until nothing changes by more than 10⁻⁴ V', score: 1, why: 'That is the discrete Laplace equation solved by iteration.' },
  { text: 'Set every interior value to 25 V at once', score: 0.2, why: 'Only the centre is exactly 25 V; the rest must be computed.' },
];

function Profile({ col }: { col: number[] }) {
  const n = col.length;
  return (
    <svg viewBox="0 0 300 90" width="100%" style={{ maxWidth: 400 }} aria-label="Potential down the middle column, from the 100 V edge to the 0 V edge">
      <line x1="10" y1="80" x2="290" y2="80" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.5" points={col.map((v, i) => `${10 + (280 * i) / (n - 1)},${80 - 0.7 * v}`).join(' ')} />
      <line x1="150" y1="80" x2="150" y2={80 - 0.7 * 25} stroke={SAGE} strokeDasharray="3 2" />
    </svg>
  );
}

export const LaplaceRelaxation = makePractical({
  id: 'laplace-relaxation',
  recordTitle: 'Relaxing Laplace’s equation on finer grids',
  conditionLabel: 'grid size n × n',
  conditions: [9, 17, 25, 33].map((n) => ({ value: n, label: `${n} × ${n}` })),
  summaryKey: 'sweeps',
  predict: {
    question: 'Relaxation on a 9 × 9 grid takes about 130 sweeps to settle. Roughly how many will a 17 × 17 grid need?',
    options: ['About the same', 'About twice as many', 'About three to four times as many'],
    answer: 2,
    explain: 'Information spreads one cell per sweep by a random-walk process, so the sweeps grow roughly with the square of the grid size.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser holds the top edge of a square at {RELAX_V} V and the other edges at 0 V, then replaces every interior value by the average of its four neighbours, sweep after sweep, until no value changes by more than {RELAX_TOL} V.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the potential inside?', why: 'Laplace’s equation says each value is the average of its neighbours.', options: RELAX_WAY }),
    (ctx) => {
      const g = relax(ctx.cond);
      return {
        id: 'centre',
        kind: 'tune',
        title: 'Read the centre potential',
        instruction: `After ${g.sweeps} sweeps the centre value is ${g.centre.toFixed(3)} V. Set the dial to it.`,
        why: 'By symmetry the exact centre value is 25 V; the small gap is the stopping tolerance.',
        min: 0,
        max: 50,
        step: 0.001,
        start: 10,
        unit: 'V',
        control: 'Centre potential',
        truth: g.centre,
        tolerance: 0.01,
        art: () => <Profile col={g.column} />,
      };
    },
    (ctx) => {
      const g = relax(ctx.cond);
      const cells = (ctx.cond - 1) * (ctx.cond - 1);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Scale by the grid size',
        instruction: `It took ${g.sweeps} sweeps. Divide by (n − 1)² = ${cells} (three decimals).`,
        why: 'A ratio that stays roughly constant means the sweeps grow like n².',
        art: <div className="pk-formula">{g.sweeps} ÷ {cells} = ?</div>,
        truth: g.perCell,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = relax(ctx.cond);
    return {
      row: { sweeps: g.sweeps, centre: g.centre, perCell: g.perCell, yours: num(ctx, 'centre', g.centre) },
      headline: (
        <p style={{ margin: 0 }}>
          The {ctx.cond} × {ctx.cond} grid settles after <strong>{g.sweeps}</strong> sweeps, with the centre at {g.centre.toFixed(3)} V.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sweeps', label: 'sweeps', digits: 0 },
    { key: 'centre', label: 'centre (V)', digits: 3 },
    { key: 'perCell', label: 'sweeps/(n − 1)²', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'sweeps', {
      xDomain: [0, 36],
      yDomain: [0, 1800],
      xLabel: 'grid size n (dashed: 1.5 (n − 1)²)',
      yLabel: 'sweeps to converge',
      curve: Array.from({ length: 34 }, (_, i) => [i + 2, 1.5 * (i + 1) * (i + 1)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. A proton’s orbit, stepped two ways                                */
/* ================================================================== */

export const ORBIT_Q = 1.6e-19;
export const ORBIT_M = 1.673e-27;
export const ORBIT_B = 0.5;
export const ORBIT_V = 1e5;

/** Speed after one cyclotron period (as a multiple of the start) with N steps, by forward Euler and by the Boris rotation. */
export function orbitGain(N: number) {
  const w = (ORBIT_Q * ORBIT_B) / ORBIT_M;
  const dt = (2 * Math.PI) / w / N;
  let vx = ORBIT_V;
  let vy = 0;
  for (let i = 0; i < N; i++) {
    const ax = w * vy;
    const ay = -w * vx;
    vx += ax * dt;
    vy += ay * dt;
  }
  const euler = Math.hypot(vx, vy) / ORBIT_V;
  let bx = ORBIT_V;
  let by = 0;
  const t = (w * dt) / 2;
  const s = (2 * t) / (1 + t * t);
  for (let i = 0; i < N; i++) {
    const px = bx + by * t;
    const py = by - bx * t;
    bx += py * s;
    by -= px * s;
  }
  return { euler, boris: Math.hypot(bx, by) / ORBIT_V, radius: ((ORBIT_M * ORBIT_V) / (ORBIT_Q * ORBIT_B)) * 1000 };
}

const ORBIT_WAY = [
  { text: 'Step the velocity through one full orbit and compare the final speed with the starting speed', score: 1, why: 'A magnetic force does no work, so any change in speed is numerical error.' },
  { text: 'Compare the final position with the start', score: 0.2, why: 'Position error mixes phase and radius; speed isolates the energy error.' },
];

function OrbitArt({ gain }: { gain: number }) {
  const r0 = 25;
  return (
    <svg viewBox="0 0 160 160" width="100%" style={{ maxWidth: 220 }} aria-label="True orbit and Euler’s outward spiral">
      <circle cx="80" cy="80" r={r0} fill="none" stroke={SAGE} strokeDasharray="3 2" />
      <circle cx="80" cy="80" r={Math.min(75, r0 * gain)} fill="none" stroke={WINE} />
      <circle cx="80" cy="80" r="1.5" fill={INK} />
    </svg>
  );
}

export const CyclotronOrbit = makePractical({
  id: 'cyclotron-orbit',
  recordTitle: 'Stepping a cyclotron orbit',
  conditionLabel: 'steps per orbit N',
  conditions: [20, 50, 100, 200].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'euler',
  predict: {
    question: 'A proton circles in a magnetic field, which does no work. Stepped by forward Euler with 50 steps per orbit, what happens to its speed after one orbit?',
    options: ['It stays the same', 'It grows by roughly half', 'It shrinks to almost nothing'],
    answer: 1,
    explain: 'Each Euler step multiplies the speed by √(1 + (ω Δt)²), so the orbit spirals outward: (1 + (2π/50)²)^25 ≈ 1.48.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser steps a proton at 10⁵ m/s in a 0.5 T field through one cyclotron period with N steps, first by forward Euler, v ← v + (q/m)(v × B)Δt, then by the Boris rotation used in plasma codes, and reports each final speed as a multiple of the starting speed.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the integrator’s error?', why: 'The exact motion keeps a constant speed.', options: ORBIT_WAY }),
    (ctx) => {
      const o = orbitGain(ctx.cond);
      return {
        id: 'euler',
        kind: 'tune',
        title: 'Read Euler’s speed gain',
        instruction: `After one orbit Euler’s speed is ${o.euler.toFixed(4)} times the start. Set the dial to it.`,
        why: 'Any gain is energy created by the method, not by the field.',
        min: 1,
        max: 3,
        step: 0.0001,
        start: 1,
        unit: '×',
        control: 'Speed gain',
        truth: o.euler,
        tolerance: 0.0005,
        art: (v: number) => <OrbitArt gain={v} />,
      };
    },
    (ctx) => {
      const o = orbitGain(ctx.cond);
      return {
        id: 'boris',
        kind: 'read',
        title: 'Read the Boris speed',
        instruction: `The Boris method ends at ${o.boris.toFixed(6)} times the starting speed. Enter it (four decimals).`,
        why: 'The Boris step is an exact rotation of the velocity, so it keeps the speed to rounding error.',
        art: <div className="pk-formula">|v_end| ÷ |v_start| = ?</div>,
        truth: o.boris,
        tolerance: 0.0001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const o = orbitGain(ctx.cond);
    return {
      row: { euler: o.euler, boris: o.boris, radius: o.radius, yours: num(ctx, 'euler', o.euler) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} steps per orbit, Euler’s speed grows by a factor <strong>{o.euler.toFixed(3)}</strong>; Boris keeps it at {o.boris.toFixed(6)}. The true radius is {o.radius.toFixed(3)} mm.
        </p>
      ),
    };
  },
  columns: [
    { key: 'euler', label: 'Euler gain', digits: 4 },
    { key: 'boris', label: 'Boris gain', digits: 6 },
    { key: 'radius', label: 'mv/(qB) (mm)', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'euler', {
      xDomain: [0, 210],
      yDomain: [1, 3],
      xLabel: 'steps per orbit N (dashed: (1 + (2π/N)²)^(N/2))',
      yLabel: 'speed gain after one orbit',
      curve: Array.from({ length: 191 }, (_, i) => {
        const n = 15 + i;
        return [n, Math.min(3, (1 + ((2 * Math.PI) / n) ** 2) ** (n / 2))] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Gauss’s law by Monte Carlo                                       */
/* ================================================================== */

export const FLUX_POINTS = 20000;

/** Flux through the unit cube centred at the origin of a charge at (s, 0, 0), in units of q/ε₀, from FLUX_POINTS seeded surface samples. */
export function cubeFlux(s: number) {
  const rnd = parkMiller(700 + Math.round(s * 100));
  let sum = 0;
  let sq = 0;
  for (let k = 0; k < FLUX_POINTS; k++) {
    const face = Math.floor(rnd() * 6);
    const u = rnd() - 0.5;
    const v = rnd() - 0.5;
    const axis = face >> 1;
    const sign = face & 1 ? 1 : -1;
    const p = [0, 0, 0];
    p[axis] = 0.5 * sign;
    p[(axis + 1) % 3] = u;
    p[(axis + 2) % 3] = v;
    const d = [p[0] - s, p[1], p[2]];
    const r = Math.hypot(d[0], d[1], d[2]);
    const f = (6 * (d[axis] * sign)) / (r * r * r) / (4 * Math.PI);
    sum += f;
    sq += f * f;
  }
  const mean = sum / FLUX_POINTS;
  const se = Math.sqrt((sq / FLUX_POINTS - mean * mean) / FLUX_POINTS);
  return { flux: mean, se };
}

const fluxCache = new Map<number, ReturnType<typeof cubeFlux>>();
const fluxOf = (s: number) => {
  if (!fluxCache.has(s)) fluxCache.set(s, cubeFlux(s));
  return fluxCache.get(s) as ReturnType<typeof cubeFlux>;
};

const FLUX_WAY = [
  { text: 'Sample many random points over all six faces, average E·n, and multiply by the total area', score: 1, why: 'That is a Monte Carlo estimate of the surface integral.' },
  { text: 'Evaluate E·n at the centre of one face and multiply by 6', score: 0.2, why: 'E·n varies over each face, and the faces differ when the charge is off-centre.' },
];

function CubeArt({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 200 120" width="100%" style={{ maxWidth: 300 }} aria-label="Side view of the cube and the charge">
      <rect x="50" y="20" width="80" height="80" fill="none" stroke={INK} />
      <circle cx={90 + 80 * s} cy="60" r="4" fill={WINE} />
    </svg>
  );
}

export const GaussFluxMc = makePractical({
  id: 'gauss-flux-mc',
  recordTitle: 'Gauss’s law by Monte Carlo',
  conditionLabel: 'charge position s',
  conditions: [0, 0.25, 0.75, 1.25].map((s) => ({ value: s, label: `s = ${s}` })),
  summaryKey: 'flux',
  predict: {
    question: 'A charge moves from the centre of a cube (side 1) to a point 0.25 outside one face. What happens to the flux through the cube?',
    options: ['It falls gradually as the charge approaches the face', 'It stays at q/ε₀ while inside, then drops to zero outside', 'It doubles at the face'],
    answer: 1,
    explain: 'Gauss’s law: the flux depends only on whether the charge is enclosed.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places a charge at (s, 0, 0) relative to the centre of a cube of side 1, samples {FLUX_POINTS} seeded random points on its surface, and averages E·n times the total area to estimate the flux in units of q/ε₀.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the flux through the cube?', why: 'The flux is a surface integral of E·n.', options: FLUX_WAY }),
    (ctx) => {
      const f = fluxOf(ctx.cond);
      return {
        id: 'flux',
        kind: 'tune',
        title: 'Read the flux',
        instruction: `The estimate is ${f.flux.toFixed(4)} q/ε₀, with standard error ${f.se.toFixed(4)}. Set the dial to it.`,
        why: 'Gauss’s law predicts 1 inside and 0 outside.',
        min: -0.5,
        max: 1.5,
        step: 0.0001,
        start: 0.5,
        unit: 'q/ε₀',
        control: 'Flux',
        truth: f.flux,
        tolerance: 0.001,
        art: () => <CubeArt s={ctx.cond} />,
      };
    },
    (ctx) => {
      const f = fluxOf(ctx.cond);
      const want = Math.abs(ctx.cond) < 0.5 ? 1 : 0;
      return {
        id: 'z',
        kind: 'read',
        title: 'Compare with Gauss’s law',
        instruction: `Gauss’s law predicts ${want}. How many standard errors is the estimate from it? (|estimate − ${want}| ÷ ${f.se.toFixed(4)}, two decimals.)`,
        why: 'Within about 2 standard errors is agreement within sampling noise.',
        art: <div className="pk-formula">|{f.flux.toFixed(4)} − {want}| ÷ {f.se.toFixed(4)} = ?</div>,
        truth: Math.abs(f.flux - want) / f.se,
        tolerance: 0.02,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const f = fluxOf(ctx.cond);
    return {
      row: { flux: f.flux, se: f.se, gauss: Math.abs(ctx.cond) < 0.5 ? 1 : 0, yours: num(ctx, 'flux', f.flux) },
      headline: (
        <p style={{ margin: 0 }}>
          With the charge at s = {ctx.cond} the flux is <strong>{f.flux.toFixed(4)}</strong> q/ε₀ (± {f.se.toFixed(4)}), against {Math.abs(ctx.cond) < 0.5 ? 1 : 0} from Gauss’s law.
        </p>
      ),
    };
  },
  columns: [
    { key: 'flux', label: 'flux (q/ε₀)', digits: 4 },
    { key: 'se', label: 'standard error', digits: 4 },
    { key: 'gauss', label: 'Gauss’s law', digits: 0 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'flux', {
      xDomain: [0, 1.5],
      yDomain: [-0.2, 1.2],
      xLabel: 'charge position s (dashed: Gauss’s law, the face at 0.5)',
      yLabel: 'flux in units of q/ε₀',
      curve: [[0, 1], [0.5, 1], [0.5, 0], [1.5, 0]],
    }),
});
