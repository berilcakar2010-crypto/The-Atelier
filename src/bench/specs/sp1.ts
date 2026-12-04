import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** P²(S, R) for the chain with rows (1 − a, a) and (0.4, 0.6). */
export const twoStepRain = (a: number) => a * (1.6 - a);
/** Fair gambler’s ruin from 3: probability of reaching N. */
export const ruinFair = (n: number) => 3 / R(n);
/** Stationary probability of sun when P(S→R) = a and P(R→S) = 0.4. */
export const stationarySun = (a: number) => 0.4 / (a + 0.4);
/** Pr(no arrival in one time unit) at rate λ. */
export const poissonZero = (lam: number) => Math.exp(-lam);
/** Pr(at least one kept arrival in an hour) when 10 per hour are thinned with probability p. */
export const thinAtLeastOne = (p: number) => 1 - Math.exp(-10 * p);
/** Pr(no arrival by T) for the rate λ(t) = 2t. */
export const nhppEmpty = (t: number) => Math.exp(-t * t);
/** P₀₀(t) for the two-state chain with rates 2 and 3. */
export const twoStateP00 = (t: number) => 0.6 + 0.4 * Math.exp(-5 * t);
/** Mean number in an M/M/1 system with λ = 3 and service rate μ. */
export const mm1L = (mu: number) => 3 / (mu - 3);
/** π(0) in the two-machine repair model with failure rate 1 each and repair rate r. */
export const repairPi0 = (rr: number) => 1 / (1 + 2 / rr + 2 / (rr * rr));

/** Stochastic Processes benches, units 1–3. */
export const SP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'sp-u1-1-1',
    title: 'Two Days of Weather',
    intro: 'Multiply the transition matrix by itself to look two steps ahead.',
    rounds: [
      dial({
        prompt: r`A chain has rows $(1-a,\ a)$ from sunny and $(0.4,\ 0.6)$ from rainy. Slide $a$ until a sunny day is followed two days later by rain with probability **0.39**.`,
        label: 'a', range: [0.01, 0.8], step: 0.01, start: 0.1,
        value: twoStepRain, target: 0.39, tol: 0.002,
        readout: (a) => `P²(S, R) = ${twoStepRain(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(2)}. At a = 0.3, P²(S, R) = 0.7 · 0.3 + 0.3 · 0.6 = 0.39.`,
        why: 'P²(S, R) = Σ over tomorrow of P(S, k)P(k, R) = a(1 − a) + 0.6a.',
      }),
      pick('Pick every true statement about a transition matrix P.', [
        ['Its entries are non-negative', true],
        ['Each row sums to 1', true],
        ['Every power Pⁿ is again a transition matrix', true],
        ['The product of two transition matrices is a transition matrix', true],
        ['Each column sums to 1', false],
        ['Some entries of P² can be negative', false],
      ], 'Rows are distributions of the next state; products of stochastic matrices are stochastic.'),
    ],
  },
  {
    id: 'sp-u1-1-2',
    title: 'The Gambler’s Target',
    intro: 'In a fair game from i, the chance of reaching N before 0 is i/N.',
    rounds: [
      dial({
        prompt: r`A fair game starts at 3 and stops at 0 or $N$. Slide $N$ until the chance of reaching $N$ is **0.25**.`,
        label: 'N', range: [4, 40], step: 1, start: 6,
        value: ruinFair, target: 0.25, tol: 0.005,
        readout: (n) => `3/${R(n)} = ${ruinFair(n).toFixed(4)}`,
        reveal: (n) => `You chose N = ${R(n)}. 3/12 = 0.25: a fair game preserves expected fortune, so 3 = N · Pr(hit N).`,
        why: 'The fortune is a martingale; optional stopping gives i/N.',
      }),
      sort('Recurrent or transient?', ['Recurrent', 'Transient'], [
        ['The simple symmetric walk on ℤ', 0],
        ['The simple symmetric walk on ℤ²', 0],
        ['Any state of a finite irreducible chain', 0],
        ['An absorbing state', 0],
        ['The simple symmetric walk on ℤ³', 1],
        ['A walk on ℤ that steps up with probability 0.6', 1],
        ['State 5 in a gambler’s ruin on {0, …, 10}', 1],
      ], 'Pólya: recurrent in one and two dimensions only; drift and absorption create transience.'),
    ],
  },
  {
    id: 'sp-u1-1-3',
    title: 'Long-Run Sunshine',
    intro: 'Balance the flow between two states: π(S) · a = π(R) · 0.4.',
    rounds: [
      dial({
        prompt: r`From sunny the chain turns rainy with probability $a$; from rainy it turns sunny with probability 0.4. Slide $a$ until the long-run fraction of sunny days is **0.8**.`,
        label: 'a', range: [0.01, 0.99], step: 0.01, start: 0.5,
        value: stationarySun, target: 0.8, tol: 0.005,
        readout: (a) => `π(S) = 0.4/(${a.toFixed(2)} + 0.4) = ${stationarySun(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(2)}. At a = 0.1, π(S) = 0.4/0.5 = 0.8.`,
        why: 'For two states, π(S) = P(R, S)/(P(S, R) + P(R, S)).',
      }),
      match('Match each chain with its stationary distribution.', [
        ['Weather chain with rows (0.7, 0.3), (0.4, 0.6)', '(4/7, 3/7)'],
        ['Rows (0.5, 0.5, 0), (0.25, 0.5, 0.25), (0, 0.5, 0.5)', '(1/4, 1/2, 1/4)'],
        ['Random walk on a path of 4 vertices', '(1/6, 1/3, 1/3, 1/6)'],
        ['Ehrenfest chain with 3 balls', '(1/8, 3/8, 3/8, 1/8)'],
      ], 'Solve πP = π, or use detailed balance and degrees.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sp-u2-2-1',
    title: 'A Quiet Hour',
    intro: 'The chance of no arrival in one time unit is e^(−λ).',
    rounds: [
      dial({
        prompt: r`Slide the rate $\lambda$ until an hour passes with no arrival with probability **0.1**.`,
        label: 'λ', range: [0.1, 5], step: 0.01, start: 1,
        value: poissonZero, target: 0.1, tol: 0.002,
        readout: (l) => `e^(−${l.toFixed(2)}) = ${poissonZero(l).toFixed(4)}`,
        reveal: (l) => `You chose λ = ${l.toFixed(2)}. e^(−λ) = 0.1 at λ = ln 10 ≈ 2.303.`,
        why: 'Pr(N(1) = 0) = Pr(T₁ > 1) = e^(−λ).',
      }),
      match('Match each quantity of a rate-λ Poisson process with its distribution.', [
        ['A gap between arrivals', 'Exponential(λ)'],
        ['The count in [0, t]', 'Poisson(λt)'],
        ['The time of the nth arrival', 'Gamma(n, λ)'],
        ['The arrival time, given exactly one arrival in [0, t]', 'Uniform(0, t)'],
      ], 'Gaps are exponential; their sums are gamma; counts are Poisson; conditioned arrivals are uniform.'),
    ],
  },
  {
    id: 'sp-u2-2-2',
    title: 'Urgent Calls',
    intro: 'Thinning a rate-10 process with probability p gives a rate-10p process.',
    rounds: [
      dial({
        prompt: r`Calls arrive at 10 per hour and each is urgent with probability $p$. Slide $p$ until at least one urgent call arrives in an hour with probability **0.95**.`,
        label: 'p', range: [0, 1], step: 0.01, start: 0.1,
        value: thinAtLeastOne, target: 0.95, tol: 0.002,
        readout: (p) => `1 − e^(−${(10 * p).toFixed(1)}) = ${thinAtLeastOne(p).toFixed(4)}`,
        reveal: (p) => `You chose p = ${p.toFixed(2)}. 1 − e^(−10p) = 0.95 at p = ln 20/10 ≈ 0.30.`,
        why: 'Urgent calls form a Poisson process with rate 10p.',
      }),
      pick('Pick every true statement about thinning and merging Poisson processes.', [
        ['Keeping each arrival with probability p gives a Poisson process with rate pλ', true],
        ['The kept and discarded arrivals are independent processes', true],
        ['Merging independent processes with rates λ₁ and λ₂ gives rate λ₁ + λ₂', true],
        ['Each merged arrival is from process 1 with probability λ₁/(λ₁ + λ₂)', true],
        ['The merged rate is the larger of λ₁ and λ₂', false],
        ['Thinning with p = ½ gives rate λ/4', false],
      ], 'Rates add when merging and multiply by p when thinning.'),
    ],
  },
  {
    id: 'sp-u2-2-3',
    title: 'A Slow Start',
    intro: 'With rate λ(t) = 2t, Pr(no arrival by T) = e^(−T²).',
    rounds: [
      dial({
        prompt: r`Arrivals come at rate $\lambda(t)=2t$. Slide $T$ until the chance of no arrival by time $T$ is **0.5**.`,
        label: 'T', range: [0, 2], step: 0.01, start: 0.3,
        value: nhppEmpty, target: 0.5, tol: 0.01,
        readout: (t) => `e^(−${(t * t).toFixed(3)}) = ${nhppEmpty(t).toFixed(4)}`,
        reveal: (t) => `You chose T = ${t.toFixed(2)}. Λ(T) = T² = ln 2 at T ≈ 0.833.`,
        why: 'The count by T is Poisson with mean Λ(T) = ∫₀ᵀ 2s ds = T².',
      }),
      match('Match each rate λ(t) with its mean function Λ(t).', [
        ['λ(t) = 2t', 't²'],
        ['λ(t) = 3', '3t'],
        ['λ(t) = eᵗ', 'eᵗ − 1'],
        ['λ(t) = 1/(1 + t)', 'ln(1 + t)'],
      ], 'Λ(t) = ∫₀ᵗ λ(s) ds.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'sp-u3-3-1',
    title: 'Forgetting the Start',
    intro: 'For rates 2 and 3, P₀₀(t) = 0.6 + 0.4e^(−5t).',
    rounds: [
      dial({
        prompt: r`A machine fails at rate 2 and is repaired at rate 3. Slide $t$ until a working machine is still (or again) working at time $t$ with probability **0.7**.`,
        label: 't', range: [0, 1], step: 0.01, start: 0,
        value: twoStateP00, target: 0.7, tol: 0.01,
        readout: (t) => `P₀₀(${t.toFixed(2)}) = ${twoStateP00(t).toFixed(4)}`,
        reveal: (t) => `You chose t = ${t.toFixed(2)}. 0.4e^(−5t) = 0.1 at t = ln 4/5 ≈ 0.277.`,
        why: 'P₀₀(t) relaxes from 1 to 0.6 at rate a + b = 5.',
      }),
      pick('Pick every true statement about the generator Q of a continuous-time chain.', [
        ['Its off-diagonal entries are non-negative', true],
        ['Each row sums to 0', true],
        ['The transition matrices are P(t) = e^(tQ)', true],
        ['The holding time in i is exponential with rate −q(i, i)', true],
        ['Each row sums to 1', false],
        ['Its diagonal entries are positive', false],
      ], 'Rates sit off the diagonal; the diagonal makes rows sum to 0.'),
    ],
  },
  {
    id: 'sp-u3-3-2',
    title: 'Hiring a Faster Barista',
    intro: 'An M/M/1 queue with λ = 3 holds ρ/(1 − ρ) customers on average.',
    rounds: [
      dial({
        prompt: r`Customers arrive at 3 an hour. Slide the service rate $\mu$ until the mean number in the system is **1**.`,
        label: 'μ', range: [3.5, 12], step: 0.1, start: 4,
        value: mm1L, target: 1, tol: 0.01,
        readout: (m) => `L = 3/(${m.toFixed(1)} − 3) = ${mm1L(m).toFixed(4)}`,
        reveal: (m) => `You chose μ = ${m.toFixed(1)}. L = ρ/(1 − ρ) = 1 at ρ = 0.5, so μ = 6.`,
        why: 'L = λ/(μ − λ) for the M/M/1 queue.',
      }),
      match('An M/M/1 queue has λ = 2 and μ = 3. Match each quantity with its value.', [
        ['Mean number in the system L', '2'],
        ['Mean number waiting Lq', '4/3'],
        ['Mean time in the system W', '1'],
        ['Mean wait before service Wq', '2/3'],
      ], 'ρ = 2/3; L = ρ/(1 − ρ), Lq = ρ²/(1 − ρ), and Little’s law divides by λ.'),
    ],
  },
  {
    id: 'sp-u3-3-3',
    title: 'Keeping the Machines Running',
    intro: 'Two machines fail at rate 1 each; a repairer fixes them at rate r.',
    rounds: [
      dial({
        prompt: r`Slide the repair rate $r$ until both machines are working half the time: $\pi(0)=$ **0.5**.`,
        label: 'r', range: [0.5, 6], step: 0.01, start: 1,
        value: repairPi0, target: 0.5, tol: 0.005,
        readout: (rr) => `π(0) = ${repairPi0(rr).toFixed(4)}`,
        reveal: (rr) => `You chose r = ${rr.toFixed(2)}. π(0) = 1/(1 + 2/r + 2/r²) = ½ when r² − 2r − 2 = 0, r = 1 + √3 ≈ 2.73.`,
        why: 'Detailed balance: π(1) = 2π(0)/r, π(2) = π(1)/r.',
      }),
      sort('Does the chain satisfy detailed balance (is it reversible)?', ['Reversible', 'Not reversible'], [
        ['A birth–death chain', 0],
        ['A random walk on a connected undirected graph', 0],
        ['The Ehrenfest chain', 0],
        ['A chain with a symmetric generator', 0],
        ['A 3-cycle with rate 2 clockwise and 1 anticlockwise', 1],
        ['A 3-cycle that moves only clockwise', 1],
      ], 'Around any cycle, a reversible chain has equal products of rates in both directions (Kolmogorov’s criterion).'),
    ],
  },
];
