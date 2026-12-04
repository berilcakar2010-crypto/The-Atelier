import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Stable equilibrium of logistic growth (r = 0.4, K = 1000) under constant harvest h ≤ 100. */
export const harvestStable = (h: number) => 500 * (1 + Math.sqrt(Math.max(0, 1 - h / 100)));
/** Prey equilibrium c/d with c = 0.5. */
export const preyEq = (d: number) => 0.5 / d;
/** R₀ = β/γ with β = 0.3. */
export const r0Of = (g: number) => 0.3 / g;
/** RMS distance √n of a symmetric walk after n steps. */
export const walkRms = (n: number) => Math.sqrt(R(n));
/** Extinction probability μ/λ (λ = 1) from one individual. */
export const extinction = (mu: number) => Math.min(1, mu);
/** Live cells of Rule 90 after n steps from one live cell, by running the automaton. */
export function rule90Live(n: number) {
  const steps = R(n);
  const w = 2 * steps + 3;
  let row = new Array(w).fill(0);
  row[steps + 1] = 1;
  for (let s = 0; s < steps; s++) row = row.map((_, i) => (i > 0 && i < w - 1 ? row[i - 1] ^ row[i + 1] : 0));
  return row.reduce((a: number, b: number) => a + b, 0);
}
/** SSE of y = 0.5 + bx on (1, 2), (2, 3), (3, 5), (4, 6). */
export function sseSlope(b: number) {
  const pts: [number, number][] = [[1, 2], [2, 3], [3, 5], [4, 6]];
  return pts.reduce((s, [x, y]) => s + (y - 0.5 - b * x) ** 2, 0);
}
/** AIC of a 3-parameter model with this SSE (n = 20) minus that of a 2-parameter model with SSE 40. */
export const aicGap = (sse: number) => 20 * Math.log(sse / 20) + 6 - (20 * Math.log(2) + 4);
/** Percentage change in y = p^n when p rises by 10 %. */
export const tenPercent = (n: number) => (1.1 ** n - 1) * 100;

/** Mathematical Modeling benches, units 4–6. */
export const MOD_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'mod-u4-4-1',
    title: 'Setting the Quota',
    intro: 'A constant harvest lowers the stable population until, at rK/4, it vanishes.',
    rounds: [
      dial({
        prompt: r`With $r=0.4$ and $K=1000$, slide the harvest $h$ until the stable population is **900**.`,
        label: 'h (per year)', range: [0, 100], step: 1, start: 80,
        value: harvestStable, target: 900, tol: 5,
        readout: (h) => `stable equilibrium ${harvestStable(h).toFixed(1)}, unstable ${(1000 - harvestStable(h)).toFixed(1)}`,
        reveal: (h) => `You chose h = ${R(h)}. 0.4 · 900 · (1 − 0.9) = 36.`,
        why: 'The harvest equals the growth rate at the equilibrium.',
      }),
      sort('Starting at N = 1000 with r = 0.4 and K = 1000, does the population persist under each constant harvest?', ['Persists', 'Collapses'], [
        ['h = 20', 0],
        ['h = 60', 0],
        ['h = 90', 0],
        ['h = 99', 0],
        ['h = 101', 1],
        ['h = 150', 1],
      ], 'An equilibrium exists only for h ≤ rK/4 = 100.'),
    ],
  },
  {
    id: 'mod-u4-4-2',
    title: 'Where the Prey Settle',
    intro: 'In Lotka–Volterra the prey equilibrium is set by the predators’ parameters.',
    rounds: [
      dial({
        prompt: r`With predator death rate $c=0.5$, slide the conversion rate $d$ until the prey equilibrium $c/d$ is **40**.`,
        label: 'd', range: [0.005, 0.05], step: 0.0005, start: 0.02,
        value: preyEq, target: 40, tol: 0.5,
        readout: (d) => `x* = ${preyEq(d).toFixed(2)}`,
        reveal: (d) => `You chose d = ${d.toFixed(4)}. 0.5/0.0125 = 40.`,
        why: 'The prey equilibrium x* = c/d is set by the predator’s parameters.',
      }),
      order('Starting when the prey are at their peak, put the events of one Lotka–Volterra cycle in order.', [
        'Prey at their peak',
        'Predators at their peak',
        'Prey at their lowest',
        'Predators at their lowest',
      ], 'Predators lag prey by a quarter cycle.'),
    ],
  },
  {
    id: 'mod-u4-4-3',
    title: 'Tuning R₀',
    intro: 'R₀ is the transmission rate times the mean infectious period.',
    rounds: [
      dial({
        prompt: r`With $\beta=0.3$ per day, slide the removal rate $\gamma$ until $R_0=\beta/\gamma$ is **2.5**.`,
        label: 'γ (per day)', range: [0.05, 0.5], step: 0.01, start: 0.3,
        value: r0Of, target: 2.5, tol: 0.1,
        readout: (g) => `R₀ = ${r0Of(g).toFixed(3)}; threshold 1 − 1/R₀ = ${Math.max(0, 1 - g / 0.3).toFixed(3)}`,
        reveal: (g) => `You chose γ = ${g.toFixed(2)}. 0.3/0.12 = 2.5.`,
        why: 'R₀ = β/γ: transmission rate times mean infectious period.',
      }),
      sort('In the SIR model, does the number infectious grow at first?', ['Grows', 'Declines'], [
        ['R₀ = 3, half the population susceptible', 0],
        ['R₀ = 1.5, 90 % susceptible', 0],
        ['R₀ = 2.5, half susceptible', 0],
        ['R₀ = 2, 40 % susceptible', 1],
        ['R₀ = 4, 20 % susceptible', 1],
        ['R₀ = 0.9, everyone susceptible', 1],
      ], 'Growth needs R₀ · S/N > 1.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'mod-u5-5-1',
    title: 'How Far Does It Wander?',
    intro: 'A symmetric walk spreads like the square root of the number of steps.',
    rounds: [
      dial({
        prompt: r`Slide the number of steps $n$ until the root-mean-square distance $\sqrt n$ is **15**.`,
        label: 'n', range: [1, 400], step: 1, start: 50,
        value: walkRms, target: 15, tol: 0.1,
        readout: (n) => `RMS distance ${walkRms(n).toFixed(3)}`,
        reveal: (n) => `You chose n = ${R(n)}. 15² = 225 steps.`,
        why: 'Var(S_n) = n.',
      }),
      pick('Pick every true statement about a simple symmetric random walk started at 0.', [
        ['Its mean position after 10 steps is 0', true],
        ['It cannot be at 0 after 3 steps', true],
        ['P(at 0 after 2 steps) = 1/2', true],
        ['The variance of its position after 10 steps is 10', true],
        ['P(at +2 after 2 steps) = 1/2', false],
        ['Its typical distance after 100 steps is 100', false],
      ], 'Enumerate the paths, or use Var(S_n) = n.'),
    ],
  },
  {
    id: 'mod-u5-5-2',
    title: 'Against the Odds',
    intro: 'A growing average does not guarantee survival.',
    rounds: [
      dial({
        prompt: r`With birth rate $\lambda=1$, slide the death rate $\mu$ until a single founder’s line dies out with probability **0.25**.`,
        label: 'μ', range: [0, 1.5], step: 0.01, start: 0.8,
        value: extinction, target: 0.25, tol: 0.02,
        readout: (mu) => `extinction probability ${extinction(mu).toFixed(2)}`,
        reveal: (mu) => `You chose μ = ${mu.toFixed(2)}. q = μ/λ = 0.25.`,
        why: 'q = min(1, μ/λ).',
      }),
      sort('Linear birth–death process with birth rate λ and death rate μ: is extinction certain?', ['Certain', 'Not certain'], [
        ['λ = 1, μ = 2', 0],
        ['λ = 2, μ = 2', 0],
        ['λ = 1, μ = 1.1', 0],
        ['λ = 3, μ = 1', 1],
        ['λ = 1.5, μ = 1', 1],
        ['λ = 0.5, μ = 0.4', 1],
      ], 'Extinction is certain exactly when λ ≤ μ.'),
    ],
  },
  {
    id: 'mod-u5-5-3',
    title: 'Sierpiński by Rule 90',
    intro: 'Rule 90 sets each cell to the XOR of its neighbours.',
    rounds: [
      dial({
        prompt: r`Starting from one live cell, slide the number of steps $n$ until Rule 90 has **8** live cells.`,
        label: 'steps n', range: [1, 10], step: 1, start: 2,
        value: rule90Live, target: 8, tol: 0.5,
        readout: (n) => `${rule90Live(n)} live cells after ${R(n)} steps`,
        reveal: (n) => `You chose n = ${R(n)}. 2^(number of binary 1s of n) = 8 first at n = 7 = 111₂.`,
        why: 'Live cells after n steps: 2 to the power of the binary digit sum of n.',
      }),
      sort('Game of Life: is the centre cell live in the next generation?', ['Live', 'Dead'], [
        ['Live, 2 live neighbours', 0],
        ['Live, 3 live neighbours', 0],
        ['Dead, 3 live neighbours', 0],
        ['Live, 1 live neighbour', 1],
        ['Live, 4 live neighbours', 1],
        ['Dead, 2 live neighbours', 1],
      ], 'Survive on 2 or 3; birth on exactly 3.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'mod-u6-6-1',
    title: 'Squeeze the Residuals',
    intro: 'Least squares picks the slope with the smallest sum of squared residuals.',
    rounds: [
      dial({
        prompt: r`Keep the intercept at 0.5 and slide the slope $b$ until the SSE on $(1,2),(2,3),(3,5),(4,6)$ reaches its minimum, **0.2**.`,
        label: 'b', range: [0.5, 2.5], step: 0.01, start: 1,
        value: sseSlope, target: 0.2, tol: 0.02,
        readout: (b) => `SSE = ${sseSlope(b).toFixed(4)}`,
        reveal: (b) => `You chose b = ${b.toFixed(2)}. SSE = 0.2 + 30(b − 1.4)², smallest at b = 1.4.`,
        why: 'The SSE is a parabola in b.',
      }),
      pick('Pick every true statement about the least-squares line through (1, 2), (2, 3), (3, 5), (4, 6).', [
        ['Its residuals sum to 0', true],
        ['It passes through (2.5, 4)', true],
        ['Its SSE is 0.2', true],
        ['Its slope is 1.4', true],
        ['It passes through (1, 2)', false],
        ['Its R² is exactly 1', false],
      ], 'ŷ = 0.5 + 1.4x.'),
    ],
  },
  {
    id: 'mod-u6-6-2',
    title: 'Is the Extra Parameter Worth It?',
    intro: 'AIC charges 2 per parameter.',
    rounds: [
      dial({
        prompt: r`$n=20$. A 2-parameter model has SSE 40. Slide the SSE of a 3-parameter model until the two AICs **tie** (difference 0).`,
        label: 'SSE', range: [30, 45], step: 0.01, start: 40,
        value: aicGap, target: 0, tol: 0.05,
        readout: (s) => `AIC₃ − AIC₂ = ${aicGap(s).toFixed(3)}`,
        reveal: (s) => `You chose SSE = ${s.toFixed(2)}. The tie is at 40e^(−0.1) ≈ 36.19.`,
        why: '20 ln(S/40) + 2 = 0.',
      }),
      match('Match each pattern of errors with its diagnosis.', [
        ['Low training error, high test error', 'Overfitting'],
        ['High training error, high test error', 'Underfitting'],
        ['Low training error, low test error', 'A good fit'],
      ], 'Compare training and held-out errors.'),
    ],
  },
  {
    id: 'mod-u6-6-3',
    title: 'Ten Per Cent More',
    intro: 'For a power law y = pⁿ, relative sensitivity is n.',
    rounds: [
      dial({
        prompt: r`For $y=p^n$, slide $n$ until a 10 % increase in $p$ raises $y$ by **21 %**.`,
        label: 'n', range: [0, 4], step: 0.05, start: 1,
        value: tenPercent, target: 21, tol: 0.5,
        readout: (n) => `y rises by ${tenPercent(n).toFixed(2)} %`,
        reveal: (n) => `You chose n = ${n.toFixed(2)}. 1.1² = 1.21.`,
        why: 'A 10 % rise multiplies y by 1.1ⁿ.',
      }),
      sort('Is the relative sensitivity of the output to the named parameter at least 1 in size?', ['|S| ≥ 1', '|S| < 1'], [
        ['r in MSY = rK/4', 0],
        ['γ in R₀ = β/γ', 0],
        ['v in kinetic energy ½mv²', 0],
        ['L in T = 2π√(L/g)', 1],
        ['g in T = 2π√(L/g)', 1],
        ['h in fall time √(2h/g)', 1],
      ], 'For a power law the sensitivity is the exponent.'),
    ],
  },
];
