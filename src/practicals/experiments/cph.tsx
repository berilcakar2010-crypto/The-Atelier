/**
 * Computational Physics practicals. Each one runs the real computation in
 * the browser: a nonlinear pendulum integrated by velocity Verlet at several
 * step sizes, with its energy error tracked; successive over-relaxation for
 * Laplace's equation in a box at several ω; and the FTCS diffusion scheme
 * run at several diffusion numbers around its stability limit.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Energy in a Verlet pendulum                                       */
/* ================================================================== */

export const PEND = { theta0: 1, tEnd: 50 };

/**
 * θ̈ = −sin θ from θ = 1 rad at rest, velocity Verlet with step h to t = 50.
 * Returns the largest relative energy deviation and that deviation over h².
 */
export function pendulumRun(h: number) {
  const steps = Math.round(PEND.tEnd / h);
  let th = PEND.theta0;
  let w = 0;
  const E0 = 1 - Math.cos(th);
  let maxDev = 0;
  let a = -Math.sin(th);
  for (let i = 0; i < steps; i++) {
    w += 0.5 * h * a;
    th += h * w;
    a = -Math.sin(th);
    w += 0.5 * h * a;
    const E = 0.5 * w * w + 1 - Math.cos(th);
    maxDev = Math.max(maxDev, Math.abs(E - E0) / E0);
  }
  return { steps, maxDev, scaled: maxDev / (h * h), finalE: 0.5 * w * w + 1 - Math.cos(th), E0 };
}

const PEND_WAY = [
  { text: 'Integrate with velocity Verlet and track the largest energy error over many swings', score: 1, why: 'A symplectic method keeps the error bounded, so its size over many swings measures the accuracy.' },
  { text: 'Integrate with forward Euler and look at the final energy only', score: 0, why: 'Euler drifts steadily, and one final value hides the oscillation of the error.' },
];

function PendArt({ h }: { h: number }) {
  const x = 150 + 70 * Math.sin(PEND.theta0);
  const y = 15 + 70 * Math.cos(PEND.theta0);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Pendulum released from one radian">
      <line x1="100" y1="15" x2="200" y2="15" stroke={INK} strokeWidth="1" />
      <line x1="150" y1="15" x2="150" y2="85" stroke={SAGE} strokeDasharray="3 3" strokeWidth="0.8" />
      <line x1="150" y1="15" x2={x} y2={y} stroke={INK} strokeWidth="1.2" />
      <circle cx={x} cy={y} r="7" fill={WINE} stroke={INK} />
      <text x="8" y="106" fontSize="8" fill={INK}>θ₀ = 1 rad, step h = {h}</text>
    </svg>
  );
}

const pCache = new Map<number, ReturnType<typeof pendulumRun>>();
const pr = (h: number) => {
  if (!pCache.has(h)) pCache.set(h, pendulumRun(h));
  return pCache.get(h) as ReturnType<typeof pendulumRun>;
};

export const VerletPendulum = makePractical({
  id: 'verlet-pendulum',
  recordTitle: 'Energy in a Verlet pendulum',
  conditionLabel: 'time step h',
  conditions: [0.4, 0.2, 0.1, 0.05].map((h) => ({ value: h, label: `h = ${h}` })),
  summaryKey: 'maxDev',
  predict: {
    question: 'You halve the Verlet time step. What happens to the largest energy error?',
    options: ['It halves', 'It falls to about a quarter', 'It falls to about a sixteenth'],
    answer: 1,
    explain: 'Velocity Verlet is second order: its energy error scales as h².',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates a pendulum θ̈ = −sin θ released from 1 rad, using velocity Verlet up to t = {PEND.tEnd} (about seven swings), and records the energy after every step.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you judge the integrator’s accuracy?', why: 'Energy is conserved by the true motion.', options: PEND_WAY }),
    (ctx) => {
      const g = pr(ctx.cond);
      return {
        id: 'maxDev',
        kind: 'tune',
        title: 'Read the energy error',
        instruction: `Over ${g.steps} steps the largest relative energy error was ${(100 * g.maxDev).toFixed(4)} %. Set the dial to it (in per cent).`,
        why: 'The error oscillates with each swing but does not grow.',
        min: 0,
        max: 5,
        step: 0.0001,
        start: 4,
        unit: '%',
        control: 'energy error',
        truth: 100 * g.maxDev,
        tolerance: Math.max(0.0004, 0.002 * 100 * g.maxDev),
        art: () => <PendArt h={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = pr(ctx.cond);
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Test the h² law',
        instruction: `Divide the largest relative error (${g.maxDev.toExponential(4)}) by h². (Four decimals.)`,
        why: 'If the error is proportional to h², this ratio is the same at every step size.',
        art: <div className="pk-formula">{g.maxDev.toExponential(4)} / {ctx.cond}² = ?</div>,
        truth: g.scaled,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = pr(ctx.cond);
    return {
      row: { maxDev: 100 * g.maxDev, scaled: g.scaled, yours: num(ctx, 'scaled', g.scaled) },
      headline: (
        <p style={{ margin: 0 }}>
          With h = {ctx.cond}, the energy never strayed more than <strong>{(100 * g.maxDev).toFixed(4)} %</strong>; error/h² = {g.scaled.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'maxDev', label: 'largest energy error (%)', digits: 4 },
    { key: 'scaled', label: 'error / h²', digits: 4 },
    { key: 'yours', label: 'your ratio', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'maxDev', {
      xDomain: [0, 0.45],
      yDomain: [0, 4],
      xLabel: `time step h (dashed: ${(100 * pr(0.05).scaled).toFixed(1)} h² %, from the h = 0.05 run)`,
      yLabel: 'largest energy error (%)',
      curve: Array.from({ length: 46 }, (_, i) => {
        const h = i * 0.01;
        return [h, 100 * pr(0.05).scaled * h * h] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Relaxation for Laplace's equation                                 */
/* ================================================================== */

export const LAPLACE = { n: 20, tol: 1e-6 };

/** Optimal SOR parameter for the n × n square: 2/(1 + sin(π/n)). */
export const omegaOpt = (n: number) => 2 / (1 + Math.sin(Math.PI / n));

/**
 * Laplace's equation on the unit square, n = 20 intervals, top edge held at
 * V = 1 and the other three at 0, interior starting at 0. SOR sweeps in
 * reading order with relaxation ω until the largest change in a sweep falls
 * below 10⁻⁶. Returns the sweeps used and the centre potential (exactly 1/4
 * for the converged grid, by symmetry).
 */
export function sorRun(omega: number) {
  const n = LAPLACE.n;
  const V = Array.from({ length: n + 1 }, (_, i) => new Float64Array(n + 1).fill(i === n ? 1 : 0));
  for (let i = 0; i <= n; i++) { V[i][0] = 0; V[i][n] = 0; }
  for (let j = 1; j < n; j++) V[n][j] = 1;
  let sweeps = 0;
  for (;;) {
    let big = 0;
    for (let i = 1; i < n; i++) {
      for (let j = 1; j < n; j++) {
        const gs = 0.25 * (V[i + 1][j] + V[i - 1][j] + V[i][j + 1] + V[i][j - 1]);
        const d = omega * (gs - V[i][j]);
        V[i][j] += d;
        big = Math.max(big, Math.abs(d));
      }
    }
    sweeps++;
    if (big < LAPLACE.tol || sweeps >= 5000) break;
  }
  return { sweeps, centre: V[n / 2][n / 2] };
}

const SOR_WAY = [
  { text: 'Solve the same box at several ω, stopping each run at the same tolerance, and count sweeps', score: 1, why: 'A common stopping rule makes the sweep counts comparable.' },
  { text: 'Run each ω for 50 sweeps and compare the centre potential', score: 0, why: 'After a fixed number of sweeps the slow runs are simply unfinished, and the comparison mixes accuracy with speed.' },
];

function SorArt({ omega }: { omega: number }) {
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A square box with its top edge held at one volt">
      <rect x="110" y="12" width="80" height="80" fill="none" stroke={INK} strokeWidth="1" />
      <line x1="110" y1="12" x2="190" y2="12" stroke={WINE} strokeWidth="3" />
      {Array.from({ length: 19 * 19 }, (_, k) => <circle key={k} cx={114 + (k % 19) * 4} cy={16 + Math.floor(k / 19) * 4} r="0.6" fill={SAGE} />)}
      <text x="196" y="16" fontSize="8" fill={WINE}>V = 1</text>
      <text x="196" y="90" fontSize="8" fill={INK}>V = 0</text>
      <text x="8" y="106" fontSize="8" fill={INK}>20 × 20 grid, ω = {omega}</text>
    </svg>
  );
}

const sCache = new Map<number, ReturnType<typeof sorRun>>();
const sr = (w: number) => {
  if (!sCache.has(w)) sCache.set(w, sorRun(w));
  return sCache.get(w) as ReturnType<typeof sorRun>;
};

export const SorRelaxation = makePractical({
  id: 'sor-relaxation',
  recordTitle: 'Relaxation for Laplace’s equation',
  conditionLabel: 'relaxation parameter ω',
  conditions: [1, 1.5, 1.73, 1.9].map((w) => ({ value: w, label: w === 1 ? 'ω = 1 (Gauss–Seidel)' : `ω = ${w}` })),
  summaryKey: 'sweeps',
  predict: {
    question: 'SOR solves a 20 × 20 box at ω = 1, 1.5, 1.73 and 1.9. Which needs the fewest sweeps?',
    options: ['ω = 1', 'ω = 1.73', 'ω = 1.9'],
    answer: 1,
    explain: 'The optimum is 2/(1 + sin(π/20)) ≈ 1.73; past it the error oscillates and decays more slowly.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser relaxes Laplace’s equation on a square of {LAPLACE.n} × {LAPLACE.n} intervals, with the top edge at V = 1 and the other edges at 0, sweeping with over-relaxation ω until no point changes by more than 10⁻⁶.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare the relaxation parameters?', why: 'Speed only means something at a fixed accuracy.', options: SOR_WAY }),
    (ctx) => {
      const g = sr(ctx.cond);
      return {
        id: 'sweeps',
        kind: 'tune',
        title: 'Count the sweeps',
        instruction: `The run stopped after ${g.sweeps} sweeps, with the centre at V = ${g.centre.toFixed(6)}. Set the dial to the number of sweeps.`,
        why: 'Each sweep visits every interior point once, so sweeps measure the cost.',
        min: 0,
        max: 800,
        step: 1,
        start: 700,
        unit: 'sweeps',
        control: 'sweeps',
        truth: g.sweeps,
        tolerance: 1,
        art: () => <SorArt omega={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = sr(ctx.cond);
      const gs = sr(1);
      return {
        id: 'speedup',
        kind: 'read',
        title: 'Find the speed-up',
        instruction: `Gauss–Seidel (ω = 1) needed ${gs.sweeps} sweeps. How many times fewer sweeps did ω = ${ctx.cond} need? (Two decimals.)`,
        why: 'The best ω cuts the work by roughly a factor of the grid size.',
        art: <div className="pk-formula">{gs.sweeps} / {g.sweeps} = ?</div>,
        truth: gs.sweeps / g.sweeps,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sr(ctx.cond);
    const sp = sr(1).sweeps / g.sweeps;
    return {
      row: { sweeps: g.sweeps, centre: g.centre, speedup: sp, yours: num(ctx, 'speedup', sp) },
      headline: (
        <p style={{ margin: 0 }}>
          At ω = {ctx.cond}, relaxation took <strong>{g.sweeps} sweeps</strong>, {sp.toFixed(2)} times fewer than Gauss–Seidel; the centre settled at {g.centre.toFixed(5)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sweeps', label: 'sweeps', digits: 0 },
    { key: 'centre', label: 'centre V', digits: 5 },
    { key: 'speedup', label: 'speed-up over ω = 1', digits: 2 },
    { key: 'yours', label: 'your speed-up', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'sweeps', {
      xDomain: [0.9, 2],
      yDomain: [0, 400],
      xLabel: `ω (dashed: the optimum 2/(1 + sin(π/20)) ≈ ${omegaOpt(LAPLACE.n).toFixed(3)})`,
      yLabel: 'sweeps to converge',
      curve: [[omegaOpt(LAPLACE.n), 0], [omegaOpt(LAPLACE.n), 400]],
    }),
});

/* ================================================================== */
/* 3. FTCS diffusion at the stability limit                             */
/* ================================================================== */

export const FTCS = { cells: 20, tEnd: 0.05, kick: 1e-3 };

/**
 * u_t = u_xx on [0, 1] with u = 0 at both ends, 20 cells, starting from
 * sin πx plus a tiny saw-tooth 10⁻³ (−1)^j. FTCS at diffusion number r to
 * t = 0.05 (the last step is shortened to land exactly). Returns the
 * largest error against the exact e^(−π²t) sin πx and the amplification
 * factor of the shortest grid mode.
 */
export function ftcsRun(rr: number) {
  const N = FTCS.cells;
  const dx = 1 / N;
  const dt = rr * dx * dx;
  let u = Array.from({ length: N + 1 }, (_, j) => (j === 0 || j === N ? 0 : Math.sin(Math.PI * j * dx) + FTCS.kick * (j % 2 ? 1 : -1)));
  let t = 0;
  let steps = 0;
  while (t < FTCS.tEnd - 1e-12) {
    const h = Math.min(dt, FTCS.tEnd - t);
    const rh = h / (dx * dx);
    const nu = u.slice();
    for (let j = 1; j < N; j++) nu[j] = u[j] + rh * (u[j + 1] - 2 * u[j] + u[j - 1]);
    u = nu;
    t += h;
    steps++;
  }
  let err = 0;
  for (let j = 0; j <= N; j++) err = Math.max(err, Math.abs(u[j] - Math.exp(-Math.PI * Math.PI * FTCS.tEnd) * Math.sin(Math.PI * j * dx)));
  const G = 1 - 4 * rr * Math.sin(((N - 1) * Math.PI) / (2 * N)) ** 2;
  return { steps, logErr: Math.log10(err), err, G };
}

const FTCS_WAY = [
  { text: 'Run the same problem at several r and compare with the exact decaying solution', score: 1, why: 'An exact solution shows both accuracy and the onset of instability.' },
  { text: 'Pick the largest r that runs fastest and trust the output', score: 0, why: 'Past r = 1/2 the output is dominated by a growing saw-tooth.' },
];

function FtcsArt({ r }: { r: number }) {
  const g = ftcsRun(r);
  const amp = Math.min(1, Math.abs(g.G) > 1 ? 1 : 0.15);
  const pts = Array.from({ length: 21 }, (_, j) => `${20 + j * 13},${60 - 35 * Math.sin((Math.PI * j) / 20) * 0.6 - (j % 2 ? 1 : -1) * amp * 15 * (j > 0 && j < 20 ? 1 : 0)}`);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Sketch of the rod temperature">
      <line x1="20" y1="60" x2="280" y2="60" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={pts.join(' ')} />
      <text x="20" y="104" fontSize="8" fill={INK}>sketch: r = {r}; a saw-tooth grows when |G| &gt; 1</text>
    </svg>
  );
}

const fCache = new Map<number, ReturnType<typeof ftcsRun>>();
const fr = (r: number) => {
  if (!fCache.has(r)) fCache.set(r, ftcsRun(r));
  return fCache.get(r) as ReturnType<typeof ftcsRun>;
};

export const DiffusionStability = makePractical({
  id: 'diffusion-stability',
  recordTitle: 'FTCS diffusion at the stability limit',
  conditionLabel: 'diffusion number r',
  conditions: [0.25, 0.45, 0.5, 0.55].map((r) => ({ value: r, label: `r = ${r}` })),
  summaryKey: 'logErr',
  predict: {
    question: 'FTCS is run at r = 0.25, 0.45, 0.5 and 0.55 on a cooling rod with a tiny saw-tooth disturbance. What happens at 0.55?',
    options: ['It is slightly less accurate', 'The saw-tooth grows and swamps the answer', 'It is the most accurate'],
    answer: 1,
    explain: 'Above r = 1/2 the shortest mode has |G| > 1 and grows every step.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser solves u_t = u_xx on a rod of {FTCS.cells} cells with cold ends, starting from sin πx plus a saw-tooth of size {FTCS.kick}, using FTCS up to t = {FTCS.tEnd}, and compares with the exact solution e^(−π²t) sin πx.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you test the scheme?', why: 'Stability limits are only visible against a known answer.', options: FTCS_WAY }),
    (ctx) => {
      const g = fr(ctx.cond);
      return {
        id: 'logErr',
        kind: 'tune',
        title: 'Read the error',
        instruction: `After ${g.steps} steps the largest error against the exact solution is ${g.err.toExponential(3)}, so log₁₀(error) = ${g.logErr.toFixed(3)}. Set the dial to log₁₀(error).`,
        why: 'Below the limit the error is truncation error; above it, the growing saw-tooth.',
        min: -8,
        max: 4,
        step: 0.001,
        start: 3,
        unit: '',
        control: 'log₁₀ error',
        truth: g.logErr,
        tolerance: 0.01,
        art: () => <FtcsArt r={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = fr(ctx.cond);
      return {
        id: 'G',
        kind: 'read',
        title: 'Find the amplification factor',
        instruction: `The shortest mode on 20 cells has sin²(19π/40) = ${(Math.sin((19 * Math.PI) / 40) ** 2).toFixed(5)}. What is G = 1 − 4r sin²(…) at r = ${ctx.cond}? (Four decimals.)`,
        why: '|G| > 1 means that mode grows every step.',
        art: <div className="pk-formula">1 − 4 × {ctx.cond} × {(Math.sin((19 * Math.PI) / 40) ** 2).toFixed(5)} = ?</div>,
        truth: g.G,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fr(ctx.cond);
    return {
      row: { logErr: g.logErr, G: g.G, steps: g.steps, yours: num(ctx, 'G', g.G) },
      headline: (
        <p style={{ margin: 0 }}>
          At r = {ctx.cond}, the error is <strong>10^{g.logErr.toFixed(2)}</strong> and the shortest mode has G = {g.G.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'logErr', label: 'log₁₀ error', digits: 3 },
    { key: 'G', label: 'G (shortest mode)', digits: 4 },
    { key: 'steps', label: 'steps', digits: 0 },
    { key: 'yours', label: 'your G', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'logErr', {
      xDomain: [0.2, 0.6],
      yDomain: [-6, 2],
      xLabel: 'diffusion number r (dashed: the limit r = 0.5)',
      yLabel: 'log₁₀ error',
      curve: [[0.5, -6], [0.5, 2]],
    }),
});
