/**
 * Mathematical Statistics practicals. Each one runs a real computation in
 * the browser: the exact coverage of Wald and Wilson intervals, summed over
 * every possible binomial count; a seeded simulation of 20,000 uniform
 * samples comparing two unbiased estimators of the endpoint; and the exact
 * power of a binomial test, summed over its rejection region. Nothing is
 * faked; only the condition and the learner’s choices change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

const Z975 = 1.959964;

/** Binomial probability mass, by a running product (exact enough for n ≤ 200). */
export function binomPmf(n: number, p: number): number[] {
  const out: number[] = [];
  let c = 1;
  for (let x = 0; x <= n; x++) {
    out.push(c * p ** x * (1 - p) ** (n - x));
    c = (c * (n - x)) / (x + 1);
  }
  return out;
}

/* ================================================================== */
/* 1. Coverage of Wald and Wilson intervals                             */
/* ================================================================== */

export const COVER_P = 0.1;

export const waldInterval = (x: number, n: number): [number, number] => {
  const ph = x / n;
  const h = Z975 * Math.sqrt((ph * (1 - ph)) / n);
  return [ph - h, ph + h];
};
export const wilsonInterval = (x: number, n: number): [number, number] => {
  const ph = x / n;
  const z2 = Z975 * Z975;
  const c = (x + z2 / 2) / (n + z2);
  const h = (Z975 * Math.sqrt(n * ph * (1 - ph) + z2 / 4)) / (n + z2);
  return [c - h, c + h];
};

/** Exact coverage: the total probability of the counts x whose interval contains p. */
export function coverage(n: number, p: number, kind: 'wald' | 'wilson'): number {
  const pmf = binomPmf(n, p);
  let c = 0;
  for (let x = 0; x <= n; x++) {
    const [lo, hi] = kind === 'wald' ? waldInterval(x, n) : wilsonInterval(x, n);
    if (lo <= p && p <= hi) c += pmf[x];
  }
  return c;
}

const COVER_WAY = [
  { text: 'Sum the binomial probabilities of every count whose interval contains p', score: 1, why: 'There are only n + 1 possible counts, so coverage can be computed exactly.' },
  { text: 'Assume the coverage is 95% because the interval says so', score: 0.2, why: 'The 95% is a large-sample approximation; the exact coverage can differ a lot.' },
];

function Strips({ n }: { n: number }) {
  const xs = Array.from({ length: Math.min(n, 12) + 1 }, (_, i) => i);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label={`Wald intervals for counts 0 to ${xs.length - 1} out of ${n}`}>
      <line x1={20 + 260 * COVER_P * 2} y1="4" x2={20 + 260 * COVER_P * 2} y2="76" stroke={SAGE} strokeDasharray="3 3" />
      {xs.map((x) => {
        const [lo, hi] = waldInterval(x, n);
        const sx = (v: number) => 20 + 260 * Math.max(0, Math.min(0.5, v)) * 2;
        return <line key={x} x1={sx(lo)} x2={sx(hi)} y1={8 + x * 5} y2={8 + x * 5} stroke={lo <= COVER_P && COVER_P <= hi ? WINE : INK} strokeWidth="2" />;
      })}
      <text x="290" y="76" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`n = ${n}, p = ${COVER_P}`}</text>
    </svg>
  );
}

export const IntervalCoverage = makePractical({
  id: 'interval-coverage',
  recordTitle: 'Exact coverage of 95% intervals for a proportion',
  conditionLabel: 'sample size n',
  conditions: [10, 20, 50, 100].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'wald',
  predict: {
    question: `The true proportion is p = ${COVER_P}. How often does a nominal 95% Wald interval from n = 10 trials actually contain it?`,
    options: ['About 95% of the time', 'About 65% of the time', 'Every time'],
    answer: 1,
    explain: 'With 0 successes (probability 0.35) the Wald interval collapses to [0, 0] and misses p; other counts miss too. Wilson’s interval does far better.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser lists every possible number of successes out of n, builds the Wald and Wilson intervals for each, and adds up the binomial probabilities of the counts whose interval contains the true p = {COVER_P}.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the true coverage?', why: 'Small samples can be checked exactly.', options: COVER_WAY }),
    (ctx) => {
      const w = coverage(ctx.cond, COVER_P, 'wald');
      return {
        id: 'wald',
        kind: 'tune',
        title: 'Read the Wald coverage',
        instruction: `Summing over all ${ctx.cond + 1} counts, the Wald interval covers p with probability ${w.toFixed(4)}. Set the dial to it.`,
        why: 'Coverage is a sum of binomial probabilities.',
        min: 0.5,
        max: 1,
        step: 0.0001,
        start: 0.95,
        unit: '',
        control: 'Wald coverage',
        truth: w,
        tolerance: 0.0005,
        art: () => <Strips n={ctx.cond} />,
      };
    },
    (ctx) => {
      const w = coverage(ctx.cond, COVER_P, 'wald');
      const s = coverage(ctx.cond, COVER_P, 'wilson');
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with Wilson',
        instruction: `The Wilson interval covers with probability ${s.toFixed(4)}. Compute Wilson − Wald (four decimals).`,
        why: 'The score interval does not collapse at x = 0.',
        art: <div className="pk-formula">{s.toFixed(4)} − {w.toFixed(4)} = ?</div>,
        truth: s - w,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const w = coverage(ctx.cond, COVER_P, 'wald');
    const s = coverage(ctx.cond, COVER_P, 'wilson');
    return {
      row: { wald: w, wilson: s, gap: s - w, yours: num(ctx, 'wald', w) },
      headline: (
        <p style={{ margin: 0 }}>
          At n = {ctx.cond}, the nominal 95% Wald interval covers p = {COVER_P} with probability <strong>{w.toFixed(3)}</strong>; Wilson’s covers with {s.toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'wald', label: 'Wald coverage', digits: 4 },
    { key: 'wilson', label: 'Wilson coverage', digits: 4 },
    { key: 'gap', label: 'Wilson − Wald', digits: 4 },
    { key: 'yours', label: 'your Wald value', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'wald', {
      xDomain: [0, 110],
      yDomain: [0.6, 1],
      xLabel: 'sample size n',
      yLabel: 'Wald coverage (curve: Wilson)',
      curve: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => [n, coverage(n, COVER_P, 'wilson')] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Two unbiased estimators of a uniform endpoint                      */
/* ================================================================== */

export const UNIF_REPS = 20000;

/** Simulated MSEs of 2X̄ and (n + 1)/n · max for uniform(0, 1) samples of size n, with a fixed seed. */
export function uniformMse(n: number, reps = UNIF_REPS, seed = 4242 + n): { mom: number; max: number } {
  const rnd = parkMiller(seed);
  let a = 0;
  let b = 0;
  for (let k = 0; k < reps; k++) {
    let sum = 0;
    let mx = 0;
    for (let i = 0; i < n; i++) {
      const u = rnd();
      sum += u;
      if (u > mx) mx = u;
    }
    a += ((2 * sum) / n - 1) ** 2;
    b += (((n + 1) / n) * mx - 1) ** 2;
  }
  return { mom: a / reps, max: b / reps };
}

const unifCache = new Map<number, { mom: number; max: number }>();
const unif = (n: number) => {
  if (!unifCache.has(n)) unifCache.set(n, uniformMse(n));
  return unifCache.get(n) as { mom: number; max: number };
};

const UNIF_WAY = [
  { text: 'Simulate many samples and average the squared errors of both estimators', score: 1, why: 'The average of squared errors over many samples estimates the MSE.' },
  { text: 'Compare the two estimators on a single sample', score: 0.2, why: 'One sample says almost nothing about the spread of an estimator.' },
];

function Sticks({ n }: { n: number }) {
  const rnd = parkMiller(99 + n);
  const pts = Array.from({ length: n }, () => rnd());
  const mx = Math.max(...pts);
  return (
    <svg viewBox="0 0 300 60" width="100%" style={{ maxWidth: 400 }} aria-label={`One uniform sample of size ${n}`}>
      <line x1="20" y1="30" x2="280" y2="30" stroke={INK} strokeWidth="0.8" />
      {pts.map((u, i) => (
        <circle key={i} cx={20 + 260 * u} cy="30" r="3" fill={u === mx ? WINE : 'none'} stroke={INK} strokeWidth="0.8" />
      ))}
      <line x1="280" y1="20" x2="280" y2="40" stroke={SAGE} strokeWidth="1.5" />
      <text x="280" y="54" fontSize="9" textAnchor="middle" fill={INK} fontFamily="monospace">θ = 1</text>
    </svg>
  );
}

export const UniformEstimators = makePractical({
  id: 'uniform-estimators',
  recordTitle: 'Two unbiased estimators of a uniform endpoint',
  conditionLabel: 'sample size n',
  conditions: [2, 5, 10, 20].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'ratio',
  predict: {
    question: 'Both 2X̄ and (n + 1)/n · max are unbiased for the endpoint θ of a uniform(0, θ) sample. As n grows, how do their mean squared errors compare?',
    options: ['They stay about equal', 'The estimator built on the maximum pulls further ahead, by a factor of about (n + 2)/3', '2X̄ becomes better'],
    answer: 1,
    explain: 'MSE(2X̄) = θ²/(3n) while MSE((n + 1)/n · max) = θ²/(n(n + 2)); their ratio is (n + 2)/3.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {UNIF_REPS.toLocaleString('en')} samples of size n from uniform(0, 1) with a fixed seed, applies both estimators, and averages their squared errors.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare the estimators?', why: 'MSE is an average over samples.', options: UNIF_WAY }),
    (ctx) => {
      const m = unif(ctx.cond);
      return {
        id: 'mse',
        kind: 'tune',
        title: 'Read the MSE of 2X̄',
        instruction: `Over ${UNIF_REPS} samples, 2X̄ has mean squared error ${m.mom.toFixed(5)} and the corrected maximum ${m.max.toFixed(5)}. Set the dial to the first.`,
        why: 'Theory says 1/(3n).',
        min: 0,
        max: 0.2,
        step: 0.0001,
        start: 0.1,
        unit: '',
        control: 'MSE of 2X̄',
        truth: m.mom,
        tolerance: 0.0005,
        art: () => <Sticks n={ctx.cond} />,
      };
    },
    (ctx) => {
      const m = unif(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'How much better is the maximum?',
        instruction: `Compute ${m.mom.toFixed(6)} ÷ ${m.max.toFixed(6)} (two decimals).`,
        why: 'Theory predicts (n + 2)/3.',
        art: <div className="pk-formula">{m.mom.toFixed(6)} ÷ {m.max.toFixed(6)} = ?</div>,
        truth: m.mom / m.max,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const m = unif(ctx.cond);
    return {
      row: { mom: m.mom, max: m.max, ratio: m.mom / m.max, yours: num(ctx, 'ratio', m.mom / m.max) },
      headline: (
        <p style={{ margin: 0 }}>
          At n = {ctx.cond}, the corrected maximum has <strong>{(m.mom / m.max).toFixed(2)}</strong> times smaller mean squared error than 2X̄; theory says {((ctx.cond + 2) / 3).toFixed(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mom', label: 'MSE of 2X̄', digits: 5 },
    { key: 'max', label: 'MSE of (n+1)/n·max', digits: 5 },
    { key: 'ratio', label: 'ratio', digits: 2 },
    { key: 'yours', label: 'your ratio', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [0, 22],
      yDomain: [0, 8],
      xLabel: 'sample size n',
      yLabel: 'MSE ratio',
      curve: Array.from({ length: 21 }, (_, i) => i + 1).map((n) => [n, (n + 2) / 3] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Exact power of a binomial test                                    */
/* ================================================================== */

export const POWER_N = 20;
export const POWER_CUT = 15;

/** Pr(X ≥ 15) for X ~ Bin(20, p): the power of the test of p = 0.5 that rejects for X ≥ 15. */
export const binomPower = (p: number) => binomPmf(POWER_N, p).slice(POWER_CUT).reduce((a, b) => a + b, 0);

const POWER_WAY = [
  { text: 'Add the binomial probabilities of the rejection region X ≥ 15 under each p', score: 1, why: 'Power is the probability of the rejection region under the alternative.' },
  { text: 'Use the size of the test as its power', score: 0.2, why: 'The size is the power at p = 0.5 only.' },
];

function Bars({ p }: { p: number }) {
  const pmf = binomPmf(POWER_N, p);
  const mx = Math.max(...pmf);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label={`Bin(20, ${p}) with the rejection region X ≥ 15 shaded`}>
      {pmf.map((v, x) => (
        <rect key={x} x={14 + x * 13.5} y={70 - (60 * v) / mx} width="10" height={(60 * v) / mx} fill={x >= POWER_CUT ? WINE : 'none'} stroke={INK} strokeWidth="0.6" />
      ))}
      <text x="290" y="78" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`p = ${p}`}</text>
    </svg>
  );
}

export const BinomialPower = makePractical({
  id: 'binomial-power',
  recordTitle: 'Power of a binomial test',
  conditionLabel: 'true success probability p',
  conditions: [0.6, 0.7, 0.8, 0.9].map((p) => ({ value: p, label: `p = ${p}` })),
  summaryKey: 'power',
  predict: {
    question: 'A test of p = 0.5 rejects when at least 15 of 20 trials succeed (size about 0.02). If the true p is 0.7, how often does it reject?',
    options: ['About 2% of the time', 'About 40% of the time', 'About 95% of the time'],
    answer: 1,
    explain: 'Pr(X ≥ 15 | p = 0.7) ≈ 0.416: a strict test on 20 trials often misses a real effect of this size.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser computes the binomial distribution of 20 trials under each true p and adds the probabilities of 15 or more successes: the power of the test.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the power?', why: 'Power is a sum over the rejection region.', options: POWER_WAY }),
    (ctx) => {
      const pw = binomPower(ctx.cond);
      return {
        id: 'power',
        kind: 'tune',
        title: 'Read the power',
        instruction: `Under p = ${ctx.cond}, Pr(X ≥ 15) = ${pw.toFixed(4)}. Set the dial to it.`,
        why: 'The shaded bars are the rejection region.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Power',
        truth: pw,
        tolerance: 0.002,
        art: () => <Bars p={ctx.cond} />,
      };
    },
    (ctx) => {
      const pw = binomPower(ctx.cond);
      return {
        id: 'beta',
        kind: 'read',
        title: 'Type II error',
        instruction: `Compute β = 1 − ${pw.toFixed(4)} (four decimals).`,
        why: 'β is the chance of missing the effect.',
        art: <div className="pk-formula">1 − {pw.toFixed(4)} = ?</div>,
        truth: 1 - pw,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const pw = binomPower(ctx.cond);
    return {
      row: { power: pw, beta: 1 - pw, size: binomPower(0.5), yours: num(ctx, 'power', pw) },
      headline: (
        <p style={{ margin: 0 }}>
          If p = {ctx.cond}, the test rejects with probability <strong>{pw.toFixed(3)}</strong> and misses with {(1 - pw).toFixed(3)}; its size at p = 0.5 is {binomPower(0.5).toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'power', label: 'power', digits: 4 },
    { key: 'beta', label: 'β', digits: 4 },
    { key: 'size', label: 'size', digits: 4 },
    { key: 'yours', label: 'your power', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'power', {
      xDomain: [0.5, 1],
      yDomain: [0, 1],
      xLabel: 'true p',
      yLabel: 'power',
      curve: Array.from({ length: 51 }, (_, i) => 0.5 + i * 0.01).map((p) => [p, binomPower(p)] as [number, number]),
    }),
});
