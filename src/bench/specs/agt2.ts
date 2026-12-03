import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick } from './helpers';

const r = String.raw;
const R = Math.round;

/** Mantel: the most edges in a triangle-free graph on n vertices, ⌊n²/4⌋. */
export const mantel = (n: number) => Math.floor((R(n) * R(n)) / 4);
/** The binomial upper bound C(2k − 2, k − 1) for R(k, k). */
export const ramseyBound = (k: number) => {
  let c = 1;
  for (let j = 1; j <= R(k) - 1; j++) c = (c * (R(k) - 1 + j)) / j;
  return R(c);
};
/** Edges of the point–line incidence graph of a projective plane of order q. */
export const planeEdges = (q: number) => (R(q) + 1) * (R(q) ** 2 + R(q) + 1);
/** Largest adjacency eigenvalue of K_(4,n): √(4n). */
export const starLambda = (n: number) => Math.sqrt(4 * R(n));
/** Spanning trees of K_(2,n) by the matrix-tree theorem: 2^(n − 1) · n. */
export const k2nTrees = (n: number) => 2 ** (R(n) - 1) * R(n);
/** The Ramanujan bound 2√(d − 1). */
export const ramanujan = (d: number) => 2 * Math.sqrt(R(d) - 1);
/** Expected triangles in G(n, 1/2): C(n, 3)/8. */
export const triangles = (n: number) => (R(n) * (R(n) - 1) * (R(n) - 2)) / 6 / 8;
/** Limiting P(connected) at p = (ln n + c)/n. */
export const connectProb = (c: number) => Math.exp(-Math.exp(-c));
/** Giant component fraction ζ(c): the largest root of 1 − ζ = e^(−cζ), by fixed-point iteration. */
export const giant = (c: number) => {
  let z = 1;
  for (let k = 0; k < 2000; k++) z = 1 - Math.exp(-c * z);
  return z;
};

/** Advanced Graph Theory benches, units 4–6. */
export const AGT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'agt-u4-4-1',
    title: 'No Triangles Allowed',
    intro: 'Mantel: a triangle-free graph has at most ⌊n²/4⌋ edges.',
    rounds: [
      dial({
        prompt: 'Slide $n$ until the most edges in a triangle-free graph on $n$ vertices is **64**.',
        label: 'n', range: [2, 30], step: 1, start: 5,
        value: mantel, target: 64, tol: 0.5,
        readout: (n) => `⌊${R(n)}²/4⌋ = ${mantel(n)}`,
        reveal: (n) => `You chose ${R(n)}. K₈,₈ on 16 vertices has 64 edges and no triangle; one more edge creates one.`,
        why: 'The balanced complete bipartite graph is extremal.',
      }),
      pick('Pick every graph that contains no K₄.', [
        [r`Turán graph $T(9,3)$`, true],
        [r`$K_{5,5}$`, true],
        ['Petersen graph', true],
        [r`Wheel $W_5$`, true],
        [r`$K_5$`, false],
        [r`Turán graph $T(8,4)$`, false],
        [r`Wheel $W_3$`, false],
        [r`Cube $Q_3$ plus all face diagonals`, false],
      ], 'Three parts cannot hold 4 mutually adjacent vertices; four parts can; W₃ is K₄; a cube face with both diagonals is K₄.'),
    ],
  },
  {
    id: 'agt-u4-4-2',
    title: 'Order from Chaos',
    intro: 'R(k, k) ≤ C(2k − 2, k − 1), by the recursive bound.',
    rounds: [
      dial({
        prompt: r`Slide $k$ until the bound $\binom{2k-2}{k-1}$ for $R(k,k)$ is **252**.`,
        label: 'k', range: [2, 12], step: 1, start: 3,
        value: ramseyBound, target: 252, tol: 0.5,
        readout: (k) => `C(${2 * R(k) - 2}, ${R(k) - 1}) = ${ramseyBound(k)}`,
        reveal: (k) => `You chose ${R(k)}. C(10, 5) = 252 bounds R(6, 6); the true value is unknown, and Erdős’s lower bound is only 2³ = 8.`,
        why: 'R(s, t) ≤ R(s − 1, t) + R(s, t − 1) sums to a binomial coefficient.',
      }),
      match('Match each Ramsey number with its value.', [
        ['R(3, 3)', '6'],
        ['R(3, 4)', '9'],
        ['R(3, 5)', '14'],
        ['R(4, 4)', '18'],
      ], 'The known small diagonal and off-diagonal values.'),
    ],
  },
  {
    id: 'agt-u4-4-3',
    title: 'Planes Without Squares',
    intro: 'Incidence graphs of projective planes are C₄-free and nearly extremal.',
    rounds: [
      dial({
        prompt: r`Slide the order $q$ until the incidence graph of a projective plane of order $q$ has **186** edges.`,
        label: 'q', range: [2, 9], step: 1, start: 2,
        value: planeEdges, target: 186, tol: 0.5,
        readout: (q) => `(${R(q)} + 1)(${R(q)}² + ${R(q)} + 1) = ${planeEdges(q)}`,
        reveal: (q) => `You chose ${R(q)}. Order 5 gives 31 points, 31 lines and 6 · 31 = 186 incidences, with no 4-cycle.`,
        why: 'Each of the q² + q + 1 lines has q + 1 points.',
      }),
      pick('Pick every graph with no 4-cycle.', [
        ['Heawood graph', true],
        ['Petersen graph', true],
        [r`Cycle $C_5$`, true],
        ['Any tree', true],
        [r`Cube $Q_3$`, false],
        [r`$K_{2,3}$`, false],
        [r`$K_4$`, false],
        [r`$3\times3$ grid`, false],
      ], 'Girth 6, girth 5, a 5-cycle, and no cycles; the others contain a square.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'agt-u5-5-1',
    title: 'Hearing a Graph’s Shape',
    intro: 'The largest eigenvalue of K_(m,n) is √(mn).',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the largest adjacency eigenvalue of $K_{4,n}$ is **8**.`,
        label: 'n', range: [1, 30], step: 1, start: 4,
        value: starLambda, target: 8, tol: 0.05,
        readout: (n) => `√(4 · ${R(n)}) = ${starLambda(n).toFixed(3)}`,
        reveal: (n) => `You chose ${R(n)}. √(4 · 16) = 8; the spectrum is ±8 and 18 zeros.`,
        why: 'For K_(m,n), λ = ±√(mn).',
      }),
      match('Match each graph with its largest adjacency eigenvalue.', [
        [r`$K_5$`, '4'],
        [r`Cycle $C_7$`, '2'],
        [r`Cube $Q_3$`, '3'],
        [r`$K_{3,12}$`, '6'],
      ], 'Regular graphs have λ₁ = degree; K₃,₁₂ has √36.'),
    ],
  },
  {
    id: 'agt-u5-5-2',
    title: 'Counting Trees with Eigenvalues',
    intro: 'Kirchhoff: spanning trees = product of the nonzero Laplacian eigenvalues over n.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $K_{2,n}$ has **448** spanning trees.`,
        label: 'n', range: [1, 15], step: 1, start: 2,
        value: k2nTrees, target: 448, tol: 0.5,
        readout: (n) => `2^${R(n) - 1} · ${R(n)} = ${k2nTrees(n)}`,
        reveal: (n) => `You chose ${R(n)}. K₂,₇ has 2⁶ · 7 = 448 spanning trees; its Laplacian eigenvalues are 0, 2 (6 times), 7, 9, and 2⁶ · 7 · 9/9 = 448.`,
        why: 'τ(K_(m,n)) = m^(n−1) n^(m−1).',
      }),
      match('Match each Laplacian spectrum with its graph.', [
        ['0, 2, 2, 2, 4, 4, 4, 6', 'Cube Q₃'],
        ['0, 5, 5, 5, 5', 'K₅'],
        ['0, 1, 1, 4', 'Star K₁,₃'],
        ['0, 0, 2, 2', 'Two disjoint edges'],
      ], 'μ = d − λ for regular graphs; two zeros mean two components.'),
    ],
  },
  {
    id: 'agt-u5-5-3',
    title: 'The Best Expanders',
    intro: 'Ramanujan graphs have every nontrivial eigenvalue within 2√(d − 1).',
    rounds: [
      dial({
        prompt: r`Slide the degree $d$ until the Ramanujan bound $2\sqrt{d-1}$ is **6**.`,
        label: 'd', range: [2, 20], step: 1, start: 3,
        value: ramanujan, target: 6, tol: 0.05,
        readout: (d) => `2√(${R(d)} − 1) = ${ramanujan(d).toFixed(3)}`,
        reveal: (d) => `You chose ${R(d)}. 2√9 = 6: a 10-regular Ramanujan graph keeps every nontrivial eigenvalue in [−6, 6], leaving a spectral gap of at least 4.`,
        why: 'No large d-regular family can do better (Alon–Boppana).',
      }),
      pick('Pick every true statement about expansion.', [
        ['The cycle Cₙ has Cheeger constant tending to 0 as n grows', true],
        ['The cube Q_d has Cheeger constant 1', true],
        ['For d-regular graphs, μ₂/2 ≤ h', true],
        ['The Petersen graph is a Ramanujan graph', true],
        ['Stars form a bounded-degree expander family', false],
        ['Larger square grids have the same Cheeger constant', false],
      ], 'h(Cₙ) = 2/⌊n/2⌋; stars have unbounded degree; grids have h of order 1/√n.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'agt-u6-6-1',
    title: 'Coin-Flip Graphs',
    intro: 'In G(n, 1/2) the expected number of triangles is C(n, 3)/8.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $G(n,\tfrac12)$ has **70** triangles on average.`,
        label: 'n', range: [3, 30], step: 1, start: 5,
        value: triangles, target: 70, tol: 0.5,
        readout: (n) => `C(${R(n)}, 3)/8 = ${triangles(n)}`,
        reveal: (n) => `You chose ${R(n)}. C(16, 3) = 560 triples, each a triangle with probability 1/8: 70.`,
        why: 'Linearity of expectation over all triples.',
      }),
      match('Match each quantity in G(n, p) with its expectation.', [
        ['Edges', 'C(n, 2) p'],
        ['Triangles', 'C(n, 3) p³'],
        ['Degree of a vertex', '(n − 1) p'],
        ['Isolated vertices', 'n (1 − p)^(n − 1)'],
      ], 'Count the possible copies and multiply by the probability that each is present.'),
    ],
  },
  {
    id: 'agt-u6-6-2',
    title: 'The Connectivity Window',
    intro: 'At p = (ln n + c)/n, G(n, p) is connected with probability about e^(−e^(−c)).',
    rounds: [
      dial({
        prompt: 'Slide $c$ until the limiting probability that $G(n,p)$ is connected is **0.900**.',
        label: 'c', range: [-2, 5], step: 0.05, start: 0,
        value: connectProb, target: 0.9, tol: 0.005,
        readout: (c) => `e^(−e^(−${c.toFixed(2)})) = ${connectProb(c).toFixed(4)}`,
        reveal: (c) => `You chose c = ${c.toFixed(2)}. c = −ln(−ln 0.9) ≈ 2.25: a shift of 2.25/n above ln n/n takes connectivity from 37% to 90%.`,
        why: 'Isolated vertices are about Poisson with mean e^(−c).',
      }),
      match('Match each property of G(n, p) with its threshold.', [
        ['Has an edge', 'n^(−2)'],
        ['Has a triangle', '1/n'],
        ['Has a K₄', 'n^(−2/3)'],
        ['Is connected', 'ln n / n'],
      ], 'Small subgraphs appear at n^(−v/e); connectivity needs every vertex to have an edge.'),
    ],
  },
  {
    id: 'agt-u6-6-3',
    title: 'Birth of the Giant',
    intro: 'Above average degree 1, a giant component holds a fraction ζ with 1 − ζ = e^(−cζ).',
    rounds: [
      dial({
        prompt: 'Slide the average degree $c$ until the giant component holds **79.7%** of the vertices.',
        label: 'c', range: [0.5, 4], step: 0.1, start: 1.2,
        value: giant, target: giant(2), tol: 0.01,
        readout: (c) => `ζ(${c.toFixed(1)}) = ${(100 * giant(c)).toFixed(1)}%`,
        reveal: (c) => `You chose c = ${c.toFixed(1)}. At c = 2 the giant has ζ ≈ 0.797; below c = 1 it vanishes.`,
        why: 'A vertex is in the giant if its exploration process survives.',
      }),
      order('Put these stages of G(n, c/n) in order as the average degree grows.', [
        'All components have O(log n) vertices (c < 1)',
        'The largest component has about n^(2/3) vertices (c = 1)',
        'A unique giant component appears (c > 1)',
        'The graph becomes connected (average degree about ln n)',
      ], 'Small components, the critical window, the giant, then connectivity.'),
    ],
  },
];
