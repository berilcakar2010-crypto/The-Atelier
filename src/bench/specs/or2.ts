import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;

/** Smallest Hessian eigenvalue of x² + bxy + y². */
export const minEig = (b: number) => 2 - Math.abs(b);
/** KKT multiplier of x + y ≤ b for the projection of (2, 1). */
export const kktLambda = (b: number) => Math.max(0, 3 - b);
/** Convergence factor of gradient descent on x² + 4y² with step α. */
export const quadRate = (a: number) => Math.max(Math.abs(1 - 2 * a), Math.abs(1 - 8 * a));
/** Variance of a minibatch gradient at the optimum, 14/b. */
export const batchVar = (b: number) => 14 / Math.round(b);
/** Mean number in an M/M/1 system with μ = 10. */
export const mm1L = (lam: number) => lam / 10 / (1 - lam / 10);

/** Optimization & OR benches, units 4–5. */
export const OR_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'or-u4-4-1',
    title: 'The Edge of Convexity',
    intro: 'A quadratic is convex when its Hessian has no negative eigenvalue.',
    rounds: [
      dial({
        prompt: r`Slide $b$ in $x^2+bxy+y^2$ until the smallest Hessian eigenvalue is **0**, the boundary between convex and saddle-shaped.`,
        label: 'b', range: [0, 4], step: 0.1, start: 0.5,
        value: minEig, target: 0, tol: 0.2,
        readout: (b) => `eigenvalues ${(2 - b).toFixed(1)} and ${(2 + b).toFixed(1)}`,
        reveal: (b) => `You chose b = ${b.toFixed(1)}. At b = 2 the eigenvalues are 0 and 4: convex, but only just.`,
        why: 'The Hessian [[2, b], [b, 2]] has eigenvalues 2 ± b.',
      }),
      sort('Is each function convex on its stated domain?', ['Convex', 'Not convex'], [
        ['x²', 0],
        ['e^x', 0],
        ['|x|', 0],
        ['−log x on x > 0', 0],
        ['max(x, 2x)', 0],
        ['x³', 1],
        ['sin x', 1],
        ['√x on x ≥ 0', 1],
      ], 'Second derivatives, or maxima of convex functions; √x is concave.'),
    ],
  },
  {
    id: 'or-u4-4-2',
    title: 'The Price of a Constraint',
    intro: 'The multiplier measures how hard the constraint pushes.',
    rounds: [
      dial({
        prompt: r`Minimise $(x-2)^2+(y-1)^2$ subject to $x+y\le b$. Slide $b$ until the KKT multiplier is **0.5**.`,
        label: 'b', range: [0, 4], step: 0.1, start: 1,
        value: kktLambda, target: 0.5, tol: 0.1,
        readout: (b) => `λ = ${kktLambda(b).toFixed(2)}`,
        reveal: (b) => `You chose b = ${b.toFixed(1)}. For b < 3, λ = 3 − b, so λ = 0.5 at b = 2.5; for b ≥ 3 the constraint is inactive and λ = 0.`,
        why: 'The farther (2, 1) lies outside the half-plane, the larger λ.',
      }),
      pick('At (1.5, 0.5) with λ = 1 for min (x − 2)² + (y − 1)² s.t. x + y ≤ 2, pick every true statement.', [
        ['The constraint is active', true],
        ['λ ≥ 0', true],
        ['∇f + λ∇g = 0', true],
        ['The optimal value is 0.5', true],
        ['(2, 1) is feasible', false],
        ['Complementary slackness forces λ = 0', false],
      ], 'All four KKT conditions hold; the constraint is tight, so λ may be positive.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'or-u5-5-1',
    title: 'Choosing the Step',
    intro: 'The best fixed step balances the flattest and the steepest directions.',
    rounds: [
      dial({
        prompt: r`Gradient descent on $x^2+4y^2$ shrinks the error by $\max(|1-2\alpha|,|1-8\alpha|)$ per step. Slide $\alpha$ until that factor is **0.6**, its smallest.`,
        label: 'α', range: [0.01, 0.3], step: 0.01, start: 0.05,
        value: quadRate, target: 0.6, tol: 0.02,
        readout: (a) => `|1 − 2α| = ${Math.abs(1 - 2 * a).toFixed(2)}, |1 − 8α| = ${Math.abs(1 - 8 * a).toFixed(2)}; rate ${quadRate(a).toFixed(2)}`,
        reveal: (a) => `You chose α = ${a.toFixed(2)}. At α = 2/(2 + 8) = 0.2 both factors are 0.6.`,
        why: 'The optimum equalises |1 − mα| and |1 − Lα|.',
      }),
      match('On x² + 4y², match each step size with its behaviour.', [
        ['α = 0.05', 'Converges slowly'],
        ['α = 0.2', 'Converges fastest'],
        ['α = 0.25', 'Oscillates without converging'],
        ['α = 0.3', 'Diverges'],
      ], 'Rates 0.9, 0.6, 1 and 1.4.'),
    ],
  },
  {
    id: 'or-u5-5-2',
    title: 'Bigger Batches',
    intro: 'Averaging b sample gradients divides their variance by b.',
    rounds: [
      dial({
        prompt: r`At the optimum the single-sample gradient has variance 14. Slide the batch size $b$ until the minibatch variance is **1**.`,
        label: 'b', range: [1, 64], step: 1, start: 2,
        value: batchVar, target: 1, tol: 0.1,
        readout: (b) => `variance 14/${Math.round(b)} = ${batchVar(b).toFixed(3)}`,
        reveal: (b) => `You chose b = ${Math.round(b)}. 14/14 = 1.`,
        why: 'Independent samples average their noise away at rate 1/b.',
      }),
      pick('Pick every step-size schedule satisfying the Robbins–Monro conditions Σηₖ = ∞ and Σηₖ² < ∞.', [
        ['ηₖ = 1/k', true],
        ['ηₖ = 1/(k + 10)', true],
        ['ηₖ = 1/k^0.75', true],
        ['ηₖ = 1/√k', false],
        ['ηₖ = 1/k²', false],
        ['ηₖ = 0.01', false],
      ], 'ηₖ = 1/kᵖ qualifies exactly when ½ < p ≤ 1.'),
    ],
  },
  {
    id: 'or-u5-5-3',
    title: 'Busy Server',
    intro: 'Queues grow sharply as utilisation nears 1.',
    rounds: [
      dial({
        prompt: r`An M/M/1 server works at rate $\mu=10$ per hour. Slide the arrival rate $\lambda$ until the mean number in the system is **4**.`,
        label: 'λ', range: [1, 9.8], step: 0.1, start: 5,
        value: mm1L, target: 4, tol: 0.2,
        readout: (l) => `ρ = ${(l / 10).toFixed(2)}, L = ${mm1L(l).toFixed(2)}`,
        reveal: (l) => `You chose λ = ${l.toFixed(1)}. L = ρ/(1 − ρ) = 4 at ρ = 0.8, λ = 8.`,
        why: 'ρ/(1 − ρ) = 4 gives ρ = 0.8.',
      }),
      match('For an M/M/1 queue with λ = 2 and μ = 5 per hour, match each quantity with its value.', [
        ['Utilisation ρ', '0.4'],
        ['Mean number in system L', '0.667'],
        ['Mean time in system W (hours)', '0.333'],
        ['Mean number waiting L_q', '0.267'],
        ['Mean wait W_q (hours)', '0.133'],
      ], 'ρ = 0.4, L = ρ/(1 − ρ), W = 1/(μ − λ), L_q = ρL, W_q = ρW.'),
    ],
  },
];
