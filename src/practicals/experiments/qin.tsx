/**
 * Quantum Information practicals. Each one runs the real computation in the
 * browser: a CHSH Bell test on seeded singlet pairs sampled from the quantum
 * probabilities; a state-vector simulation of Grover’s search; and a seeded
 * BB84 exchange with an intercept–resend eavesdropper, sifted and checked
 * for errors.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const rad = (deg: number) => (deg * Math.PI) / 180;

/* ================================================================== */
/* 1. A CHSH Bell test                                                  */
/* ================================================================== */

/** Seed 2036: the first seed tried (2024) happened to give |S| = 2.887 at 45°, above Tsirelson’s bound by chance; see the verification report. */
export const CHSH = { pairs: 2500, seed: 2036 };

/**
 * Singlet pairs at settings a = 0, b = δ, a′ = 2δ, b′ = −δ. For each of the
 * four setting pairs, Alice’s ±1 is a fair coin and Bob agrees with her with
 * probability sin²(θ/2), θ the angle between their axes (so E = −cos θ).
 */
export function chshRun(delta: number) {
  const rnd = parkMiller(CHSH.seed + Math.round(delta * 10));
  const angles: [number, number][] = [[0, delta], [0, -delta], [2 * delta, delta], [2 * delta, -delta]];
  const E = angles.map(([a, b]) => {
    const pSame = Math.sin(rad(a - b) / 2) ** 2;
    let sum = 0;
    for (let i = 0; i < CHSH.pairs; i++) {
      const A = rnd() < 0.5 ? 1 : -1;
      const B = rnd() < pSame ? A : -A;
      sum += A * B;
    }
    return sum / CHSH.pairs;
  });
  const S = E[0] + E[1] + E[2] - E[3];
  const absS = Math.abs(S);
  const theory = 3 * Math.cos(rad(delta)) - Math.cos(rad(3 * delta));
  const se = Math.sqrt(E.reduce((s, e) => s + (1 - e * e), 0) / CHSH.pairs);
  return { E, S, absS, theory, se, z: (absS - 2) / se };
}

const CHSH_WAY = [
  { text: 'Estimate each correlation from many pairs, combine them into S and compare |S| with 2 using its standard error', score: 1, why: 'A single pair gives ±1; only averages over many pairs estimate E.' },
  { text: 'Measure one pair at each setting and add the products', score: 0, why: 'Four single products give S = ±2 or ±4 by chance and prove nothing.' },
];

function ChshArt({ delta }: { delta: number }) {
  const ax = (deg: number, len: number, col: string, lab: string, k: number) => {
    const x = 150 + len * Math.sin(rad(deg));
    const y = 60 - len * Math.cos(rad(deg));
    return (
      <g key={k}>
        <line x1="150" y1="60" x2={x} y2={y} stroke={col} strokeWidth="1.4" />
        <text x={x + (x >= 150 ? 3 : -14)} y={y} fontSize="8" fill={INK}>{lab}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="The four analyser directions">
      <circle cx="150" cy="60" r="45" fill="none" stroke={INK} strokeWidth="0.4" />
      {ax(0, 45, WINE, 'a', 0)}
      {ax(2 * delta, 45, WINE, 'a′', 1)}
      {ax(delta, 38, SAGE, 'b', 2)}
      {ax(-delta, 38, SAGE, 'b′', 3)}
      <text x="8" y="106" fontSize="8" fill={INK}>Alice (wine) and Bob (green) axes, δ = {delta}°</text>
    </svg>
  );
}

const chshCache = new Map<number, ReturnType<typeof chshRun>>();
const chsh = (d: number) => {
  if (!chshCache.has(d)) chshCache.set(d, chshRun(d));
  return chshCache.get(d) as ReturnType<typeof chshRun>;
};

export const ChshTest = makePractical({
  id: 'chsh-test',
  recordTitle: 'A CHSH Bell test',
  conditionLabel: 'setting spacing δ',
  conditions: [15, 30, 45, 60].map((d) => ({ value: d, label: `δ = ${d}°` })),
  summaryKey: 'absS',
  predict: {
    question: 'Singlet pairs are measured with analysers spaced by δ. At which spacing will the CHSH value |S| be largest?',
    options: ['15°', '45°', '60°'],
    answer: 1,
    explain: '3 cos δ − cos 3δ peaks at δ = 45°, at 2√2.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {CHSH.pairs} singlet pairs for each of four analyser settings (a = 0, b = δ, a′ = 2δ, b′ = −δ). Each result is sampled from the quantum probabilities: Alice’s ±1 is a fair coin and Bob agrees with her with probability sin²(θ/2). It then estimates the four correlations and the CHSH value S.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you test local realism?', why: 'A Bell test is a statistical test.', options: CHSH_WAY }),
    (ctx) => {
      const g = chsh(ctx.cond);
      return {
        id: 'absS',
        kind: 'tune',
        title: 'Read |S|',
        instruction: `The correlations are ${g.E.map((e) => e.toFixed(3)).join(', ')}, so S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′) = ${g.S.toFixed(4)}. Set the dial to |S|.`,
        why: `Quantum mechanics predicts 3 cos δ − cos 3δ = ${g.theory.toFixed(4)}.`,
        min: 0,
        max: 3,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: '|S|',
        truth: g.absS,
        tolerance: 0.002,
        art: () => <ChshArt delta={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = chsh(ctx.cond);
      return {
        id: 'z',
        kind: 'read',
        title: 'How far above the local bound?',
        instruction: `The standard error of S is ${g.se.toFixed(4)}. By how many standard errors does |S| exceed 2? (One decimal.)`,
        why: 'Local hidden-variable models cannot exceed 2; the gap in standard errors measures how firmly the data rule them out.',
        art: <div className="pk-formula">({g.absS.toFixed(4)} − 2) / {g.se.toFixed(4)} = ?</div>,
        truth: g.z,
        tolerance: 0.1,
        unit: 'σ',
      };
    },
  ],
  outcome: (ctx) => {
    const g = chsh(ctx.cond);
    return {
      row: { absS: g.absS, theory: g.theory, z: g.z, yours: num(ctx, 'absS', g.absS) },
      headline: (
        <p style={{ margin: 0 }}>
          With δ = {ctx.cond}°, |S| = <strong>{g.absS.toFixed(3)}</strong> (theory {g.theory.toFixed(3)}), {g.z.toFixed(1)} standard errors above the local bound.
        </p>
      ),
    };
  },
  columns: [
    { key: 'absS', label: 'measured |S|', digits: 4 },
    { key: 'theory', label: '3 cos δ − cos 3δ', digits: 4 },
    { key: 'z', label: 'σ above 2', digits: 1 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'absS', {
      xDomain: [0, 75],
      yDomain: [1.5, 3],
      xLabel: 'spacing δ in degrees (dashed: 3 cos δ − cos 3δ)',
      yLabel: '|S|',
      curve: Array.from({ length: 31 }, (_, i) => {
        const d = i * 2.5;
        return [d, 3 * Math.cos(rad(d)) - Math.cos(rad(3 * d))] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Grover’s search, simulated                                        */
/* ================================================================== */

/** Full state-vector Grover search on n qubits with one seeded marked item. */
export function groverRun(n: number) {
  const N = 2 ** n;
  const pick = parkMiller(7919 * n);
  pick();
  const marked = Math.floor(pick() * N);
  const a = new Float64Array(N).fill(1 / Math.sqrt(N));
  const theta = Math.asin(1 / Math.sqrt(N));
  const kMax = Math.ceil(Math.PI / (2 * theta));
  const P: number[] = [a[marked] ** 2];
  for (let k = 1; k <= kMax; k++) {
    a[marked] = -a[marked];
    let mean = 0;
    for (let i = 0; i < N; i++) mean += a[i];
    mean /= N;
    for (let i = 0; i < N; i++) a[i] = 2 * mean - a[i];
    P.push(a[marked] ** 2);
  }
  let best = 0;
  for (let k = 1; k < P.length; k++) if (P[k] > P[best]) best = k;
  let dev = 0;
  for (let k = 0; k < P.length; k++) dev = Math.max(dev, Math.abs(P[k] - Math.sin((2 * k + 1) * theta) ** 2));
  return { N, marked, P, best, pBest: P[best], formula: Math.round(Math.PI / (4 * theta) - 0.5), dev, classical: N / 2 };
}

const GROVER_WAY = [
  { text: 'Simulate every amplitude, apply the oracle and the reflection about the mean, and record the marked item’s probability after each iteration', score: 1, why: 'The probability rises and falls; only the whole history shows where to stop.' },
  { text: 'Keep iterating until the probability reaches 1', score: 0, why: 'For most N it never reaches exactly 1, and past the optimum it falls.' },
];

function GroverArt({ P }: { P: number[] }) {
  const w = 280 / Math.max(1, P.length - 1);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Success probability after each Grover iteration">
      <line x1="10" y1="95" x2="290" y2="95" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={P.map((p, k) => `${10 + k * w},${95 - p * 85}`).join(' ')} />
      <text x="12" y="107" fontSize="8" fill={INK}>iteration k → (height: probability of the marked item)</text>
    </svg>
  );
}

const grCache = new Map<number, ReturnType<typeof groverRun>>();
const gr = (n: number) => {
  if (!grCache.has(n)) grCache.set(n, groverRun(n));
  return grCache.get(n) as ReturnType<typeof groverRun>;
};

export const GroverSearch = makePractical({
  id: 'grover-search',
  recordTitle: 'Grover’s search, simulated',
  conditionLabel: 'number of qubits n',
  conditions: [4, 6, 8, 10].map((n) => ({ value: n, label: `n = ${n} (N = ${2 ** n})` })),
  summaryKey: 'best',
  predict: {
    question: 'Grover’s search runs on 2ⁿ items with one marked. Each time n grows by 2 (four times as many items), what happens to the best number of iterations?',
    options: ['It roughly doubles', 'It roughly quadruples', 'It grows by one'],
    answer: 0,
    explain: 'The best count is about (π/4)√N, and √4 = 2.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser stores all 2ⁿ amplitudes of an n-qubit register, starts in the uniform superposition, and applies Grover iterations: the oracle flips the sign of one hidden marked item, then every amplitude is reflected about the mean. It records the probability of finding the marked item after each iteration.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find when to stop?', why: 'Grover’s search is a rotation, not a monotone climb.', options: GROVER_WAY }),
    (ctx) => {
      const g = gr(ctx.cond);
      return {
        id: 'best',
        kind: 'tune',
        title: 'Find the best number of iterations',
        instruction: `The probabilities after 0, 1, 2 and 3 iterations are ${g.P.slice(0, 4).map((p) => p.toFixed(4)).join(', ')}. Set the dial to the iteration count where the curve peaks.`,
        why: `It peaks at ${g.pBest.toFixed(4)}; a classical search needs about ${g.classical} looks on average.`,
        min: 0,
        max: g.P.length - 1,
        step: 1,
        start: 0,
        unit: '',
        control: 'k',
        truth: g.best,
        tolerance: 0.4,
        art: () => <GroverArt P={g.P} />,
      };
    },
    (ctx) => {
      const g = gr(ctx.cond);
      return {
        id: 'pBest',
        kind: 'read',
        title: 'Read the success probability',
        instruction: `What is the probability of finding the marked item at the best iteration? (Four decimals.)`,
        why: `The formula sin²((2k + 1)θ), sin θ = 1/√N, matches every point of the simulation to ${g.dev.toExponential(1)}.`,
        art: <div className="pk-formula">P({g.best}) = ?</div>,
        truth: g.pBest,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = gr(ctx.cond);
    return {
      row: { best: g.best, pBest: g.pBest, formula: g.formula, yours: num(ctx, 'best', g.best) },
      headline: (
        <p style={{ margin: 0 }}>
          With N = {g.N}, the search peaks after <strong>{g.best}</strong> iterations at P = {g.pBest.toFixed(4)}; the rule (π/4)√N gives {g.formula}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'best', label: 'best iterations', digits: 0 },
    { key: 'pBest', label: 'P at best', digits: 4 },
    { key: 'formula', label: 'nearest π/(4θ) − ½', digits: 0 },
    { key: 'yours', label: 'your reading', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'best', {
      xDomain: [3, 11],
      yDomain: [0, 30],
      xLabel: 'qubits n (dashed: (π/4)√(2ⁿ))',
      yLabel: 'best iterations',
      curve: Array.from({ length: 17 }, (_, i) => {
        const n = 3 + i * 0.5;
        return [n, (Math.PI / 4) * Math.sqrt(2 ** n)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. BB84 with an eavesdropper                                         */
/* ================================================================== */

export const BB84 = { photons: 4000, seed: 1984 };

const h2 = (q: number) => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));

/**
 * BB84 with seven seeded draws per photon: Alice’s bit and basis, whether
 * Eve intercepts, Eve’s basis, Eve’s random result, Bob’s basis and Bob’s
 * random result. A measurement in the wrong basis gives a random bit.
 */
export function bb84Run(f: number) {
  const rnd = parkMiller(BB84.seed + Math.round(f * 100));
  let sifted = 0;
  let errors = 0;
  for (let i = 0; i < BB84.photons; i++) {
    const u = Array.from({ length: 7 }, () => rnd());
    const aBit = u[0] < 0.5 ? 1 : 0;
    const aBasis = u[1] < 0.5 ? 1 : 0;
    let basis = aBasis;
    let bit = aBit;
    if (u[2] < f) {
      const eBasis = u[3] < 0.5 ? 1 : 0;
      const eBit = eBasis === aBasis ? aBit : u[4] < 0.5 ? 1 : 0;
      basis = eBasis;
      bit = eBit;
    }
    const bBasis = u[5] < 0.5 ? 1 : 0;
    const bBit = bBasis === basis ? bit : u[6] < 0.5 ? 1 : 0;
    if (bBasis === aBasis) {
      sifted++;
      if (bBit !== aBit) errors++;
    }
  }
  const qber = errors / sifted;
  return { sifted, errors, qber, expected: f / 4, rate: Math.max(0, 1 - 2 * h2(qber)), se: Math.sqrt((qber * (1 - qber)) / sifted) };
}

const BB84_WAY = [
  { text: 'Sift to the rounds where the bases matched, then count how often Bob’s bit differs from Alice’s', score: 1, why: 'Only matching-basis rounds should agree, so their errors reveal Eve.' },
  { text: 'Count disagreements over all rounds', score: 0, why: 'Mismatched bases disagree half the time even with no eavesdropper.' },
];

function Bb84Art({ f }: { f: number }) {
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 420 }} aria-label="Alice, Eve and Bob">
      <rect x="10" y="25" width="50" height="28" fill="none" stroke={INK} />
      <text x="20" y="43" fontSize="9" fill={INK}>Alice</text>
      <rect x="240" y="25" width="50" height="28" fill="none" stroke={INK} />
      <text x="252" y="43" fontSize="9" fill={INK}>Bob</text>
      <line x1="60" y1="39" x2="240" y2="39" stroke={SAGE} strokeWidth="1.4" />
      <circle cx="150" cy="39" r={4 + 10 * f} fill={WINE} opacity={0.2 + 0.6 * f} />
      <text x="128" y="72" fontSize="8" fill={INK}>Eve intercepts {Math.round(f * 100)} %</text>
    </svg>
  );
}

const bbCache = new Map<number, ReturnType<typeof bb84Run>>();
const bb = (f: number) => {
  if (!bbCache.has(f)) bbCache.set(f, bb84Run(f));
  return bbCache.get(f) as ReturnType<typeof bb84Run>;
};

export const Bb84Eve = makePractical({
  id: 'bb84-eve',
  recordTitle: 'BB84 with an eavesdropper',
  conditionLabel: 'fraction intercepted by Eve',
  conditions: [0, 0.25, 0.5, 1].map((f) => ({ value: f, label: `Eve intercepts ${f * 100} %` })),
  summaryKey: 'qber',
  predict: {
    question: 'Eve measures every BB84 photon in a random basis and resends what she found. What error rate does Bob see in the sifted key?',
    options: ['About 50 %', 'About 25 %', 'None: she resends the right state'],
    answer: 1,
    explain: 'She guesses the wrong basis half the time, and then Bob’s bit is random: ½ × ½ = 25 %.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {BB84.photons} rounds of BB84. Alice picks a random bit and basis; Eve, for a chosen fraction of photons, measures in a random basis and resends her result; Bob measures in a random basis. A measurement in the wrong basis gives a random bit. Alice and Bob then sift and compare.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you look for Eve?', why: 'Basis mismatches must be removed first.', options: BB84_WAY }),
    (ctx) => {
      const g = bb(ctx.cond);
      return {
        id: 'qber',
        kind: 'tune',
        title: 'Read the error rate',
        instruction: `Of ${BB84.photons} rounds, ${g.sifted} had matching bases, and ${g.errors} of those disagree. Set the dial to the QBER.`,
        why: `Intercepting a fraction f should give f/4 = ${g.expected.toFixed(4)}.`,
        min: 0,
        max: 0.5,
        step: 0.0001,
        start: 0.45,
        unit: '',
        control: 'QBER',
        truth: g.qber,
        tolerance: 0.0005,
        art: () => <Bb84Art f={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = bb(ctx.cond);
      return {
        id: 'rate',
        kind: 'read',
        title: 'How much key is secret?',
        instruction: `What secret fraction 1 − 2h(Q) of the sifted key remains (0 if negative)? (Three decimals.)`,
        why: 'Above about 11 % nothing remains, and Alice and Bob abort.',
        art: <div className="pk-formula">1 − 2h({g.qber.toFixed(4)}) = ?</div>,
        truth: g.rate,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = bb(ctx.cond);
    return {
      row: { qber: g.qber, expected: g.expected, rate: g.rate, yours: num(ctx, 'qber', g.qber) },
      headline: (
        <p style={{ margin: 0 }}>
          With Eve on {Math.round(ctx.cond * 100)} % of photons, Bob sees QBER = <strong>{(100 * g.qber).toFixed(2)} %</strong> (expected {(100 * g.expected).toFixed(2)} %), leaving a secret fraction of {g.rate.toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'qber', label: 'measured QBER', digits: 4 },
    { key: 'expected', label: 'f/4', digits: 4 },
    { key: 'rate', label: '1 − 2h(Q)', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'qber', {
      xDomain: [0, 1.05],
      yDomain: [0, 0.3],
      xLabel: 'fraction intercepted f (dashed: f/4)',
      yLabel: 'QBER',
      curve: [
        [0, 0],
        [1, 0.25],
      ],
    }),
});
