/**
 * Functional Analysis practicals. Each one runs a real computation in the
 * browser: projecting |x| onto polynomials by Gram–Schmidt in L²[−1, 1],
 * measuring how much energy the first Fourier terms of a square wave carry,
 * and finding the top eigenvalue of the integral operator with kernel
 * min(x, y) by power iteration. Nothing is faked; only the condition and the
 * learner’s choices change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Best polynomial approximation in L²                                */
/* ================================================================== */

const GRID = 4001;
const XS = Array.from({ length: GRID }, (_, i) => -1 + (2 * i) / (GRID - 1));
const SW = XS.map((_, i) => ((i === 0 || i === GRID - 1 ? 1 : i % 2 ? 4 : 2) * (2 / (GRID - 1))) / 3);
const ip = (u: number[], v: number[]) => u.reduce((s, ui, i) => s + ui * v[i] * SW[i], 0);

/** Orthonormal polynomials of degree 0..deg on [−1, 1], by Gram–Schmidt on a Simpson grid. */
function orthoPolys(deg: number): number[][] {
  const out: number[][] = [];
  for (let d = 0; d <= deg; d++) {
    let v = XS.map((x) => x ** d);
    for (let pass = 0; pass < 2; pass++) {
      for (const e of out) {
        const c = ip(v, e);
        v = v.map((vi, i) => vi - c * e[i]);
      }
    }
    const n = Math.sqrt(ip(v, v));
    out.push(v.map((vi) => vi / n));
  }
  return out;
}
const ABS = XS.map(Math.abs);
/** L² error of the best approximation to |x| on [−1, 1] by polynomials of degree ≤ N. */
export function absFitError(N: number): number {
  const total = ip(ABS, ABS);
  const kept = orthoPolys(N).reduce((s, e) => s + ip(ABS, e) ** 2, 0);
  return Math.sqrt(Math.max(0, total - kept));
}
/** The best approximation itself, sampled on the grid. */
function absFit(N: number): number[] {
  const es = orthoPolys(N);
  const cs = es.map((e) => ip(ABS, e));
  return XS.map((_, i) => es.reduce((s, e, k) => s + cs[k] * e[i], 0));
}

const FIT_WAY = [
  { text: 'Orthonormalise 1, x, x², … by Gram–Schmidt and project |x| onto them', score: 1, why: 'With an orthonormal basis the projection is Σ⟨f, eₖ⟩eₖ, and the error follows from Pythagoras.' },
  { text: 'Use the Taylor polynomial of |x| at 0', score: 0.1, why: '|x| has no derivative at 0, and Taylor polynomials are not best approximations in L² anyway.' },
];

function FitPlot({ N }: { N: number }) {
  const p = absFit(N);
  const X = (x: number) => 20 + 130 * (x + 1);
  const Y = (y: number) => 130 - 110 * y;
  const path = (ys: number[]) => XS.filter((_, i) => i % 40 === 0).map((x, j) => `${j ? 'L' : 'M'}${X(x).toFixed(1)},${Y(ys[j * 40]).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="|x| and its best polynomial approximation">
      <line x1="20" x2="280" y1={Y(0)} y2={Y(0)} stroke={INK} strokeWidth="0.5" />
      <path d={path(ABS)} fill="none" stroke={SAGE} strokeWidth="2" />
      <path d={path(p)} fill="none" stroke={WINE} strokeWidth="1.3" />
      <text x="280" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`degree ≤ ${N}`}</text>
    </svg>
  );
}

export const L2Projection = makePractical({
  id: 'l2-projection',
  recordTitle: 'Best L² approximation of |x| on [−1, 1] by polynomials',
  conditionLabel: 'degree N',
  conditions: [0, 2, 4, 8].map((n) => ({ value: n, label: `degree ≤ ${n}` })),
  summaryKey: 'error',
  predict: {
    question: 'The best polynomial approximations to |x| in L²[−1, 1] get better as the degree rises. How does the error behave?',
    options: ['It reaches 0 at degree 2', 'It keeps shrinking but never reaches 0', 'It stops improving after degree 2'],
    answer: 1,
    explain: '|x| is not a polynomial, so no degree is exact; but polynomials are dense in L², so the projection error tends to 0.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser orthonormalises 1, x, x², … on [−1, 1] by Gram–Schmidt, projects |x| onto the polynomials of degree at most N, and measures the L² error by Pythagoras: ‖f − Pf‖² = ‖f‖² − ‖Pf‖².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the best approximation?', why: 'In a Hilbert space the best approximation from a subspace is the orthogonal projection.', options: FIT_WAY }),
    (ctx) => {
      const e = absFitError(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Read the error',
        instruction: `For degree ≤ ${ctx.cond}, the L² error is ${e.toFixed(5)}. Set the dial to it.`,
        why: 'The error is the length of the part of |x| orthogonal to the polynomials.',
        min: 0,
        max: 0.5,
        step: 0.0001,
        start: 0.45,
        unit: '',
        control: 'L² error',
        truth: e,
        tolerance: 0.0005,
        art: () => <FitPlot N={ctx.cond} />,
      };
    },
    (ctx) => {
      const e = absFitError(ctx.cond);
      const kept = 2 / 3 - e * e;
      return {
        id: 'kept',
        kind: 'read',
        title: 'Use Pythagoras',
        instruction: `‖|x|‖² = 2/3. Compute ‖Pf‖² = 2/3 − error² for error ${e.toFixed(8)} (six decimals).`,
        why: 'The projection and the error are orthogonal.',
        art: <div className="pk-formula">0.66666667 − {e.toFixed(8)}² = ?</div>,
        truth: kept,
        tolerance: 0.000002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = absFitError(ctx.cond);
    return {
      row: { error: e, kept: 2 / 3 - e * e, yours: num(ctx, 'kept', 2 / 3 - e * e) },
      headline: (
        <p style={{ margin: 0 }}>
          The best polynomial of degree ≤ {ctx.cond} misses |x| by <strong>{e.toFixed(5)}</strong> in L²; it captures {((100 * (2 / 3 - e * e)) / (2 / 3)).toFixed(3)}% of ‖|x|‖².
        </p>
      ),
    };
  },
  columns: [
    { key: 'error', label: 'L² error', digits: 5 },
    { key: 'kept', label: '‖Pf‖²', digits: 6 },
    { key: 'yours', label: 'your ‖Pf‖²', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'error', {
      xDomain: [-1, 9],
      yDomain: [0, 0.5],
      xLabel: 'degree N',
      yLabel: 'L² error',
      curve: [0, 2, 4, 6, 8].map((n) => [n, absFitError(n)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Energy of a square wave                                            */
/* ================================================================== */

/** bₖ = (1/π)∫ sign(x) sin kx dx by the midpoint rule with 20,000 points. */
export function squareCoeff(k: number): number {
  const M = 20000;
  let s = 0;
  for (let i = 0; i < M; i++) {
    const x = -Math.PI + ((i + 0.5) * 2 * Math.PI) / M;
    s += Math.sign(x) * Math.sin(k * x);
  }
  return (s * 2) / M;
}
/** Share of (1/π)∫ sign² = 2 carried by b₁, …, b_N. */
export function squareShare(N: number): number {
  let s = 0;
  for (let k = 1; k <= N; k++) s += squareCoeff(k) ** 2;
  return s / 2;
}

const SQ_WAY = [
  { text: 'Compute the sine coefficients and compare Σ bₖ² with (1/π)∫ f² = 2 (Parseval)', score: 1, why: 'Parseval turns energy into a sum of squared coefficients.' },
  { text: 'Compare the partial sum with f at one point', score: 0.2, why: 'Pointwise values miss the L² picture, and near the jump they overshoot (Gibbs).' },
];

export const SquareEnergy = makePractical({
  id: 'square-energy',
  recordTitle: 'Energy of a square wave captured by its first Fourier terms',
  conditionLabel: 'terms up to N',
  conditions: [1, 3, 9, 27].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'missing',
  predict: {
    question: 'A square wave sign(x) has sine coefficients 4/(πk) for odd k. What share of its energy is missing after the terms up to N?',
    options: ['It falls like 1/N', 'It falls like 1/N²', 'It is 0 from N = 1'],
    answer: 0,
    explain: 'The missing energy is (8/π²) Σ over odd k > N of 1/k², about 4/(π²N): it falls like 1/N, slowly, because of the jump.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser computes the sine coefficients of the square wave sign(x) on [−π, π] numerically and adds their squares. Parseval says the total is (1/π)∫ sign(x)² dx = 2.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how well the first terms represent the wave?', why: 'In L², energy is the right measure.', options: SQ_WAY }),
    (ctx) => {
      const s = squareShare(ctx.cond);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Read the captured share',
        instruction: `The terms up to N = ${ctx.cond} carry a share ${s.toFixed(5)} of the energy. Set the dial to it.`,
        why: 'The even coefficients vanish because the wave is odd and symmetric about π/2.',
        min: 0.5,
        max: 1,
        step: 0.0001,
        start: 0.6,
        unit: '',
        control: 'Captured share',
        truth: s,
        tolerance: 0.0005,
        art: (v) => <div className="pk-formula">share = {v.toFixed(4)}</div>,
      };
    },
    (ctx) => {
      const s = squareShare(ctx.cond);
      return {
        id: 'missing',
        kind: 'read',
        title: 'Compute the missing share',
        instruction: `Compute 1 − share with share = ${s.toFixed(8)} (five decimals).`,
        why: 'By Parseval this is the squared L² error, relative to the total.',
        art: <div className="pk-formula">1 − {s.toFixed(8)} = ?</div>,
        truth: 1 - s,
        tolerance: 0.00002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = squareShare(ctx.cond);
    return {
      row: { share: s, missing: 1 - s, yours: num(ctx, 'missing', 1 - s) },
      headline: (
        <p style={{ margin: 0 }}>
          Terms up to N = {ctx.cond} carry <strong>{(100 * s).toFixed(3)}%</strong> of the energy; {(100 * (1 - s)).toFixed(3)}% is missing, close to 4/(π²N) = {((100 * 4) / (Math.PI ** 2 * ctx.cond)).toFixed(3)}%.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'captured share', digits: 5 },
    { key: 'missing', label: 'missing share', digits: 5 },
    { key: 'yours', label: 'your value', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'missing', {
      xDomain: [0, 1.6],
      yDomain: [0, 0.2],
      xLabel: 'log₁₀ N',
      yLabel: 'missing share',
      x: (c) => Math.log10(c),
      curve: [1, 2, 3, 5, 9, 15, 27].map((n) => [Math.log10(n), 1 - squareShare(n)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Top eigenvalue of the min(x, y) operator                           */
/* ================================================================== */

export const MIN_TOP = 4 / Math.PI ** 2;
/** Largest eigenvalue of the midpoint discretisation of k(x, y) = min(x, y) on [0, 1], by 500 steps of power iteration. */
export function minKernelTop(n: number): number {
  const h = 1 / n;
  const xs = Array.from({ length: n }, (_, i) => (i + 0.5) * h);
  let v = xs.map(() => 1);
  let lam = 0;
  for (let it = 0; it < 500; it++) {
    const w = xs.map((x) => xs.reduce((s, y, j) => s + Math.min(x, y) * v[j], 0) * h);
    const nw = Math.sqrt(w.reduce((s, t) => s + t * t, 0));
    lam = nw / Math.sqrt(v.reduce((s, t) => s + t * t, 0));
    v = w.map((t) => t / nw);
  }
  return lam;
}

const EIG_WAY = [
  { text: 'Discretise the kernel on n midpoints and apply power iteration to the matrix', score: 1, why: 'Power iteration converges to the eigenvalue of largest size, which the spectral theorem says exists.' },
  { text: 'Take the largest value of min(x, y)', score: 0.1, why: 'That is 1, the size of the kernel, not an eigenvalue of the operator.' },
];

export const KernelEigen = makePractical({
  id: 'kernel-eigen',
  recordTitle: 'Top eigenvalue of the min(x, y) operator by power iteration',
  conditionLabel: 'grid points n',
  conditions: [5, 10, 20, 40].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'scaled',
  predict: {
    question: 'The operator with kernel min(x, y) on [0, 1] has top eigenvalue 4/π² ≈ 0.4053. How does the error of the n-point midpoint approximation shrink?',
    options: ['Like 1/n', 'Like 1/n²', 'It does not shrink'],
    answer: 1,
    explain: 'The midpoint rule is second-order accurate for this smooth eigenfunction, so the error falls like 1/n²: n² times the error settles to a constant.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser replaces the integral operator Kf(x) = ∫₀¹ min(x, y) f(y) dy by an n × n matrix on midpoints and runs 500 steps of power iteration. The spectral theorem gives the exact top eigenvalue 4/π².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you approximate the top eigenvalue?', why: 'A compact self-adjoint operator is well approximated by matrices.', options: EIG_WAY }),
    (ctx) => {
      const l = minKernelTop(ctx.cond);
      return {
        id: 'lam',
        kind: 'tune',
        title: 'Read the eigenvalue',
        instruction: `With n = ${ctx.cond}, power iteration gives ${l.toFixed(6)}. Set the dial to it.`,
        why: 'Compare with 4/π² ≈ 0.405285.',
        min: 0.38,
        max: 0.42,
        step: 0.00001,
        start: 0.39,
        unit: '',
        control: 'Top eigenvalue',
        truth: l,
        tolerance: 0.00005,
        art: (v) => <div className="pk-formula">λ ≈ {v.toFixed(5)} · 4/π² = {MIN_TOP.toFixed(5)}</div>,
      };
    },
    (ctx) => {
      const l = minKernelTop(ctx.cond);
      const sc = (l - MIN_TOP) * ctx.cond ** 2;
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale the error',
        instruction: `Compute n² × (λ − 4/π²) for n = ${ctx.cond}, with λ = ${l.toFixed(10)} and 4/π² = ${MIN_TOP.toFixed(10)} (four decimals).`,
        why: 'If the error behaves like c/n², this settles to c.',
        art: <div className="pk-formula">{ctx.cond}² × ({l.toFixed(10)} − {MIN_TOP.toFixed(10)}) = ?</div>,
        truth: sc,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const l = minKernelTop(ctx.cond);
    const sc = (l - MIN_TOP) * ctx.cond ** 2;
    return {
      row: { lam: l, err: l - MIN_TOP, scaled: sc, yours: num(ctx, 'scaled', sc) },
      headline: (
        <p style={{ margin: 0 }}>
          With n = {ctx.cond}, λ ≈ <strong>{l.toFixed(6)}</strong>, off from 4/π² by {(l - MIN_TOP).toExponential(3)}; n² times the error is {sc.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'lam', label: 'top eigenvalue', digits: 6 },
    { key: 'err', label: 'error', digits: 6 },
    { key: 'scaled', label: 'n² × error', digits: 4 },
    { key: 'yours', label: 'your value', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'scaled', {
      xDomain: [0, 45],
      yDomain: [0, 0.1],
      xLabel: 'grid points n',
      yLabel: 'n² × error',
      curve: [5, 10, 20, 30, 40].map((n) => [n, (minKernelTop(n) - MIN_TOP) * n * n] as [number, number]),
    }),
});
