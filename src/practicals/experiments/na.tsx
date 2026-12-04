/**
 * Numerical Analysis practicals. Each one runs the real algorithms in the
 * browser, in double precision: bisection, Newton’s and the secant method
 * racing to a tolerance on x³ − 2x − 5; barycentric interpolation of the
 * Runge function at equispaced and Chebyshev nodes; and explicit and implicit
 * Euler on a stiff equation with a known exact solution. Nothing is faked;
 * only the condition and the learner’s choices change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. A race between root finders                                     */
/* ================================================================== */

const raceF = (x: number) => x * x * x - 2 * x - 5;
const raceD = (x: number) => 3 * x * x - 2;
/** The real root of x³ − 2x − 5. */
export const RACE_ROOT = 2.0945514815423265;

export type RaceResult = { bisect: number; newton: number; secant: number; errB: number; errN: number; errS: number };

/** Iterations each method needs on x³ − 2x − 5 to meet tolerance 10^(−d). */
export function rootRace(d: number): RaceResult {
  const tol = 10 ** -d;
  let a = 2;
  let b = 3;
  let bisect = 0;
  while (b - a > tol) {
    const m = (a + b) / 2;
    if (Math.sign(raceF(m)) === Math.sign(raceF(a))) a = m;
    else b = m;
    bisect++;
  }
  let x = 3;
  let newton = 0;
  for (;;) {
    const nx = x - raceF(x) / raceD(x);
    newton++;
    const step = Math.abs(nx - x);
    x = nx;
    if (step <= tol || newton >= 100) break;
  }
  let x0 = 2;
  let x1 = 3;
  let secant = 0;
  for (;;) {
    const f0 = raceF(x0);
    const f1 = raceF(x1);
    if (f1 === f0) break;
    const x2 = x1 - (f1 * (x1 - x0)) / (f1 - f0);
    secant++;
    const step = Math.abs(x2 - x1);
    x0 = x1;
    x1 = x2;
    if (step <= tol || secant >= 100) break;
  }
  return { bisect, newton, secant, errB: Math.abs((a + b) / 2 - RACE_ROOT), errN: Math.abs(x - RACE_ROOT), errS: Math.abs(x1 - RACE_ROOT) };
}

const raceCache = new Map<number, RaceResult>();
const race = (d: number) => {
  if (!raceCache.has(d)) raceCache.set(d, rootRace(d));
  return raceCache.get(d) as RaceResult;
};

const RACE_WAY = [
  { text: 'Run each method from the same start and count iterations until its step (or bracket) is below the tolerance', score: 1, why: 'Counting iterations to a common tolerance compares the methods fairly.' },
  { text: 'Run each method for five iterations and compare the last values by eye', score: 0.2, why: 'A fixed count hides how fast each one converges.' },
];

function Bars({ r }: { r: RaceResult }) {
  const rows: [string, number][] = [['bisection', r.bisect], ['secant', r.secant], ['Newton', r.newton]];
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="Iterations needed by each method">
      {rows.map(([name, n], i) => (
        <g key={name}>
          <text x="4" y={18 + 20 * i} fontSize="9" fill={INK} fontFamily="monospace">{name}</text>
          <rect x="70" y={9 + 20 * i} width={Math.min(220, 5 * n)} height="11" fill={i === 0 ? SAGE : WINE} opacity="0.7" />
          <text x={74 + Math.min(220, 5 * n)} y={18 + 20 * i} fontSize="9" fill={INK} fontFamily="monospace">{n}</text>
        </g>
      ))}
    </svg>
  );
}

export const RootRace = makePractical({
  id: 'root-race',
  recordTitle: 'Bisection, secant and Newton race to a tolerance',
  conditionLabel: 'tolerance 10^(−d)',
  conditions: [2, 4, 8, 12].map((d) => ({ value: d, label: `d = ${d}` })),
  summaryKey: 'bisect',
  predict: {
    question: 'To find the root of x³ − 2x − 5 to 12 decimal places, bisection on [2, 3] needs about 40 iterations. About how many does Newton’s method need from x₀ = 3?',
    options: ['About 40 as well', 'About 6', 'About 20'],
    answer: 1,
    explain: 'Quadratic convergence doubles the correct digits each step, so a handful of steps reach 12 digits.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs bisection on [2, 3], Newton’s method from 3 and the secant method from 2 and 3 on f(x) = x³ − 2x − 5, each until its bracket or step is at most 10^(−d), and counts the iterations.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare the three root finders?', why: 'Speed means iterations to a given accuracy.', options: RACE_WAY }),
    (ctx) => {
      const s = race(ctx.cond);
      return {
        id: 'bisect',
        kind: 'tune',
        title: 'Read the bisection count',
        instruction: `Bisection needed ${s.bisect} halvings to bring the bracket below 10^(−${ctx.cond}). Set the dial to that count.`,
        why: 'Theory: ⌈log₂(1/τ)⌉ = ⌈d log₂ 10⌉.',
        min: 0,
        max: 50,
        step: 1,
        start: 10,
        unit: '',
        control: 'Bisection iterations',
        truth: s.bisect,
        tolerance: 0.4,
        art: () => <Bars r={s} />,
      };
    },
    (ctx) => {
      const s = race(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with Newton',
        instruction: `Newton needed ${s.newton} steps and the secant method ${s.secant}. How many times as many iterations did bisection need as Newton (two decimals)?`,
        why: 'The ratio grows with d, because Newton’s count grows like log d.',
        art: <div className="pk-formula">{s.bisect} ÷ {s.newton} = ?</div>,
        truth: s.bisect / s.newton,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = race(ctx.cond);
    return {
      row: { bisect: s.bisect, secant: s.secant, newton: s.newton, theory: Math.ceil(ctx.cond * Math.log2(10)), yours: num(ctx, 'bisect', s.bisect) },
      headline: (
        <p style={{ margin: 0 }}>
          For 10^(−{ctx.cond}), bisection took <strong>{s.bisect}</strong> iterations, the secant method {s.secant} and Newton {s.newton}; all three ended within {Math.max(s.errB, s.errN, s.errS).toExponential(1)} of the root 2.0945514815.
        </p>
      ),
    };
  },
  columns: [
    { key: 'bisect', label: 'bisection', digits: 0 },
    { key: 'theory', label: '⌈d log₂ 10⌉', digits: 0 },
    { key: 'secant', label: 'secant', digits: 0 },
    { key: 'newton', label: 'Newton', digits: 0 },
    { key: 'yours', label: 'your count', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'bisect', {
      xDomain: [0, 13],
      yDomain: [0, 45],
      xLabel: 'digits d of the tolerance 10^(−d)',
      yLabel: 'bisection iterations',
      curve: Array.from({ length: 14 }, (_, d) => [d, d * Math.log2(10)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Runge’s phenomenon                                              */
/* ================================================================== */

const runge = (x: number) => 1 / (1 + 25 * x * x);
export const RUNGE_GRID = 1001;

/** Equispaced or Chebyshev nodes on [−1, 1] for degree n. */
export function rungeNodes(n: number, kind: 'equi' | 'cheb'): number[] {
  return Array.from({ length: n + 1 }, (_, k) => (kind === 'equi' ? -1 + (2 * k) / n : Math.cos(((2 * k + 1) * Math.PI) / (2 * n + 2))));
}

/** Maximum error of the degree-n interpolant of the Runge function on a 1001-point grid, by the barycentric formula. */
export function rungeError(n: number, kind: 'equi' | 'cheb'): number {
  const xs = rungeNodes(n, kind);
  const ys = xs.map(runge);
  const w = xs.map((xj, j) => 1 / xs.reduce((p, xk, k) => (k === j ? p : p * (xj - xk)), 1));
  let worst = 0;
  for (let i = 0; i < RUNGE_GRID; i++) {
    const x = -1 + (2 * i) / (RUNGE_GRID - 1);
    let numr = 0;
    let den = 0;
    let exact: number | null = null;
    for (let j = 0; j <= n; j++) {
      const d = x - xs[j];
      if (d === 0) {
        exact = ys[j];
        break;
      }
      numr += (w[j] / d) * ys[j];
      den += w[j] / d;
    }
    const p = exact ?? numr / den;
    worst = Math.max(worst, Math.abs(p - runge(x)));
  }
  return worst;
}

const rungeCache = new Map<string, number>();
const rerr = (n: number, kind: 'equi' | 'cheb') => {
  const key = `${kind}${n}`;
  if (!rungeCache.has(key)) rungeCache.set(key, rungeError(n, kind));
  return rungeCache.get(key) as number;
};

const RUNGE_WAY = [
  { text: 'Interpolate at both node sets and measure the largest error on a fine grid of 1001 points', score: 1, why: 'The maximum error over the interval is what Runge’s phenomenon is about.' },
  { text: 'Check the interpolant at the nodes', score: 0.1, why: 'It is exact there by construction.' },
];

function Nodes({ n }: { n: number }) {
  const eq = rungeNodes(n, 'equi');
  const ch = rungeNodes(n, 'cheb');
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label={`Equispaced and Chebyshev nodes for degree ${n}`}>
      <line x1="20" y1="15" x2="280" y2="15" stroke={INK} strokeWidth="0.6" />
      <line x1="20" y1="38" x2="280" y2="38" stroke={INK} strokeWidth="0.6" />
      {eq.map((x, i) => <circle key={`e${i}`} cx={150 + 130 * x} cy="15" r="2.5" fill={WINE} />)}
      {ch.map((x, i) => <circle key={`c${i}`} cx={150 + 130 * x} cy="38" r="2.5" fill={SAGE} />)}
    </svg>
  );
}

export const RungeNodes = makePractical({
  id: 'runge-nodes',
  recordTitle: 'Runge’s phenomenon and Chebyshev nodes',
  conditionLabel: 'degree n',
  conditions: [4, 8, 12, 16].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'eq',
  predict: {
    question: 'The smooth function 1/(1 + 25x²) is interpolated on [−1, 1] at 17 equally spaced points (degree 16). How large is the worst error?',
    options: ['Below 0.01: more points, more accuracy', 'About 0.1', 'Over 10'],
    answer: 2,
    explain: 'Equispaced interpolants of this function oscillate wildly near ±1; the error passes 14 at degree 16.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser interpolates the Runge function with the barycentric formula at n + 1 equally spaced nodes and at n + 1 Chebyshev nodes, and measures the largest error on {RUNGE_GRID} points of [−1, 1].
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you judge each interpolant?', why: 'Interpolants are exact at the nodes; the danger is between them.', options: RUNGE_WAY }),
    (ctx) => {
      const e = rerr(ctx.cond, 'equi');
      return {
        id: 'eq',
        kind: 'tune',
        title: 'Read the equispaced error',
        instruction: `At equally spaced nodes the largest error is ${e.toFixed(4)}. Set the dial to it.`,
        why: 'The node polynomial is largest near the ends for equal spacing.',
        min: 0,
        max: 16,
        step: 0.001,
        start: 1,
        unit: '',
        control: 'Maximum error (equispaced)',
        truth: e,
        tolerance: 0.005,
        art: () => <Nodes n={ctx.cond} />,
      };
    },
    (ctx) => {
      const e = rerr(ctx.cond, 'equi');
      const c = rerr(ctx.cond, 'cheb');
      return {
        id: 'cheb',
        kind: 'read',
        title: 'Compare with Chebyshev nodes',
        instruction: `At Chebyshev nodes the largest error is ${c.toFixed(5)}. Compute equispaced ÷ Chebyshev (one decimal).`,
        why: 'Clustering nodes near ±1 shrinks the node polynomial there.',
        art: <div className="pk-formula">{e.toFixed(4)} ÷ {c.toFixed(5)} = ?</div>,
        truth: e / c,
        tolerance: 0.1,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = rerr(ctx.cond, 'equi');
    const c = rerr(ctx.cond, 'cheb');
    return {
      row: { eq: e, cheb: c, ratio: e / c, yours: num(ctx, 'eq', e) },
      headline: (
        <p style={{ margin: 0 }}>
          At degree {ctx.cond} the equispaced interpolant errs by up to <strong>{e.toFixed(3)}</strong>, the Chebyshev one by {c.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'eq', label: 'equispaced error', digits: 4 },
    { key: 'cheb', label: 'Chebyshev error', digits: 5 },
    { key: 'ratio', label: 'ratio', digits: 1 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'eq', {
      xDomain: [2, 17],
      yDomain: [0, 16],
      xLabel: 'degree n (dashed: Chebyshev nodes)',
      yLabel: 'maximum error, equispaced nodes',
      curve: Array.from({ length: 15 }, (_, i) => [i + 2, rerr(i + 2, 'cheb')] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. A stiff equation                                                */
/* ================================================================== */

/** Exact solution of y′ = −50(y − cos t), y(0) = 0. */
export const stiffExact = (t: number) => (2500 / 2501) * Math.cos(t) + (50 / 2501) * Math.sin(t) - (2500 / 2501) * Math.exp(-50 * t);

/** Explicit and implicit Euler on y′ = −50(y − cos t) from 0 to 1 with step h; errors at t = 1. */
export function stiffEuler(h: number): { explicit: number; implicit: number; errEx: number; errIm: number } {
  const n = Math.round(1 / h);
  let ye = 0;
  let yi = 0;
  for (let k = 0; k < n; k++) {
    const t = k * h;
    ye = ye + h * -50 * (ye - Math.cos(t));
    yi = (yi + 50 * h * Math.cos(t + h)) / (1 + 50 * h);
  }
  const y = stiffExact(1);
  return { explicit: ye, implicit: yi, errEx: Math.abs(ye - y), errIm: Math.abs(yi - y) };
}

const stiffCache = new Map<number, ReturnType<typeof stiffEuler>>();
const stiff = (h: number) => {
  if (!stiffCache.has(h)) stiffCache.set(h, stiffEuler(h));
  return stiffCache.get(h) as ReturnType<typeof stiffEuler>;
};

const STIFF_WAY = [
  { text: 'Run both Euler methods to t = 1 and compare each with the exact solution', score: 1, why: 'The exact solution makes the error measurable.' },
  { text: 'Run only the explicit method, since it is cheaper per step', score: 0.2, why: 'The comparison is the point of the experiment.' },
];

function Factor({ h }: { h: number }) {
  const f = 1 - 50 * h;
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label={`Explicit Euler factor ${f.toFixed(2)}`}>
      <line x1="20" y1="25" x2="280" y2="25" stroke={INK} strokeWidth="0.8" />
      {[-2, -1, 0, 1].map((v) => (
        <g key={v}>
          <line x1={210 + 60 * v} y1="20" x2={210 + 60 * v} y2="30" stroke={INK} strokeWidth="0.8" />
          <text x={210 + 60 * v} y="44" fontSize="9" textAnchor="middle" fill={INK} fontFamily="monospace">{v}</text>
        </g>
      ))}
      <rect x="90" y="21" width="180" height="8" fill={SAGE} opacity="0.3" />
      <circle cx={210 + 60 * f} cy="25" r="5" fill={WINE} />
    </svg>
  );
}

export const StiffStep = makePractical({
  id: 'stiff-step',
  recordTitle: 'Explicit and implicit Euler on a stiff equation',
  conditionLabel: 'step h',
  conditions: [0.01, 0.025, 0.04, 0.05].map((h) => ({ value: h, label: `h = ${h}` })),
  summaryKey: 'logEx',
  predict: {
    question: 'y′ = −50(y − cos t) has a smooth solution close to cos t after a brief transient. What happens to explicit Euler with h = 0.05, twenty steps to t = 1?',
    options: ['It is accurate to about 10⁻³', 'It blows up to thousands', 'It is exact'],
    answer: 1,
    explain: 'Each step multiplies the fast component by 1 − 50h = −1.5, and 1.5²⁰ ≈ 3300.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser steps y′ = −50(y − cos t), y(0) = 0, from 0 to 1 with explicit Euler and with implicit Euler (solving the linear equation each step), and compares both with the exact solution at t = 1.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare the two methods?', why: 'Stability shows up as error growth.', options: STIFF_WAY }),
    (ctx) => {
      const s = stiff(ctx.cond);
      const l = Math.log10(s.errEx);
      return {
        id: 'logEx',
        kind: 'tune',
        title: 'Read the explicit error',
        instruction: `Explicit Euler ends at ${s.explicit.toPrecision(6)}, an error of ${s.errEx.toExponential(3)}. Set the dial to log₁₀ of the error (${l.toFixed(3)}).`,
        why: 'Explicit Euler is stable here only for h ≤ 0.04.',
        min: -6,
        max: 4,
        step: 0.01,
        start: 0,
        unit: '',
        control: 'log₁₀ |error|, explicit',
        truth: l,
        tolerance: 0.02,
        art: () => <Factor h={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = stiff(ctx.cond);
      return {
        id: 'im',
        kind: 'read',
        title: 'Read the implicit error',
        instruction: `Implicit Euler ends at ${s.implicit.toPrecision(8)}; the exact value is ${stiffExact(1).toPrecision(8)}. Give the implicit error × 10⁴ (two decimals).`,
        why: 'Implicit Euler is stable for every h; its error is first-order accuracy only.',
        art: <div className="pk-formula">|{s.implicit.toFixed(7)} − {stiffExact(1).toFixed(7)}| × 10⁴ = ?</div>,
        truth: 1e4 * s.errIm,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = stiff(ctx.cond);
    return {
      row: { logEx: Math.log10(s.errEx), errEx: s.errEx, errIm: s.errIm, factor: 1 - 50 * ctx.cond, yours: num(ctx, 'logEx', Math.log10(s.errEx)) },
      headline: (
        <p style={{ margin: 0 }}>
          With h = {ctx.cond}, explicit Euler errs by <strong>{s.errEx.toExponential(2)}</strong> and implicit Euler by {s.errIm.toExponential(2)} (explicit factor 1 − 50h = {(1 - 50 * ctx.cond).toFixed(2)}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'errEx', label: 'explicit error', digits: 6 },
    { key: 'errIm', label: 'implicit error', digits: 6 },
    { key: 'factor', label: '1 − 50h', digits: 2 },
    { key: 'logEx', label: 'log₁₀ explicit', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'logEx', {
      xDomain: [0, 0.055],
      yDomain: [-6, 4],
      xLabel: 'step h (dashed: implicit Euler)',
      yLabel: 'log₁₀ |error at t = 1|',
      curve: [0.005, 0.01, 0.02, 0.025, 0.04, 0.05].map((h) => [h, Math.log10(stiffEuler(h).errIm)] as [number, number]),
    }),
});
