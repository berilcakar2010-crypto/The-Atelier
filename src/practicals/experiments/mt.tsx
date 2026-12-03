/**
 * Measure Theory practicals. Each one runs a real computation in the
 * browser: building the stages of the Cantor set interval by interval,
 * integrating a sequence of functions whose mass piles up at 0, and
 * integrating |f| for Fubini’s counterexample on shrinking squares. Nothing
 * is faked; only the condition and the learner’s choices change between
 * runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Removing middle thirds                                             */
/* ================================================================== */

/** The intervals left after n steps of the Cantor construction. */
export function cantorIntervals(n: number): [number, number][] {
  let iv: [number, number][] = [[0, 1]];
  for (let s = 0; s < n; s++) {
    const next: [number, number][] = [];
    for (const [a, b] of iv) {
      const t = (b - a) / 3;
      next.push([a, a + t], [b - t, b]);
    }
    iv = next;
  }
  return iv;
}
/** Total length of the intervals left after n steps. */
export const cantorLength = (n: number) => cantorIntervals(n).reduce((s, [a, b]) => s + (b - a), 0);

const CANTOR_WAY = [
  { text: 'Build the intervals stage by stage and add up their lengths', score: 1, why: 'The length left is a finite sum at every stage.' },
  { text: 'Count the points left and multiply by their size', score: 0.1, why: 'Points have length 0; the set is measured through covers by intervals.' },
];

function Bars({ n }: { n: number }) {
  const rows = Array.from({ length: Math.min(n, 6) + 1 }, (_, s) => cantorIntervals(s));
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label="Stages of the Cantor construction">
      {rows.map((iv, s) => iv.map(([a, b], i) => (
        <rect key={`${s}-${i}`} x={10 + 280 * a} y={8 + s * 15} width={Math.max(280 * (b - a), 0.4)} height="8" fill={s === rows.length - 1 ? WINE : SAGE} />
      )))}
      <text x="290" y="116" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{n > 6 ? `stages 0–6 shown of ${n}` : `stages 0–${n}`}</text>
    </svg>
  );
}

export const CantorMeasure = makePractical({
  id: 'cantor-measure',
  recordTitle: 'Length left in the Cantor construction',
  conditionLabel: 'stage n',
  conditions: [1, 2, 4, 8].map((n) => ({ value: n, label: `stage ${n}` })),
  summaryKey: 'length',
  predict: {
    question: 'Each stage removes the open middle third of every interval left. What happens to the total length as the stages go on?',
    options: ['It settles at 1/2', 'It falls to 0', 'It stays at 1'],
    answer: 1,
    explain: 'Each stage keeps 2/3 of the length, so after n stages (2/3)ⁿ is left, which tends to 0: the Cantor set is a null set, though uncountable.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the Cantor construction interval by interval: at each stage every interval loses its open middle third. You read off how many intervals are left and their total length.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure what is left?', why: 'Lebesgue measure is built from lengths of intervals.', options: CANTOR_WAY }),
    (ctx) => {
      const L = cantorLength(ctx.cond);
      return {
        id: 'len',
        kind: 'tune',
        title: 'Read the total length',
        instruction: `After stage ${ctx.cond} there are ${cantorIntervals(ctx.cond).length} intervals with total length ${L.toFixed(5)}. Set the dial to it.`,
        why: 'Add the lengths of the intervals left.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.9,
        unit: '',
        control: 'Total length',
        truth: L,
        tolerance: 0.0005,
        art: () => <Bars n={ctx.cond} />,
      };
    },
    (ctx) => {
      const each = 3 ** -ctx.cond;
      return {
        id: 'each',
        kind: 'read',
        title: 'Find the length of one interval',
        instruction: `Divide the total length ${cantorLength(ctx.cond).toFixed(8)} by the number of intervals, ${2 ** ctx.cond} (six decimals).`,
        why: 'All intervals at a stage have the same length.',
        art: <div className="pk-formula">{cantorLength(ctx.cond).toFixed(8)} ÷ {2 ** ctx.cond} = ?</div>,
        truth: each,
        tolerance: 0.000002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const L = cantorLength(ctx.cond);
    return {
      row: { count: 2 ** ctx.cond, length: L, each: 3 ** -ctx.cond, yours: num(ctx, 'each', 3 ** -ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          Stage {ctx.cond} leaves <strong>{2 ** ctx.cond}</strong> intervals of length 1/{3 ** ctx.cond}, total <strong>{L.toFixed(5)}</strong> = (2/3)^{ctx.cond}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'count', label: 'intervals', digits: 0 },
    { key: 'length', label: 'total length', digits: 5 },
    { key: 'each', label: 'length of one', digits: 6 },
    { key: 'yours', label: 'your value', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'length', {
      xDomain: [0, 9],
      yDomain: [0, 1],
      xLabel: 'stage n',
      yLabel: 'length left',
      curve: Array.from({ length: 10 }, (_, n) => [n, (2 / 3) ** n] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Mass that piles up at 0                                            */
/* ================================================================== */

/** fₙ(x) = n²x e^(−nx). */
export const spike = (n: number, x: number) => n * n * x * Math.exp(-n * x);
/** ∫₀¹ fₙ by Simpson’s rule with 20,000 panels. */
export function spikeIntegral(n: number): number {
  const N = 20000;
  const h = 1 / N;
  let s = spike(n, 0) + spike(n, 1);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * spike(n, i * h);
  return (s * h) / 3;
}

const SPIKE_WAY = [
  { text: 'Integrate fₙ numerically on [0, 1] and compare with the value of fₙ at a fixed point', score: 1, why: 'The point values show the pointwise limit; the integral shows where the mass goes.' },
  { text: 'Take the pointwise limit 0 and integrate it', score: 0.2, why: 'That assumes the limit and the integral can be swapped, which is the question.' },
];

export const EscapingMass = makePractical({
  id: 'escaping-mass',
  recordTitle: '∫₀¹ n²x e^(−nx) dx against the pointwise limit 0',
  conditionLabel: 'n',
  conditions: [1, 4, 16, 64].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'integral',
  predict: {
    question: 'fₙ(x) = n²x e^(−nx) tends to 0 at every point of [0, 1]. What happens to ∫₀¹ fₙ as n grows?',
    options: ['It tends to 0', 'It tends to 1', 'It grows without bound'],
    answer: 1,
    explain: 'The exact value is 1 − (1 + n)e^(−n) → 1. The mass piles up near 0, and no integrable function dominates every fₙ, so the dominated convergence theorem does not apply.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates fₙ(x) = n²x e^(−nx) over [0, 1] by Simpson’s rule and evaluates fₙ at x = 1/2, for n from 1 to 64.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you test whether ∫fₙ tends to the integral of the limit?', why: 'Compute both sides separately.', options: SPIKE_WAY }),
    (ctx) => {
      const I = spikeIntegral(ctx.cond);
      return {
        id: 'int',
        kind: 'tune',
        title: 'Read the integral',
        instruction: `Simpson’s rule gives ∫₀¹ fₙ = ${I.toFixed(5)} for n = ${ctx.cond}. Set the dial to it.`,
        why: 'The integral is the total mass of fₙ on [0, 1].',
        min: 0,
        max: 1.2,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'Integral',
        truth: I,
        tolerance: 0.0005,
        art: (v) => <div className="pk-formula">∫₀¹ fₙ = {v.toFixed(4)}</div>,
      };
    },
    (ctx) => {
      const v = spike(ctx.cond, 0.5);
      return {
        id: 'half',
        kind: 'read',
        title: 'Evaluate at x = 1/2',
        instruction: `Compute fₙ(1/2) = n² · 0.5 · e^(−n/2) for n = ${ctx.cond} (four decimals).`,
        why: 'This shows the pointwise limit at a fixed point.',
        art: <div className="pk-formula">{ctx.cond}² × 0.5 × e^(−{ctx.cond / 2}) = ?</div>,
        truth: v,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const I = spikeIntegral(ctx.cond);
    const v = spike(ctx.cond, 0.5);
    return {
      row: { integral: I, half: v, yours: num(ctx, 'half', v) },
      headline: (
        <p style={{ margin: 0 }}>
          For n = {ctx.cond}, ∫₀¹ fₙ = <strong>{I.toFixed(5)}</strong> while fₙ(1/2) = {v.toExponential(3)}: the values die out but the mass does not.
        </p>
      ),
    };
  },
  columns: [
    { key: 'integral', label: '∫₀¹ fₙ', digits: 5 },
    { key: 'half', label: 'fₙ(1/2)', digits: 5 },
    { key: 'yours', label: 'your fₙ(1/2)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'integral', {
      xDomain: [0, 2],
      yDomain: [0, 1.1],
      xLabel: 'log₁₀ n',
      yLabel: '∫₀¹ fₙ',
      x: (c) => Math.log10(c),
      curve: [1, 2, 3, 4, 6, 8, 12, 16, 32, 64].map((n) => [Math.log10(n), 1 - (1 + n) * Math.exp(-n)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Fubini’s counterexample                                            */
/* ================================================================== */

/** ∫ from ε to 1 of |x² − y²|/(x² + y²)² dy, exactly, for x in [ε, 1]. */
export const absInner = (x: number, e: number) => 1 / x - e / (x * x + e * e) - 1 / (1 + x * x);
/** ∫∫ over [ε, 1]² of |f|, by Simpson’s rule in u = ln x with 4,000 panels. */
export function absDouble(e: number): number {
  const N = 4000;
  const a = Math.log(e);
  const h = -a / N;
  const g = (u: number) => absInner(Math.exp(u), e) * Math.exp(u);
  let s = g(a) + g(0);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * g(a + i * h);
  return (s * h) / 3;
}
/** Closed form ln(1/ε) − arctan(1/ε) + arctan ε. */
export const absDoubleExact = (e: number) => Math.log(1 / e) - Math.atan(1 / e) + Math.atan(e);

const FUB_WAY = [
  { text: 'Check absolute integrability first: integrate |f| over [ε, 1]² and let ε shrink (Tonelli)', score: 1, why: 'Fubini’s theorem needs ∫∫|f| < ∞, and Tonelli lets you compute it as an iterated integral.' },
  { text: 'Compute one iterated integral of f and assume the other order agrees', score: 0.1, why: 'For this f the two orders give π/4 and −π/4.' },
];

function Square({ e }: { e: number }) {
  const S = 120;
  const p = (v: number) => 15 + S * v;
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The square [ε, 1]² inside the unit square">
      <rect x={15} y={15} width={S} height={S} fill="none" stroke={INK} strokeWidth="0.6" />
      <rect x={p(e)} y={15} width={S * (1 - e)} height={S * (1 - e)} fill={SAGE} opacity="0.5" />
      <line x1={15} y1={15 + S} x2={15 + S} y2={15} stroke={WINE} strokeWidth="1" />
      <text x="160" y="60" fontSize="10" fill={INK} fontFamily="monospace">{`ε = ${e}`}</text>
      <text x="160" y="80" fontSize="10" fill={INK} fontFamily="monospace">f &gt; 0 below the diagonal</text>
      <text x="160" y="96" fontSize="10" fill={INK} fontFamily="monospace">f &lt; 0 above it</text>
    </svg>
  );
}

export const FubiniBlowup = makePractical({
  id: 'fubini-blowup',
  recordTitle: '∫∫|f| on [ε, 1]² for f = (x² − y²)/(x² + y²)²',
  conditionLabel: 'cut-off ε',
  conditions: [0.1, 0.01, 0.001, 0.0001].map((e) => ({ value: e, label: `ε = ${e}` })),
  summaryKey: 'shifted',
  predict: {
    question: 'The two iterated integrals of f over (0, 1]² are π/4 and −π/4. What happens to ∫∫|f| over [ε, 1]² as ε → 0?',
    options: ['It tends to π/2', 'It grows without bound, like ln(1/ε)', 'It tends to 0'],
    answer: 1,
    explain: 'Exactly, ∫∫|f| = ln(1/ε) − arctan(1/ε) + arctan ε, so ∫∫|f| − ln(1/ε) → −π/2 while ∫∫|f| → ∞. Fubini’s hypothesis fails.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates |f| over the square [ε, 1]², using the exact inner integral in y and Simpson’s rule in x. Since d/dy [y/(x² + y²)] = f, the inner integral is exact.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the check', instruction: 'How will you decide whether the order of integration may be swapped?', why: 'Fubini needs absolute integrability.', options: FUB_WAY }),
    (ctx) => {
      const A = absDouble(ctx.cond);
      return {
        id: 'abs',
        kind: 'tune',
        title: 'Read ∫∫|f|',
        instruction: `The integral of |f| over [${ctx.cond}, 1]² is ${A.toFixed(4)}. Set the dial to it.`,
        why: 'It is finite for each ε > 0 because f is bounded away from the corner.',
        min: 0,
        max: 9,
        step: 0.001,
        start: 4.5,
        unit: '',
        control: '∫∫|f|',
        truth: A,
        tolerance: 0.005,
        art: () => <Square e={ctx.cond} />,
      };
    },
    (ctx) => {
      const A = absDouble(ctx.cond);
      const sh = A - Math.log(1 / ctx.cond);
      return {
        id: 'shifted',
        kind: 'read',
        title: 'Subtract the logarithm',
        instruction: `Compute ∫∫|f| − ln(1/ε) for ε = ${ctx.cond} (four decimals), with ∫∫|f| = ${A.toFixed(8)} and ln(1/ε) = ${Math.log(1 / ctx.cond).toFixed(8)}.`,
        why: 'If ∫∫|f| grows like ln(1/ε) + c, this settles to c.',
        art: <div className="pk-formula">{A.toFixed(8)} − {Math.log(1 / ctx.cond).toFixed(8)} = ?</div>,
        truth: sh,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const A = absDouble(ctx.cond);
    const sh = A - Math.log(1 / ctx.cond);
    return {
      row: { abs: A, shifted: sh, yours: num(ctx, 'shifted', sh) },
      headline: (
        <p style={{ margin: 0 }}>
          On [{ctx.cond}, 1]², ∫∫|f| = <strong>{A.toFixed(5)}</strong>; minus ln(1/ε) it is {sh.toFixed(5)}, approaching −π/2 ≈ −1.5708 while the integral itself grows without bound.
        </p>
      ),
    };
  },
  columns: [
    { key: 'abs', label: '∫∫|f| on [ε, 1]²', digits: 5 },
    { key: 'shifted', label: '∫∫|f| − ln(1/ε)', digits: 5 },
    { key: 'yours', label: 'your value', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'shifted', {
      xDomain: [0, 4.5],
      yDomain: [-1.7, -0.8],
      xLabel: 'log₁₀(1/ε)',
      yLabel: '∫∫|f| − ln(1/ε)',
      x: (c) => Math.log10(1 / c),
      curve: [1, 1.5, 2, 2.5, 3, 3.5, 4].map((k) => [k, absDoubleExact(10 ** -k) - Math.log(10 ** k)] as [number, number]),
    }),
});
