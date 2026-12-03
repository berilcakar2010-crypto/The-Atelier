/**
 * Scientific Computing practicals. Each one runs a real computation in the
 * browser: throwing seeded random darts to estimate π, stepping an ODE with
 * Euler’s method and RK4, and fitting a decay curve by least squares. The
 * only things that change between runs are the condition and the choices the
 * learner makes about method; nothing is faked.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Monte Carlo π: the 1/√N law                                       */
/* ================================================================== */

/** Throws n seeded darts at the unit square; returns hits inside the quarter circle and the first points for drawing. */
export function darts(n: number, seed: number): { hits: number; pts: [number, number, boolean][] } {
  const r = rng(seed);
  let hits = 0;
  const pts: [number, number, boolean][] = [];
  for (let i = 0; i < n; i++) {
    const x = r();
    const y = r();
    const inside = x * x + y * y <= 1;
    if (inside) hits++;
    if (i < 400) pts.push([x, y, inside]);
  }
  return { hits, pts };
}
/** π estimate and its standard error 4·√(p̂(1 − p̂)/N). */
export function piEstimate(n: number, seed: number) {
  const { hits } = darts(n, seed);
  const p = hits / n;
  return { est: 4 * p, se: (4 * Math.sqrt(p * (1 - p))) / Math.sqrt(n) };
}

const DARTS_SEED = [
  { text: 'One generator, seeded once, recorded in the notes', score: 1, why: 'Repeatable and independent draws: the standard set-up.' },
  { text: 'Reseed with the same seed before every dart', score: 0.2, why: 'Every dart would land in the same place, and the “estimate” would be 4 or 0.' },
];

function Board({ pts, cursor }: { pts: [number, number, boolean][]; cursor: number }) {
  const S = 200;
  return (
    <svg viewBox="0 0 260 230" width="100%" style={{ maxWidth: 360 }} aria-label="Darts in the unit square and the quarter circle">
      <rect x="10" y="10" width={S} height={S} fill="none" stroke={INK} strokeWidth="1" />
      <path d={`M10 ${10 + S} A ${S} ${S} 0 0 0 ${10 + S} 10`} fill="none" stroke={WINE} strokeWidth="1.4" />
      {pts.map(([x, y, inside], i) => (
        <circle key={i} cx={10 + x * S} cy={10 + S - y * S} r="1.6" fill={inside ? WINE : CAMEL} opacity="0.8" />
      ))}
      <text x="218" y="40" fontSize="9" fill={INK}>your π</text>
      <text x="218" y="56" fontSize="12" fill={INK} fontFamily="monospace">{cursor.toFixed(3)}</text>
    </svg>
  );
}

export const MonteCarloPi = makePractical({
  id: 'mc-pi',
  recordTitle: 'Monte Carlo error against the number of darts',
  conditionLabel: 'Darts N',
  conditions: [100, 1000, 10000, 100000, 1000000].map((n) => ({ value: n, label: n.toLocaleString('en-GB') })),
  summaryKey: 'logSe',
  predict: {
    question: 'You throw 100 times as many darts. How much smaller does the standard error of your π estimate become?',
    options: ['100 times', '10 times', 'It stays the same'],
    answer: 1,
    explain: 'The standard error falls like 1/√N: 100 times the darts buys one more correct digit.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Throw N random darts at the unit square. The fraction landing inside the quarter circle estimates π/4. Your browser really throws them (a seeded generator), so every run is repeatable. Read the estimate, compute its standard error, and see how the error shrinks as N grows.
    </p>
  ),
  steps: [
    () => ({ id: 'seed', kind: 'choice', title: 'Set up the generator', instruction: 'How will you generate the darts?', why: 'Seeding is about repeatability, not about luck.', options: DARTS_SEED }),
    (ctx) => {
      const bad = num(ctx, 'seed', 0) === 1;
      const { pts } = darts(Math.min(ctx.cond, 400), ctx.seed);
      const { est } = bad ? { est: pts[0][2] ? 4 : 0 } : piEstimate(ctx.cond, ctx.seed);
      return {
        id: 'est',
        kind: 'tune',
        title: 'Read the estimate',
        instruction: `${ctx.cond.toLocaleString('en-GB')} darts were thrown. Set the dial to 4 × (fraction inside the arc).`,
        why: 'The fraction of the square’s area inside the quarter circle is π/4.',
        min: 0,
        max: 4,
        step: 0.001,
        start: 2,
        unit: '',
        control: 'Estimate of π',
        truth: est,
        tolerance: 0.01,
        art: (v) => <Board pts={bad ? pts.map(() => pts[0]) : pts} cursor={v} />,
      };
    },
    (ctx) => {
      const { se } = piEstimate(ctx.cond, ctx.seed);
      return {
        id: 'logSe',
        kind: 'read',
        title: 'The standard error',
        instruction: `SE = 4 √(p(1 − p) / N) with p ≈ ${(piEstimate(ctx.cond, ctx.seed).est / 4).toFixed(4)} and N = ${ctx.cond}. Give log₁₀ SE.`,
        why: 'An estimate without its standard error cannot be judged.',
        art: <div className="pk-formula">log₁₀(4 √(p(1 − p)/N)) = ?</div>,
        truth: Math.log10(se),
        tolerance: 0.05,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const { est, se } = piEstimate(ctx.cond, ctx.seed);
    const logSe = num(ctx, 'logSe', Math.log10(se));
    return {
      row: { est: num(ctx, 'est', est), logSe },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond.toLocaleString('en-GB')} darts the estimate was <strong>{est.toFixed(4)}</strong> ± {se.toFixed(4)} (one SE); the true value is 3.1416, {(Math.abs(est - Math.PI) / se).toFixed(1)} standard errors away. Each hundredfold increase in N gains one digit.
        </p>
      ),
    };
  },
  columns: [
    { key: 'est', label: 'π estimate', digits: 4 },
    { key: 'logSe', label: 'log₁₀ SE', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logSe', {
      xDomain: [1.8, 6.2],
      yDomain: [-3.5, -0.5],
      xLabel: 'log₁₀ N',
      yLabel: 'log₁₀ standard error',
      x: (n) => Math.log10(n),
      curve: [2, 6].map((l) => [l, Math.log10(4 * Math.sqrt((Math.PI / 4) * (1 - Math.PI / 4))) - l / 2] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Euler against RK4: measuring the order                            */
/* ================================================================== */

/** Global error at t = 2 for y′ = y cos t, y(0) = 1 (exact e^{sin t}), with step h; method 0 = Euler, 1 = RK4. */
export function odeErr(h: number, method: 0 | 1): number {
  const f = (t: number, y: number) => y * Math.cos(t);
  const exact = (t: number) => Math.exp(Math.sin(t));
  const n = Math.round(2 / h);
  let y = 1;
  let t = 0;
  for (let i = 0; i < n; i++) {
    if (method === 0) y += h * f(t, y);
    else {
      const k1 = f(t, y);
      const k2 = f(t + h / 2, y + (h / 2) * k1);
      const k3 = f(t + h / 2, y + (h / 2) * k2);
      const k4 = f(t + h, y + h * k3);
      y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    }
    t += h;
  }
  return Math.abs(y - exact(2));
}

const ODE_REF = [
  { text: 'The exact solution e^(sin t)', score: 1, why: 'A known solution gives the true error.' },
  { text: 'Compare with the same method at the same step', score: 0, why: 'The difference is always zero: it tests nothing.' },
];

function Bars({ e, r, cursor }: { e: number; r: number; cursor: number }) {
  const X = (l: number) => 20 + ((l + 14) / 13) * 240;
  return (
    <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 380 }} aria-label="Errors of Euler and RK4 on a log scale">
      <line x1={X(-14)} y1="80" x2={X(-1)} y2="80" stroke={INK} />
      {[-14, -12, -10, -8, -6, -4, -2].map((k) => (
        <g key={k}>
          <line x1={X(k)} y1="76" x2={X(k)} y2="84" stroke={INK} />
          <text x={X(k)} y="96" fontSize="7.5" textAnchor="middle" fill={INK}>1e{k}</text>
        </g>
      ))}
      <circle cx={X(Math.log10(e))} cy="40" r="5" fill={CAMEL} />
      <text x={X(Math.log10(e))} y="28" fontSize="8" textAnchor="middle" fill={INK}>Euler</text>
      <circle cx={X(Math.log10(r))} cy="60" r="5" fill={WINE} />
      <text x={X(Math.log10(r))} y="52" fontSize="8" textAnchor="middle" fill={INK}>RK4 ?</text>
      <line x1={X(cursor)} y1="44" x2={X(cursor)} y2="86" stroke={WINE} strokeWidth="2" strokeDasharray="3 2" />
    </svg>
  );
}

export const RkOrder = makePractical({
  id: 'rk-order',
  recordTitle: 'Error against step size for Euler and RK4',
  conditionLabel: 'Step h',
  conditions: [0.4, 0.2, 0.1, 0.05, 0.025].map((h) => ({ value: h, label: `h = ${h}` })),
  summaryKey: 'logR',
  predict: {
    question: 'You halve the step size. By what factor does the RK4 error shrink?',
    options: ['2', '4', '16'],
    answer: 2,
    explain: 'RK4 is fourth order: error ∝ h⁴, so halving h divides it by 2⁴ = 16. Euler’s error only halves.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Solve y′ = y cos t, y(0) = 1 up to t = 2 with Euler’s method and with RK4 at five step sizes, and measure each error against the exact solution. Your browser runs both steppers; the slopes of log error against log h are the orders of the methods.
    </p>
  ),
  steps: [
    () => ({ id: 'ref', kind: 'choice', title: 'Choose the reference', instruction: 'What will you measure the error against?', why: 'A convergence test needs an independent answer.', options: ODE_REF }),
    (ctx) => {
      const useless = num(ctx, 'ref', 0) === 1;
      const e = odeErr(ctx.cond, 0);
      const r = odeErr(ctx.cond, 1);
      return {
        id: 'logR',
        kind: 'tune',
        title: 'Read the RK4 error',
        instruction: useless ? 'Against itself the error is zero, so there is nothing to read: the dial reads the true RK4 error so the run can continue.' : 'Move the dashed line to the RK4 error (the Euler error is shown for comparison).',
        why: 'Errors span many orders of magnitude, so read them on a log scale.',
        min: -14,
        max: -1,
        step: 0.05,
        start: -7,
        unit: 'log₁₀',
        control: 'RK4 error exponent',
        truth: Math.log10(r),
        tolerance: 0.25,
        art: (v) => <Bars e={e} r={r} cursor={v} />,
      };
    },
    (ctx) => {
      const lr = num(ctx, 'logR', Math.log10(odeErr(ctx.cond, 1)));
      const le = Math.log10(odeErr(ctx.cond, 0));
      return {
        id: 'gap',
        kind: 'read',
        title: 'How many digits does RK4 gain?',
        instruction: `log₁₀(Euler error) = ${le.toFixed(2)}; your log₁₀(RK4 error) = ${lr.toFixed(2)}. Give the difference.`,
        why: 'The gap widens as h shrinks, because the two errors fall at different rates.',
        art: <div className="pk-formula">{le.toFixed(2)} − ({lr.toFixed(2)}) = ?</div>,
        truth: le - lr,
        tolerance: 0.05,
        unit: 'digits',
      };
    },
  ],
  outcome: (ctx) => {
    const logR = num(ctx, 'logR', Math.log10(odeErr(ctx.cond, 1)));
    const gap = num(ctx, 'gap', Math.log10(odeErr(ctx.cond, 0)) - logR);
    return {
      row: { logR, gap },
      headline: (
        <p style={{ margin: 0 }}>
          At h = {ctx.cond}, Euler’s error was {odeErr(ctx.cond, 0).toExponential(2)} and RK4’s <strong>{odeErr(ctx.cond, 1).toExponential(2)}</strong>: RK4 is {gap.toFixed(1)} digits more accurate for four times the work per step. Plot several step sizes: the RK4 points fall on a line of slope 4.
        </p>
      ),
    };
  },
  columns: [
    { key: 'logR', label: 'log₁₀ RK4 error', digits: 2 },
    { key: 'gap', label: 'digits gained', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logR', {
      xDomain: [-1.7, -0.3],
      yDomain: [-10, -2],
      xLabel: 'log₁₀ h',
      yLabel: 'log₁₀ RK4 error',
      x: (h) => Math.log10(h),
      curve: Array.from({ length: 30 }, (_, i) => 0.02 + i * 0.013).map((h) => [Math.log10(h), Math.log10(odeErr(h, 1))] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Fitting a decay by least squares                                  */
/* ================================================================== */

const T = Array.from({ length: 25 }, (_, i) => (5 * i) / 24);

/** Noisy decay data y = 8 e^{−0.7 t} + noise of SD sigma (seeded). */
export function decayData(sigma: number, seed: number): number[] {
  const r = rng(seed);
  return T.map((t) => 8 * Math.exp(-0.7 * t) + sigma * gauss(r));
}
/** For a given k the best amplitude is linear least squares; returns it and the RSS. */
export function profile(k: number, y: number[]): { A: number; rss: number } {
  let num1 = 0;
  let den = 0;
  for (let i = 0; i < T.length; i++) {
    const e = Math.exp(-k * T[i]);
    num1 += y[i] * e;
    den += e * e;
  }
  const A = num1 / den;
  let rss = 0;
  for (let i = 0; i < T.length; i++) rss += (y[i] - A * Math.exp(-k * T[i])) ** 2;
  return { A, rss };
}
/** Least-squares k by golden-section search on the profiled RSS. */
export function bestK(y: number[]): number {
  let a = 0.05;
  let b = 3;
  const g = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 100; i++) {
    const c = b - g * (b - a);
    const d = a + g * (b - a);
    if (profile(c, y).rss < profile(d, y).rss) b = d;
    else a = c;
  }
  return (a + b) / 2;
}

const FIT_WAY = [
  { text: 'Fit A·e^(−kt) directly by least squares', score: 1, why: 'Fits the model with the noise as it really is.' },
  { text: 'Fit a straight line to ln y', score: 0.4, why: 'Logs give the noisy small values far too much weight, and negative points cannot be logged at all.' },
];

function FitPlot({ y, k }: { y: number[]; k: number }) {
  const { A } = profile(k, y);
  const X = (t: number) => 25 + t * 46;
  const Y = (v: number) => 150 - v * 15;
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 380 }} aria-label="Data points and the fitted decay curve">
      <line x1="25" y1="150" x2="265" y2="150" stroke={INK} />
      <line x1="25" y1="20" x2="25" y2="150" stroke={INK} />
      {y.map((v, i) => <circle key={i} cx={X(T[i])} cy={Math.min(165, Math.max(5, Y(v)))} r="2.4" fill={INK} />)}
      <path d={Array.from({ length: 60 }, (_, i) => (5 * i) / 59).map((t, i) => `${i ? 'L' : 'M'}${X(t)} ${Y(A * Math.exp(-k * t))}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="150" y="166" fontSize="8" textAnchor="middle" fill={INK}>time</text>
      <text x="200" y="30" fontSize="9" fill={INK} fontFamily="monospace">{`RSS ${profile(k, y).rss.toFixed(3)}`}</text>
    </svg>
  );
}

export const FitDecay = makePractical({
  id: 'fit-decay',
  recordTitle: 'Fitted decay rate against measurement noise',
  conditionLabel: 'Noise SD σ',
  conditions: [0.05, 0.1, 0.2, 0.4].map((s) => ({ value: s, label: `σ = ${s}` })),
  summaryKey: 'k',
  predict: {
    question: 'You double the measurement noise. What happens to the scatter of the fitted decay rate k around its true value?',
    options: ['It stays the same', 'It roughly doubles', 'It roughly quadruples'],
    answer: 1,
    explain: 'For least squares the parameter standard errors are proportional to the noise SD.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Twenty-five measurements of a decay y = A e^(−kt) (true A = 8, k = 0.7) carry noise of SD σ, drawn by a seeded generator. Turn k until the residual sum of squares is smallest (for each k the best A is found exactly), then estimate the noise from the residuals. The fitting is real: your browser computes every RSS.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the fitting approach', instruction: 'How will you fit the decay?', why: 'The model and the noise belong together.', options: FIT_WAY }),
    (ctx) => {
      const y = decayData(ctx.cond, ctx.seed);
      return {
        id: 'k',
        kind: 'tune',
        title: 'Minimise the RSS',
        instruction: 'Turn k until the curve follows the points and the RSS is as small as it gets.',
        why: 'Least squares: the best k sits at the bottom of the RSS valley.',
        min: 0.3,
        max: 1.2,
        step: 0.002,
        start: 1,
        unit: 's⁻¹',
        control: 'Decay rate k',
        truth: bestK(y),
        tolerance: 0.01,
        art: (v) => <FitPlot y={y} k={v} />,
      };
    },
    (ctx) => {
      const y = decayData(ctx.cond, ctx.seed);
      const k = num(ctx, 'k', bestK(y));
      const rss = profile(k, y).rss;
      return {
        id: 's',
        kind: 'read',
        title: 'Estimate the noise',
        instruction: `At your k the RSS is ${rss.toFixed(4)} with n = 25 points and 2 parameters. The residual SD is √(RSS / (n − 2)).`,
        why: 'The residuals estimate the measurement noise; compare with the true σ.',
        art: <div className="pk-formula">√({rss.toFixed(4)} / 23) = ?</div>,
        truth: Math.sqrt(rss / 23),
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const y = decayData(ctx.cond, ctx.seed);
    const k = num(ctx, 'k', bestK(y));
    const s = num(ctx, 's', Math.sqrt(profile(k, y).rss / 23));
    return {
      row: { k, s },
      headline: (
        <p style={{ margin: 0 }}>
          The least-squares rate is <strong>{bestK(y).toFixed(3)}</strong> (you set {k.toFixed(3)}; true 0.7), and the residual SD {s.toFixed(3)} estimates the noise σ = {ctx.cond}. Repeat at other noise levels: the scatter of k around 0.7 grows in proportion to σ.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k', label: 'fitted k', digits: 3 },
    { key: 's', label: 'residual SD', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'k', {
      xDomain: [0, 0.45],
      yDomain: [0.5, 0.9],
      xLabel: 'noise SD σ',
      yLabel: 'fitted k',
      curve: [[0, 0.7], [0.45, 0.7]],
    }),
});
