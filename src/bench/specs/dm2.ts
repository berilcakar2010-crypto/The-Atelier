import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** €1000 after 10 years at r% a year, by iterating aₙ = (1 + r/100)aₙ₋₁. */
export const savings = (rate: number) => {
  let a = 1000;
  for (let k = 0; k < 10; k++) a *= 1 + rate / 100;
  return a;
};
/** aₙ for aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 0, a₁ = 3, by iteration. */
export const twoRoots = (n: number) => {
  let a = 0;
  let b = 3;
  if (R(n) === 0) return 0;
  for (let k = 1; k < R(n); k++) [a, b] = [b, b + 2 * a];
  return b;
};
/** Merge-sort comparisons T(2ᵏ) with T(1) = 0 and T(n) = 2T(n/2) + n, by the recurrence. */
export const mergeCost = (k: number) => {
  let t = 0;
  for (let j = 1; j <= R(k); j++) t = 2 * t + 2 ** j;
  return t;
};
/** Edges of the hypercube Qₙ, by the handshake lemma: n · 2ⁿ / 2. */
export const cubeEdges = (n: number) => (R(n) * 2 ** R(n)) / 2;
/** Walks of length k between two different vertices of K₄, from powers of the adjacency matrix. */
export const k4Walks = (k: number) => {
  const A = [[0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 0, 1], [1, 1, 1, 0]];
  let M = A.map((row) => row.slice());
  for (let s = 1; s < R(k); s++) M = M.map((row) => A[0].map((_, j) => row.reduce((t, v, i) => t + v * A[i][j], 0)));
  return M[0][1];
};
/** Labelled trees on n vertices (Cayley). */
export const cayley = (n: number) => R(n) ** (R(n) - 2);
/** Most edges of a simple planar graph on V ≥ 3 vertices. */
export const planarMax = (V: number) => 3 * R(V) - 6;
/** Probability that among n people two share a birthday (365 equally likely days). */
export const birthday = (n: number) => {
  let q = 1;
  for (let k = 0; k < R(n); k++) q *= (365 - k) / 365;
  return 1 - q;
};
/** Expected draws to collect all n coupons, n Hₙ. */
export const coupon = (n: number) => {
  let h = 0;
  for (let k = 1; k <= R(n); k++) h += 1 / k;
  return R(n) * h;
};
/** Expected monochromatic triangles in a random 2-colouring of Kₙ: C(n, 3)/4. */
export const monoTriangles = (n: number) => (R(n) * (R(n) - 1) * (R(n) - 2)) / 6 / 4;

/** Discrete Mathematics benches, units 3–5. */
export const DM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'dm-u3-3-1',
    title: 'Doubling Your Savings',
    intro: 'A geometric recurrence: each year multiplies the balance by 1 + r.',
    rounds: [
      dial({
        prompt: 'Slide the yearly interest rate until €1000 grows to **€2000** in 10 years.',
        label: 'rate', range: [0, 15], step: 0.01, start: 3, unit: '%',
        value: savings, target: 2000, tol: 5,
        readout: (v) => `a₁₀ = €${savings(v).toFixed(2)}`,
        reveal: (v) => `You chose ${v.toFixed(2)}%. Doubling in 10 years needs (1 + r)¹⁰ = 2, r = 2^(1/10) − 1 ≈ 7.18%; the “rule of 72” says 72/10 = 7.2%.`,
        why: 'aₙ = 1000(1 + r)ⁿ.',
      }),
      sort('Is the recurrence linear and homogeneous with constant coefficients?', ['Yes', 'No'], [
        [r`$a_n=3a_{n-1}+a_{n-2}$`, 0], [r`$a_n=2a_{n-1}$`, 0], [r`$a_n=a_{n-1}+a_{n-2}+a_{n-3}$`, 0],
        [r`$a_n=a_{n-1}+n$`, 1], [r`$a_n=a_{n-1}^2$`, 1], [r`$a_n=n\,a_{n-1}$`, 1],
      ], 'The last three have an extra term, a square, or a coefficient that depends on n.'),
    ],
  },
  {
    id: 'dm-u3-3-2',
    title: 'Roots 2 and −1',
    intro: 'aₙ = aₙ₋₁ + 2aₙ₋₂ with a₀ = 0, a₁ = 3 has the closed form 2ⁿ − (−1)ⁿ.',
    rounds: [
      dial({
        prompt: r`For $a_n=a_{n-1}+2a_{n-2}$ with $a_0=0$, $a_1=3$, slide $n$ until $a_n$ is **513**.`,
        label: 'n', range: [0, 20], step: 1, start: 3,
        value: twoRoots, target: 513, tol: 0.5,
        readout: (n) => `a${R(n)} = ${twoRoots(n)}`,
        reveal: (n) => `You chose ${R(n)}. n = 9 gives 2⁹ − (−1)⁹ = 512 + 1 = 513; the (−1)ⁿ term only shifts the powers of 2 up or down by 1.`,
        why: 'The characteristic equation r² = r + 2 has roots 2 and −1.',
      }),
      match('Match each recurrence with its closed form.', [
        [r`$a_n=2a_{n-1}$, $a_0=1$`, r`$2^n$`],
        [r`$a_n=a_{n-1}+2a_{n-2}$, $a_0=0$, $a_1=3$`, r`$2^n-(-1)^n$`],
        [r`$a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=4$`, r`$(n+1)2^n$`],
        [r`$a_n=6a_{n-1}-9a_{n-2}$, $a_0=1$, $a_1=3$`, r`$3^n$`],
      ], 'Find the roots, then fit the initial conditions; the last two have double roots.'),
    ],
  },
  {
    id: 'dm-u3-3-3',
    title: 'Sorting by Halves',
    intro: 'Merge sort satisfies T(n) = 2T(n/2) + n.',
    rounds: [
      dial({
        prompt: r`With $T(1)=0$ and $T(n)=2T(n/2)+n$, slide $k$ until $T(2^k)$ is **10240**.`,
        label: 'k', range: [1, 20], step: 1, start: 3,
        value: mergeCost, target: 10240, tol: 1,
        readout: (k) => `T(2^${R(k)}) = ${mergeCost(k)}`,
        reveal: (k) => `You chose ${R(k)}. k = 10 gives 10 · 2¹⁰ = 10240: n log₂ n for n = 1024.`,
        why: 'Each of the k levels of the recursion costs n.',
      }),
      match('Match each recurrence with its growth rate.', [
        [r`$T(n)=2T(n/2)+n$`, r`$\Theta(n\log n)$`],
        [r`$T(n)=4T(n/2)+n$`, r`$\Theta(n^2)$`],
        [r`$T(n)=T(n/2)+1$`, r`$\Theta(\log n)$`],
        [r`$T(n)=2T(n/2)+1$`, r`$\Theta(n)$`],
      ], 'Compare a with b^d in the master theorem.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dm-u4-4-1',
    title: 'Edges of a Hypercube',
    intro: 'The cube Qₙ has 2ⁿ vertices, each of degree n.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the hypercube $Q_n$ has **80** edges.`,
        label: 'n', range: [1, 10], step: 1, start: 2,
        value: cubeEdges, target: 80, tol: 0.5,
        readout: (n) => `|E(Q${R(n)})| = ${R(n)} · 2^${R(n)} / 2 = ${cubeEdges(n)}`,
        reveal: (n) => `You chose ${R(n)}. Q₅ has 32 vertices of degree 5, so 160/2 = 80 edges by the handshake lemma.`,
        why: 'Sum of degrees = 2|E|.',
      }),
      sort('Is it the degree sequence of a simple graph?', ['Yes', 'No'], [
        ['(3, 3, 2, 2, 2)', 0], ['(2, 2, 2)', 0], ['(4, 3, 3, 2, 2)', 0], ['(3, 3, 3, 3)', 0],
        ['(3, 3, 3, 1)', 1], ['(5, 3, 2, 2, 1)', 1], ['(3, 2, 1)', 1], ['(4, 4, 4, 1, 1)', 1],
      ], 'Run Havel–Hakimi; an odd sum or a degree of at least the number of vertices fails at once.'),
    ],
  },
  {
    id: 'dm-u4-4-2',
    title: 'Walks in K₄',
    intro: 'Powers of the adjacency matrix count walks.',
    rounds: [
      dial({
        prompt: r`Slide $k$ until the number of walks of length $k$ between two given different vertices of $K_4$ is **20**.`,
        label: 'k', range: [1, 10], step: 1, start: 1,
        value: k4Walks, target: 20, tol: 0.5,
        readout: (k) => `(A^${R(k)})₁₂ = ${k4Walks(k)}`,
        reveal: (k) => `You chose ${R(k)}. k = 4 gives (3⁴ − 1)/4 = 20.`,
        why: 'Entry (i, j) of Aᵏ counts walks of length k from i to j.',
      }),
      pick('Pick every graph that has an Euler circuit.', [
        [r`$K_5$`, true], [r`$C_6$`, true], [r`$K_{2,4}$`, true],
        [r`$K_4$`, false], [r`The cube $Q_3$`, false], ['The Königsberg bridges graph', false],
      ], 'Connected with all degrees even: K₅ (4), C₆ (2), K₂,₄ (4 and 2). The others have odd degrees.'),
    ],
  },
  {
    id: 'dm-u4-4-3',
    title: 'Counting Labelled Trees',
    intro: 'Cayley’s formula: nⁿ⁻² labelled trees on n vertices.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until there are **1296** labelled trees on $n$ vertices.`,
        label: 'n', range: [2, 12], step: 1, start: 3,
        value: cayley, target: 1296, tol: 1,
        readout: (n) => `${R(n)}^${R(n) - 2} = ${cayley(n)}`,
        reveal: (n) => `You chose ${R(n)}. 6⁴ = 1296 labelled trees on 6 vertices, though only 6 different shapes.`,
        why: 'Prüfer codes match labelled trees with sequences of length n − 2.',
      }),
      match('Match each graph with its number of spanning trees.', [
        [r`$K_4$`, '16'],
        [r`$C_6$`, '6'],
        [r`$K_{2,3}$`, '12'],
        ['A tree on 7 vertices', '1'],
      ], 'Cayley, delete one cycle edge, the matrix-tree theorem, and a tree is its own only spanning tree.'),
    ],
  },
  {
    id: 'dm-u4-4-4',
    title: 'As Many Edges as the Plane Allows',
    intro: 'A simple planar graph with V ≥ 3 vertices has at most 3V − 6 edges.',
    rounds: [
      dial({
        prompt: 'Slide the number of vertices until a simple planar graph can have at most **30** edges.',
        label: 'V', range: [3, 30], step: 1, start: 5,
        value: planarMax, target: 30, tol: 0.5,
        readout: (V) => `3V − 6 = ${planarMax(V)}`,
        reveal: (V) => `You chose ${R(V)}. V = 12 allows 30 edges, reached by the icosahedron (12 vertices, 30 edges, 20 triangular faces).`,
        why: 'Each face needs 3 edges and each edge borders 2 faces.',
      }),
      pick('Pick every planar graph.', [
        [r`$K_4$`, true], [r`The cube $Q_3$`, true], [r`$C_{10}$`, true], [r`$K_{2,5}$`, true],
        [r`$K_5$`, false], [r`$K_{3,3}$`, false], ['The Petersen graph', false],
      ], 'K₅ and K₃,₃ break the edge bounds; the Petersen graph has no cycle shorter than 5, so E ≤ 5(V − 2)/3 ≈ 13.3 < 15.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'dm-u5-5-1',
    title: 'The Birthday Surprise',
    intro: 'Shared birthdays become likely much sooner than intuition says.',
    rounds: [
      dial({
        prompt: 'Slide the number of people until the chance of a shared birthday is **50.7%**.',
        label: 'people', range: [2, 80], step: 1, start: 10,
        value: birthday, target: birthday(23), tol: 0.005,
        readout: (n) => `P(shared) = ${(100 * birthday(n)).toFixed(2)}%`,
        reveal: (n) => `You chose ${R(n)}. 23 people give 50.73%, because 23 people form 253 pairs.`,
        why: 'Use the complement: all birthdays different.',
      }),
      match('Match each event with its probability.', [
        ['Exactly one head in two tosses', '1/2'],
        ['Two dice sum to 7', '1/6'],
        ['Double six', '1/36'],
        ['At least one head in three tosses', '7/8'],
      ], 'Count equally likely outcomes.'),
    ],
  },
  {
    id: 'dm-u5-5-2',
    title: 'Collecting Every Coupon',
    intro: 'Collecting all n coupons takes n Hₙ draws on average.',
    rounds: [
      dial({
        prompt: 'Slide the number of different toys until collecting them all takes about **29.29** boxes on average.',
        label: 'toys', range: [1, 30], step: 1, start: 3,
        value: coupon, target: coupon(10), tol: 0.2,
        readout: (n) => `n Hₙ = ${coupon(n).toFixed(2)}`,
        reveal: (n) => `You chose ${R(n)}. Ten toys take 10 H₁₀ ≈ 29.29 boxes; the last toy alone takes 10 on average.`,
        why: 'After k toys, the next new one takes n/(n − k) boxes on average; add them up.',
      }),
      pick('Pick every statement that is always true.', [
        [r`$E[X+Y]=E[X]+E[Y]$`, true],
        ['The expected number of fixed points of a random permutation is 1', true],
        [r`$E[\mathbf 1_A]=P(A)$`, true],
        [r`$E[XY]=E[X]\,E[Y]$`, false],
        [r`$E[1/X]=1/E[X]$`, false],
      ], 'Linearity and indicators hold always; products need independence; reciprocals almost never commute with E.'),
    ],
  },
  {
    id: 'dm-u5-5-3',
    title: 'Random Colourings',
    intro: 'The expected number of monochromatic triangles in a random 2-colouring of Kₙ is C(n, 3)/4.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until a random red–blue colouring of $K_n$ has **30** monochromatic triangles on average.`,
        label: 'n', range: [3, 20], step: 1, start: 4,
        value: monoTriangles, target: 30, tol: 0.5,
        readout: (n) => `C(${R(n)}, 3)/4 = ${monoTriangles(n)}`,
        reveal: (n) => `You chose ${R(n)}. K₁₀ has 120 triangles, each one colour with probability 1/4, so 30 on average, and some colouring has at most 30.`,
        why: 'A triangle is monochromatic with probability 2 · (1/2)³.',
      }),
      order('Put the steps of a probabilistic-method proof in order.', [
        'Choose an object at random from a suitable distribution',
        'Define a random variable counting the bad features',
        'Compute its expectation by linearity',
        'Show the expectation is less than 1',
        'Conclude that some object has no bad features',
      ], 'Random choice, expectation, then existence.'),
    ],
  },
];
