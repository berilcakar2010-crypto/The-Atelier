import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Carpentry hours left, 40 − 3x − 10, with 10 chairs. */
export const carpentrySlack = (x: number) => 30 - 3 * x;
/** Weighted score w · 100 − (1 − w) · 40. */
export const weightedScore = (w: number) => 100 * w - 40 * (1 - w);
/** Profit at (4, 4) minus profit at (6, 0) for z = p·x + 3y. */
export const tieGap = (p: number) => 4 * p + 12 - 6 * p;
/** The smallest basic variable, min(s₁, s₂), as x enters from the origin. */
export const minBasic = (x: number) => Math.min(8 - x, 12 - 2 * x);
/** Dual objective along u₁ = 4 − 2u₂, u₃ = max(0, u₂ − 1). */
export const dualAlong = (u2: number) => 8 * (4 - 2 * u2) + 12 * u2 + 6 * Math.max(0, u2 - 1);
/** Optimal value of the running example as a function of b₁ (for b₁ ≥ 6). */
export const zOfB1 = (b: number) => Math.min(12 + 2 * b, 30);
/** LP-relaxation bound of the four-item knapsack with capacity W. */
export function knapBound(W: number) {
  const items: [number, number][] = [[5, 10], [4, 7], [3, 5], [2, 3]];
  let c = W;
  let v = 0;
  for (const [w, val] of items) {
    if (w <= c) {
      c -= w;
      v += val;
    } else {
      v += (val * Math.max(0, c)) / w;
      break;
    }
  }
  return v;
}
/** Length via C→T (8 + w) minus the length via D (13). */
export const routeTie = (w: number) => 8 + w - 13;
/** Maximum flow when a→t has capacity c: the smallest of the four cut capacities. */
export const flowWithAT = (c: number) => Math.min(18, 12 + c, 20, c + 10);

/** Optimization & OR benches, units 1–3. */
export const OR_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'or-u1-1-1',
    title: 'Hours on the Bench',
    intro: 'A constraint is binding when its slack is zero.',
    rounds: [
      dial({
        prompt: r`Tables take 3 h of carpentry, chairs 1 h, and 40 h are available. With 10 chairs, slide the number of tables $x$ until the carpentry constraint is **binding** (slack 0).`,
        label: 'tables x', range: [0, 15], step: 0.5, start: 2,
        value: carpentrySlack, target: 0, tol: 1,
        readout: (x) => `hours used ${(3 * x + 10).toFixed(1)} of 40; slack ${carpentrySlack(x).toFixed(1)}`,
        reveal: (x) => `You chose x = ${x}. At x = 10 the hours used are 3 · 10 + 10 = 40: no slack.`,
        why: 'Slack is availability minus use; a binding constraint has none.',
      }),
      order('Put the steps of building an optimisation model in order.', [
        'Name the decision variables and their units',
        'Write the objective in terms of the variables',
        'Write a constraint for each limit and requirement',
        'Add the sign restrictions',
        'Solve and check the answer against reality',
      ], 'Variables first: the objective and constraints are written in them.'),
    ],
  },
  {
    id: 'or-u1-1-2',
    title: 'Weighing the Goals',
    intro: 'A weighted sum turns two goals into one score.',
    rounds: [
      dial({
        prompt: r`A plan has profit 100 and emissions 40. Slide the weight $w$ in $w\cdot\text{profit}-(1-w)\cdot\text{emissions}$ until the score is **58**.`,
        label: 'weight w', range: [0, 1], step: 0.05, start: 0.3,
        value: weightedScore, target: 58, tol: 2,
        readout: (w) => `score ${weightedScore(w).toFixed(1)}`,
        reveal: (w) => `You chose w = ${w.toFixed(2)}. At w = 0.7 the score is 70 − 12 = 58.`,
        why: 'The score is linear in w: 140w − 40.',
      }),
      sort('Is each objective linear in x and y?', ['Linear', 'Not linear'], [
        ['4x + 3y', 0],
        ['3x − 2y + 7', 0],
        ['0.5x', 0],
        ['xy', 1],
        ['x² + y', 1],
        ['|x − 3|', 1],
      ], 'Only constant multiples of single variables, plus constants, are linear.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'or-u2-2-1',
    title: 'Tilting the Profit Line',
    intro: 'When the objective is parallel to an edge, both its ends are optimal.',
    rounds: [
      dial({
        prompt: r`Maximise $z=p\,x+3y$ on the running example. Slide the price $p$ until the vertices $(4,4)$ and $(6,0)$ **tie** (difference 0).`,
        label: 'price p', range: [2, 10], step: 0.25, start: 3,
        value: tieGap, target: 0, tol: 0.5,
        readout: (p) => `z(4, 4) = ${(4 * p + 12).toFixed(2)}, z(6, 0) = ${(6 * p).toFixed(2)}`,
        reveal: (p) => `You chose p = ${p}. At p = 6 both give 36: the objective is parallel to 2x + y = 12.`,
        why: '4p + 12 = 6p at p = 6.',
      }),
      pick('Pick every point feasible for x + y ≤ 8, 2x + y ≤ 12, y ≤ 6, x, y ≥ 0.', [
        ['(3, 4)', true],
        ['(2, 6)', true],
        ['(6, 0)', true],
        ['(1, 1)', true],
        ['(5, 3)', false],
        ['(0, 7)', false],
        ['(4, 5)', false],
      ], 'Check each constraint in turn.'),
    ],
  },
  {
    id: 'or-u2-2-2',
    title: 'The Ratio Test',
    intro: 'The entering variable rises until the first basic variable hits zero.',
    rounds: [
      dial({
        prompt: r`From the origin, $x$ enters while $s_1=8-x$ and $s_2=12-2x$. Slide $x$ until the **smaller** of them reaches 0.`,
        label: 'x', range: [0, 10], step: 0.5, start: 2,
        value: minBasic, target: 0, tol: 1,
        readout: (x) => `s₁ = ${(8 - x).toFixed(1)}, s₂ = ${(12 - 2 * x).toFixed(1)}`,
        reveal: (x) => `You chose x = ${x}. The minimum ratio is 12/2 = 6: s₂ leaves first.`,
        why: 'Going past the minimum ratio would make s₂ negative.',
      }),
      order('Put one simplex iteration in order.', [
        'Write the objective in terms of the nonbasic variables',
        'Choose an entering variable with an improving coefficient',
        'Apply the minimum-ratio test to choose the leaving variable',
        'Pivot: solve the leaving row for the entering variable',
        'Substitute into the other rows and the objective',
      ], 'Enter, ratio test, pivot, substitute.'),
    ],
  },
  {
    id: 'or-u2-2-3',
    title: 'Pricing the Resources',
    intro: 'Every dual-feasible point bounds the primal; the best bound is tight.',
    rounds: [
      dial({
        prompt: r`Keep the dual feasible with $u_1=4-2u_2$ and $u_3=\max(0,u_2-1)$. Slide $u_2$ until the dual objective $8u_1+12u_2+6u_3$ reaches its minimum, **28**.`,
        label: 'u₂', range: [0, 2], step: 0.05, start: 0.2,
        value: dualAlong, target: 28, tol: 0.5,
        readout: (u) => `u = (${(4 - 2 * u).toFixed(2)}, ${u.toFixed(2)}, ${Math.max(0, u - 1).toFixed(2)}); bound ${dualAlong(u).toFixed(2)}`,
        reveal: (u) => `You chose u₂ = ${u.toFixed(2)}. At u = (2, 1, 0) the bound is 28, equal to the primal optimum.`,
        why: 'Strong duality: the smallest dual bound equals the largest primal value.',
      }),
      match('Match each feature of a primal maximisation with its dual counterpart.', [
        ['Maximise the primal objective', 'Minimise the dual objective'],
        ['A “≤” constraint', 'A nonnegative dual variable'],
        ['An equality constraint', 'A free dual variable'],
        ['The primal objective coefficients', 'The dual right-hand sides'],
      ], 'Rows and columns swap roles.'),
    ],
  },
  {
    id: 'or-u2-2-4',
    title: 'More of Resource 1',
    intro: 'Inside its range, each extra unit of a resource is worth its shadow price.',
    rounds: [
      dial({
        prompt: r`Slide the right-hand side $b_1$ of $x+y\le b_1$ until the optimal value is **29**.`,
        label: 'b₁', range: [6, 12], step: 0.1, start: 6.5,
        value: zOfB1, target: 29, tol: 0.5,
        readout: (b) => `optimum ${zOfB1(b).toFixed(2)}`,
        reveal: (b) => `You chose b₁ = ${b.toFixed(1)}. With shadow price 2, 28 + 2(b₁ − 8) = 29 at b₁ = 8.5. Beyond 9 the optimum stays at 30.`,
        why: 'Inside [6, 9] the optimum rises by 2 per unit of b₁.',
      }),
      sort('Does the optimal basis (constraints 1 and 2 binding) survive each single change?', ['Same basis', 'Basis changes'], [
        ['b₁ = 7', 0],
        ['b₂ = 15', 0],
        ['c_x = 5', 0],
        ['b₁ = 10', 1],
        ['b₂ = 9', 1],
        ['c_x = 7', 1],
      ], 'Ranges: b₁ ∈ [6, 9], b₂ ∈ [10, 16], c_x ∈ [3, 6].'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'or-u3-3-1',
    title: 'A Bigger Bag',
    intro: 'The LP relaxation fills the bag greedily, taking a fraction of the first item that does not fit.',
    rounds: [
      dial({
        prompt: r`Items (weight, value): A (5, 10), B (4, 7), C (3, 5), D (2, 3). Slide the capacity $W$ until the LP-relaxation bound is **18**.`,
        label: 'capacity W', range: [5, 14], step: 0.1, start: 12,
        value: knapBound, target: 18, tol: 0.25,
        readout: (w) => `LP bound ${knapBound(w).toFixed(3)}`,
        reveal: (w) => `You chose W = ${w.toFixed(1)}. A and B fill 9; 0.6 more takes 0.2 of C, worth 1: 17 + 1 = 18 at W = 9.6.`,
        why: 'Past 9 each unit of capacity takes C at 5/3 per unit.',
      }),
      sort('With capacity 10, is each set of items feasible?', ['Fits', 'Too heavy'], [
        ['A + B', 0],
        ['A + C + D', 0],
        ['B + C + D', 0],
        ['C + D', 0],
        ['A + B + D', 1],
        ['A + B + C', 1],
      ], 'Weights 5, 4, 3, 2.'),
    ],
  },
  {
    id: 'or-u3-3-2',
    title: 'Two Roads to T',
    intro: 'Dijkstra keeps the smaller of two candidate labels.',
    rounds: [
      dial({
        prompt: r`$d(C)=8$ and the route through D reaches T at 13. Slide the length $w$ of arc C→T until the two routes **tie**.`,
        label: 'w', range: [0, 12], step: 0.5, start: 9,
        value: routeTie, target: 0, tol: 0.5,
        readout: (w) => `via C: ${(8 + w).toFixed(1)}, via D: 13`,
        reveal: (w) => `You chose w = ${w}. At w = 5 both routes have length 13.`,
        why: '8 + w = 13 at w = 5.',
      }),
      order('Put the nodes in the order Dijkstra’s algorithm settles them from S.', ['S', 'B', 'A', 'C', 'D', 'T'], 'Settled in order of distance: 0, 2, 3, 8, 10, 13.'),
    ],
  },
  {
    id: 'or-u3-3-3',
    title: 'Widening the Outlet',
    intro: 'The maximum flow is the smallest cut capacity.',
    rounds: [
      dial({
        prompt: r`Slide the capacity $c$ of arc $a\to t$ until the maximum flow is **16**.`,
        label: 'c', range: [0, 15], step: 0.5, start: 2,
        value: flowWithAT, target: 16, tol: 0.5,
        readout: (c) => `cuts: {s} 18, {s,a} ${(12 + c).toFixed(1)}, {s,b} 20, {s,a,b} ${(c + 10).toFixed(1)}; max flow ${flowWithAT(c).toFixed(1)}`,
        reveal: (c) => `You chose c = ${c}. At c = 6 the cut {s, a, b} has capacity 6 + 10 = 16, the smallest.`,
        why: 'For c ≤ 8 the cut {s, a, b} is the minimum.',
      }),
      match('Match each s–t cut with its capacity.', [
        ['{s}', '18'],
        ['{s, a}', '19'],
        ['{s, b}', '20'],
        ['{s, a, b}', '17'],
      ], 'Add the capacities of arcs leaving the source side.'),
    ],
  },
];
