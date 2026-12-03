/**
 * Complex Analysis practicals. Each one runs a real computation in the
 * browser: Cauchy’s integral formula evaluated by the trapezoid rule on a
 * circle, counting zeros of a polynomial by tracking the winding of its
 * image curve, and a real integral truncated to [−R, R] against its residue
 * value. Nothing is faked; only the condition and the learner’s choices
 * change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Cauchy’s formula by the trapezoid rule                             */
/* ================================================================== */

/** (1/2πi)∮ eᶻ/z dz on |z| = 1 by the N-point trapezoid rule: the mean of e^{ω} over the N-th roots of unity. */
export function trapezoidCauchy(N: number): number {
  let s = 0;
  for (let k = 0; k < N; k++) {
    const t = (2 * Math.PI * k) / N;
    s += Math.exp(Math.cos(t)) * Math.cos(Math.sin(t));
  }
  return s / N;
}

const TRAP_WAY = [
  { text: 'Sample eᶻ/z · dz/(2πi) at N equally spaced points of the circle and add (the trapezoid rule)', score: 1, why: 'For periodic integrands the trapezoid rule is extraordinarily accurate.' },
  { text: 'Integrate along the real axis from −1 to 1', score: 0.1, why: 'The formula needs a closed contour round 0, and eᶻ/z is singular at 0.' },
];

function Circle({ n, cursor }: { n: number; cursor: number }) {
  const C = 75;
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="Sample points on the unit circle">
      <circle cx={C} cy={C} r="55" fill="none" stroke={SAGE} strokeWidth="1.2" />
      <line x1={C - 65} x2={C + 65} y1={C} y2={C} stroke={INK} strokeWidth="0.5" />
      <line x1={C} x2={C} y1={C - 65} y2={C + 65} stroke={INK} strokeWidth="0.5" />
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={C + 55 * Math.cos((2 * Math.PI * k) / n)} cy={C - 55 * Math.sin((2 * Math.PI * k) / n)} r="3.5" fill={WINE} />
      ))}
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const TrapezoidContour = makePractical({
  id: 'trapezoid-contour',
  recordTitle: 'Cauchy’s integral formula by the trapezoid rule',
  conditionLabel: 'sample points N',
  conditions: [2, 3, 4, 6].map((n) => ({ value: n, label: `N = ${n} points` })),
  summaryKey: 'error',
  predict: {
    question: 'The exact value of (1/2πi)∮ eᶻ/z dz is e⁰ = 1. Going from 3 to 6 sample points, how does the error of the trapezoid rule change?',
    options: ['It halves', 'It falls by about a factor of 4', 'It falls by more than a factor of 100'],
    answer: 2,
    explain: 'The error is exactly 1/N! + 1/(2N)! + …, because the samples cancel every Taylor term except multiples of N; the error falls faster than any power of N.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser evaluates (1/2πi)∮ eᶻ/z dz round the unit circle by sampling N equally spaced points and averaging. Cauchy’s formula says the exact value is e⁰ = 1.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you approximate the contour integral?', why: 'On |z| = 1, (1/2πi) dz/z = dt/2π, so the integral is the average of eᶻ round the circle.', options: TRAP_WAY }),
    (ctx) => {
      const v = trapezoidCauchy(ctx.cond);
      return {
        id: 'approx',
        kind: 'tune',
        title: 'Read the approximation',
        instruction: `The average of eᶻ over the ${ctx.cond} points is ${v.toFixed(6)}. Set the dial to it.`,
        why: 'The imaginary parts cancel by symmetry; only the real part is left.',
        min: 1,
        max: 1.6,
        step: 0.0001,
        start: 1.3,
        unit: '',
        control: 'Approximation',
        truth: v,
        tolerance: 0.0005,
        art: (c) => <Circle n={ctx.cond} cursor={c} />,
      };
    },
    (ctx) => {
      const v = trapezoidCauchy(ctx.cond);
      return {
        id: 'error',
        kind: 'read',
        title: 'Compute the error',
        instruction: `Compute the error, approximation − 1, to six decimals (approximation ${v.toFixed(8)}).`,
        why: 'Watch how quickly it falls as N grows.',
        art: <div className="pk-formula">{v.toFixed(8)} − 1 = ?</div>,
        truth: v - 1,
        tolerance: 0.000002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const v = trapezoidCauchy(ctx.cond);
    return {
      row: { approx: v, error: v - 1, yours: num(ctx, 'error', v - 1) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} points the rule gives <strong>{v.toFixed(8)}</strong>, an error of {(v - 1).toExponential(3)}, close to 1/{ctx.cond}! = {(1 / [1, 1, 2, 6, 24, 120, 720][ctx.cond]).toExponential(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'approx', label: 'approximation', digits: 8 },
    { key: 'error', label: 'error', digits: 8 },
    { key: 'yours', label: 'your error', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'error', {
      xDomain: [1, 7],
      yDomain: [0, 0.6],
      xLabel: 'sample points N',
      yLabel: 'error',
      curve: [2, 3, 4, 5, 6].map((n) => [n, trapezoidCauchy(n) - 1] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Counting zeros by winding                                          */
/* ================================================================== */

type C = [number, number];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
/** p(z) = z⁵ + 15z + 1. */
export function quinticP(z: C): C {
  let z5: C = [1, 0];
  for (let i = 0; i < 5; i++) z5 = cmul(z5, z);
  return [z5[0] + 15 * z[0] + 1, z5[1] + 15 * z[1]];
}
/** Total turning of p(Re^{it}) round 0, in degrees, summed over 4000 steps. */
export function windingDegrees(R: number, steps = 4000): number {
  let total = 0;
  let prev = quinticP([R, 0]);
  for (let k = 1; k <= steps; k++) {
    const t = (2 * Math.PI * k) / steps;
    const cur = quinticP([R * Math.cos(t), R * Math.sin(t)]);
    let d = Math.atan2(cur[1], cur[0]) - Math.atan2(prev[1], prev[0]);
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    total += d;
    prev = cur;
  }
  return (total * 180) / Math.PI;
}

const WIND_WAY = [
  { text: 'Follow p(z) as z goes once round the circle and add up how far its argument turns', score: 1, why: 'By the argument principle the total turn is 360° times the number of zeros inside.' },
  { text: 'Count the sign changes of p on the real axis', score: 0.2, why: 'That finds only real zeros; complex zeros come in pairs off the axis.' },
];

function ImageCurve({ R, cursor }: { R: number; cursor: number }) {
  const pts = Array.from({ length: 401 }, (_, k) => quinticP([R * Math.cos((2 * Math.PI * k) / 400), R * Math.sin((2 * Math.PI * k) / 400)]));
  const s = 60 / Math.max(...pts.map((p) => Math.hypot(p[0], p[1])));
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The image of the circle under p">
      <line x1="80" x2="220" y1="75" y2="75" stroke={INK} strokeWidth="0.5" />
      <line x1="150" x2="150" y1="10" y2="140" stroke={INK} strokeWidth="0.5" />
      <path d={pts.map((p, i) => `${i ? 'L' : 'M'}${150 + p[0] * s} ${75 - p[1] * s}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1" />
      <circle cx="150" cy="75" r="2.5" fill={INK} />
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your turn ${cursor.toFixed(0)}°`}</text>
    </svg>
  );
}

export const ZeroCounting = makePractical({
  id: 'zero-counting',
  recordTitle: 'Zeros of z⁵ + 15z + 1 counted by winding',
  conditionLabel: 'radius R',
  conditions: [0.5, 1, 1.5, 2].map((v) => ({ value: v, label: `R = ${v}` })),
  summaryKey: 'zeros',
  predict: {
    question: 'How many zeros of z⁵ + 15z + 1 lie inside |z| < 1?',
    options: ['None', 'One', 'Five'],
    answer: 1,
    explain: 'On |z| = 1 the term 15z dominates (15 > |z⁵ + 1| ≤ 2), so by Rouché there is exactly one zero inside, as for 15z.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser walks z once round the circle |z| = R, tracks the argument of p(z) = z⁵ + 15z + 1 over 4,000 steps, and adds up how far it turns. The argument principle turns that total into a count of zeros.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you count the zeros inside the circle?', why: 'Zeros can be complex; the argument principle sees them all.', options: WIND_WAY }),
    (ctx) => {
      const deg = windingDegrees(ctx.cond);
      return {
        id: 'turn',
        kind: 'tune',
        title: 'Read the total turn',
        instruction: `The argument of p(z) turned through ${deg.toFixed(1)}° in total. Set the dial to it.`,
        why: 'Each zero inside adds one full turn of 360°.',
        min: 0,
        max: 2000,
        step: 1,
        start: 900,
        unit: '°',
        control: 'Total turn',
        truth: deg,
        tolerance: 3,
        art: (v) => <ImageCurve R={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const deg = windingDegrees(ctx.cond);
      return {
        id: 'zeros',
        kind: 'read',
        title: 'Count the zeros',
        instruction: `The turn is ${deg.toFixed(1)}°. How many zeros lie inside |z| < ${ctx.cond}?`,
        why: 'Divide the turn by 360°.',
        art: <div className="pk-formula">{deg.toFixed(1)}° ÷ 360° = ?</div>,
        truth: Math.round(deg / 360),
        tolerance: 0.4,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const deg = windingDegrees(ctx.cond);
    const z = Math.round(deg / 360);
    return {
      row: { turn: deg, zeros: z, yours: num(ctx, 'zeros', z) },
      headline: (
        <p style={{ margin: 0 }}>
          Round |z| = {ctx.cond} the image turns <strong>{deg.toFixed(1)}°</strong>, so <strong>{z}</strong> zero{z === 1 ? '' : 's'} lie inside.
        </p>
      ),
    };
  },
  columns: [
    { key: 'turn', label: 'total turn (°)', digits: 1 },
    { key: 'zeros', label: 'zeros inside', digits: 0 },
    { key: 'yours', label: 'your count', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'zeros', {
      xDomain: [0, 2.5],
      yDomain: [0, 6],
      xLabel: 'radius R',
      yLabel: 'zeros inside',
      curve: Array.from({ length: 41 }, (_, i) => 0.25 + i * 0.05).map((R) => [R, Math.round(windingDegrees(R, 1500) / 360)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. A real integral by residues                                        */
/* ================================================================== */

export const QUARTIC_EXACT = Math.PI / Math.SQRT2;
/** ∫_{−R}^{R} dx/(1 + x⁴) by Simpson’s rule with 20,000 panels. */
export function quarticIntegral(R: number): number {
  const N = 20000;
  const h = (2 * R) / N;
  const f = (x: number) => 1 / (1 + x ** 4);
  let s = f(-R) + f(R);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * f(-R + i * h);
  return (s * h) / 3;
}

const RES_WAY = [
  { text: 'Integrate over [−R, R] numerically and compare with the residue value π/√2', score: 1, why: 'The residue theorem gives the integral over the whole line; truncation leaves a tail.' },
  { text: 'Use the antiderivative of 1/(1 + x⁴) from a table', score: 0.4, why: 'It exists but is long; the residue value is the clean check.' },
];

export const ResidueIntegral = makePractical({
  id: 'residue-integral',
  recordTitle: '∫ dx/(1 + x⁴) on [−R, R] against the residue value',
  conditionLabel: 'half-width R',
  conditions: [1, 2, 5, 20].map((v) => ({ value: v, label: `R = ${v}` })),
  summaryKey: 'scaled',
  predict: {
    question: 'The residue theorem gives ∫ dx/(1 + x⁴) over ℝ = π/√2 ≈ 2.2214. Truncating to [−R, R] leaves out a tail. How does the tail shrink as R grows?',
    options: ['Like 1/R', 'Like 1/R³', 'Exponentially'],
    answer: 1,
    explain: 'For large x the integrand is about x⁻⁴, so the two tails add up to about 2/(3R³).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates 1/(1 + x⁴) over [−R, R] by Simpson’s rule and compares the result with π/√2, the value the residue theorem gives for the whole real line (residues at e^(iπ/4) and e^(3iπ/4)).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the check', instruction: 'How will you test the residue value?', why: 'A numerical integral on a growing interval should approach the exact value.', options: RES_WAY }),
    (ctx) => {
      const I = quarticIntegral(ctx.cond);
      return {
        id: 'int',
        kind: 'tune',
        title: 'Read the truncated integral',
        instruction: `Simpson’s rule on [−${ctx.cond}, ${ctx.cond}] gives ${I.toFixed(5)}. Set the dial to it.`,
        why: 'The truncated integral is below π/√2 because the integrand is positive.',
        min: 1.5,
        max: 2.3,
        step: 0.0001,
        start: 2,
        unit: '',
        control: 'Truncated integral',
        truth: I,
        tolerance: 0.0005,
        art: (v) => <div className="pk-formula">∫ = {v.toFixed(4)} · π/√2 = {QUARTIC_EXACT.toFixed(4)}</div>,
      };
    },
    (ctx) => {
      const I = quarticIntegral(ctx.cond);
      const sc = (QUARTIC_EXACT - I) * ctx.cond ** 3;
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale the tail',
        instruction: `Compute R³ × (π/√2 − integral) for R = ${ctx.cond} (three decimals), with integral ${I.toFixed(10)}.`,
        why: 'If the tail behaves like c/R³, this settles to c.',
        art: <div className="pk-formula">{ctx.cond}³ × ({QUARTIC_EXACT.toFixed(10)} − {I.toFixed(10)}) = ?</div>,
        truth: sc,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const I = quarticIntegral(ctx.cond);
    const tail = QUARTIC_EXACT - I;
    return {
      row: { integral: I, tail, scaled: tail * ctx.cond ** 3, yours: num(ctx, 'scaled', tail * ctx.cond ** 3) },
      headline: (
        <p style={{ margin: 0 }}>
          On [−{ctx.cond}, {ctx.cond}] the integral is <strong>{I.toFixed(6)}</strong>, short of π/√2 by {tail.toExponential(3)}; R³ times the shortfall is {(tail * ctx.cond ** 3).toFixed(4)}, approaching 2/3.
        </p>
      ),
    };
  },
  columns: [
    { key: 'integral', label: 'integral on [−R, R]', digits: 6 },
    { key: 'tail', label: 'shortfall', digits: 6 },
    { key: 'scaled', label: 'R³ × shortfall', digits: 4 },
    { key: 'yours', label: 'your value', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'scaled', {
      xDomain: [0, 1.4],
      yDomain: [0.4, 0.8],
      xLabel: 'log₁₀ R',
      yLabel: 'R³ × shortfall',
      x: (c) => Math.log10(c),
      curve: [1, 1.5, 2, 3, 5, 8, 12, 20].map((R) => [Math.log10(R), (QUARTIC_EXACT - quarticIntegral(R)) * R ** 3] as [number, number]),
    }),
});
