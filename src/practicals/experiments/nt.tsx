/**
 * Number Theory practicals. Each one runs a real computation in the browser:
 * sieving the primes up to N and racing the classes 1 and 3 mod 4, sampling
 * random pairs to see how often they are coprime against 6/π², and sampling
 * bases to see how often Fermat’s test is fooled by a composite number.
 * Nothing is faked; only the condition, the seed and the learner’s choices
 * change between runs.
 */
import { rng, condChart, INK, WINE, BEIGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fmtN = (n: number) => n.toLocaleString('en-GB');

/* ================================================================== */
/* 1. The prime race mod 4                                              */
/* ================================================================== */

const raceCache = new Map<number, { ones: number; threes: number }>();
/** Sieve of Eratosthenes up to N; counts the primes ≡ 1 and ≡ 3 (mod 4). */
export function primeRace(N: number): { ones: number; threes: number } {
  const hit = raceCache.get(N);
  if (hit) return hit;
  const comp = new Uint8Array(N + 1);
  let ones = 0;
  let threes = 0;
  for (let k = 2; k <= N; k++) {
    if (comp[k]) continue;
    if (k % 4 === 1) ones++;
    else if (k % 4 === 3) threes++;
    for (let m = k * k; m <= N; m += k) comp[m] = 1;
  }
  const out = { ones, threes };
  raceCache.set(N, out);
  return out;
}
export const threeShare = (N: number) => {
  const { ones, threes } = primeRace(N);
  return threes / (ones + threes);
};

const RACE_WAY = [
  { text: 'Sieve out the composites, then sort each surviving odd prime by its remainder mod 4', score: 1, why: 'Every odd prime is ≡ 1 or ≡ 3 (mod 4); the sieve finds all primes up to N.' },
  { text: 'Test a random sample of odd numbers for primality', score: 0.4, why: 'That estimates the shares but loses the exact lead, which is a difference of two counts.' },
];

function Race({ ones, threes, cursor }: { ones: number; threes: number; cursor: number }) {
  const tot = ones + threes;
  const w1 = (ones / tot) * 260;
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label="Bar split between primes 1 mod 4 and 3 mod 4">
      <rect x="20" y="30" width={w1} height="34" fill={BEIGE} stroke={INK} strokeWidth="0.4" />
      <rect x={20 + w1} y="30" width={260 - w1} height="34" fill={WINE} stroke={INK} strokeWidth="0.4" />
      <line x1="150" y1="22" x2="150" y2="72" stroke={INK} strokeDasharray="3 2" strokeWidth="0.6" />
      <text x="20" y="88" fontSize="9" fill={INK}>{`≡ 1 (mod 4): ${fmtN(ones)}`}</text>
      <text x="280" y="88" fontSize="9" textAnchor="end" fill={INK}>{`≡ 3 (mod 4): ${fmtN(threes)}`}</text>
      <text x="290" y="112" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(4)}`}</text>
    </svg>
  );
}

export const PrimeRace = makePractical({
  id: 'prime-race',
  recordTitle: 'Share of odd primes ≡ 3 (mod 4) against N',
  conditionLabel: 'bound N',
  conditions: [1000, 10000, 100000, 1000000].map((n) => ({ value: n, label: `N = ${fmtN(n)}` })),
  summaryKey: 'share',
  predict: {
    question: 'Odd primes are ≡ 1 or ≡ 3 (mod 4). Up to a million, which class has more primes?',
    options: ['They are exactly tied', 'The primes ≡ 3 (mod 4) lead, though their share is very close to one half', 'The primes ≡ 1 (mod 4) lead by a wide margin'],
    answer: 1,
    explain: 'Dirichlet’s theorem gives each class half the primes in the limit, but the 3s are usually slightly ahead: Chebyshev’s bias.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser sieves every prime up to N and sorts the odd ones by their remainder mod 4. Measure the share of the 3s and the size of their lead.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare the two classes of primes?', why: 'An exact count is needed to see a lead of a few dozen among thousands.', options: RACE_WAY }),
    (ctx) => {
      const c = primeRace(ctx.cond);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the share',
        instruction: `Up to ${fmtN(ctx.cond)} the sieve found ${fmtN(c.ones + c.threes)} odd primes, ${fmtN(c.threes)} of them ≡ 3 (mod 4). Set the dial to their share.`,
        why: 'The share is the count of 3s divided by the count of odd primes.',
        min: 0.4,
        max: 0.6,
        step: 0.0001,
        start: 0.45,
        unit: '',
        control: 'Share of primes ≡ 3 (mod 4)',
        truth: threeShare(ctx.cond),
        tolerance: 0.0005,
        art: (v) => <Race ones={c.ones} threes={c.threes} cursor={v} />,
      };
    },
    (ctx) => {
      const c = primeRace(ctx.cond);
      return {
        id: 'lead',
        kind: 'read',
        title: 'Compute the lead',
        instruction: `Subtract: primes ≡ 3 minus primes ≡ 1 (mod 4), up to ${fmtN(ctx.cond)}.`,
        why: 'Chebyshev noticed in 1853 that this difference is usually positive.',
        art: <div className="pk-formula">{fmtN(c.threes)} − {fmtN(c.ones)} = ?</div>,
        truth: c.threes - c.ones,
        tolerance: 0.5,
        unit: 'primes',
      };
    },
  ],
  outcome: (ctx) => {
    const c = primeRace(ctx.cond);
    return {
      row: { share: threeShare(ctx.cond), lead: c.threes - c.ones, yours: num(ctx, 'lead', c.threes - c.ones) },
      headline: (
        <p style={{ margin: 0 }}>
          Up to {fmtN(ctx.cond)}, <strong>{(threeShare(ctx.cond) * 100).toFixed(2)}%</strong> of the odd primes are ≡ 3 (mod 4), a lead of {c.threes - c.ones}. The share heads towards one half as N grows, yet the 3s stay ahead.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share ≡ 3 (mod 4)', digits: 4 },
    { key: 'lead', label: 'lead of the 3s', digits: 0 },
    { key: 'yours', label: 'your lead', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [2.5, 6.5],
      yDomain: [0.48, 0.53],
      xLabel: 'log₁₀ N',
      yLabel: 'share of odd primes ≡ 3 (mod 4)',
      x: (n) => Math.log10(n),
      curve: [[2.5, 0.5], [6.5, 0.5]],
    }),
});

/* ================================================================== */
/* 2. How often are two random numbers coprime?                         */
/* ================================================================== */

export const PAIRS = 2000;
/** Draws 2,000 pairs from 1..N; returns the coprime share and the first few pairs. */
export function coprimeRun(N: number, seed: number) {
  const r = rng(seed);
  let hits = 0;
  const first: [number, number, boolean][] = [];
  for (let t = 0; t < PAIRS; t++) {
    const a = 1 + Math.floor(r() * N);
    const b = 1 + Math.floor(r() * N);
    const ok = gcd(a, b) === 1;
    if (ok) hits++;
    if (t < 8) first.push([a, b, ok]);
  }
  return { share: hits / PAIRS, first };
}
const exactCache = new Map<number, number>();
/** Exact share of coprime pairs in {1..N}², by Möbius inversion: Σ μ(d)⌊N/d⌋² / N². */
export function coprimeExact(N: number): number {
  const hit = exactCache.get(N);
  if (hit !== undefined) return hit;
  const mu = new Int8Array(N + 1).fill(1);
  const comp = new Uint8Array(N + 1);
  for (let p = 2; p <= N; p++) {
    if (comp[p]) continue;
    for (let m = p; m <= N; m += p) {
      if (m > p) comp[m] = 1;
      mu[m] = -mu[m];
    }
    for (let m = p * p; m <= N; m += p * p) mu[m] = 0;
  }
  let s = 0;
  for (let d = 1; d <= N; d++) if (mu[d]) s += mu[d] * Math.floor(N / d) ** 2;
  const out = s / (N * N);
  exactCache.set(N, out);
  return out;
}
export const SIX_OVER_PI2 = 6 / Math.PI ** 2;

const COP_WAY = [
  { text: 'Compute gcd(a, b) with Euclid’s algorithm and count the pairs where it is 1', score: 1, why: 'Euclid is fast even for large numbers.' },
  { text: 'Factor both numbers and compare the prime lists', score: 0.5, why: 'Correct, but factoring is far slower than Euclid.' },
];

function Pairs({ first, cursor }: { first: [number, number, boolean][]; cursor: number }) {
  return (
    <svg viewBox="0 0 300 140" width="100%" style={{ maxWidth: 400 }} aria-label="The first pairs drawn, marked coprime or not">
      {first.map(([a, b, ok], i) => (
        <g key={i}>
          <rect x={10 + (i % 4) * 71} y={12 + Math.floor(i / 4) * 50} width="66" height="38" fill={ok ? WINE : BEIGE} stroke={INK} strokeWidth="0.4" />
          <text x={43 + (i % 4) * 71} y={35 + Math.floor(i / 4) * 50} fontSize="8" textAnchor="middle" fill={ok ? '#fff' : INK}>{`${a}, ${b}`}</text>
        </g>
      ))}
      <text x="10" y="128" fontSize="8" fill={INK}>dark: gcd = 1</text>
      <text x="290" y="128" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const CoprimeChance = makePractical({
  id: 'coprime-chance',
  recordTitle: 'Share of coprime pairs against the range N',
  conditionLabel: 'range 1..N',
  conditions: [10, 100, 1000, 1000000].map((n) => ({ value: n, label: `N = ${fmtN(n)}` })),
  summaryKey: 'share',
  predict: {
    question: 'Pick two whole numbers at random from a large range. How likely are they to share no common factor?',
    options: ['About 61%, and the limit is 6/π²', 'About 50%', 'Almost 0%, since large numbers have many factors'],
    answer: 0,
    explain: 'Both are divisible by p with probability 1/p²; multiplying 1 − 1/p² over all primes gives 1/ζ(2) = 6/π².',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws 2,000 random pairs from 1 to N and runs Euclid’s algorithm on each. Compare the share of coprime pairs with 6/π².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the test', instruction: 'How will you decide whether a pair is coprime?', why: 'Coprime means gcd 1.', options: COP_WAY }),
    (ctx) => {
      const e = coprimeRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the share',
        instruction: `Of ${fmtN(PAIRS)} pairs, ${fmtN(Math.round(e.share * PAIRS))} had gcd 1. Set the dial to the share.`,
        why: 'The share is the count divided by the number of pairs.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.3,
        unit: '',
        control: 'Share of coprime pairs',
        truth: e.share,
        tolerance: 0.001,
        art: (v) => <Pairs first={e.first} cursor={v} />,
      };
    },
    () => ({
      id: 'limit',
      kind: 'read',
      title: 'Compute the limit',
      instruction: 'Compute 6/π² to three decimals.',
      why: 'The product over primes of (1 − 1/p²) is 1/ζ(2), and Euler showed ζ(2) = π²/6.',
      art: <div className="pk-formula">6 / π² = ?</div>,
      truth: SIX_OVER_PI2,
      tolerance: 0.002,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const e = coprimeRun(ctx.cond, ctx.seed);
    return {
      row: { share: e.share, exact: coprimeExact(ctx.cond), yours: num(ctx, 'limit', SIX_OVER_PI2) },
      headline: (
        <p style={{ margin: 0 }}>
          With N = {fmtN(ctx.cond)}, <strong>{(e.share * 100).toFixed(1)}%</strong> of the sampled pairs were coprime. Counting every pair gives {(coprimeExact(ctx.cond) * 100).toFixed(2)}%, and the limit is 6/π² ≈ 60.79%. A sample of 2,000 has a standard error of about 1.1 points.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share sampled', digits: 3 },
    { key: 'exact', label: 'share over all pairs', digits: 4 },
    { key: 'yours', label: 'your 6/π²', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0.5, 6.5],
      yDomain: [0.5, 0.7],
      xLabel: 'log₁₀ N',
      yLabel: 'share of coprime pairs',
      x: (n) => Math.log10(n),
      curve: [[0.5, SIX_OVER_PI2], [6.5, SIX_OVER_PI2]],
    }),
});

/* ================================================================== */
/* 3. Fermat liars                                                      */
/* ================================================================== */

/** a^k mod m by square-and-multiply (exact for m < 2^26). */
export function powMod(a: number, k: number, m: number): number {
  let r = 1;
  let b = a % m;
  while (k > 0) {
    if (k & 1) r = (r * b) % m;
    b = (b * b) % m;
    k = Math.floor(k / 2);
  }
  return r;
}
/** The composite numbers tested, with their prime factors. */
export const COMPOSITES: Record<number, number[]> = { 91: [7, 13], 341: [11, 31], 561: [3, 11, 17], 1105: [5, 13, 17] };
/** Exact share of bases 1..n−1 with a^(n−1) ≡ 1 (mod n), by checking every base. */
export function liarShare(n: number): number {
  let c = 0;
  for (let a = 1; a < n; a++) if (powMod(a, n - 1, n) === 1) c++;
  return c / (n - 1);
}
/** The same share from the factors: Π gcd(n − 1, p − 1) / (n − 1) for squarefree n. */
export const liarFormula = (n: number) => COMPOSITES[n].reduce((acc, p) => acc * gcd(n - 1, p - 1), 1) / (n - 1);

export const BASES = 2000;
/** Draws 2,000 random bases; returns the share fooled and the first few bases. */
export function liarRun(n: number, seed: number) {
  const r = rng(seed);
  let hits = 0;
  const first: [number, boolean][] = [];
  for (let t = 0; t < BASES; t++) {
    const a = 1 + Math.floor(r() * (n - 1));
    const ok = powMod(a, n - 1, n) === 1;
    if (ok) hits++;
    if (t < 12) first.push([a, ok]);
  }
  return { share: hits / BASES, first };
}

const LIAR_WAY = [
  { text: 'Compute a^(n−1) mod n by repeated squaring and check whether it is 1', score: 1, why: 'That is Fermat’s test; it needs about 2 log₂ n multiplications.' },
  { text: 'Check whether a divides n', score: 0.2, why: 'That is trial division, not Fermat’s test.' },
];

function Bases({ first, cursor }: { first: [number, boolean][]; cursor: number }) {
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The first bases tested, marked as liars or witnesses">
      {first.map(([a, ok], i) => (
        <g key={i}>
          <rect x={14 + (i % 6) * 47} y={14 + Math.floor(i / 6) * 50} width="42" height="36" fill={ok ? WINE : BEIGE} stroke={INK} strokeWidth="0.4" />
          <text x={35 + (i % 6) * 47} y={36 + Math.floor(i / 6) * 50} fontSize="9" textAnchor="middle" fill={ok ? '#fff' : INK}>{a}</text>
        </g>
      ))}
      <text x="14" y="140" fontSize="8" fill={INK}>dark: aⁿ⁻¹ ≡ 1, the test is fooled</text>
      <text x="290" y="140" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const FermatLiars = makePractical({
  id: 'fermat-liars',
  recordTitle: 'Share of bases that fool Fermat’s test against n',
  conditionLabel: 'composite n',
  conditions: [91, 341, 561, 1105].map((n) => ({ value: n, label: `n = ${fmtN(n)} = ${COMPOSITES[n].join(' · ')}` })),
  summaryKey: 'share',
  predict: {
    question: 'n is composite. You pick a base a at random and check a^(n−1) ≡ 1 (mod n). How often does the test wrongly say “prime”?',
    options: ['Never, since Fermat’s theorem only holds for primes', 'It depends on n: for some composites, such as 561, most bases fool the test', 'Always'],
    answer: 1,
    explain: 'The fooling bases are the a with a^(n−1) ≡ 1; for Carmichael numbers that is every base coprime to n.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws 2,000 random bases a and runs Fermat’s test on the composite n. Measure how often the test is fooled, then compare with an exact count over every base.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the test', instruction: 'How will you run Fermat’s test with base a?', why: 'Fermat: if n is prime and n ∤ a then a^(n−1) ≡ 1.', options: LIAR_WAY }),
    (ctx) => {
      const e = liarRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the share fooled',
        instruction: `Of ${fmtN(BASES)} bases, ${fmtN(Math.round(e.share * BASES))} gave a^(n−1) ≡ 1. Set the dial to the share.`,
        why: 'The share is the count divided by the number of bases.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.05,
        unit: '',
        control: 'Share of bases that fool the test',
        truth: e.share,
        tolerance: 0.001,
        art: (v) => <Bases first={e.first} cursor={v} />,
      };
    },
    (ctx) => {
      const ps = COMPOSITES[ctx.cond];
      return {
        id: 'exact',
        kind: 'read',
        title: 'Compute the exact share',
        instruction: `n = ${ps.join(' · ')} is squarefree, so the number of fooling bases is the product of gcd(n − 1, p − 1) over its primes p. Divide by n − 1 = ${ctx.cond - 1} (three decimals).`,
        why: 'By the Chinese remainder theorem, a^(n−1) ≡ 1 mod n exactly when it holds mod each p, and mod p there are gcd(n − 1, p − 1) solutions.',
        art: <div className="pk-formula">({ps.map((p) => `gcd(${ctx.cond - 1}, ${p - 1})`).join(' · ')}) / {ctx.cond - 1} = ?</div>,
        truth: liarFormula(ctx.cond),
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = liarRun(ctx.cond, ctx.seed);
    return {
      row: { share: e.share, exact: liarShare(ctx.cond), yours: num(ctx, 'exact', liarFormula(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          For n = {fmtN(ctx.cond)}, <strong>{(e.share * 100).toFixed(1)}%</strong> of the sampled bases fooled Fermat’s test. Checking all {ctx.cond - 1} bases gives {(liarShare(ctx.cond) * 100).toFixed(1)}%. Repeating the test with new bases cannot catch a Carmichael number reliably, which is why Miller–Rabin is used instead.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share sampled', digits: 3 },
    { key: 'exact', label: 'share over all bases', digits: 3 },
    { key: 'yours', label: 'your exact share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 1200],
      yDomain: [0, 1],
      xLabel: 'composite n',
      yLabel: 'share of bases that fool the test',
    }),
});
