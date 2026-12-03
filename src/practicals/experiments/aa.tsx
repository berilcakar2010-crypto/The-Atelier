/**
 * Abstract Algebra practicals. Each one runs a real computation in the
 * browser: counting necklaces by brute force against Burnside’s lemma,
 * sampling residues to find primitive roots against φ(p − 1)/(p − 1), and
 * sampling pairs of permutations to measure how often they commute against
 * (number of conjugacy classes)/|G|. Nothing is faked; only the condition,
 * the seed and the learner’s choices change between runs.
 */
import { rng, condChart, INK, WINE, BEIGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/* ================================================================== */
/* 1. Necklaces: brute force against Burnside                           */
/* ================================================================== */

/** Rotates an n-bit colouring c by one bead. */
const rot = (c: number, n: number) => ((c >> 1) | ((c & 1) << (n - 1))) & ((1 << n) - 1);

/** Two-colour necklaces of n beads up to rotation, by listing every colouring and keeping the least rotation of each. */
export function necklaceOrbits(n: number): number {
  const reps = new Set<number>();
  for (let c = 0; c < 1 << n; c++) {
    let m = c;
    let x = c;
    for (let k = 1; k < n; k++) {
      x = rot(x, n);
      if (x < m) m = x;
    }
    reps.add(m);
  }
  return reps.size;
}
/** Burnside: the average over the n rotations of the 2^gcd(k, n) colourings each fixes. */
export function burnside(n: number): number {
  let s = 0;
  for (let k = 0; k < n; k++) s += 2 ** gcd(k, n);
  return s / n;
}

const NECK_WAY = [
  { text: 'Put two colourings together when a rotation turns one into the other, and count the groups', score: 1, why: 'Necklaces are orbits of the rotation group acting on colourings.' },
  { text: 'Divide the number of colourings by the number of rotations', score: 0.3, why: 'That undercounts: colourings with symmetry, such as all black, are fixed by several rotations and sit in smaller orbits.' },
];

function Beads({ n, cursor }: { n: number; cursor: number }) {
  const shown = Math.min(n, 6);
  const samples = [0, 1, 3, (1 << shown) - 1, 5 & ((1 << shown) - 1), 9 & ((1 << shown) - 1)];
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Sample necklaces drawn as rings of beads">
      {samples.map((c, j) => {
        const cx = 50 + (j % 3) * 100;
        const cy = 45 + Math.floor(j / 3) * 70;
        return (
          <g key={j}>
            <circle cx={cx} cy={cy} r="22" fill="none" stroke={INK} strokeWidth="0.5" />
            {Array.from({ length: shown }, (_, i) => {
              const a = (2 * Math.PI * i) / shown - Math.PI / 2;
              return <circle key={i} cx={cx + 22 * Math.cos(a)} cy={cy + 22 * Math.sin(a)} r="6" fill={(c >> i) & 1 ? WINE : BEIGE} stroke={INK} strokeWidth="0.5" />;
            })}
          </g>
        );
      })}
      <text x="290" y="156" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(0)}`}</text>
    </svg>
  );
}

export const NecklaceCount = makePractical({
  id: 'necklace-count',
  recordTitle: 'Necklaces up to rotation against the number of beads',
  conditionLabel: 'beads n (two colours)',
  conditions: [4, 6, 8, 10].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'orbits',
  predict: {
    question: 'With 6 beads there are 2⁶ = 64 colourings and 6 rotations. How many different necklaces are there?',
    options: ['Exactly 64/6 ≈ 10.7, so about 11', 'More than 64/6, because symmetric necklaces have fewer than 6 rotated copies', 'Fewer than 64/6'],
    answer: 1,
    explain: 'Orbits with symmetry are smaller than 6, so there are more orbits than 64/6. Burnside gives exactly 14.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser lists every two-colour necklace of n beads, rotates each one all the way round, and keeps one representative per orbit. Compare the count with Burnside’s formula and with the naive 2ⁿ/n.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you count necklaces that are the same up to rotation?', why: 'Same up to rotation means in the same orbit of the rotation group.', options: NECK_WAY }),
    (ctx) => {
      const o = necklaceOrbits(ctx.cond);
      return {
        id: 'orbits',
        kind: 'tune',
        title: 'Count the orbits',
        instruction: `The browser checked all ${(2 ** ctx.cond).toLocaleString('en-GB')} colourings and found ${o} different least rotations. Set the dial to the number of necklaces.`,
        why: 'Each orbit has exactly one least rotation, so counting least rotations counts orbits.',
        min: 0,
        max: 120,
        step: 1,
        start: 50,
        unit: 'necklaces',
        control: 'Necklaces',
        truth: o,
        tolerance: 0.5,
        art: (v) => <Beads n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'burnside',
      kind: 'read',
      title: 'Apply Burnside’s lemma',
      instruction: `A rotation by k steps fixes 2^gcd(k, ${ctx.cond}) colourings. Average this over k = 0, …, ${ctx.cond - 1}.`,
      why: 'Burnside’s lemma: the number of orbits is the average number of fixed points.',
      art: <div className="pk-formula">(1/{ctx.cond}) · ({Array.from({ length: ctx.cond }, (_, k) => `2^${gcd(k, ctx.cond)}`).join(' + ')}) = ?</div>,
      truth: burnside(ctx.cond),
      tolerance: 0.5,
      unit: 'necklaces',
    }),
  ],
  outcome: (ctx) => {
    const o = necklaceOrbits(ctx.cond);
    return {
      row: { orbits: o, naive: 2 ** ctx.cond / ctx.cond, burnside: num(ctx, 'burnside', burnside(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} beads there are <strong>{o}</strong> necklaces. Burnside’s formula gives {burnside(ctx.cond)}, while 2ⁿ/n = {(2 ** ctx.cond / ctx.cond).toFixed(2)} undercounts, because the symmetric necklaces have fewer than {ctx.cond} rotated copies.
        </p>
      ),
    };
  },
  columns: [
    { key: 'orbits', label: 'necklaces (brute force)', digits: 0 },
    { key: 'naive', label: '2ⁿ/n', digits: 2 },
    { key: 'burnside', label: 'your Burnside count', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'orbits', {
      xDomain: [3, 11],
      yDomain: [0, 120],
      xLabel: 'beads n',
      yLabel: 'necklaces up to rotation',
      curve: Array.from({ length: 81 }, (_, i) => 3 + i * 0.1).map((n) => [n, 2 ** n / n] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. How common are primitive roots?                                   */
/* ================================================================== */

/** Distinct prime factors of n. */
export function primeFactors(n: number): number[] {
  const f: number[] = [];
  for (let d = 2; d * d <= n; d++)
    if (n % d === 0) {
      f.push(d);
      while (n % d === 0) n /= d;
    }
  if (n > 1) f.push(n);
  return f;
}
/** a^k mod m by square-and-multiply (exact for m < 2^26). */
export function powMod(a: number, k: number, m: number): number {
  let r = 1;
  let b = a % m;
  while (k > 0) {
    if (k & 1) r = (r * b) % m;
    b = (b * b) % m;
    k = Math.floor(k / 2);
  }
  return r;
}
/** a generates U(p) exactly when a^((p−1)/q) ≠ 1 for every prime q dividing p − 1. */
export const isPrimitive = (a: number, p: number) => primeFactors(p - 1).every((q) => powMod(a, (p - 1) / q, p) !== 1);
/** Euler’s φ from the prime factors. */
export const totient = (n: number) => primeFactors(n).reduce((acc, q) => (acc / q) * (q - 1), n);
/** The exact share of primitive roots among the nonzero residues mod p. */
export const primitiveShare = (p: number) => totient(p - 1) / (p - 1);

export const SAMPLES = 2000;
/** Tests 2,000 random nonzero residues mod p; returns the share that are primitive roots and the first few tested. */
export function primitiveRun(p: number, seed: number) {
  const r = rng(seed);
  let hits = 0;
  const first: [number, boolean][] = [];
  for (let t = 0; t < SAMPLES; t++) {
    const a = 1 + Math.floor(r() * (p - 1));
    const ok = isPrimitive(a, p);
    if (ok) hits++;
    if (t < 12) first.push([a, ok]);
  }
  return { share: hits / SAMPLES, first };
}

const PRIM_WAY = [
  { text: 'Check that a^((p−1)/q) ≠ 1 for each prime q dividing p − 1', score: 1, why: 'The order of a divides p − 1; it equals p − 1 exactly when it is not a proper divisor, and every proper divisor divides some (p − 1)/q.' },
  { text: 'Compute every power a, a², …, a^(p−1) and check they are all different', score: 0.5, why: 'Correct, but it takes p − 1 multiplications per test instead of a handful.' },
];

function Residues({ first, cursor }: { first: [number, boolean][]; cursor: number }) {
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The first residues tested, marked as primitive roots or not">
      {first.map(([a, ok], i) => (
        <g key={i}>
          <rect x={14 + (i % 6) * 47} y={14 + Math.floor(i / 6) * 50} width="42" height="36" fill={ok ? WINE : BEIGE} stroke={INK} strokeWidth="0.4" />
          <text x={35 + (i % 6) * 47} y={36 + Math.floor(i / 6) * 50} fontSize="9" textAnchor="middle" fill={ok ? '#fff' : INK}>{a}</text>
        </g>
      ))}
      <text x="14" y="140" fontSize="8" fill={INK}>dark: generates every nonzero residue</text>
      <text x="290" y="140" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const PrimitiveRoots = makePractical({
  id: 'primitive-roots',
  recordTitle: 'Share of primitive roots against the prime p',
  conditionLabel: 'prime p',
  conditions: [11, 101, 1009, 10007].map((p) => ({ value: p, label: `p = ${p.toLocaleString('en-GB')}` })),
  summaryKey: 'share',
  predict: {
    question: 'U(p) is cyclic. If you pick a nonzero residue mod p at random, how likely is it to generate the whole group?',
    options: ['Almost never, for large p', 'A fixed share, φ(p − 1)/(p − 1), which depends on the factors of p − 1', 'Always'],
    answer: 1,
    explain: 'A cyclic group of order p − 1 has φ(p − 1) generators.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws 2,000 random nonzero residues mod p and tests each one: does it generate the cyclic group U(p)? Compare the share with φ(p − 1)/(p − 1).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the test', instruction: 'How will you decide whether a residue generates U(p)?', why: 'The order of a divides p − 1 by Lagrange’s theorem.', options: PRIM_WAY }),
    (ctx) => {
      const e = primitiveRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the share',
        instruction: `Of ${SAMPLES.toLocaleString('en-GB')} residues tested, ${Math.round(e.share * SAMPLES).toLocaleString('en-GB')} were primitive roots. Set the dial to the share.`,
        why: 'The share is the count divided by the number tested.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.5,
        unit: '',
        control: 'Share of primitive roots',
        truth: e.share,
        tolerance: 0.001,
        art: (v) => <Residues first={e.first} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'exact',
      kind: 'read',
      title: 'Compute the exact share',
      instruction: `p − 1 = ${(ctx.cond - 1).toLocaleString('en-GB')} has prime factors ${primeFactors(ctx.cond - 1).join(', ')}, so φ(p − 1) = ${totient(ctx.cond - 1).toLocaleString('en-GB')}. Compute φ(p − 1)/(p − 1) (three decimals).`,
      why: 'A cyclic group of order n has exactly φ(n) generators.',
      art: <div className="pk-formula">{totient(ctx.cond - 1)} / {ctx.cond - 1} = ?</div>,
      truth: primitiveShare(ctx.cond),
      tolerance: 0.002,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const e = primitiveRun(ctx.cond, ctx.seed);
    return {
      row: { share: e.share, exact: primitiveShare(ctx.cond), yours: num(ctx, 'exact', primitiveShare(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          Mod {ctx.cond.toLocaleString('en-GB')}, <strong>{(e.share * 100).toFixed(1)}%</strong> of the sampled residues were primitive roots. The exact share is φ({ctx.cond - 1})/{ctx.cond - 1} = {primitiveShare(ctx.cond).toFixed(3)}. It depends on the prime factors of p − 1, not on the size of p.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share sampled', digits: 3 },
    { key: 'exact', label: 'φ(p − 1)/(p − 1)', digits: 3 },
    { key: 'yours', label: 'your exact share', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0.8, 4.2],
      yDomain: [0, 0.6],
      xLabel: 'log₁₀ p',
      yLabel: 'share of residues that are primitive roots',
      x: (p) => Math.log10(p),
    }),
});

/* ================================================================== */
/* 3. How often do two random elements commute?                         */
/* ================================================================== */

type Perm = number[];
const compose = (s: Perm, t: Perm): Perm => t.map((x) => s[x]);
const same = (s: Perm, t: Perm) => s.every((x, i) => x === t[i]);

function allPerms(n: number): Perm[] {
  if (n === 0) return [[]];
  return allPerms(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}
/** The 8 symmetries of a square as permutations of its corners 0–3. */
const DIHEDRAL4: Perm[] = [0, 1, 2, 3].flatMap((k) => [[0, 1, 2, 3].map((i) => (i + k) % 4), [0, 1, 2, 3].map((i) => (k - i + 4) % 4)]);

/** Groups by condition value: 1 = S₃, 2 = D₄, 3 = S₄, 4 = S₅. */
export const GROUPS: Record<number, { name: string; elements: Perm[] }> = {
  1: { name: 'S₃', elements: allPerms(3) },
  2: { name: 'D₄', elements: DIHEDRAL4 },
  3: { name: 'S₄', elements: allPerms(4) },
  4: { name: 'S₅', elements: allPerms(5) },
};
/** Number of conjugacy classes, by conjugating every element by every element. */
export function classCount(els: Perm[]): number {
  const key = (p: Perm) => p.join(',');
  const seen = new Set<string>();
  let classes = 0;
  for (const a of els) {
    if (seen.has(key(a))) continue;
    classes++;
    for (const g of els) {
      const gi = g.map((_, i) => g.indexOf(i));
      seen.add(key(compose(compose(g, a), gi)));
    }
  }
  return classes;
}
/** Exact probability that two random elements commute: k(G)/|G|. */
export const commuteExact = (c: number) => classCount(GROUPS[c].elements) / GROUPS[c].elements.length;

export const PAIRS = 2000;
/** Samples 2,000 random pairs (g, h) and returns the share with gh = hg. */
export function commuteRun(c: number, seed: number) {
  const els = GROUPS[c].elements;
  const r = rng(seed);
  let hits = 0;
  for (let t = 0; t < PAIRS; t++) {
    const g = els[Math.floor(r() * els.length)];
    const h = els[Math.floor(r() * els.length)];
    if (same(compose(g, h), compose(h, g))) hits++;
  }
  return { share: hits / PAIRS };
}

const COMM_WAY = [
  { text: 'Compute gh and hg as permutations and compare them symbol by symbol', score: 1, why: 'Two permutations are equal exactly when they send every symbol to the same place.' },
  { text: 'Compare only the orders of gh and hg', score: 0.3, why: 'gh and hg are always conjugate, so they have the same order even when they differ.' },
];

function Table({ c, cursor }: { c: number; cursor: number }) {
  const els = GROUPS[c].elements.slice(0, 24);
  const n = els.length;
  const cell = Math.min(10, 220 / n);
  return (
    <svg viewBox="0 0 300 260" width="100%" style={{ maxWidth: 400 }} aria-label="Which pairs of elements commute, as a grid">
      {els.map((g, i) =>
        els.map((h, j) => (
          <rect key={`${i}-${j}`} x={40 + j * cell} y={10 + i * cell} width={cell} height={cell} fill={same(compose(g, h), compose(h, g)) ? WINE : BEIGE} stroke={INK} strokeWidth="0.15" />
        )),
      )}
      <text x="40" y={24 + n * cell} fontSize="8" fill={INK}>{`dark cell: g and h commute${GROUPS[c].elements.length > 24 ? ' (first 24 elements shown)' : ''}`}</text>
      <text x="290" y="255" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const CommutingPairs = makePractical({
  id: 'commuting-pairs',
  recordTitle: 'Share of commuting pairs against the exact probability k(G)/|G|',
  conditionLabel: 'group',
  conditions: [1, 2, 3, 4].map((c) => ({ value: c, label: `${GROUPS[c].name} (order ${GROUPS[c].elements.length})` })),
  summaryKey: 'share',
  predict: {
    question: 'Pick two elements of a non-abelian group at random. How often do they commute as the group gets bigger and less abelian (S₃, D₄, S₄, S₅)?',
    options: ['Always, since every element commutes with itself', 'Less and less often: the probability is (number of conjugacy classes)/|G|', 'Exactly half the time'],
    answer: 1,
    explain: 'Counting commuting pairs class by class gives k(G)/|G|, which is at most 5/8 for a non-abelian group.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws 2,000 random pairs (g, h) from the group, computes gh and hg as permutations, and records how often they agree. Compare with the exact probability: the number of conjugacy classes divided by the order.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the test', instruction: 'How will you decide whether g and h commute?', why: 'Commuting means gh = hg as permutations.', options: COMM_WAY }),
    (ctx) => {
      const e = commuteRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Measure the share',
        instruction: `Of ${PAIRS.toLocaleString('en-GB')} pairs in ${GROUPS[ctx.cond].name}, ${Math.round(e.share * PAIRS).toLocaleString('en-GB')} commuted. Set the dial to the share.`,
        why: 'The share is the count divided by the number of pairs.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.5,
        unit: '',
        control: 'Share of commuting pairs',
        truth: e.share,
        tolerance: 0.001,
        art: (v) => <Table c={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const k = classCount(GROUPS[ctx.cond].elements);
      const n = GROUPS[ctx.cond].elements.length;
      return {
        id: 'exact',
        kind: 'read',
        title: 'Compute the exact probability',
        instruction: `${GROUPS[ctx.cond].name} has ${k} conjugacy classes and ${n} elements. Compute k/|G| (three decimals).`,
        why: 'The centraliser of g has |G|/|class of g| elements, so summing over g counts |G| · k commuting pairs out of |G|².',
        art: <div className="pk-formula">{k} / {n} = ?</div>,
        truth: k / n,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = commuteRun(ctx.cond, ctx.seed);
    const exact = commuteExact(ctx.cond);
    return {
      row: { share: e.share, exact, yours: num(ctx, 'exact', exact) },
      headline: (
        <p style={{ margin: 0 }}>
          In {GROUPS[ctx.cond].name}, <strong>{(e.share * 100).toFixed(1)}%</strong> of the sampled pairs commuted. The exact probability is k/|G| = {exact.toFixed(3)}. Bigger symmetric groups are further from abelian.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'share sampled', digits: 3 },
    { key: 'exact', label: 'k(G)/|G|', digits: 3 },
    { key: 'yours', label: 'your k/|G|', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 0.7],
      yDomain: [0, 0.7],
      xLabel: 'exact probability k(G)/|G|',
      yLabel: 'share of sampled pairs that commute',
      x: (c) => commuteExact(c),
      curve: [
        [0, 0],
        [0.7, 0.7],
      ],
    }),
});
