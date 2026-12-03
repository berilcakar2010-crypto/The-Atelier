/**
 * Foundations of Mathematics practicals. Each one runs a real computation in
 * the browser: the sieve of Eratosthenes against the prime number theorem,
 * the Euclidean algorithm on random pairs against the logarithmic law for
 * its length, and compound interest closing in on e. Nothing is faked; only
 * the condition, the seed and the learner's choices change between runs.
 */
import { rng, condChart, INK, WINE, CAMEL, BEIGE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. The sieve of Eratosthenes and the density of primes              */
/* ================================================================== */

/** Sieve of Eratosthenes: isPrime[k] for 0 ≤ k ≤ N. */
export function sieve(N: number): Uint8Array {
  const p = new Uint8Array(N + 1).fill(1);
  p[0] = 0;
  if (N >= 1) p[1] = 0;
  for (let i = 2; i * i <= N; i++) if (p[i]) for (let j = i * i; j <= N; j += i) p[j] = 0;
  return p;
}
/** π(N), the number of primes up to N. */
export function primeCount(N: number): number {
  return sieve(N).reduce((a, b) => a + b, 0);
}
/** Prime number theorem estimate of the density near N: 1 / ln N. */
export const pntDensity = (N: number) => 1 / Math.log(N);

const SIEVE_WAY = [
  { text: 'For each prime p up to √N, cross out its multiples from p² on', score: 1, why: 'Smaller multiples of p were already crossed out by smaller primes, and every composite up to N has a prime factor at most √N.' },
  { text: 'Test every number by dividing it by every smaller number', score: 0.4, why: 'Correct but slow: about N²/2 divisions instead of roughly N log log N steps.' },
];

function Hundred({ cursor }: { cursor: number }) {
  const p = sieve(100);
  return (
    <svg viewBox="0 0 300 175" width="100%" style={{ maxWidth: 400 }} aria-label="The numbers 1 to 100 with the primes highlighted">
      {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => (
        <g key={n}>
          <rect x={20 + ((n - 1) % 10) * 26} y={8 + Math.floor((n - 1) / 10) * 15} width="24" height="13" fill={p[n] ? WINE : BEIGE} stroke={INK} strokeWidth="0.3" />
          <text x={32 + ((n - 1) % 10) * 26} y={18 + Math.floor((n - 1) / 10) * 15} fontSize="7.5" textAnchor="middle" fill={p[n] ? '#fff' : INK}>{n}</text>
        </g>
      ))}
      <text x="280" y="172" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const PrimeSieve = makePractical({
  id: 'prime-sieve',
  recordTitle: 'Density of primes against the size of the numbers',
  conditionLabel: 'sieve up to N',
  conditions: [100, 1000, 10000, 100000].map((n) => ({ value: n, label: `N = ${n.toLocaleString('en-GB')}` })),
  summaryKey: 'density',
  predict: {
    question: 'There are 25 primes up to 100. What happens to the share of numbers that are prime as N grows to 100,000?',
    options: ['It stays about 25%', 'It falls slowly, roughly like 1/ln N', 'It falls to zero quickly, like 1/N'],
    answer: 1,
    explain: 'The prime number theorem: π(N) ≈ N/ln N, so the density near N is about 1/ln N, which falls very slowly.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs the sieve of Eratosthenes up to N and counts the primes. Compare the share of primes with 1/ln N, the density predicted by the prime number theorem.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find every prime up to N?', why: 'A composite number n always has a prime factor at most √n.', options: SIEVE_WAY }),
    (ctx) => {
      const c = primeCount(ctx.cond);
      return {
        id: 'density',
        kind: 'tune',
        title: 'Measure the density',
        instruction: `The sieve found ${c.toLocaleString('en-GB')} primes up to ${ctx.cond.toLocaleString('en-GB')}. Set the dial to the share of numbers up to N that are prime.`,
        why: 'π(N)/N is the average density of primes below N.',
        min: 0,
        max: 0.3,
        step: 0.0001,
        start: 0.15,
        unit: '',
        control: 'Share of primes',
        truth: c / ctx.cond,
        tolerance: 0.0005,
        art: (v) => <Hundred cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'pnt',
      kind: 'read',
      title: 'Compare with the theorem',
      instruction: `The prime number theorem says the density near N is about 1/ln N. Compute 1/ln ${ctx.cond.toLocaleString('en-GB')} (four decimals).`,
      why: 'The average density π(N)/N is a little higher than 1/ln N, because primes were denser among the smaller numbers.',
      art: <div className="pk-formula">1 / ln {ctx.cond} = 1 / {Math.log(ctx.cond).toFixed(4)} = ?</div>,
      truth: pntDensity(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const c = primeCount(ctx.cond);
    const pnt = num(ctx, 'pnt', pntDensity(ctx.cond));
    return {
      row: { count: c, density: c / ctx.cond, pnt },
      headline: (
        <p style={{ margin: 0 }}>
          Up to {ctx.cond.toLocaleString('en-GB')} there are <strong>{c.toLocaleString('en-GB')}</strong> primes, a share of {(c / ctx.cond).toFixed(4)}. 1/ln N = {pntDensity(ctx.cond).toFixed(4)}, and π(N)/(N/ln N) = {(c / (ctx.cond / Math.log(ctx.cond))).toFixed(3)}: the ratio creeps towards 1 as N grows.
        </p>
      ),
    };
  },
  columns: [
    { key: 'count', label: 'primes π(N)', digits: 0 },
    { key: 'density', label: 'share prime', digits: 4 },
    { key: 'pnt', label: 'your 1/ln N', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'density', {
      xDomain: [1.5, 5.5],
      yDomain: [0, 0.3],
      xLabel: 'log₁₀ N',
      yLabel: 'share of numbers ≤ N that are prime',
      x: (n) => Math.log10(n),
      curve: Array.from({ length: 41 }, (_, i) => 1.5 + i * 0.1).map((l) => [l, 1 / Math.log(10 ** l)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. How long does the Euclidean algorithm take?                      */
/* ================================================================== */

export const PAIRS = 2000;
/** Leading term of the average number of division steps for numbers up to N: (12 ln 2 / π²) ln N. */
export const euclidLead = (N: number) => ((12 * Math.log(2)) / Math.PI ** 2) * Math.log(N);

/** Division steps of the Euclidean algorithm on (a, b), after ordering a ≥ b. */
export function euclidSteps(a: number, b: number): number {
  if (a < b) [a, b] = [b, a];
  let k = 0;
  while (b) {
    [a, b] = [b, a % b];
    k++;
  }
  return k;
}

/** Runs the algorithm on 2,000 random pairs from 1..N; returns the mean and the remainders of the first pair. */
export function euclidRun(N: number, seed: number) {
  const r = rng(seed);
  let total = 0;
  let first: number[] = [];
  for (let t = 0; t < PAIRS; t++) {
    const a = 1 + Math.floor(r() * N);
    const b = 1 + Math.floor(r() * N);
    total += euclidSteps(a, b);
    if (t === 0) {
      let [x, y] = a >= b ? [a, b] : [b, a];
      first = [x, y];
      while (y) {
        [x, y] = [y, x % y];
        first.push(y);
      }
    }
  }
  return { mean: total / PAIRS, first };
}

const EUCLID_WAY = [
  { text: 'Replace (a, b) by (b, a mod b) until the remainder is 0', score: 1, why: 'Each step keeps the gcd and at least halves the larger number every two steps.' },
  { text: 'Subtract the smaller number from the larger until they are equal', score: 0.4, why: 'Subtraction also works, but it can take a steps instead of about log a: gcd(1000, 1) needs 999 subtractions and 1 division.' },
];

function Chain({ first, cursor }: { first: number[]; cursor: number }) {
  const max = Math.max(...first, 1);
  const w = Math.min(36, 240 / Math.max(first.length, 1));
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="The remainders of the first pair, shrinking to zero">
      <line x1="25" y1="125" x2="285" y2="125" stroke={INK} />
      {first.map((v, i) => (
        <g key={i}>
          <rect x={30 + i * w} y={125 - (v / max) * 100} width={w * 0.8} height={(v / max) * 100} fill={i < 2 ? CAMEL : SAGE} stroke={INK} strokeWidth="0.3" />
          {first.length <= 14 && <text x={30 + i * w + w * 0.4} y="136" fontSize="7" textAnchor="middle" fill={INK}>{v}</text>}
        </g>
      ))}
      <text x="25" y="152" fontSize="8" fill={INK}>first pair and its remainders</text>
      <text x="285" y="14" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const EuclidSteps = makePractical({
  id: 'euclid-steps',
  recordTitle: 'Average Euclidean-algorithm steps against the size of the numbers',
  conditionLabel: 'numbers up to N',
  conditions: [10, 100, 1000, 10000, 100000].map((n) => ({ value: n, label: `N = ${n.toLocaleString('en-GB')}` })),
  summaryKey: 'mean',
  predict: {
    question: 'Numbers get 10 times bigger. How does the average number of division steps change?',
    options: ['It grows 10 times', 'It grows by about the same amount each time (logarithmically)', 'It stays the same'],
    answer: 1,
    explain: 'The average grows like (12 ln 2/π²) ln N, about 1.94 more steps for every factor of 10.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser picks 2,000 random pairs of whole numbers up to N, runs the Euclidean algorithm on each, and counts the divisions. Compare the average with the leading term of the known law, (12 ln 2/π²) ln N.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the step', instruction: 'Which rule will you repeat?', why: 'Both keep the gcd unchanged; they differ enormously in speed.', options: EUCLID_WAY }),
    (ctx) => {
      const e = euclidRun(ctx.cond, ctx.seed);
      return {
        id: 'mean',
        kind: 'tune',
        title: 'Read the average',
        instruction: `Across ${PAIRS.toLocaleString('en-GB')} pairs the algorithm used ${(e.mean * PAIRS).toLocaleString('en-GB')} divisions. Set the dial to the average per pair.`,
        why: 'The average is the total divided by the number of pairs.',
        min: 0,
        max: 15,
        step: 0.001,
        start: 7.5,
        unit: 'steps',
        control: 'Average steps',
        truth: e.mean,
        tolerance: 0.002,
        art: (v) => <Chain first={e.first} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'lead',
      kind: 'read',
      title: 'Compute the leading term',
      instruction: `Compute (12 ln 2/π²) · ln ${ctx.cond.toLocaleString('en-GB')} (three decimals).`,
      why: 'This leading term comes from the analyses of Heilbronn and Dixon. A lower-order constant sits on top of it; its size depends on how the pairs are drawn, and for random pairs like these it comes out slightly negative.',
      art: <div className="pk-formula">(12 · 0.6931 / 9.8696) · {Math.log(ctx.cond).toFixed(4)} = ?</div>,
      truth: euclidLead(ctx.cond),
      tolerance: 0.005,
      unit: 'steps',
    }),
  ],
  outcome: (ctx) => {
    const e = euclidRun(ctx.cond, ctx.seed);
    const lead = num(ctx, 'lead', euclidLead(ctx.cond));
    return {
      row: { mean: e.mean, lead, gap: e.mean - euclidLead(ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          For numbers up to {ctx.cond.toLocaleString('en-GB')} the algorithm took <strong>{e.mean.toFixed(3)}</strong> divisions on average. The leading term is {euclidLead(ctx.cond).toFixed(3)}, so the gap is {(e.mean - euclidLead(ctx.cond)).toFixed(3)}. Across sizes the gap stays roughly constant while the leading term keeps growing.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'mean steps', digits: 3 },
    { key: 'lead', label: 'your leading term', digits: 3 },
    { key: 'gap', label: 'difference', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'mean', {
      xDomain: [0.5, 5.5],
      yDomain: [0, 12],
      xLabel: 'log₁₀ N',
      yLabel: 'average division steps',
      x: (n) => Math.log10(n),
      curve: Array.from({ length: 51 }, (_, i) => 0.5 + i * 0.1).map((l) => [l, euclidLead(10 ** l)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Compound interest and the number e                               */
/* ================================================================== */

/** One unit at 100% a year, compounded n times: (1 + 1/n)ⁿ. */
export const compound = (n: number) => (1 + 1 / n) ** n;
/** n times the gap to e, which tends to e/2. */
export const scaledGap = (n: number) => n * (Math.E - compound(n));

const E_WAY = [
  { text: 'Each period, multiply the balance by (1 + 1/n)', score: 1, why: 'n periods of interest 1/n each: the balance after a year is (1 + 1/n)ⁿ.' },
  { text: 'Each period, add 1/n of the original deposit', score: 0.3, why: 'That is simple interest: the year always ends at exactly 2, because interest never earns interest.' },
];

function Growth({ n, cursor }: { n: number; cursor: number }) {
  const shown = Math.min(n, 24);
  const X = (t: number) => 30 + t * 240;
  const Y = (v: number) => 130 - (v - 1) * 60;
  const steps = Array.from({ length: shown + 1 }, (_, k) => [k / shown, (1 + 1 / n) ** ((k * n) / shown)] as [number, number]);
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="The balance growing through the year">
      <line x1="30" y1="130" x2="270" y2="130" stroke={INK} />
      <line x1="30" y1="20" x2="30" y2="130" stroke={INK} />
      <line x1="30" y1={Y(Math.E)} x2="270" y2={Y(Math.E)} stroke={SAGE} strokeDasharray="4 3" />
      <text x="268" y={Y(Math.E) - 3} fontSize="8" textAnchor="end" fill={INK}>e ≈ 2.718</text>
      <path d={steps.map(([t, v], i) => `${i ? 'L' : 'M'}${X(t)} ${Y(v)}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="26" y={Y(1) + 3} fontSize="8" textAnchor="end" fill={INK}>1</text>
      <text x="26" y={Y(2) + 3} fontSize="8" textAnchor="end" fill={INK}>2</text>
      <text x="150" y="146" fontSize="8" textAnchor="middle" fill={INK}>one year</text>
      <text x="270" y="14" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const CompoundE = makePractical({
  id: 'compound-e',
  recordTitle: 'Compound interest against the number of compounding periods',
  conditionLabel: 'periods per year n',
  conditions: [1, 12, 365, 100000].map((n) => ({ value: n, label: n === 1 ? 'yearly (n = 1)' : n === 12 ? 'monthly (n = 12)' : n === 365 ? 'daily (n = 365)' : 'n = 100,000' })),
  summaryKey: 'amount',
  predict: {
    question: 'One unit earns 100% a year. If interest is compounded more and more often, what happens to the balance after a year?',
    options: ['It grows without limit', 'It approaches a fixed number, about 2.718', 'It stays at 2'],
    answer: 1,
    explain: '(1 + 1/n)ⁿ increases with n but never passes e ≈ 2.71828.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser compounds one unit at 100% a year, split into n periods, and records the balance after a year. Then it measures how far the balance is from e, scaled by n.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Set the rule', instruction: 'How is the interest added each period?', why: 'Compounding means interest earns interest.', options: E_WAY }),
    (ctx) => ({
      id: 'amount',
      kind: 'tune',
      title: 'Read the balance',
      instruction: `After ${ctx.cond.toLocaleString('en-GB')} ${ctx.cond === 1 ? 'period' : 'periods'} the balance is ${compound(ctx.cond).toFixed(6)}. Set the dial to it.`,
      why: 'This is (1 + 1/n)ⁿ.',
      min: 1.9,
      max: 2.8,
      step: 0.0001,
      start: 2.3,
      unit: '',
      control: 'Balance after a year',
      truth: compound(ctx.cond),
      tolerance: 0.0005,
      art: (v) => <Growth n={ctx.cond} cursor={v} />,
    }),
    (ctx) => ({
      id: 'gap',
      kind: 'read',
      title: 'Measure the gap',
      instruction: `Compute n · (e − balance) = ${ctx.cond.toLocaleString('en-GB')} × (2.718282 − ${compound(ctx.cond).toFixed(6)}) (three decimals).`,
      why: 'The gap to e shrinks like e/(2n), so n times the gap settles near e/2 ≈ 1.359.',
      art: <div className="pk-formula">n · (e − (1 + 1/n)ⁿ) = ?</div>,
      truth: scaledGap(ctx.cond),
      tolerance: 0.005,
      unit: '',
    }),
  ],
  outcome: (ctx) => ({
    row: { amount: compound(ctx.cond), scaled: num(ctx, 'gap', scaledGap(ctx.cond)) },
    headline: (
      <p style={{ margin: 0 }}>
        With n = {ctx.cond.toLocaleString('en-GB')} the balance is <strong>{compound(ctx.cond).toFixed(6)}</strong>, short of e = 2.718282 by {(Math.E - compound(ctx.cond)).toExponential(2)}. n times the gap is {scaledGap(ctx.cond).toFixed(3)}, close to e/2 ≈ 1.359 for large n.
      </p>
    ),
  }),
  columns: [
    { key: 'amount', label: 'balance (1 + 1/n)ⁿ', digits: 6 },
    { key: 'scaled', label: 'your n · gap to e', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'amount', {
      xDomain: [-0.2, 5.2],
      yDomain: [1.9, 2.8],
      xLabel: 'log₁₀ n',
      yLabel: 'balance after a year',
      x: (n) => Math.log10(n),
      curve: Array.from({ length: 53 }, (_, i) => i * 0.1).map((l) => [l, compound(10 ** l)] as [number, number]),
    }),
});
