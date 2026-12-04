import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';
import { normCdf } from './ms2';

const r = String.raw;
const R = Math.round;

/** Expected daily factor when a price is multiplied by u or 0.6 with equal probability. */
export const martFactor = (u: number) => (u + 0.6) / 2;
/** Expected steps to reach level a for a walk with drift 0.2 (Wald). */
export const waldSteps = (a: number) => R(a) / 0.2;
/** Pr(limit red fraction > ½) for Pólya’s urn from 1 red and b blue: Beta(1, b). */
export const polyaHalf = (b: number) => 0.5 ** R(b);
/** Pr(B_t > 1). */
export const bmAbove1 = (t: number) => 1 - normCdf(1 / Math.sqrt(t));
/** Pr(max over [0, 1] of B ≥ a) by the reflection principle. */
export const reflectLevel = (a: number) => 2 * (1 - normCdf(a));
/** Median growth factor of GBM over 10 years with μ = 0.08 and volatility σ. */
export const gbmMedianFactor = (s: number) => Math.exp((0.08 - (s * s) / 2) * 10);
/** Standard deviation of the sum of squared Brownian increments on [0, 1] with n steps. */
export const qvSd = (n: number) => Math.sqrt(2 / R(n));
/** Var ∫₀ᵗ B dB = t²/2. */
export const itoVar = (t: number) => (t * t) / 2;
/** Drift of log S for dS = 0.1S dt + σS dB. */
export const logDrift = (s: number) => 0.1 - (s * s) / 2;

/** Stochastic Processes benches, units 4–6. */
export const SP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sp-u4-4-1',
    title: 'A Fair Price',
    intro: 'A product of independent factors with mean 1 is a martingale.',
    rounds: [
      dial({
        prompt: r`Each day a price is multiplied by $u$ or by 0.6 with equal probability. Slide $u$ until the price is a martingale: expected factor **1**.`,
        label: 'u', range: [1, 2], step: 0.01, start: 1.2,
        value: martFactor, target: 1, tol: 0.002,
        readout: (u) => `(u + 0.6)/2 = ${martFactor(u).toFixed(4)}`,
        reveal: (u) => `You chose u = ${u.toFixed(2)}. (1.4 + 0.6)/2 = 1, so E[S_(n+1) | S_n] = S_n.`,
        why: 'E[S·Y | S] = S·E[Y], which equals S exactly when E Y = 1.',
      }),
      pick('Pick every martingale. S_n is a ±1 walk from 0; for the fair walk each step is ±1 with probability ½.', [
        ['S_n for the fair walk', true],
        ['S_n² − n for the fair walk', true],
        ['(2/3)^(S_n) for the walk stepping up with probability 0.6', true],
        ['The red fraction in Pólya’s urn', true],
        ['S_n² for the fair walk', false],
        ['S_n for the walk stepping up with probability 0.6', false],
      ], 'Check E[M_(n+1) | F_n] = M_n one step at a time.'),
    ],
  },
  {
    id: 'sp-u4-4-2',
    title: 'Climbing with a Drift',
    intro: 'Wald’s identity: E[S_T] = E[step] · E[T].',
    rounds: [
      dial({
        prompt: r`A walk steps up with probability 0.6 (drift 0.2). Slide the target level $a$ until the expected time to first reach it is **50** steps.`,
        label: 'a', range: [1, 40], step: 1, start: 4,
        value: waldSteps, target: 50, tol: 0.5,
        readout: (a) => `E T = ${R(a)}/0.2 = ${waldSteps(a).toFixed(1)}`,
        reveal: (a) => `You chose a = ${R(a)}. S_T = a exactly, so a = 0.2 · E T and E T = 50 at a = 10.`,
        why: 'Each step adds 0.2 on average and the walk stops exactly at a.',
      }),
      sort('Is it a stopping time for a random walk observed step by step?', ['Stopping time', 'Not a stopping time'], [
        ['The first time the walk hits 5', 0],
        ['The first return to 0 after step 3', 0],
        ['The fixed time n = 10', 0],
        ['The last visit to 0 before step 20', 1],
        ['The time of the maximum over the first 20 steps', 1],
        ['One step before the walk first hits 5', 1],
      ], 'A stopping time is decided by the steps so far, never by future ones.'),
    ],
  },
  {
    id: 'sp-u4-4-3',
    title: 'Where Pólya’s Urn Settles',
    intro: 'From r red and b blue, the red fraction converges to a Beta(r, b) limit.',
    rounds: [
      dial({
        prompt: r`An urn starts with 1 red ball and $b$ blue. Slide $b$ until the long-run red fraction exceeds ½ with probability **0.125**.`,
        label: 'b', range: [1, 10], step: 1, start: 1,
        value: polyaHalf, target: 0.125, tol: 0.002,
        readout: (b) => `Pr(Beta(1, ${R(b)}) > ½) = ${polyaHalf(b).toFixed(4)}`,
        reveal: (b) => `You chose b = ${R(b)}. Beta(1, b) has Pr(> ½) = (½)^b, which is 1/8 at b = 3.`,
        why: 'The limit of the martingale is Beta(1, b), with density b(1 − x)^(b − 1).',
      }),
      match('Match each starting urn with the distribution of its limiting red fraction.', [
        ['1 red, 1 blue', 'Uniform(0, 1)'],
        ['2 red, 1 blue', 'Beta(2, 1)'],
        ['1 red, 3 blue', 'Beta(1, 3)'],
        ['5 red, 5 blue', 'Beta(5, 5)'],
      ], 'Pólya’s urn from (r, b) converges to Beta(r, b).'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'sp-u5-5-1',
    title: 'How Far by Time t?',
    intro: 'B_t is normal with mean 0 and variance t.',
    rounds: [
      dial({
        prompt: r`Slide $t$ until $\Pr(B_t>1)$ is **0.3**.`,
        label: 't', range: [0.1, 10], step: 0.01, start: 1,
        value: bmAbove1, target: 0.3, tol: 0.002,
        readout: (t) => `Pr(Z > 1/√${t.toFixed(2)}) = ${bmAbove1(t).toFixed(4)}`,
        reveal: (t) => `You chose t = ${t.toFixed(2)}. 1/√t = 0.5244 (the 70% point) at t ≈ 3.64.`,
        why: 'Pr(B_t > 1) = 1 − Φ(1/√t), which grows towards ½.',
      }),
      pick('Pick every property of standard Brownian motion.', [
        ['B₀ = 0', true],
        ['Increments over disjoint intervals are independent', true],
        ['B_t − B_s ~ N(0, t − s) for s < t', true],
        ['Its paths are continuous', true],
        ['Its paths are differentiable', false],
        ['Var B_t = t²', false],
      ], 'The variance grows linearly; paths are continuous but nowhere differentiable.'),
    ],
  },
  {
    id: 'sp-u5-5-2',
    title: 'Touching a Level',
    intro: 'Reflection principle: Pr(max over [0, 1] ≥ a) = 2(1 − Φ(a)).',
    rounds: [
      dial({
        prompt: r`Slide the level $a$ until Brownian motion reaches it during $[0,1]$ with probability **0.1**.`,
        label: 'a', range: [0, 3], step: 0.01, start: 0.5,
        value: reflectLevel, target: 0.1, tol: 0.005,
        readout: (a) => `2(1 − Φ(${a.toFixed(2)})) = ${reflectLevel(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(2)}. 1 − Φ(a) = 0.05 at a ≈ 1.645, the one-sided 5% point.`,
        why: 'Paths that touch a are twice as many as those that end above it.',
      }),
      pick('Pick every true statement about hitting times of Brownian motion.', [
        ['Pr(max over [0, 1] ≥ 1) = 2 Pr(B₁ ≥ 1)', true],
        ['Started at 0, it hits 1 before −2 with probability 2/3', true],
        ['It hits every level eventually, with probability 1', true],
        ['The expected time to hit 1 is infinite', true],
        ['Pr(max over [0, 1] ≥ 1) = Pr(B₁ ≥ 1)', false],
        ['The expected time to hit 1 is 1', false],
      ], 'Reflection doubles the end probability; hitting times are finite but heavy-tailed.'),
    ],
  },
  {
    id: 'sp-u5-5-3',
    title: 'Volatility Drag',
    intro: 'The median of geometric Brownian motion grows at μ − σ²/2.',
    rounds: [
      dial({
        prompt: r`A stock follows GBM with $\mu=0.08$. Slide the volatility $\sigma$ until its median after 10 years equals its starting price: factor **1**.`,
        label: 'σ', range: [0, 1], step: 0.01, start: 0.2,
        value: gbmMedianFactor, target: 1, tol: 0.01,
        readout: (s) => `exp((0.08 − σ²/2)·10) = ${gbmMedianFactor(s).toFixed(4)}`,
        reveal: (s) => `You chose σ = ${s.toFixed(2)}. μ − σ²/2 = 0 at σ = 0.4: the mean still grows 8% a year, but the median is flat.`,
        why: 'log S_t has mean (μ − σ²/2)t, and the median of S_t is the exponential of it.',
      }),
      match('GBM with S₀ = 100, μ = 0.05, σ = 0.2. Match each quantity at t = 1 with its value.', [
        ['Mean E S₁', '105.13'],
        ['Median of S₁', '103.05'],
        ['Pr(S₁ > 100)', '0.5596'],
        ['Var(log S₁)', '0.04'],
      ], 'Mean S₀e^(μt); median S₀e^((μ − σ²/2)t); log S₁ ~ N(log 100 + 0.03, 0.04).'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'sp-u6-6-1',
    title: 'Sharpening the Sum of Squares',
    intro: 'With n steps on [0, 1], the sum of squared increments has variance 2/n.',
    rounds: [
      dial({
        prompt: r`Slide the number of steps $n$ until the sum of squared Brownian increments on $[0,1]$ has standard deviation **0.1**.`,
        label: 'n', range: [10, 1000], step: 10, start: 20,
        value: qvSd, target: 0.1, tol: 0.002,
        readout: (n) => `√(2/${R(n)}) = ${qvSd(n).toFixed(4)}`,
        reveal: (n) => `You chose n = ${R(n)}. √(2/200) = 0.1: the sum concentrates on t = 1 as n grows.`,
        why: 'Each squared increment (1/n)Z² has variance 2/n².',
      }),
      match('Match each process on [0, 1] with its quadratic variation.', [
        ['B_t', '1'],
        ['2B_t', '4'],
        ['3B_t + t', '9'],
        ['t² (smooth)', '0'],
      ], '[cB] = c²t on [0, 1]; smooth terms add nothing.'),
    ],
  },
  {
    id: 'sp-u6-6-2',
    title: 'The Spread of an Itô Integral',
    intro: 'Itô isometry: Var ∫₀ᵗ B dB = ∫₀ᵗ s ds = t²/2.',
    rounds: [
      dial({
        prompt: r`Slide $t$ until $\operatorname{Var}\int_0^tB_s\,dB_s$ is **8**.`,
        label: 't', range: [0, 10], step: 0.1, start: 1,
        value: itoVar, target: 8, tol: 0.05,
        readout: (t) => `t²/2 = ${itoVar(t).toFixed(3)}`,
        reveal: (t) => `You chose t = ${t.toFixed(1)}. t²/2 = 8 at t = 4.`,
        why: 'E(∫H dB)² = ∫E H² ds, and E B_s² = s.',
      }),
      pick('Pick every true statement about the Itô integral.', [
        ['It has mean 0', true],
        ['E(∫₀ᵗ H dB)² = E∫₀ᵗ H² ds', true],
        ['∫₀ᵗ B dB = ½(B_t² − t)', true],
        ['As a function of t it is a martingale', true],
        ['∫₀ᵗ B dB = ½B_t², as in ordinary calculus', false],
        ['Left-endpoint and midpoint sums have the same limit', false],
      ], 'Left endpoints give a martingale; midpoints give Stratonovich, which differs by t/2 here.'),
    ],
  },
  {
    id: 'sp-u6-6-3',
    title: 'Log Growth',
    intro: 'For dS = μS dt + σS dB, Itô’s formula gives d log S = (μ − σ²/2)dt + σ dB.',
    rounds: [
      dial({
        prompt: r`For $dS=0.1S\,dt+\sigma S\,dB$, slide $\sigma$ until $\log S$ has drift **0.02**.`,
        label: 'σ', range: [0, 1], step: 0.01, start: 0.1,
        value: logDrift, target: 0.02, tol: 0.001,
        readout: (s) => `0.1 − σ²/2 = ${logDrift(s).toFixed(4)}`,
        reveal: (s) => `You chose σ = ${s.toFixed(2)}. 0.1 − 0.16/2 = 0.02 at σ = 0.4.`,
        why: 'The ½f″ term of Itô’s formula, with f = log, contributes −σ²/2.',
      }),
      match('Match each f with the dt term ½f″(B_t) in Itô’s formula for f(B_t).', [
        ['f(x) = x²', '1'],
        ['f(x) = x³', '3B_t'],
        ['f(x) = eˣ', '½e^(B_t)'],
        ['f(x) = sin x', '−½ sin B_t'],
      ], 'Differentiate twice and halve.'),
    ],
  },
];

