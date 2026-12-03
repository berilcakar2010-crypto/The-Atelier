import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Perfect matchings of K_n (n even): (n − 1)(n − 3)⋯1, by pairing the first vertex and recursing. */
export const completeMatchings = (n: number) => {
  let m = 1;
  for (let k = R(n) - 1; k > 0; k -= 2) m *= k;
  return m;
};
/** Perfect matchings of K_(n,n): n!. */
export const bipartiteMatchings = (n: number) => {
  let f = 1;
  for (let k = 2; k <= R(n); k++) f *= k;
  return f;
};
/** Perfect matchings (domino tilings) of the 2 × n grid, by tₙ = tₙ₋₁ + tₙ₋₂. */
export const dominoTilings = (n: number) => {
  let a = 1;
  let b = 1;
  for (let k = 1; k < R(n); k++) [a, b] = [b, a + b];
  return b;
};
/** Fewest edges in a k-edge-connected graph on 10 vertices: ⌈10k/2⌉. */
export const minEdges10 = (k: number) => Math.ceil((10 * R(k)) / 2);
/** Shortest paths between opposite corners of the cube Q_d: d!. */
export const cubeGeodesics = (d: number) => bipartiteMatchings(d);
/** Number of s–t cuts with k inner vertices: 2ᵏ. */
export const cutCount = (k: number) => 2 ** R(k);
/** Vertices of the k-chromatic Mycielski graph: n₂ = 2, nₖ₊₁ = 2nₖ + 1. */
export const mycielskiOrder = (k: number) => {
  let n = 2;
  for (let j = 2; j < R(k); j++) n = 2 * n + 1;
  return n;
};
/** Matches in a round robin for n teams: C(n, 2). */
export const roundRobinMatches = (n: number) => (R(n) * (R(n) - 1)) / 2;
/** Proper 3-colourings of the cycle Cₙ: 2ⁿ + (−1)ⁿ · 2. */
export const cycleColourings3 = (n: number) => 2 ** R(n) + (R(n) % 2 ? -2 : 2);

/** Advanced Graph Theory benches, units 1–3. */
export const AGT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'agt-u1-1-1',
    title: 'Pairing Everyone',
    intro: 'Perfect matchings of a complete graph: partner the first vertex, then recurse.',
    rounds: [
      dial({
        prompt: r`Slide the number of vertices until $K_n$ has **945** perfect matchings.`,
        label: 'vertices', range: [2, 16], step: 2, start: 4,
        value: completeMatchings, target: 945, tol: 0.5,
        readout: (n) => `perfect matchings of K${R(n)} = ${completeMatchings(n)}`,
        reveal: (n) => `You chose ${R(n)}. K₁₀ has 9 · 7 · 5 · 3 · 1 = 945 perfect matchings.`,
        why: 'The first vertex has n − 1 partners, then the rest form K_(n−2).',
      }),
      match('Match each graph with its matching number ν.', [
        [r`Path $P_7$`, '3'],
        [r`Cycle $C_9$`, '4'],
        ['Petersen graph', '5'],
        [r`Star $K_{1,6}$`, '1'],
      ], '⌊7/2⌋, ⌊9/2⌋, a perfect matching of 10 vertices, and every edge of a star meets the centre.'),
    ],
  },
  {
    id: 'agt-u1-1-2',
    title: 'Hall’s Marriage Market',
    intro: 'K_(n,n) has n! perfect matchings; König equates matchings and covers.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $K_{n,n}$ has **720** perfect matchings.`,
        label: 'n', range: [1, 10], step: 1, start: 3,
        value: bipartiteMatchings, target: 720, tol: 0.5,
        readout: (n) => `${R(n)}! = ${bipartiteMatchings(n)}`,
        reveal: (n) => `You chose ${R(n)}. 6! = 720: each of the 6 left vertices takes a distinct partner.`,
        why: 'A perfect matching of K_(n,n) is a permutation.',
      }),
      match('Match each bipartite graph with its smallest vertex cover τ (= ν by König).', [
        [r`$K_{3,5}$`, '3'],
        [r`Cube $Q_3$`, '4'],
        [r`Path $P_3$`, '1'],
        [r`$K_{2,2}$`, '2'],
      ], 'The small side of K₃,₅; a perfect matching of 8 vertices; the middle vertex; either side of K₂,₂.'),
    ],
  },
  {
    id: 'agt-u1-1-3',
    title: 'Dominoes and Odd Components',
    intro: 'A 2 × n grid always has a perfect matching; counting them gives Fibonacci numbers.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the $2\times n$ grid has **89** perfect matchings (domino tilings).`,
        label: 'n', range: [1, 20], step: 1, start: 3,
        value: dominoTilings, target: 89, tol: 0.5,
        readout: (n) => `tilings of 2 × ${R(n)} = ${dominoTilings(n)}`,
        reveal: (n) => `You chose ${R(n)}. The 2 × 10 grid has F₁₁ = 89 tilings: the last column is a vertical domino or two horizontal ones.`,
        why: 'tₙ = tₙ₋₁ + tₙ₋₂.',
      }),
      pick('Pick every graph that has a perfect matching.', [
        [r`$K_4$`, true],
        ['Petersen graph', true],
        ['Triangular prism', true],
        [r`Cycle $C_8$`, true],
        [r`Star $K_{1,3}$`, false],
        [r`Cycle $C_7$`, false],
        [r`$K_{2,4}$`, false],
        ['Two triangles sharing one vertex', false],
      ], 'Odd vertex counts fail at once; K₁,₃ and K₂,₄ fail Tutte’s condition at their small side.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'agt-u2-2-1',
    title: 'Robust on a Budget',
    intro: 'A k-edge-connected graph needs minimum degree k, so at least ⌈kn/2⌉ edges.',
    rounds: [
      dial({
        prompt: 'A 10-node network must survive any $k-1$ link failures. Slide $k$ until the fewest links needed is **35**.',
        label: 'k', range: [1, 9], step: 1, start: 2,
        value: minEdges10, target: 35, tol: 0.5,
        readout: (k) => `⌈10 · ${R(k)} / 2⌉ = ${minEdges10(k)} links`,
        reveal: (k) => `You chose ${R(k)}. k = 7 needs 35 links; Harary’s graphs attain the bound.`,
        why: 'Every node needs degree at least k.',
      }),
      match('Match each graph with its vertex connectivity κ.', [
        [r`$K_6$`, '5'],
        [r`Cycle $C_{10}$`, '2'],
        [r`Cube $Q_4$`, '4'],
        ['Petersen graph', '3'],
      ], 'κ(Kₙ) = n − 1, cycles are 2-connected, κ(Q_d) = d, and the Petersen graph is 3-connected.'),
    ],
  },
  {
    id: 'agt-u2-2-2',
    title: 'Many Routes, Few Disjoint',
    intro: 'Opposite corners of the cube Q_d have d! shortest paths but only d disjoint ones.',
    rounds: [
      dial({
        prompt: r`Slide the dimension $d$ until opposite corners of $Q_d$ are joined by **720** shortest paths.`,
        label: 'd', range: [1, 9], step: 1, start: 3,
        value: cubeGeodesics, target: 720, tol: 0.5,
        readout: (d) => `${R(d)}! = ${cubeGeodesics(d)} shortest paths`,
        reveal: (d) => `You chose ${R(d)}. Q₆ has 6! = 720 shortest corner-to-corner paths (orders of flipping 6 bits), but by Menger only 6 internally disjoint ones, since a corner has 6 neighbours.`,
        why: 'A shortest path flips each coordinate once, in some order.',
      }),
      pick('Pick every statement that Menger’s theorem (or its edge form) gives.', [
        ['Opposite corners of Q₃ are joined by 3 internally disjoint paths', true],
        ['Two vertices of K₅ are joined by 4 edge-disjoint paths', true],
        ['A graph is 2-connected iff every two vertices lie on a common cycle (n ≥ 3)', true],
        ['Opposite vertices of C₈ are joined by 2 internally disjoint paths', true],
        ['Two adjacent vertices can be separated by deleting other vertices', false],
        ['The number of disjoint paths equals the number of shortest paths', false],
      ], 'Two disjoint paths form a cycle; adjacent vertices can never be separated by other vertices.'),
    ],
  },
  {
    id: 'agt-u2-2-3',
    title: 'Squeezing Through the Cut',
    intro: 'Max flow equals min cut, and there are 2ᵏ cuts to compare.',
    rounds: [
      dial({
        prompt: 'Slide the number of inner vertices until a network has **256** different s–t cuts.',
        label: 'inner vertices', range: [0, 12], step: 1, start: 2,
        value: cutCount, target: 256, tol: 0.5,
        readout: (k) => `2^${R(k)} = ${cutCount(k)} cuts`,
        reveal: (k) => `You chose ${R(k)}. Eight inner vertices give 2⁸ = 256 cuts; Ford–Fulkerson finds the minimum without listing them.`,
        why: 'Each inner vertex sits on the s side or the t side.',
      }),
      order('Put the steps of the Ford–Fulkerson method in order.', [
        'Start with the zero flow',
        'Build the residual network',
        'Find an s–t path in the residual network',
        'Push the path’s bottleneck capacity along it',
        'When no path remains, read the minimum cut from the vertices reachable from s',
      ], 'Augment until the residual network has no s–t path.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'agt-u3-3-1',
    title: 'Triangle-Free but Colourful',
    intro: 'Mycielski’s construction raises χ by one without creating triangles.',
    rounds: [
      dial({
        prompt: 'Slide the chromatic number $k$ until the Mycielski graph has **47** vertices.',
        label: 'k', range: [2, 9], step: 1, start: 3,
        value: mycielskiOrder, target: 47, tol: 0.5,
        readout: (k) => `${mycielskiOrder(k)} vertices, χ = ${R(k)}`,
        reveal: (k) => `You chose ${R(k)}. 2 → 5 (C₅) → 11 (Grötzsch) → 23 → 47: a triangle-free graph needing 6 colours.`,
        why: 'Each step doubles the vertices and adds one: n → 2n + 1.',
      }),
      match('Match each graph with its chromatic number.', [
        [r`$K_{3,3}$`, '2'],
        ['Petersen graph', '3'],
        [r`Wheel $W_5$`, '4'],
        [r`$K_5$`, '5'],
      ], 'Bipartite; Brooks with a 5-cycle; an odd rim plus a hub; complete.'),
    ],
  },
  {
    id: 'agt-u3-3-2',
    title: 'Scheduling a League',
    intro: 'A round robin is an edge colouring of Kₙ: rounds are colours.',
    rounds: [
      dial({
        prompt: 'Slide the number of teams until a round robin has **66** matches.',
        label: 'teams', range: [2, 30], step: 1, start: 4,
        value: roundRobinMatches, target: 66, tol: 0.5,
        readout: (n) => `C(${R(n)}, 2) = ${roundRobinMatches(n)} matches`,
        reveal: (n) => `You chose ${R(n)}. Twelve teams play 66 matches, in χ′(K₁₂) = 11 rounds of 6.`,
        why: 'Each match is an edge of Kₙ.',
      }),
      sort('Class 1 (χ′ = Δ) or class 2 (χ′ = Δ + 1)?', ['Class 1', 'Class 2'], [
        [r`$K_4$`, 0], [r`$K_6$`, 0], [r`$C_8$`, 0], [r`$K_{3,4}$`, 0], [r`Cube $Q_3$`, 0],
        ['Petersen graph', 1], [r`$K_5$`, 1], [r`$C_7$`, 1], [r`$K_3$`, 1],
      ], 'Bipartite graphs and K_even are class 1; odd cycles, K_odd and the Petersen graph are class 2.'),
    ],
  },
  {
    id: 'agt-u3-3-3',
    title: 'Colouring a Ring',
    intro: 'P(Cₙ, k) = (k − 1)ⁿ + (−1)ⁿ(k − 1).',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the cycle $C_n$ has **66** proper colourings with 3 colours.`,
        label: 'n', range: [3, 15], step: 1, start: 3,
        value: cycleColourings3, target: 66, tol: 0.5,
        readout: (n) => `P(C${R(n)}, 3) = ${cycleColourings3(n)}`,
        reveal: (n) => `You chose ${R(n)}. P(C₆, 3) = 2⁶ + 2 = 66.`,
        why: 'Deletion–contraction gives the cycle formula.',
      }),
      match('Match each chromatic polynomial with its graph.', [
        [r`$k(k-1)(k-2)$`, 'Triangle K₃'],
        [r`$k(k-1)^3$`, 'Any tree on 4 vertices'],
        [r`$(k-1)^4+(k-1)$`, 'Cycle C₄'],
        [r`$k(k-1)(k-2)^2$`, 'K₄ minus an edge'],
      ], 'Complete graph, tree, cycle formula, and the two degree-3 vertices first.'),
    ],
  },
];
