/**
 * Discrete Mathematics practicals. Each one runs a real computation in the
 * browser: listing every permutation and counting those with no fixed
 * point, listing every binary string and counting those with no two
 * adjacent 1s, and testing every set of n − 1 edges of Kₙ to count spanning
 * trees. Nothing is faked; only the condition and the learner’s choices
 * change between runs.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Derangements                                                      */
/* ================================================================== */

/** Number of permutations of n with no fixed point, by listing all n! permutations (Heap’s algorithm). */
export function countDerangements(n: number): number {
  const a = Array.from({ length: n }, (_, i) => i);
  const c = new Array(n).fill(0);
  const isDer = () => a.every((v, i) => v !== i);
  let count = isDer() ? 1 : 0;
  let i = 1;
  while (i < n) {
    if (c[i] < i) {
      const j = i % 2 ? c[i] : 0;
      [a[j], a[i]] = [a[i], a[j]];
      if (isDer()) count++;
      c[i]++;
      i = 1;
    } else {
      c[i] = 0;
      i++;
    }
  }
  return count;
}
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
/** Share of the n! permutations that are derangements. */
export const derangedShare = (n: number) => countDerangements(n) / fact(n);
export const INV_E = Math.exp(-1);

const DER_WAY = [
  { text: 'List every permutation and count those that move every element', score: 1, why: 'For n ≤ 8 there are at most 40,320 permutations, so an exact count is quick.' },
  { text: 'Assume each element is fixed independently with probability 1/n', score: 0.2, why: 'Fixed points are not independent; this gives (1 − 1/n)ⁿ, close to but not equal to Dₙ/n!.' },
];

function Envelopes({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label={`${n} letters and envelopes`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${10 + i * (280 / n)}, 10)`}>
          <rect width={Math.min(28, 240 / n)} height="20" fill="none" stroke={INK} strokeWidth="0.8" />
          <text x={Math.min(14, 120 / n)} y="34" fontSize="8" textAnchor="middle" fill={WINE} fontFamily="monospace">{i + 1}</text>
        </g>
      ))}
      <text x="290" y="64" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`${fact(n)} permutations`}</text>
    </svg>
  );
}

export const DerangementCount = makePractical({
  id: 'derangement-count',
  recordTitle: 'Share of permutations with no fixed point',
  conditionLabel: 'objects n',
  conditions: [3, 4, 6, 8].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'gap',
  predict: {
    question: 'n letters go into n addressed envelopes at random. As n grows, what happens to the chance that no letter is in its own envelope?',
    options: ['It tends to 0', 'It settles near 1/e ≈ 0.368', 'It tends to 1'],
    answer: 1,
    explain: 'Inclusion–exclusion gives Dₙ/n! = 1 − 1 + 1/2! − 1/3! + ⋯, the start of the series for 1/e.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser lists every one of the n! permutations of n objects and counts the derangements, those with no element in its own place. You compare the share with 1/e.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the share of derangements?', why: 'Small cases can be counted exactly.', options: DER_WAY }),
    (ctx) => {
      const s = derangedShare(ctx.cond);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Read the share',
        instruction: `Of the ${fact(ctx.cond)} permutations, ${countDerangements(ctx.cond)} are derangements: a share of ${s.toFixed(5)}. Set the dial to it.`,
        why: 'The share is Dₙ/n!.',
        min: 0.3,
        max: 0.4,
        step: 0.0001,
        start: 0.31,
        unit: '',
        control: 'Share Dₙ/n!',
        truth: s,
        tolerance: 0.0005,
        art: () => <Envelopes n={ctx.cond} />,
      };
    },
    (ctx) => {
      const s = derangedShare(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with 1/e',
        instruction: `Compute share − 1/e with share = ${s.toFixed(8)} and 1/e = ${INV_E.toFixed(8)} (six decimals).`,
        why: 'The series for 1/e alternates, so the error is less than the next term 1/(n + 1)!.',
        art: <div className="pk-formula">{s.toFixed(8)} − {INV_E.toFixed(8)} = ?</div>,
        truth: s - INV_E,
        tolerance: 0.000002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = derangedShare(ctx.cond);
    return {
      row: { count: countDerangements(ctx.cond), share: s, gap: s - INV_E, yours: num(ctx, 'gap', s - INV_E) },
      headline: (
        <p style={{ margin: 0 }}>
          {countDerangements(ctx.cond)} of {fact(ctx.cond)} permutations of {ctx.cond} objects are derangements, a share of <strong>{s.toFixed(5)}</strong>, off from 1/e by {(s - INV_E).toExponential(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'count', label: 'derangements', digits: 0 },
    { key: 'share', label: 'share', digits: 5 },
    { key: 'gap', label: 'share − 1/e', digits: 6 },
    { key: 'yours', label: 'your value', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'gap', {
      xDomain: [2, 9],
      yDomain: [-0.04, 0.01],
      xLabel: 'objects n',
      yLabel: 'share − 1/e',
      curve: [3, 4, 5, 6, 7, 8].map((n) => [n, derangedShare(n) - INV_E] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Strings with no two adjacent 1s                                    */
/* ================================================================== */

/** Binary strings of length n with no two adjacent 1s, by checking all 2ⁿ strings. */
export function countNo11(n: number): number {
  let c = 0;
  for (let s = 0; s < 2 ** n; s++) if ((s & (s >> 1)) === 0) c++;
  return c;
}
export const PHI = (1 + Math.sqrt(5)) / 2;
/** Ratio of consecutive counts sₙ/sₙ₋₁. */
export const no11Ratio = (n: number) => countNo11(n) / countNo11(n - 1);

const STR_WAY = [
  { text: 'List all 2ⁿ strings and test each for two adjacent 1s', score: 1, why: 'For n ≤ 16 that is at most 65,536 strings, an exact count.' },
  { text: 'Assume each pair of neighbours is 11 independently with probability 1/4', score: 0.2, why: 'Overlapping pairs are dependent, so this does not give an exact count.' },
];

function Strip({ n }: { n: number }) {
  const s = '10'.repeat(n).slice(0, n);
  const w = 280 / n;
  return (
    <svg viewBox="0 0 300 50" width="100%" style={{ maxWidth: 400 }} aria-label="A string with no two adjacent ones">
      {s.split('').map((ch, i) => (
        <rect key={i} x={10 + i * w} y="10" width={w - 1} height="20" fill={ch === '1' ? WINE : SAGE} />
      ))}
      <text x="290" y="46" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`${2 ** n} strings tested`}</text>
    </svg>
  );
}

export const No11Strings = makePractical({
  id: 'no-adjacent-ones',
  recordTitle: 'Strings with no two adjacent 1s and the golden ratio',
  conditionLabel: 'length n',
  conditions: [4, 8, 12, 16].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'logGap',
  predict: {
    question: 'sₙ counts binary strings of length n with no two adjacent 1s. What does sₙ/sₙ₋₁ approach?',
    options: ['2', 'The golden ratio φ ≈ 1.618', '1'],
    answer: 1,
    explain: 'sₙ = sₙ₋₁ + sₙ₋₂, a Fibonacci recurrence, so the ratio tends to the larger root of r² = r + 1.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser tests every binary string of length n, counts those with no two adjacent 1s, and divides by the count for length n − 1. You measure how fast the ratio approaches φ.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you count the strings?', why: 'Small lengths can be checked exhaustively.', options: STR_WAY }),
    (ctx) => {
      const q = no11Ratio(ctx.cond);
      return {
        id: 'ratio',
        kind: 'tune',
        title: 'Read the ratio',
        instruction: `Length ${ctx.cond} has ${countNo11(ctx.cond)} good strings and length ${ctx.cond - 1} has ${countNo11(ctx.cond - 1)}: a ratio of ${q.toFixed(5)}. Set the dial to it.`,
        why: 'The ratio of consecutive Fibonacci numbers approaches φ.',
        min: 1.5,
        max: 1.7,
        step: 0.0001,
        start: 1.55,
        unit: '',
        control: 'Ratio sₙ/sₙ₋₁',
        truth: q,
        tolerance: 0.0005,
        art: () => <Strip n={ctx.cond} />,
      };
    },
    (ctx) => {
      const q = no11Ratio(ctx.cond);
      const g = Math.log10(PHI - q);
      return {
        id: 'logGap',
        kind: 'read',
        title: 'Measure the gap',
        instruction: `Compute log₁₀(φ − ratio) with φ = ${PHI.toFixed(10)} and ratio = ${q.toFixed(10)} (three decimals).`,
        why: 'The gap shrinks geometrically, like (1/φ)²ⁿ, so its logarithm falls on a straight line.',
        art: <div className="pk-formula">log₁₀({PHI.toFixed(10)} − {q.toFixed(10)}) = ?</div>,
        truth: g,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const q = no11Ratio(ctx.cond);
    const g = Math.log10(PHI - q);
    return {
      row: { count: countNo11(ctx.cond), ratio: q, logGap: g, yours: num(ctx, 'logGap', g) },
      headline: (
        <p style={{ margin: 0 }}>
          Length {ctx.cond}: {countNo11(ctx.cond)} good strings, ratio <strong>{q.toFixed(7)}</strong>, below φ by {(PHI - q).toExponential(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'count', label: 'good strings', digits: 0 },
    { key: 'ratio', label: 'ratio', digits: 7 },
    { key: 'logGap', label: 'log₁₀(φ − ratio)', digits: 3 },
    { key: 'yours', label: 'your value', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'logGap', {
      xDomain: [2, 18],
      yDomain: [-7.5, -1],
      xLabel: 'length n',
      yLabel: 'log₁₀(φ − ratio)',
      curve: [4, 6, 8, 10, 12, 14, 16].map((n) => [n, Math.log10(PHI - no11Ratio(n))] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Spanning trees of Kₙ                                              */
/* ================================================================== */

/** Spanning trees of Kₙ, by testing every set of n − 1 edges for connectivity (union–find). */
export function countSpanningTrees(n: number): { trees: number; subsets: number } {
  const edges: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) edges.push([i, j]);
  const k = n - 1;
  let trees = 0;
  let subsets = 0;
  const pick: number[] = [];
  const rec = (start: number) => {
    if (pick.length === k) {
      subsets++;
      const parent = Array.from({ length: n }, (_, i) => i);
      const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      let ok = true;
      for (const e of pick) {
        const [a, b] = edges[e];
        const ra = find(a);
        const rb = find(b);
        if (ra === rb) {
          ok = false;
          break;
        }
        parent[ra] = rb;
      }
      if (ok) trees++;
      return;
    }
    for (let e = start; e <= edges.length - (k - pick.length); e++) {
      pick.push(e);
      rec(e + 1);
      pick.pop();
    }
  };
  rec(0);
  return { trees, subsets };
}

const TREE_WAY = [
  { text: 'Test every set of n − 1 edges: it is a spanning tree exactly when it has no cycle', score: 1, why: 'n − 1 edges without a cycle on n vertices form a tree.' },
  { text: 'Count the sets of n − 1 edges', score: 0.1, why: 'Many of them contain a cycle and leave a vertex out.' },
];

function Complete({ n }: { n: number }) {
  const pts = Array.from({ length: n }, (_, i) => [150 + 45 * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), 55 + 45 * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)]);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 400 }} aria-label={`The complete graph on ${n} vertices`}>
      {pts.flatMap(([x1, y1], i) => pts.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={SAGE} strokeWidth="1" />))}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill={WINE} />)}
    </svg>
  );
}

export const SpanningTrees = makePractical({
  id: 'spanning-trees',
  recordTitle: 'Spanning trees of the complete graph',
  conditionLabel: 'vertices n',
  conditions: [3, 4, 5, 6].map((n) => ({ value: n, label: `K${n}` })),
  summaryKey: 'share',
  predict: {
    question: 'Choose n − 1 edges of Kₙ at random. As n grows, how likely are they to form a spanning tree?',
    options: ['Less and less likely', 'Always likely', 'Exactly half the time'],
    answer: 0,
    explain: 'There are nⁿ⁻² trees among C(C(n, 2), n − 1) edge sets, and the second grows faster, so the share falls.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser goes through every set of n − 1 edges of Kₙ and keeps those without a cycle, using union–find. You compare the count with Cayley’s formula nⁿ⁻².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you count spanning trees?', why: 'A spanning tree has exactly n − 1 edges and no cycle.', options: TREE_WAY }),
    (ctx) => {
      const { trees, subsets } = countSpanningTrees(ctx.cond);
      return {
        id: 'trees',
        kind: 'tune',
        title: 'Read the count',
        instruction: `Of ${subsets} sets of ${ctx.cond - 1} edges, ${trees} have no cycle. Set the dial to the number of spanning trees.`,
        why: 'Cayley’s formula predicts nⁿ⁻².',
        min: 0,
        max: 1500,
        step: 1,
        start: 100,
        unit: '',
        control: 'Spanning trees',
        truth: trees,
        tolerance: 0.5,
        art: () => <Complete n={ctx.cond} />,
      };
    },
    (ctx) => {
      const { trees, subsets } = countSpanningTrees(ctx.cond);
      return {
        id: 'share',
        kind: 'read',
        title: 'Find the share',
        instruction: `Compute ${trees} / ${subsets}, the share of edge sets that are trees (five decimals).`,
        why: 'This is the chance that n − 1 random edges form a spanning tree.',
        art: <div className="pk-formula">{trees} / {subsets} = ?</div>,
        truth: trees / subsets,
        tolerance: 0.000005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const { trees, subsets } = countSpanningTrees(ctx.cond);
    return {
      row: { trees, cayley: ctx.cond ** (ctx.cond - 2), share: trees / subsets, yours: num(ctx, 'share', trees / subsets) },
      headline: (
        <p style={{ margin: 0 }}>
          K{ctx.cond} has <strong>{trees}</strong> spanning trees, matching Cayley’s {ctx.cond}^{ctx.cond - 2}; they are {(100 * trees / subsets).toFixed(2)}% of the {subsets} edge sets of size {ctx.cond - 1}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'trees', label: 'spanning trees', digits: 0 },
    { key: 'cayley', label: 'nⁿ⁻²', digits: 0 },
    { key: 'share', label: 'share of edge sets', digits: 5 },
    { key: 'yours', label: 'your value', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [2, 7],
      yDomain: [0, 1.1],
      xLabel: 'vertices n',
      yLabel: 'share that are trees',
      curve: [3, 4, 5, 6].map((n) => {
        const { trees, subsets } = countSpanningTrees(n);
        return [n, trees / subsets] as [number, number];
      }),
    }),
});
