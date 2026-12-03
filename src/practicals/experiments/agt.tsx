/**
 * Advanced Graph Theory practicals. Each one runs a real computation in the
 * browser: building a seeded random graph G(n, c/n) and measuring its
 * largest component with union–find, building a seeded random bipartite
 * graph and comparing a greedy matching with a maximum matching found by
 * augmenting paths, and computing the Laplacian spectrum of a cycle by
 * Jacobi rotations next to its Cheeger constant found by checking every
 * vertex set. Nothing is faked; only the condition and the learner’s
 * choices change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Park–Miller “minimal standard” generator: xₖ₊₁ = 16807 xₖ mod (2³¹ − 1). Exact in doubles. */
export function parkMiller(seed: number) {
  let x = seed % 2147483647;
  if (x <= 0) x += 2147483646;
  return () => {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  };
}

/* ================================================================== */
/* 1. The giant component                                               */
/* ================================================================== */

export const GIANT_N = 1500;

/** Share of vertices in the largest component of a seeded G(n, c/n), by union–find over every pair. */
export function largestShare(c: number, n = GIANT_N, seed = 1000 + Math.round(100 * c)): number {
  const rnd = parkMiller(seed);
  const p = c / n;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (v: number): number => {
    while (parent[v] !== v) {
      parent[v] = parent[parent[v]];
      v = parent[v];
    }
    return v;
  };
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (rnd() < p) {
        const a = find(i);
        const b = find(j);
        if (a !== b) parent[a] = b;
      }
  const size = new Map<number, number>();
  for (let v = 0; v < n; v++) size.set(find(v), (size.get(find(v)) ?? 0) + 1);
  return Math.max(...size.values()) / n;
}

/** ζ(c): the largest root of 1 − ζ = e^(−cζ), by fixed-point iteration from 1. */
export function zeta(c: number): number {
  let z = 1;
  for (let k = 0; k < 5000; k++) z = 1 - Math.exp(-c * z);
  return z;
}

const giantCache = new Map<number, number>();
const share = (c: number) => {
  if (!giantCache.has(c)) giantCache.set(c, largestShare(c));
  return giantCache.get(c) as number;
};

const GIANT_WAY = [
  { text: 'Build the random graph, then merge the ends of every edge with union–find', score: 1, why: 'Union–find tracks components as edges arrive, in nearly linear time.' },
  { text: 'Estimate the giant from the average degree alone, as c/2 of the vertices', score: 0.2, why: 'The share is the root of 1 − ζ = e^(−cζ), not a linear function of c.' },
];

function Dots({ c }: { c: number }) {
  const pts = Array.from({ length: 40 }, (_, i) => [20 + (i % 10) * 28, 12 + Math.floor(i / 10) * 14]);
  const inGiant = Math.round(40 * zeta(c));
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label={`About ${inGiant} of 40 vertices in the giant at c = ${c}`}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={i < inGiant ? WINE : 'none'} stroke={INK} strokeWidth="0.8" />
      ))}
      <text x="290" y="66" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`average degree c = ${c}`}</text>
    </svg>
  );
}

export const GiantComponent = makePractical({
  id: 'giant-component',
  recordTitle: 'Largest component of a random graph',
  conditionLabel: 'average degree c',
  conditions: [0.5, 1.5, 2, 3].map((c) => ({ value: c, label: `c = ${c}` })),
  summaryKey: 'share',
  predict: {
    question: `In a random graph on ${GIANT_N} vertices with average degree 2, what share of the vertices lie in the largest component?`,
    options: ['About 1%', 'About 80%', 'All of them'],
    answer: 1,
    explain: 'For c > 1 a giant component holds a share ζ with 1 − ζ = e^(−cζ); at c = 2, ζ ≈ 0.797. Connectivity needs c near ln n.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser flips a biased coin for each of the {(GIANT_N * (GIANT_N - 1)) / 2} vertex pairs (a fixed seed, so runs repeat), joins components with union–find, and measures the largest one. You compare it with the branching-process prediction ζ(c).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the largest component?', why: 'Components can be tracked as edges are added.', options: GIANT_WAY }),
    (ctx) => {
      const s = share(ctx.cond);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Read the largest component',
        instruction: `The largest component has ${Math.round(s * GIANT_N)} of ${GIANT_N} vertices, a share of ${s.toFixed(4)}. Set the dial to it.`,
        why: 'This is one sample of G(n, c/n).',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Largest share',
        truth: s,
        tolerance: 0.002,
        art: () => <Dots c={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = share(ctx.cond);
      const z = zeta(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with ζ(c)',
        instruction: `Compute share − ζ(c) with share = ${s.toFixed(4)} and ζ(${ctx.cond}) = ${z.toFixed(4)} (three decimals).`,
        why: 'Below c = 1, ζ = 0 and the largest component is a vanishing share; above, the sample sits close to ζ.',
        art: <div className="pk-formula">{s.toFixed(4)} − {z.toFixed(4)} = ?</div>,
        truth: s - z,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = share(ctx.cond);
    const z = zeta(ctx.cond);
    return {
      row: { size: Math.round(s * GIANT_N), share: s, zeta: z, yours: num(ctx, 'share', s) },
      headline: (
        <p style={{ margin: 0 }}>
          At c = {ctx.cond}, the largest component has {Math.round(s * GIANT_N)} vertices, a share of <strong>{s.toFixed(3)}</strong>; the prediction is ζ = {z.toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'size', label: 'largest component', digits: 0 },
    { key: 'share', label: 'share', digits: 3 },
    { key: 'zeta', label: 'ζ(c)', digits: 3 },
    { key: 'yours', label: 'your share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 3.5],
      yDomain: [0, 1],
      xLabel: 'average degree c',
      yLabel: 'largest component share',
      curve: Array.from({ length: 71 }, (_, i) => i * 0.05).map((c) => [c, zeta(c)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Greedy versus maximum matching                                    */
/* ================================================================== */

export const MATCH_N = 200;

/** Seeded random bipartite graph: left i and right j are joined with probability d/n. Returns adjacency lists of the left side. */
export function bipartiteGraph(d: number, n = MATCH_N, seed = 7000 + Math.round(10 * d)): number[][] {
  const rnd = parkMiller(seed);
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd() < d / n) adj[i].push(j);
  return adj;
}

/** Greedy matching: each left vertex in turn takes its first free neighbour. */
export function greedyMatching(adj: number[][]): number {
  const taken = new Set<number>();
  let m = 0;
  for (const nb of adj) {
    const j = nb.find((v) => !taken.has(v));
    if (j !== undefined) {
      taken.add(j);
      m++;
    }
  }
  return m;
}

/** Maximum matching by augmenting paths (Kuhn’s algorithm). */
export function maximumMatching(adj: number[][]): number {
  const matchR = new Map<number, number>();
  const tryAug = (u: number, seen: Set<number>): boolean => {
    for (const v of adj[u]) {
      if (seen.has(v)) continue;
      seen.add(v);
      const w = matchR.get(v);
      if (w === undefined || tryAug(w, seen)) {
        matchR.set(v, u);
        return true;
      }
    }
    return false;
  };
  let m = 0;
  for (let u = 0; u < adj.length; u++) if (tryAug(u, new Set())) m++;
  return m;
}

const matchCache = new Map<number, [number, number]>();
const matchPair = (d: number) => {
  if (!matchCache.has(d)) {
    const adj = bipartiteGraph(d);
    matchCache.set(d, [greedyMatching(adj), maximumMatching(adj)]);
  }
  return matchCache.get(d) as [number, number];
};

const MATCH_WAY = [
  { text: 'Run augmenting-path searches until none is left (Berge’s theorem)', score: 1, why: 'When no augmenting path exists, the matching is maximum.' },
  { text: 'Stop at the greedy matching, since no edge can be added', score: 0.2, why: 'Greedy gives a maximal matching, which can be smaller than the maximum.' },
];

function Sides({ d }: { d: number }) {
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label={`Two sides of ${MATCH_N} vertices, average degree ${d}`}>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <circle cx={20 + i * 28} cy="12" r="4" fill="none" stroke={INK} strokeWidth="0.8" />
          <circle cx={20 + i * 28} cy="52" r="4" fill="none" stroke={INK} strokeWidth="0.8" />
          <line x1={20 + i * 28} y1="16" x2={20 + ((i * 3 + 1) % 10) * 28} y2="48" stroke={i % 2 ? SAGE : WINE} strokeWidth="1" />
        </g>
      ))}
      <text x="290" y="68" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`average degree ${d}`}</text>
    </svg>
  );
}

export const GreedyMatching = makePractical({
  id: 'greedy-vs-maximum',
  recordTitle: 'Greedy and maximum matchings',
  conditionLabel: 'average degree d',
  conditions: [1, 2, 3, 5].map((d) => ({ value: d, label: `d = ${d}` })),
  summaryKey: 'ratio',
  predict: {
    question: 'A greedy matcher pairs each left vertex with its first free neighbour. Compared with a maximum matching, how large is its matching?',
    options: ['Exactly as large', 'Never less than half as large, and usually close', 'Usually less than half as large'],
    answer: 1,
    explain: 'A maximal matching has at least ν/2 edges; on random graphs greedy usually does much better than that guarantee.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds a seeded random bipartite graph with {MATCH_N} vertices on each side, runs the greedy matcher, and then finds a maximum matching by searching for augmenting paths.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find a maximum matching?', why: 'Berge’s theorem says when to stop.', options: MATCH_WAY }),
    (ctx) => {
      const [g, m] = matchPair(ctx.cond);
      return {
        id: 'max',
        kind: 'tune',
        title: 'Read the maximum matching',
        instruction: `Greedy found ${g} pairs; augmenting paths raised this to ${m}. Set the dial to the maximum.`,
        why: 'Each augmenting path adds one pair.',
        min: 0,
        max: MATCH_N,
        step: 1,
        start: 50,
        unit: 'pairs',
        control: 'Maximum matching',
        truth: m,
        tolerance: 0.5,
        art: () => <Sides d={ctx.cond} />,
      };
    },
    (ctx) => {
      const [g, m] = matchPair(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Greedy as a share of the maximum',
        instruction: `Compute ${g} ÷ ${m} (three decimals).`,
        why: 'The guarantee is 0.5; random graphs do better.',
        art: <div className="pk-formula">{g} ÷ {m} = ?</div>,
        truth: g / m,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const [g, m] = matchPair(ctx.cond);
    return {
      row: { greedy: g, maximum: m, ratio: g / m, yours: num(ctx, 'ratio', g / m) },
      headline: (
        <p style={{ margin: 0 }}>
          At average degree {ctx.cond}, greedy found {g} pairs and the maximum is {m}: greedy reaches <strong>{((100 * g) / m).toFixed(1)}%</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'greedy', label: 'greedy', digits: 0 },
    { key: 'maximum', label: 'maximum', digits: 0 },
    { key: 'ratio', label: 'greedy ÷ maximum', digits: 3 },
    { key: 'yours', label: 'your ratio', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [0, 6],
      yDomain: [0.5, 1],
      xLabel: 'average degree d',
      yLabel: 'greedy ÷ maximum',
    }),
});

/* ================================================================== */
/* 3. Cheeger’s inequality on cycles                                     */
/* ================================================================== */

/** Eigenvalues of a symmetric matrix by cyclic Jacobi rotations, sorted ascending. */
export function jacobiEigenvalues(M: number[][]): number[] {
  const n = M.length;
  const A = M.map((row) => row.slice());
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const theta = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const akp = A[k][p];
          const akq = A[k][q];
          A[k][p] = c * akp - s * akq;
          A[k][q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k];
          const aqk = A[q][k];
          A[p][k] = c * apk - s * aqk;
          A[q][k] = s * apk + c * aqk;
        }
      }
  }
  return A.map((row, i) => row[i]).sort((a, b) => a - b);
}

/** Laplacian of the cycle Cₙ. */
export const cycleLaplacian = (n: number) =>
  Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 2 : (j - i + n) % n === 1 || (i - j + n) % n === 1 ? -1 : 0)));

/** Cheeger constant of Cₙ, by checking every vertex set of size at most n/2. */
export function cycleCheeger(n: number): number {
  let best = Infinity;
  for (let mask = 1; mask < 1 << n; mask++) {
    let size = 0;
    for (let v = 0; v < n; v++) if (mask & (1 << v)) size++;
    if (2 * size > n) continue;
    let cut = 0;
    for (let v = 0; v < n; v++) if (((mask >> v) & 1) !== ((mask >> ((v + 1) % n)) & 1)) cut++;
    best = Math.min(best, cut / size);
  }
  return best;
}

const cheegerCache = new Map<number, [number, number]>();
/** [μ₂, h] for Cₙ. */
export const cycleData = (n: number) => {
  if (!cheegerCache.has(n)) cheegerCache.set(n, [jacobiEigenvalues(cycleLaplacian(n))[1], cycleCheeger(n)]);
  return cheegerCache.get(n) as [number, number];
};
/** h divided by Cheeger’s upper bound √(2dμ₂), with d = 2. */
export const cheegerRatio = (n: number) => {
  const [mu, h] = cycleData(n);
  return h / Math.sqrt(4 * mu);
};

const CHEEGER_WAY = [
  { text: 'Diagonalise the Laplacian numerically and check every vertex set for h', score: 1, why: 'For n ≤ 16 there are at most 65,536 sets, so h is exact.' },
  { text: 'Assume h equals μ₂/2, the lower bound', score: 0.2, why: 'The bound can be far from tight; for cycles it is.' },
];

function Ring({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label={`A cycle on ${n} vertices cut into two arcs`}>
      {Array.from({ length: n }, (_, i) => {
        const a = (2 * Math.PI * i) / n;
        return <circle key={i} cx={150 + 32 * Math.cos(a)} cy={40 + 32 * Math.sin(a)} r="3.5" fill={i < n / 2 ? WINE : 'none'} stroke={INK} strokeWidth="0.8" />;
      })}
      <circle cx="150" cy="40" r="32" fill="none" stroke={INK} strokeWidth="0.5" />
      <text x="290" y="76" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`C${n}`}</text>
    </svg>
  );
}

export const CheegerCycles = makePractical({
  id: 'cheeger-cycles',
  recordTitle: 'Cheeger’s inequality on cycles',
  conditionLabel: 'cycle length n',
  conditions: [6, 8, 12, 16].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'ratio',
  predict: {
    question: 'Cheeger’s inequality traps the expansion h between μ₂/2 and √(2dμ₂). For long cycles, which end is h near?',
    options: ['The lower bound μ₂/2', 'A fixed fraction of the upper bound √(2dμ₂)', 'Neither: h grows with n'],
    answer: 1,
    explain: 'For Cₙ, h = 4/n and μ₂ = 2 − 2cos(2π/n) ≈ 4π²/n², so h/√(4μ₂) → 1/π while h/(μ₂/2) grows like n.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser diagonalises the Laplacian of the cycle Cₙ by Jacobi rotations to get μ₂, and checks every set of at most half the vertices to get the Cheeger constant h.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compare h with μ₂?', why: 'Both can be computed exactly for small n.', options: CHEEGER_WAY }),
    (ctx) => {
      const [mu, h] = cycleData(ctx.cond);
      return {
        id: 'mu2',
        kind: 'tune',
        title: 'Read the algebraic connectivity',
        instruction: `Jacobi gives μ₂ = ${mu.toFixed(5)}; the best cut has h = ${h.toFixed(4)}. Set the dial to μ₂.`,
        why: 'μ₂ = 2 − 2cos(2π/n) for the cycle.',
        min: 0,
        max: 1.2,
        step: 0.0001,
        start: 0.6,
        unit: '',
        control: 'μ₂',
        truth: mu,
        tolerance: 0.0005,
        art: () => <Ring n={ctx.cond} />,
      };
    },
    (ctx) => {
      const [mu, h] = cycleData(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the upper bound',
        instruction: `Compute h ÷ √(4μ₂) with h = ${h.toFixed(4)} and μ₂ = ${mu.toFixed(6)} (three decimals).`,
        why: 'For d = 2 the upper bound is √(2dμ₂) = √(4μ₂).',
        art: <div className="pk-formula">{h.toFixed(4)} ÷ √(4 × {mu.toFixed(6)}) = ?</div>,
        truth: h / Math.sqrt(4 * mu),
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const [mu, h] = cycleData(ctx.cond);
    const q = h / Math.sqrt(4 * mu);
    return {
      row: { mu2: mu, h, lower: mu / 2, ratio: q, yours: num(ctx, 'ratio', q) },
      headline: (
        <p style={{ margin: 0 }}>
          C{ctx.cond}: μ₂ = {mu.toFixed(4)}, h = {h.toFixed(4)}, lower bound μ₂/2 = {(mu / 2).toFixed(4)}; h is <strong>{q.toFixed(3)}</strong> of the upper bound.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mu2', label: 'μ₂', digits: 4 },
    { key: 'h', label: 'h', digits: 4 },
    { key: 'lower', label: 'μ₂/2', digits: 4 },
    { key: 'ratio', label: 'h ÷ √(4μ₂)', digits: 3 },
    { key: 'yours', label: 'your ratio', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [4, 18],
      yDomain: [0.31, 0.34],
      xLabel: 'cycle length n',
      yLabel: 'h ÷ √(4μ₂)',
      curve: Array.from({ length: 12 }, (_, i) => 6 + i).filter((n) => n % 2 === 0).map((n) => [n, 1 / (n * Math.sin(Math.PI / n))] as [number, number]),
    }),
});
