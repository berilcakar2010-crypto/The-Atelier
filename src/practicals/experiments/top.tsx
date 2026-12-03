/**
 * Topology practicals. Each one runs a real computation in the browser:
 * enumerating every topology on a small finite set, building the Cantor set
 * by the chaos game and counting the boxes it meets, and sending random
 * messages through the [7, 4] Hamming code over a noisy channel and decoding
 * them by nearest codeword. Nothing is faked; only the condition, the seed
 * and the learner’s choices change between runs.
 */
import { rng, condChart, INK, WINE, BEIGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const fmtN = (n: number) => n.toLocaleString('en-GB');

/* ================================================================== */
/* 1. Every topology on a finite set                                    */
/* ================================================================== */

const topoCache = new Map<number, { total: number; t0: number }>();
/**
 * Lists every family of subsets of {0..n−1} that contains ∅ and the whole
 * set, keeps those closed under pairwise unions and intersections (enough on
 * a finite set), and counts how many of them are T₀.
 */
export function enumerateTopologies(n: number): { total: number; t0: number } {
  const hit = topoCache.get(n);
  if (hit) return hit;
  const S = 1 << n;
  const full = S - 1;
  const middle = Array.from({ length: Math.max(0, S - 2) }, (_, i) => i + 1).filter((s) => s !== full);
  let total = 0;
  let t0 = 0;
  for (let mask = 0; mask < 1 << middle.length; mask++) {
    const sets = [0, full];
    for (let i = 0; i < middle.length; i++) if (mask & (1 << i)) sets.push(middle[i]);
    const has = new Set(sets);
    let ok = true;
    for (let i = 0; ok && i < sets.length; i++)
      for (let j = i + 1; j < sets.length; j++)
        if (!has.has(sets[i] | sets[j]) || !has.has(sets[i] & sets[j])) {
          ok = false;
          break;
        }
    if (!ok) continue;
    total++;
    let sep = true;
    for (let x = 0; sep && x < n; x++)
      for (let y = x + 1; y < n; y++)
        if (!sets.some((u) => ((u >> x) & 1) !== ((u >> y) & 1))) {
          sep = false;
          break;
        }
    if (sep) t0++;
  }
  const out = n === 0 ? { total: 1, t0: 1 } : { total, t0 };
  topoCache.set(n, out);
  return out;
}

const TOPO_WAY = [
  { text: 'List every family containing ∅ and X, and keep those closed under unions and intersections of pairs', score: 1, why: 'On a finite set, closure under pairs gives closure under all finite unions and intersections, which are all there are.' },
  { text: 'List every family of subsets and keep them all', score: 0.2, why: 'Most families are not topologies: unions or intersections are missing.' },
];

function Lattice({ n, cursor }: { n: number; cursor: number }) {
  const S = 1 << n;
  return (
    <svg viewBox="0 0 300 140" width="100%" style={{ maxWidth: 400 }} aria-label="The subsets of the set, arranged by size">
      {Array.from({ length: S }, (_, s) => {
        let size = 0;
        for (let k = 0; k < n; k++) size += (s >> k) & 1;
        const row = Array.from({ length: S }, (_, t) => t).filter((t) => {
          let c = 0;
          for (let k = 0; k < n; k++) c += (t >> k) & 1;
          return c === size;
        });
        const i = row.indexOf(s);
        const x = 150 + (i - (row.length - 1) / 2) * 40;
        const y = 120 - size * (n ? 100 / n : 0);
        return <circle key={s} cx={x} cy={y} r="7" fill={size === 0 || size === n ? WINE : BEIGE} stroke={INK} strokeWidth="0.5" />;
      })}
      <text x="290" y="136" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(0)}`}</text>
    </svg>
  );
}

export const FiniteTopologies = makePractical({
  id: 'finite-topologies',
  recordTitle: 'Topologies on an n-point set',
  conditionLabel: 'points n',
  conditions: [1, 2, 3, 4].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'count',
  predict: {
    question: 'There are 4 topologies on a 2-point set. Roughly how many are there on a 4-point set?',
    options: ['About 8', 'Several hundred', 'Exactly 16'],
    answer: 1,
    explain: 'The count grows very fast: 1, 4, 29, 355 for n = 1 to 4.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser lists every family of subsets of an n-point set that contains ∅ and the whole set, checks the axioms of a topology on each, and counts the survivors and how many of them are T₀.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find every topology?', why: 'A topology must contain ∅ and X and be closed under unions and finite intersections.', options: TOPO_WAY }),
    (ctx) => {
      const c = enumerateTopologies(ctx.cond);
      const fams = 2 ** Math.max(0, 2 ** ctx.cond - 2);
      return {
        id: 'count',
        kind: 'tune',
        title: 'Count the topologies',
        instruction: `The browser checked ${fmtN(fams)} families and ${fmtN(c.total)} passed. Set the dial to the number of topologies.`,
        why: 'Each family that passes the axioms is one topology.',
        min: 0,
        max: 400,
        step: 1,
        start: 100,
        unit: 'topologies',
        control: 'Topologies',
        truth: c.total,
        tolerance: 0.5,
        art: (v) => <Lattice n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const c = enumerateTopologies(ctx.cond);
      return {
        id: 't0share',
        kind: 'read',
        title: 'Compute the T₀ share',
        instruction: `${c.t0} of the ${c.total} topologies separate every pair of points (T₀). Compute the share (three decimals).`,
        why: 'T₀ topologies on a finite set correspond to partial orders on it.',
        art: <div className="pk-formula">{c.t0} / {c.total} = ?</div>,
        truth: c.t0 / c.total,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const c = enumerateTopologies(ctx.cond);
    return {
      row: { count: c.total, t0: c.t0, yours: num(ctx, 't0share', c.t0 / c.total) },
      headline: (
        <p style={{ margin: 0 }}>
          On {ctx.cond} point{ctx.cond > 1 ? 's' : ''} there {c.total === 1 ? 'is' : 'are'} <strong>{c.total}</strong> topolog{c.total === 1 ? 'y' : 'ies'}, of which {c.t0} are T₀. Only one, the discrete topology, is Hausdorff.
        </p>
      ),
    };
  },
  columns: [
    { key: 'count', label: 'topologies', digits: 0 },
    { key: 't0', label: 'T₀ topologies', digits: 0 },
    { key: 'yours', label: 'your T₀ share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'count', {
      xDomain: [0.5, 4.5],
      yDomain: [0, 400],
      xLabel: 'points n',
      yLabel: 'number of topologies',
    }),
});

/* ================================================================== */
/* 2. The Cantor set by the chaos game                                  */
/* ================================================================== */

export const CHAOS_POINTS = 20000;
/** Runs the chaos game x ↦ x/3 or x/3 + 2/3 and counts the boxes of width 3^−k it meets. */
export function cantorRun(k: number, seed: number) {
  const r = rng(seed);
  const boxes = 3 ** k;
  const seen = new Set<number>();
  let x = 0;
  let left = 0;
  for (let t = 0; t < CHAOS_POINTS; t++) {
    x = r() < 0.5 ? x / 3 : x / 3 + 2 / 3;
    if (x < 1 / 3) left++;
    seen.add(Math.min(boxes - 1, Math.floor(x * boxes + 1e-9)));
  }
  return { boxes: seen.size, left: left / CHAOS_POINTS };
}
export const CANTOR_DIM = Math.log(2) / Math.log(3);

const CANTOR_WAY = [
  { text: 'Apply a randomly chosen map x/3 or x/3 + 2/3 again and again, and record where the point lands', score: 1, why: 'The Cantor set is the unique compact set fixed by these two maps, and the chaos game fills it in.' },
  { text: 'Pick random numbers in [0, 1] and keep the ones in the Cantor set', score: 0.2, why: 'The Cantor set has length 0, so almost no random number lands in it.' },
];

function Dust({ k, cursor }: { k: number; cursor: number }) {
  const bars: [number, number][] = [];
  const rec = (a: number, w: number, d: number) => {
    if (d === Math.min(k, 5)) {
      bars.push([a, w]);
      return;
    }
    rec(a, w / 3, d + 1);
    rec(a + (2 * w) / 3, w / 3, d + 1);
  };
  rec(0, 1, 0);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="The Cantor set at the chosen level">
      {bars.map(([a, w], i) => (
        <rect key={i} x={10 + a * 280} y="20" width={Math.max(0.6, w * 280)} height="20" fill={WINE} />
      ))}
      <line x1="10" y1="48" x2="290" y2="48" stroke={INK} strokeWidth="0.5" />
      <text x="290" y="72" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(0)}`}</text>
    </svg>
  );
}

export const CantorDimension = makePractical({
  id: 'cantor-dimension',
  recordTitle: 'Boxes met by the Cantor set against the box size',
  conditionLabel: 'box size 3^−k',
  conditions: [2, 4, 6, 8].map((k) => ({ value: k, label: `k = ${k} (${fmtN(3 ** k)} boxes)` })),
  summaryKey: 'boxes',
  predict: {
    question: 'Cut [0, 1] into 3ᵏ equal boxes. How many of them does the Cantor set meet?',
    options: ['All 3ᵏ', 'Exactly 2ᵏ, so its box-counting dimension is log 2 / log 3 ≈ 0.63', 'None, since it has length 0'],
    answer: 1,
    explain: 'At level k the construction keeps 2ᵏ intervals of width 3⁻ᵏ, and those are the boxes the set meets.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser plays the chaos game: starting from 0 it applies x/3 or x/3 + 2/3 at random, 20,000 times. Count the boxes of width 3⁻ᵏ the points land in, and estimate the dimension of the Cantor set.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you generate points of the Cantor set?', why: 'A set of length 0 needs a construction, not random sampling.', options: CANTOR_WAY }),
    (ctx) => {
      const e = cantorRun(ctx.cond, ctx.seed);
      return {
        id: 'boxes',
        kind: 'tune',
        title: 'Count the boxes',
        instruction: `The ${fmtN(CHAOS_POINTS)} points landed in ${fmtN(e.boxes)} of the ${fmtN(3 ** ctx.cond)} boxes. Set the dial to that count.`,
        why: 'Box counting: how many boxes of side ε the set meets, as ε shrinks.',
        min: 0,
        max: 300,
        step: 1,
        start: 150,
        unit: 'boxes',
        control: 'Boxes met',
        truth: e.boxes,
        tolerance: 0.5,
        art: (v) => <Dust k={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const e = cantorRun(ctx.cond, ctx.seed);
      return {
        id: 'dim',
        kind: 'read',
        title: 'Estimate the dimension',
        instruction: `Box-counting dimension ≈ log N / log(1/ε). Compute log ${e.boxes} / log ${fmtN(3 ** ctx.cond)} (three decimals).`,
        why: 'A line segment gives 1, a square 2; the Cantor set falls in between.',
        art: <div className="pk-formula">ln {e.boxes} / ln {3 ** ctx.cond} = ?</div>,
        truth: Math.log(e.boxes) / Math.log(3 ** ctx.cond),
        tolerance: 0.003,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = cantorRun(ctx.cond, ctx.seed);
    return {
      row: { boxes: e.boxes, exact: 2 ** ctx.cond, yours: num(ctx, 'dim', Math.log(e.boxes) / Math.log(3 ** ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          At k = {ctx.cond} the points met <strong>{e.boxes}</strong> boxes; the construction predicts 2^{ctx.cond} = {2 ** ctx.cond}. The dimension estimate is {(Math.log(e.boxes) / Math.log(3 ** ctx.cond)).toFixed(3)}, against log 2 / log 3 ≈ {CANTOR_DIM.toFixed(3)}. {(e.left * 100).toFixed(1)}% of the points fell in the left third.
        </p>
      ),
    };
  },
  columns: [
    { key: 'boxes', label: 'boxes met', digits: 0 },
    { key: 'exact', label: '2ᵏ', digits: 0 },
    { key: 'yours', label: 'your dimension', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'boxes', {
      xDomain: [1, 9],
      yDomain: [0, 280],
      xLabel: 'level k',
      yLabel: 'boxes met',
      curve: Array.from({ length: 81 }, (_, i) => 1 + i * 0.1).map((k) => [k, 2 ** k] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. The [7, 4] Hamming code over a noisy channel                      */
/* ================================================================== */

/** Encodes 4 data bits as a 7-bit Hamming codeword (bit order p1 p2 d1 p3 d2 d3 d4). */
export function hammingEncode(d: number): number {
  const b = (i: number) => (d >> i) & 1;
  const [d1, d2, d3, d4] = [b(0), b(1), b(2), b(3)];
  const p1 = d1 ^ d2 ^ d4;
  const p2 = d1 ^ d3 ^ d4;
  const p3 = d2 ^ d3 ^ d4;
  return [p1, p2, d1, p3, d2, d3, d4].reduce((acc, bit, i) => acc | (bit << i), 0);
}
export const CODEWORDS = Array.from({ length: 16 }, (_, d) => hammingEncode(d));
const popcount = (x: number) => {
  let c = 0;
  while (x) {
    c += x & 1;
    x >>= 1;
  }
  return c;
};
/** Minimum Hamming distance between distinct codewords. */
export function minDistance(): number {
  let m = 7;
  for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) m = Math.min(m, popcount(CODEWORDS[i] ^ CODEWORDS[j]));
  return m;
}
/** Decodes by choosing the nearest codeword in Hamming distance. */
export function nearest(w: number): number {
  let best = 0;
  for (let d = 1; d < 16; d++) if (popcount(CODEWORDS[d] ^ w) < popcount(CODEWORDS[best] ^ w)) best = d;
  return best;
}
/** Exact block error probability: decoding fails exactly when 2 or more of the 7 bits flip. */
export const blockError = (p: number) => 1 - (1 - p) ** 7 - 7 * p * (1 - p) ** 6;
/** Error probability for 4 bits sent without coding. */
export const rawError = (p: number) => 1 - (1 - p) ** 4;

export const WORDS = 2000;
/** Sends 2,000 random 4-bit messages; returns the share decoded wrongly and a few examples. */
export function hammingRun(p: number, seed: number) {
  const r = rng(seed);
  let bad = 0;
  const first: [number, number, boolean][] = [];
  for (let t = 0; t < WORDS; t++) {
    const d = Math.floor(r() * 16);
    let w = CODEWORDS[d];
    let flips = 0;
    for (let i = 0; i < 7; i++)
      if (r() < p) {
        w ^= 1 << i;
        flips++;
      }
    const ok = nearest(w) === d;
    if (!ok) bad++;
    if (t < 12) first.push([d, flips, ok]);
  }
  return { share: bad / WORDS, first };
}

const HAM_WAY = [
  { text: 'Decode each received word to the codeword at the smallest Hamming distance', score: 1, why: 'Codewords are at least 3 apart, so a word with one flipped bit is closer to the right codeword than to any other.' },
  { text: 'Ignore the three check bits and read the data bits directly', score: 0.3, why: 'That throws away the protection: any flip of a data bit becomes an error.' },
];

function Words({ first, cursor }: { first: [number, number, boolean][]; cursor: number }) {
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The first messages sent, with the number of flipped bits and whether decoding succeeded">
      {first.map(([d, f, ok], i) => (
        <g key={i}>
          <rect x={14 + (i % 6) * 47} y={14 + Math.floor(i / 6) * 50} width="42" height="36" fill={ok ? BEIGE : WINE} stroke={INK} strokeWidth="0.4" />
          <text x={35 + (i % 6) * 47} y={30 + Math.floor(i / 6) * 50} fontSize="8" textAnchor="middle" fill={ok ? INK : '#fff'}>{d.toString(2).padStart(4, '0')}</text>
          <text x={35 + (i % 6) * 47} y={43 + Math.floor(i / 6) * 50} fontSize="7" textAnchor="middle" fill={ok ? INK : '#fff'}>{`${f} flip${f === 1 ? '' : 's'}`}</text>
        </g>
      ))}
      <text x="14" y="140" fontSize="8" fill={INK}>dark: decoded wrongly</text>
      <text x="290" y="140" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const HammingDecoder = makePractical({
  id: 'hamming-decoder',
  recordTitle: 'Decoding errors of the [7, 4] Hamming code against the flip probability',
  conditionLabel: 'bit-flip probability p',
  conditions: [0.01, 0.05, 0.1, 0.2].map((p) => ({ value: p, label: `p = ${p}` })),
  summaryKey: 'share',
  predict: {
    question: 'Each of the 7 bits flips with probability p = 0.05. How often does nearest-codeword decoding get the 4-bit message wrong?',
    options: ['About 5%, the flip rate', 'About 4%: only when 2 or more bits flip', 'Never, since the code corrects errors'],
    answer: 1,
    explain: 'The code corrects one flip; two or more flips (probability about 4.4% at p = 0.05) defeat it.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser encodes 2,000 random 4-bit messages with the [7, 4] Hamming code, flips each bit with probability p, and decodes each received word to the nearest codeword in Hamming distance. Compare the error rate with the exact formula.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the decoder', instruction: 'How will you decode a received 7-bit word?', why: 'The Hamming metric turns decoding into finding the nearest point.', options: HAM_WAY }),
    (ctx) => {
      const e = hammingRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the error rate',
        instruction: `Of ${fmtN(WORDS)} messages, ${fmtN(Math.round(e.share * WORDS))} were decoded wrongly. Set the dial to the share.`,
        why: 'The share is the count divided by the number of messages.',
        min: 0,
        max: 0.5,
        step: 0.0005,
        start: 0.25,
        unit: '',
        control: 'Share decoded wrongly',
        truth: e.share,
        tolerance: 0.001,
        art: (v) => <Words first={e.first} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'exact',
      kind: 'read',
      title: 'Compute the exact rate',
      instruction: `Decoding fails exactly when 2 or more of the 7 bits flip. Compute 1 − (1 − p)⁷ − 7p(1 − p)⁶ for p = ${ctx.cond} (four decimals).`,
      why: 'The balls of radius 1 around the 16 codewords fill all 128 words, so 0 or 1 flips decode correctly and 2 or more never do.',
      art: <div className="pk-formula">1 − (1 − {ctx.cond})⁷ − 7·{ctx.cond}·(1 − {ctx.cond})⁶ = ?</div>,
      truth: blockError(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const e = hammingRun(ctx.cond, ctx.seed);
    return {
      row: { share: e.share, exact: blockError(ctx.cond), raw: rawError(ctx.cond), yours: num(ctx, 'exact', blockError(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          At p = {ctx.cond}, <strong>{(e.share * 100).toFixed(1)}%</strong> of the messages were decoded wrongly; the exact rate is {(blockError(ctx.cond) * 100).toFixed(2)}%. Sending the 4 bits without coding would fail {(rawError(ctx.cond) * 100).toFixed(1)}% of the time.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'error rate sampled', digits: 3 },
    { key: 'exact', label: 'exact error rate', digits: 4 },
    { key: 'raw', label: 'uncoded error rate', digits: 3 },
    { key: 'yours', label: 'your exact rate', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 0.22],
      yDomain: [0, 0.5],
      xLabel: 'bit-flip probability p',
      yLabel: 'share of messages decoded wrongly',
      curve: Array.from({ length: 45 }, (_, i) => i * 0.005).map((p) => [p, blockError(p)] as [number, number]),
    }),
});
