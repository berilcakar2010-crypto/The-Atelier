/**
 * Real Analysis practicals. Each one runs a real computation in the browser:
 * upper and lower Darboux sums for e^(−x²) on [0, 1], partial sums of the
 * Leibniz series for π, and Bernstein polynomials approximating |x − ½|.
 * Nothing is faked; only the condition and the learner’s choices change
 * between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const fmtN = (n: number) => n.toLocaleString('en-GB');

/* ================================================================== */
/* 1. Darboux sums                                                      */
/* ================================================================== */

const gauss = (x: number) => Math.exp(-x * x);
/** Upper and lower Darboux sums of e^(−x²) on [0, 1] with n equal pieces (f is decreasing). */
export function darboux(n: number) {
  let U = 0;
  let L = 0;
  for (let i = 0; i < n; i++) {
    U += gauss(i / n) / n;
    L += gauss((i + 1) / n) / n;
  }
  return { U, L, gap: U - L };
}
/** ∫₀¹ e^(−x²) dx by Simpson’s rule with 20,000 panels. */
export function gaussIntegral(): number {
  const N = 20000;
  const h = 1 / N;
  let s = gauss(0) + gauss(1);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * gauss(i * h);
  return (s * h) / 3;
}
export const GAUSS_INTEGRAL = gaussIntegral();

const DARBOUX_WAY = [
  { text: 'On each piece take the largest value (left end, since f decreases) for U and the smallest (right end) for L', score: 1, why: 'For a decreasing function the supremum on a piece is at its left end and the infimum at its right end.' },
  { text: 'Use the midpoint value for both sums', score: 0.3, why: 'A midpoint sum is a good estimate, but it is neither an upper nor a lower bound.' },
];

function Bars({ n, cursor }: { n: number; cursor: number }) {
  const X = (x: number) => 20 + x * 260;
  const Y = (y: number) => 130 - y * 110;
  const curve = Array.from({ length: 101 }, (_, i) => [i / 100, gauss(i / 100)]);
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="Upper and lower rectangles under e to the minus x squared">
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={X(i / n)} y={Y(gauss(i / n))} width={260 / n} height={Y(0) - Y(gauss(i / n))} fill={WINE} opacity="0.18" stroke={WINE} strokeWidth="0.4" />
          <rect x={X(i / n)} y={Y(gauss((i + 1) / n))} width={260 / n} height={Y(0) - Y(gauss((i + 1) / n))} fill={SAGE} opacity="0.35" />
        </g>
      ))}
      <path d={curve.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(' ')} fill="none" stroke={INK} strokeWidth="1.2" />
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const DarbouxSums = makePractical({
  id: 'darboux-sums',
  recordTitle: 'Upper and lower sums for e^(−x²) on [0, 1]',
  conditionLabel: 'pieces n',
  conditions: [4, 8, 16, 32].map((n) => ({ value: n, label: `n = ${n} pieces` })),
  summaryKey: 'gap',
  predict: {
    question: 'For a decreasing function on [0, 1], doubling the number of pieces changes the gap U − L by what factor?',
    options: ['It halves', 'It quarters', 'It stays the same'],
    answer: 0,
    explain: 'For a monotone function the sums telescope: U − L = (f(0) − f(1))/n, so the gap halves when n doubles.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser computes the upper and lower Darboux sums of e^(−x²) on [0, 1] with n equal pieces and compares them with the integral, computed by Simpson’s rule. This function has no elementary antiderivative, so the sums are a genuine way to pin the integral down.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the heights', instruction: 'How will you build the upper and lower sums?', why: 'Darboux sums use the supremum and infimum on each piece.', options: DARBOUX_WAY }),
    (ctx) => {
      const { U } = darboux(ctx.cond);
      return {
        id: 'upper',
        kind: 'tune',
        title: 'Read the upper sum',
        instruction: `With ${ctx.cond} pieces the upper sum is ${U.toFixed(4)}. Set the dial to it.`,
        why: 'The upper sum is an upper bound for the integral for every partition.',
        min: 0.7,
        max: 0.9,
        step: 0.0001,
        start: 0.8,
        unit: '',
        control: 'Upper sum U',
        truth: U,
        tolerance: 0.0005,
        art: (v) => <Bars n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const { U, L, gap } = darboux(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compute the gap',
        instruction: `The lower sum is ${L.toFixed(4)}. Compute U − L (four decimals).`,
        why: 'The integral lies inside [L, U]; the gap is the guaranteed error.',
        art: <div className="pk-formula">{U.toFixed(4)} − {L.toFixed(4)} = ?</div>,
        truth: gap,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const { U, L, gap } = darboux(ctx.cond);
    return {
      row: { lower: L, upper: U, gap, yours: num(ctx, 'gap', gap) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} pieces, <strong>{L.toFixed(4)} ≤ ∫ ≤ {U.toFixed(4)}</strong>, a gap of {gap.toFixed(4)} = (1 − 1/e)/{ctx.cond}. Simpson’s rule gives {GAUSS_INTEGRAL.toFixed(6)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'lower', label: 'L', digits: 4 },
    { key: 'upper', label: 'U', digits: 4 },
    { key: 'gap', label: 'U − L', digits: 4 },
    { key: 'yours', label: 'your gap', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'gap', {
      xDomain: [0, 36],
      yDomain: [0, 0.18],
      xLabel: 'number of pieces n',
      yLabel: 'U − L',
      curve: Array.from({ length: 33 }, (_, i) => 4 + i).map((n) => [n, (1 - Math.exp(-1)) / n] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. The Leibniz series for π                                          */
/* ================================================================== */

/** 4 · Σ_{k<N} (−1)^k / (2k + 1). */
export function leibniz(N: number): number {
  let s = 0;
  for (let k = 0; k < N; k++) s += (k % 2 ? -1 : 1) / (2 * k + 1);
  return 4 * s;
}

const LEIB_WAY = [
  { text: 'Add the terms one by one and watch how far the partial sum is from π', score: 1, why: 'A series is the limit of its partial sums; the alternating series test bounds the error by the next term.' },
  { text: 'Add only the positive terms, which converge faster', score: 0.1, why: 'The positive terms 1 + 1/5 + 1/9 + … diverge; only the alternation makes this series converge.' },
];

export const LeibnizSeries = makePractical({
  id: 'leibniz-series',
  recordTitle: 'Partial sums of the Leibniz series for π',
  conditionLabel: 'terms N',
  conditions: [10, 100, 1000, 10000].map((n) => ({ value: n, label: `N = ${fmtN(n)} terms` })),
  summaryKey: 'scaled',
  predict: {
    question: 'With 10 times as many terms, how much closer to π does the Leibniz partial sum get?',
    options: ['About 10 times closer', 'About 100 times closer', 'It gains about 10 digits'],
    answer: 0,
    explain: 'The error behaves like 1/N, so N·|π − S_N| settles near 1 and each extra digit costs ten times the work.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser adds N terms of 4(1 − 1/3 + 1/5 − 1/7 + …), a conditionally convergent series with sum π, and measures how fast the partial sums close in.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you approach the sum?', why: 'Conditionally convergent series depend on the order and signs of their terms.', options: LEIB_WAY }),
    (ctx) => {
      const S = leibniz(ctx.cond);
      return {
        id: 'sum',
        kind: 'tune',
        title: 'Read the partial sum',
        instruction: `After ${fmtN(ctx.cond)} terms the partial sum is ${S.toFixed(5)}. Set the dial to it.`,
        why: 'An even number of terms ends on a negative term, so the sum is just below π.',
        min: 3,
        max: 3.3,
        step: 0.00001,
        start: 3.2,
        unit: '',
        control: 'Partial sum',
        truth: S,
        tolerance: 0.0002,
        art: (v) => <div className="pk-formula">S = {v.toFixed(5)} · π = {Math.PI.toFixed(5)}</div>,
      };
    },
    (ctx) => {
      const S = leibniz(ctx.cond);
      const scaled = ctx.cond * Math.abs(Math.PI - S);
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale the error',
        instruction: `Compute N · |π − S_N| for N = ${fmtN(ctx.cond)} (three decimals), with S_N = ${S.toFixed(10)}.`,
        why: 'If the scaled error settles to a constant, the error is of order 1/N.',
        art: <div className="pk-formula">{fmtN(ctx.cond)} × |{Math.PI.toFixed(10)} − {S.toFixed(10)}| = ?</div>,
        truth: scaled,
        tolerance: 0.005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const S = leibniz(ctx.cond);
    const err = Math.abs(Math.PI - S);
    return {
      row: { sum: S, error: err, scaled: ctx.cond * err, yours: num(ctx, 'scaled', ctx.cond * err) },
      headline: (
        <p style={{ margin: 0 }}>
          After {fmtN(ctx.cond)} terms the sum is <strong>{S.toFixed(6)}</strong>, off by {err.toExponential(2)}; N times the error is {(ctx.cond * err).toFixed(4)}, close to 1.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sum', label: 'S_N', digits: 6 },
    { key: 'error', label: '|π − S_N|', digits: 6 },
    { key: 'scaled', label: 'N · error', digits: 4 },
    { key: 'yours', label: 'your N · error', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'scaled', {
      xDomain: [0.5, 4.5],
      yDomain: [0.9, 1.05],
      xLabel: 'log₁₀ N',
      yLabel: 'N · |π − S_N|',
      x: (c) => Math.log10(c),
      curve: [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000].map((n) => [Math.log10(n), n * Math.abs(Math.PI - leibniz(n))] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Bernstein polynomials for |x − ½|                                  */
/* ================================================================== */

const vee = (x: number) => Math.abs(x - 0.5);
/** B_n(f)(x) = Σ f(k/n) C(n,k) x^k (1 − x)^(n−k), with the binomial weights built recursively. */
export function bernstein(f: (x: number) => number, n: number, x: number): number {
  if (x <= 0) return f(0);
  if (x >= 1) return f(1);
  let w = (1 - x) ** n;
  let s = 0;
  for (let k = 0; k <= n; k++) {
    s += f(k / n) * w;
    w *= ((n - k) / (k + 1)) * (x / (1 - x));
  }
  return s;
}
/** The error of B_n(|x − ½|) at x = ½, where it is largest. */
export const bernsteinError = (n: number) => bernstein(vee, n, 0.5);

const BERN_WAY = [
  { text: 'Average the sampled values f(k/n) with binomial weights centred on x', score: 1, why: 'The binomial distribution concentrates near k/n = x, so the average tends to f(x) uniformly.' },
  { text: 'Use the Taylor polynomial of |x − ½| at ½', score: 0, why: '|x − ½| is not differentiable at ½, so it has no Taylor polynomial there.' },
];

function BernPlot({ n, cursor }: { n: number; cursor: number }) {
  const X = (x: number) => 20 + x * 260;
  const Y = (y: number) => 130 - y * 200;
  const xs = Array.from({ length: 101 }, (_, i) => i / 100);
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The V-shaped function and its Bernstein polynomial">
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${X(x)} ${Y(vee(x))}`).join(' ')} fill="none" stroke={INK} strokeWidth="1.2" />
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${X(x)} ${Y(bernstein(vee, n, x))}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.4" />
      <line x1={X(0.5)} x2={X(0.5)} y1={Y(0)} y2={Y(cursor)} stroke={SAGE} strokeWidth="2" />
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const BernsteinApprox = makePractical({
  id: 'bernstein-approx',
  recordTitle: 'Bernstein polynomials approximating |x − ½|',
  conditionLabel: 'degree n',
  conditions: [4, 16, 64, 256].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'scaled',
  predict: {
    question: 'Quadrupling the degree of the Bernstein polynomial for |x − ½| cuts the worst error by about what factor?',
    options: ['2', '4', '16'],
    answer: 0,
    explain: 'At the corner the error behaves like 1/√(2πn), so four times the degree only halves it.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the Bernstein polynomial B_n of the corner function |x − ½| on [0, 1] and measures its error at the corner, where it is worst. This is the constructive proof of the Weierstrass approximation theorem at work.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the construction', instruction: 'How will you build a polynomial close to |x − ½| everywhere on [0, 1]?', why: 'Weierstrass approximation needs only continuity, not derivatives.', options: BERN_WAY }),
    (ctx) => {
      const e = bernsteinError(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Read the error at the corner',
        instruction: `At x = ½ the polynomial B_${ctx.cond} equals ${e.toFixed(4)}, while the function is 0. Set the dial to the error.`,
        why: 'The polynomial is smooth, so it rounds off the corner; the error is largest there.',
        min: 0,
        max: 0.25,
        step: 0.0001,
        start: 0.2,
        unit: '',
        control: 'Error at ½',
        truth: e,
        tolerance: 0.0005,
        art: (v) => <BernPlot n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const e = bernsteinError(ctx.cond);
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale the error',
        instruction: `Compute error × √n for n = ${ctx.cond} (three decimals).`,
        why: 'If the scaled error settles, the error is of order 1/√n.',
        art: <div className="pk-formula">{e.toFixed(6)} × √{ctx.cond} = ?</div>,
        truth: e * Math.sqrt(ctx.cond),
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = bernsteinError(ctx.cond);
    const sc = e * Math.sqrt(ctx.cond);
    return {
      row: { error: e, scaled: sc, yours: num(ctx, 'scaled', sc) },
      headline: (
        <p style={{ margin: 0 }}>
          B_{ctx.cond} misses the corner by <strong>{e.toFixed(4)}</strong>; error × √n = {sc.toFixed(4)}, approaching 1/√(2π) ≈ 0.3989.
        </p>
      ),
    };
  },
  columns: [
    { key: 'error', label: 'error at ½', digits: 4 },
    { key: 'scaled', label: 'error × √n', digits: 4 },
    { key: 'yours', label: 'your error × √n', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'scaled', {
      xDomain: [0, 9],
      yDomain: [0.36, 0.41],
      xLabel: 'log₂ n',
      yLabel: 'error × √n',
      x: (c) => Math.log2(c),
      curve: Array.from({ length: 13 }, (_, i) => 2 ** (2 + i * 0.5)).map((n) => Math.round(n)).map((n) => [Math.log2(n), bernsteinError(n) * Math.sqrt(n)] as [number, number]),
    }),
});
