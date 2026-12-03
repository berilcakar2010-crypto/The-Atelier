/**
 * Linear Algebra practicals. Each one runs a real computation in the
 * browser: power iteration on a symmetric matrix, Gaussian elimination on
 * Hilbert matrices in floating point, and a random surfer on a small web
 * graph compared with its PageRank eigenvector. Nothing is faked; only the
 * condition, the seed and the learner's choices change between runs.
 */
import { rng, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Power iteration: speed set by the eigenvalue ratio                */
/* ================================================================== */

export const POWER_TOL = 1e-6;

/**
 * Power iteration on A = 3(v₁v₁ᵀ + r·v₂v₂ᵀ), with v₁ = (cos θ, sin θ) and v₂
 * perpendicular, starting at angle a₀ from v₁. Returns the number of
 * multiplications until the angle error |sin| falls below 10⁻⁶, the log₁₀
 * errors along the way and the Rayleigh quotient at the end.
 */
export function powerRun(r: number, theta: number, a0: number) {
  const v1 = [Math.cos(theta), Math.sin(theta)];
  const v2 = [-Math.sin(theta), Math.cos(theta)];
  const A = [
    [3 * (v1[0] * v1[0] + r * v2[0] * v2[0]), 3 * (v1[0] * v1[1] + r * v2[0] * v2[1])],
    [3 * (v1[1] * v1[0] + r * v2[1] * v2[0]), 3 * (v1[1] * v1[1] + r * v2[1] * v2[1])],
  ];
  let x = [Math.cos(a0) * v1[0] + Math.sin(a0) * v2[0], Math.cos(a0) * v1[1] + Math.sin(a0) * v2[1]];
  const errs: number[] = [];
  let k = 0;
  for (; k <= 1000; k++) {
    const nx = Math.hypot(x[0], x[1]);
    const err = Math.abs(x[0] * v2[0] + x[1] * v2[1]) / nx;
    errs.push(Math.log10(Math.max(err, 1e-17)));
    if (err < POWER_TOL) break;
    const y = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
    const ny = Math.hypot(y[0], y[1]);
    x = [y[0] / ny, y[1] / ny];
  }
  const Ax = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]];
  const rayleigh = (x[0] * Ax[0] + x[1] * Ax[1]) / (x[0] * x[0] + x[1] * x[1]);
  return { k, errs, rayleigh };
}
/** The seeded matrix orientation θ and starting angle a₀ ∈ [0.2, 1.2] rad. */
export function powerSetup(seed: number) {
  const g = rng(seed);
  return { theta: g() * Math.PI, a0: 0.2 + g() };
}
/** Predicted iterations: tan aₖ = rᵏ tan a₀, so k = ln(10⁻⁶ / tan a₀) / ln r. */
export const powerTheory = (r: number, a0: number) => Math.log(POWER_TOL / Math.tan(a0)) / Math.log(r);

const POWER_WAY = [
  { text: 'Multiply by A and rescale to length 1 every step', score: 1, why: 'Rescaling keeps the numbers finite; only the direction matters.' },
  { text: 'Multiply by A and never rescale', score: 0.4, why: 'With λ₁ = 3 the length grows as 3ᵏ and overflows after about 650 steps; the direction is the same, but long runs break.' },
];

function ErrPlot({ errs, cursor }: { errs: number[]; cursor: number }) {
  const tick = errs.length > 100 ? 20 : errs.length > 40 ? 10 : errs.length > 15 ? 5 : 2;
  const kMax = Math.ceil((errs.length + 3) / tick) * tick;
  const X = (k: number) => 30 + (k / kMax) * 230;
  const Y = (l: number) => 20 + (-l / 8) * 120;
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 380 }} aria-label="Log error of the power iteration against the step">
      <line x1="30" y1="20" x2="30" y2="140" stroke={INK} />
      <line x1="30" y1="140" x2="260" y2="140" stroke={INK} />
      {[0, -2, -4, -6, -8].map((l) => (
        <text key={l} x="26" y={Y(l) + 3} fontSize="7.5" textAnchor="end" fill={INK}>{`1e${l}`}</text>
      ))}
      <line x1="30" y1={Y(-6)} x2="260" y2={Y(-6)} stroke={SAGE} strokeDasharray="4 3" />
      <path d={errs.map((l, k) => `${k ? 'L' : 'M'}${X(k)} ${Y(Math.max(l, -8))}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.5" />
      <line x1={X(cursor)} y1="20" x2={X(cursor)} y2="140" stroke={CAMEL} strokeWidth="2" strokeDasharray="3 2" />
      {Array.from({ length: kMax / tick + 1 }, (_, i) => i * tick).map((k) => (
        <g key={k}>
          <line x1={X(k)} y1="140" x2={X(k)} y2="144" stroke={INK} />
          <text x={X(k)} y="152" fontSize="7" textAnchor="middle" fill={INK}>{k}</text>
        </g>
      ))}
      <text x="145" y="164" fontSize="8" textAnchor="middle" fill={INK}>iteration k</text>
      <text x="255" y={Y(-6) - 4} fontSize="7.5" textAnchor="end" fill={INK}>tolerance</text>
    </svg>
  );
}

export const PowerIteration = makePractical({
  id: 'power-iteration',
  recordTitle: 'Power-iteration steps against the eigenvalue ratio',
  conditionLabel: 'Ratio |λ₂/λ₁|',
  conditions: [0.9, 0.7, 0.5, 0.2].map((r) => ({ value: r, label: `r = ${r}` })),
  summaryKey: 'k',
  predict: {
    question: 'The second eigenvalue moves closer to the first (the ratio rises from 0.5 to 0.9). What happens to the number of steps power iteration needs?',
    options: ['It barely changes', 'It grows several times', 'It falls'],
    answer: 1,
    explain: 'The error shrinks by the factor r each step, so the steps grow like 1/|ln r|: about 20 at r = 0.5 but about 130 at r = 0.9.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A symmetric 2 × 2 matrix has eigenvalues 3 and 3r, at an orientation and starting vector set by a seeded generator. Your browser multiplies by the matrix over and over and plots how far the vector still is from the top eigenvector. Count the steps to reach 10⁻⁶, then compare with the prediction from the eigenvalue ratio.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Set up the iteration', instruction: 'How will you repeat the multiplication?', why: 'Power iteration only needs the direction of the vector.', options: POWER_WAY }),
    (ctx) => {
      const { theta, a0 } = powerSetup(ctx.seed);
      const run = powerRun(ctx.cond, theta, a0);
      return {
        id: 'k',
        kind: 'tune',
        title: 'Count the steps',
        instruction: 'Move the dashed line to the first step where the error is below the tolerance line (10⁻⁶).',
        why: 'The curve is straight on a log scale: each step removes the same fraction of the error.',
        min: 0,
        max: 200,
        step: 1,
        start: 100,
        unit: 'steps',
        control: 'Iterations',
        truth: run.k,
        tolerance: 0.5,
        art: (v) => <ErrPlot errs={run.errs} cursor={v} />,
      };
    },
    (ctx) => {
      const { a0 } = powerSetup(ctx.seed);
      return {
        id: 'kTh',
        kind: 'read',
        title: 'Predict the steps',
        instruction: `The start was ${a0.toFixed(3)} rad from the top eigenvector, so tan a₀ = ${Math.tan(a0).toFixed(3)}. Each step multiplies the tangent by r = ${ctx.cond}. Solve rᵏ · tan a₀ = 10⁻⁶ for k.`,
        why: 'This is why the gap between the top two eigenvalues sets the speed of the method.',
        art: <div className="pk-formula">k = ln(10⁻⁶ / {Math.tan(a0).toFixed(3)}) / ln {ctx.cond} = ?</div>,
        truth: powerTheory(ctx.cond, a0),
        tolerance: 0.15,
        unit: 'steps',
      };
    },
  ],
  outcome: (ctx) => {
    const { theta, a0 } = powerSetup(ctx.seed);
    const run = powerRun(ctx.cond, theta, a0);
    const k = num(ctx, 'k', run.k);
    const kTh = num(ctx, 'kTh', powerTheory(ctx.cond, a0));
    return {
      row: { k, kTh },
      headline: (
        <p style={{ margin: 0 }}>
          With r = {ctx.cond} the iteration took <strong>{run.k}</strong> steps (you counted {k}); the prediction was {kTh.toFixed(1)}, so the count is the next whole number. The Rayleigh quotient at the end was {run.rayleigh.toFixed(6)}, against λ₁ = 3. Try a ratio near 1: the steps blow up as 1/|ln r|.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k', label: 'steps', digits: 0 },
    { key: 'kTh', label: 'predicted', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'k', {
      xDomain: [0.1, 1],
      yDomain: [0, 160],
      xLabel: 'eigenvalue ratio r',
      yLabel: 'steps to 10⁻⁶',
      curve: Array.from({ length: 30 }, (_, i) => 0.15 + i * 0.026).map((r) => [r, powerTheory(r, 0.7)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Hilbert matrices: the condition number in action                 */
/* ================================================================== */

export const EPS = 2 ** -52;

/** The n × n Hilbert matrix Hᵢⱼ = 1/(i + j + 1), indices from 0. */
export const hilbert = (n: number) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => 1 / (i + j + 1)));

function binom(n: number, k: number) {
  if (k < 0 || k > n) return 0;
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return Math.round(c);
}
/** The exact inverse of the Hilbert matrix (integer entries), from the closed form. */
export function hilbertInverse(n: number) {
  return Array.from({ length: n }, (_, a) =>
    Array.from({ length: n }, (_, b) => {
      const i = a + 1;
      const j = b + 1;
      return (-1) ** (i + j) * (i + j - 1) * binom(n + i - 1, n - j) * binom(n + j - 1, n - i) * binom(i + j - 2, i - 1) ** 2;
    }),
  );
}
const normInf = (M: number[][]) => Math.max(...M.map((row) => row.reduce((s, v) => s + Math.abs(v), 0)));
/** cond∞(H) = ‖H‖∞ ‖H⁻¹‖∞, using the exact inverse. */
export const hilbertCond = (n: number) => normInf(hilbert(n)) * normInf(hilbertInverse(n));

/** Solves Ax = b by Gaussian elimination with partial pivoting, in double precision. */
export function gaussSolve(A0: number[][], b0: number[]) {
  const n = b0.length;
  const A = A0.map((r) => r.slice());
  const b = b0.slice();
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = c + 1; r < n; r++) {
      const m = A[r][c] / A[c][c];
      for (let k = c; k < n; k++) A[r][k] -= m * A[c][k];
      b[r] -= m * b[c];
    }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k];
    x[r] = s / A[r][r];
  }
  return x;
}
/** Seeded true solution with entries ±[1, 2]. */
export function hilbertTruth(n: number, seed: number) {
  const g = rng(seed);
  return Array.from({ length: n }, () => (g() < 0.5 ? -1 : 1) * (1 + g()));
}
/** Solves H x = H x_true and returns the relative errors in x and in the residual (∞-norms). */
export function hilbertRun(n: number, seed: number) {
  const H = hilbert(n);
  const xt = hilbertTruth(n, seed);
  const mul = (x: number[]) => H.map((row) => row.reduce((s, v, j) => s + v * x[j], 0));
  const b = mul(xt);
  const x = gaussSolve(H, b);
  const mx = (v: number[]) => Math.max(...v.map(Math.abs));
  const err = mx(x.map((v, i) => v - xt[i])) / mx(xt);
  const Hx = mul(x);
  const res = mx(b.map((v, i) => v - Hx[i])) / mx(b);
  return { err, res, x, xt };
}

const HIL_JUDGE = [
  { text: 'Compare x̂ with the true solution I chose', score: 1, why: 'Knowing the answer is what makes this a fair test of the method.' },
  { text: 'Check that the residual b − Hx̂ is small', score: 0.3, why: 'The residual stays near 10⁻¹⁶ even when x̂ is badly wrong: an ill-conditioned matrix hides its errors.' },
];

function LogBar({ res, err, cursor }: { res: number; err: number; cursor: number }) {
  const X = (l: number) => 20 + ((l + 17) / 19) * 240;
  const pos = (v: number) => X(Math.max(-17, Math.min(2, Math.log10(Math.max(v, 1e-17)))));
  return (
    <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 380 }} aria-label="Residual and error on a log scale">
      <line x1={X(-17)} y1="80" x2={X(2)} y2="80" stroke={INK} />
      {[-16, -12, -8, -4, 0].map((k) => (
        <g key={k}>
          <line x1={X(k)} y1="76" x2={X(k)} y2="84" stroke={INK} />
          <text x={X(k)} y="96" fontSize="7.5" textAnchor="middle" fill={INK}>1e{k}</text>
        </g>
      ))}
      <circle cx={pos(res)} cy="40" r="5" fill={CAMEL} />
      <text x={pos(res)} y="28" fontSize="8" textAnchor="middle" fill={INK}>residual</text>
      <circle cx={pos(err)} cy="60" r="5" fill={WINE} />
      <text x={pos(err)} y="52" fontSize="8" textAnchor="middle" fill={INK}>error ?</text>
      <line x1={X(cursor)} y1="44" x2={X(cursor)} y2="86" stroke={WINE} strokeWidth="2" strokeDasharray="3 2" />
    </svg>
  );
}

export const HilbertCondition = makePractical({
  id: 'hilbert-condition',
  recordTitle: 'Solution error against the size of a Hilbert matrix',
  conditionLabel: 'Size n',
  conditions: [4, 6, 8, 10, 12].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'logErr',
  predict: {
    question: 'Gaussian elimination with pivoting solves Hx = b in double precision (about 16 digits). As the Hilbert matrix grows from 4 × 4 to 12 × 12, how many correct digits survive?',
    options: ['All 16, the method is exact', 'Fewer and fewer, down to almost none', 'Exactly 8 every time'],
    answer: 1,
    explain: 'The error is roughly cond(H) × 10⁻¹⁶, and cond(H) grows about 30-fold with each extra row: by n = 12 it is near 10¹⁶.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Choose a true solution x (seeded), form b = Hx with the Hilbert matrix Hᵢⱼ = 1/(i + j − 1), and let your browser solve Hx̂ = b by Gaussian elimination with partial pivoting in ordinary double precision. Read how far x̂ is from x, and compare it with the bound from the condition number.
    </p>
  ),
  steps: [
    () => ({ id: 'judge', kind: 'choice', title: 'How will you judge the answer?', instruction: 'What tells you whether x̂ is accurate?', why: 'A small residual is not the same as a small error.', options: HIL_JUDGE }),
    (ctx) => {
      const { err, res } = hilbertRun(ctx.cond, ctx.seed);
      return {
        id: 'logErr',
        kind: 'tune',
        title: 'Read the error',
        instruction: 'Move the dashed line to the relative error ‖x̂ − x‖∞ / ‖x‖∞ (the residual is shown for comparison).',
        why: 'Errors span many orders of magnitude, so read them on a log scale.',
        min: -17,
        max: 2,
        step: 0.05,
        start: -8,
        unit: 'log₁₀',
        control: 'Error exponent',
        truth: Math.log10(Math.max(err, 1e-17)),
        tolerance: 0.25,
        art: (v) => <LogBar res={res} err={err} cursor={v} />,
      };
    },
    (ctx) => {
      const c = hilbertCond(ctx.cond);
      return {
        id: 'logBound',
        kind: 'read',
        title: 'The condition-number estimate',
        instruction: `For n = ${ctx.cond}, cond∞(H) = ‖H‖∞‖H⁻¹‖∞ = ${c.toExponential(3)} (from the exact integer inverse). Machine epsilon is 2⁻⁵² ≈ 2.22 × 10⁻¹⁶. Give log₁₀(cond × ε).`,
        why: 'The relative error of a backward-stable solver is at most about cond × ε.',
        art: <div className="pk-formula">log₁₀({c.toExponential(3)} × 2.22 × 10⁻¹⁶) = ?</div>,
        truth: Math.log10(c * EPS),
        tolerance: 0.05,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const { err, res } = hilbertRun(ctx.cond, ctx.seed);
    const logErr = num(ctx, 'logErr', Math.log10(Math.max(err, 1e-17)));
    const logBound = num(ctx, 'logBound', Math.log10(hilbertCond(ctx.cond) * EPS));
    return {
      row: { logErr, logBound },
      headline: (
        <p style={{ margin: 0 }}>
          At n = {ctx.cond} the error was <strong>{err.toExponential(2)}</strong> while the residual was only {res.toExponential(2)}; the bound cond × ε is 10^{logBound.toFixed(1)}. About {Math.max(0, -Math.log10(Math.max(err, 1e-17))).toFixed(0)} correct digits survived. Grow n and watch them disappear.
        </p>
      ),
    };
  },
  columns: [
    { key: 'logErr', label: 'log₁₀ error', digits: 2 },
    { key: 'logBound', label: 'log₁₀ cond·ε', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logErr', {
      xDomain: [3, 13],
      yDomain: [-17, 2],
      xLabel: 'matrix size n',
      yLabel: 'log₁₀ relative error',
      curve: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => [n, Math.log10(hilbertCond(n) * EPS)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. PageRank: a random surfer and the stationary eigenvector          */
/* ================================================================== */

export const PAGES = ['A', 'B', 'C', 'D', 'E'];
/** Links of the small web: E has no links out (a dangling page). */
export const LINKS: number[][] = [[1, 2, 4], [2], [0], [0, 2], []];
export const DAMP = 0.85;

/** Google matrix row for page i: follow a link with probability 0.85 (any page if dangling), else jump anywhere. */
function rowOf(i: number) {
  const n = PAGES.length;
  const out = LINKS[i];
  return Array.from({ length: n }, (_, j) => (1 - DAMP) / n + DAMP * (out.length ? (out.includes(j) ? 1 / out.length : 0) : 1 / n));
}
/** The PageRank vector: the stationary distribution, by 500 steps of the power method. */
export function pagerank() {
  const n = PAGES.length;
  const G = PAGES.map((_, i) => rowOf(i));
  let p = new Array(n).fill(1 / n);
  for (let it = 0; it < 500; it++) p = p.map((_, j) => p.reduce((s, pi, i) => s + pi * G[i][j], 0));
  return p;
}
/** A seeded random surfer from page A for N clicks; returns the share of visits to each page. */
export function surf(N: number, seed: number) {
  const g = rng(seed);
  const n = PAGES.length;
  const counts = new Array(n).fill(0);
  let at = 0;
  for (let s = 0; s < N; s++) {
    const out = LINKS[at];
    if (g() < 1 - DAMP || out.length === 0) at = Math.floor(g() * n);
    else at = out[Math.floor(g() * out.length)];
    counts[at]++;
  }
  return counts.map((c) => c / N);
}
const r4 = (v: number) => Math.round(v * 1e4) / 1e4;
/** Total-variation distance ½Σ|f − π| between the visit shares and PageRank, from the four-decimal values shown. */
export function surfTv(N: number, seed: number) {
  const f = surf(N, seed).map(r4);
  const p = pagerank().map(r4);
  return 0.5 * f.reduce((s, v, i) => s + Math.abs(v - p[i]), 0);
}
/** Reference constant for the 1/√N line, fitted by the checker over 40 seeds (see docs/verification/math-practicals.md). */
export const TV_CONST = 0.58;

const SURF_RULE = [
  { text: 'With probability 0.15, or at a page with no links, jump to a random page', score: 1, why: 'The jumps make every page reachable, so there is one stationary distribution and the surfer finds it.' },
  { text: 'Only ever follow links', score: 0.4, why: 'The surfer would be stuck at E, which has no links out, and D could never be reached again.' },
];

function Visits({ f, cursor }: { f: number[]; cursor: number }) {
  const Y = (v: number) => 140 - v * 260;
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 380 }} aria-label="Share of visits to each page">
      <line x1="30" y1="140" x2="260" y2="140" stroke={INK} />
      <line x1="30" y1="10" x2="30" y2="140" stroke={INK} />
      {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
        <text key={v} x="26" y={Y(v) + 3} fontSize="7.5" textAnchor="end" fill={INK}>{v.toFixed(1)}</text>
      ))}
      {f.map((v, i) => (
        <g key={i}>
          <rect x={45 + i * 43} y={Y(v)} width="28" height={140 - Y(v)} fill={i === 2 ? WINE : CAMEL} opacity="0.85" />
          <text x={59 + i * 43} y="153" fontSize="9" textAnchor="middle" fill={INK}>{PAGES[i]}</text>
        </g>
      ))}
      <line x1="30" y1={Y(cursor)} x2="260" y2={Y(cursor)} stroke={WINE} strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="258" y={Y(cursor) - 3} fontSize="7.5" textAnchor="end" fill={INK}>your C</text>
    </svg>
  );
}

export const PagerankSurfer = makePractical({
  id: 'pagerank-surfer',
  recordTitle: 'A random surfer against the PageRank eigenvector',
  conditionLabel: 'Clicks N',
  conditions: [100, 1000, 10000, 100000].map((n) => ({ value: n, label: n.toLocaleString('en-GB') })),
  summaryKey: 'logTv',
  predict: {
    question: 'The surfer clicks 100 times as long. How much closer do the visit shares get to the PageRank vector?',
    options: ['About 100 times closer', 'About 10 times closer', 'No closer'],
    answer: 1,
    explain: 'Visit shares are averages along the walk, so their error falls like 1/√N, as for any average.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Five pages link to each other; page E links nowhere. A random surfer starts at A and clicks N times (a seeded generator decides each click). PageRank is the eigenvector of the Google matrix for eigenvalue 1, the share of time the surfer spends on each page in the long run. Your browser runs the walk and computes the eigenvector; compare them.
    </p>
  ),
  steps: [
    () => ({ id: 'rule', kind: 'choice', title: 'Set the surfer’s rule', instruction: 'What does the surfer do at each click?', why: 'The Perron–Frobenius theorem needs every page to reach every other.', options: SURF_RULE }),
    (ctx) => {
      const f = surf(ctx.cond, ctx.seed);
      return {
        id: 'fC',
        kind: 'tune',
        title: 'Read the share of visits to C',
        instruction: 'Move the dashed line to the top of bar C.',
        why: 'The share of time on a page estimates its PageRank.',
        min: 0,
        max: 0.5,
        step: 0.002,
        start: 0.1,
        unit: '',
        control: 'Share of visits to C',
        truth: f[2],
        tolerance: 0.008,
        art: (v) => <Visits f={f} cursor={v} />,
      };
    },
    (ctx) => {
      const f = surf(ctx.cond, ctx.seed).map(r4);
      const p = pagerank().map(r4);
      const tv = surfTv(ctx.cond, ctx.seed);
      return {
        id: 'tv',
        kind: 'read',
        title: 'How far from PageRank?',
        instruction: `Visit shares: ${f.map((v, i) => `${PAGES[i]} ${v.toFixed(4)}`).join(', ')}. PageRank: ${p.map((v, i) => `${PAGES[i]} ${v.toFixed(4)}`).join(', ')}. Give the total-variation distance ½ Σ |share − PageRank|.`,
        why: 'One number for how far the whole distribution is from the eigenvector.',
        art: <div className="pk-formula">½ (|Δ_A| + |Δ_B| + |Δ_C| + |Δ_D| + |Δ_E|) = ?</div>,
        truth: tv,
        tolerance: 0.001 + 0.05 * tv,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const f = surf(ctx.cond, ctx.seed);
    const p = pagerank();
    const tv = num(ctx, 'tv', surfTv(ctx.cond, ctx.seed));
    const fC = num(ctx, 'fC', f[2]);
    return {
      row: { fC, logTv: Math.log10(Math.max(tv, 1e-5)) },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond.toLocaleString('en-GB')} clicks the surfer spent {(f[2] * 100).toFixed(1)}% of the time on C; its PageRank is <strong>{(p[2] * 100).toFixed(1)}%</strong> (A, the only page C links to, has the most: {(p[0] * 100).toFixed(1)}%). The whole distribution was {tv.toFixed(4)} away in total variation. Multiply N by 100 and the distance falls about tenfold.
        </p>
      ),
    };
  },
  columns: [
    { key: 'fC', label: 'share on C', digits: 3 },
    { key: 'logTv', label: 'log₁₀ distance', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logTv', {
      xDomain: [1.8, 5.2],
      yDomain: [-3.5, 0],
      xLabel: 'log₁₀ N',
      yLabel: 'log₁₀ distance to PageRank',
      x: (n) => Math.log10(n),
      curve: [2, 5].map((l) => [l, Math.log10(TV_CONST) - l / 2] as [number, number]),
    }),
});
