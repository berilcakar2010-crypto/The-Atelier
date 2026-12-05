/**
 * Molecular Biology practicals. Each one runs the real computation in the
 * browser: seeded stochastic PCR of a dilution series, read as a qPCR
 * standard curve; a seeded Gillespie simulation of a bursting (telegraph)
 * promoter in many cells; and seeded shotgun reads laid on a genome to
 * measure coverage gaps.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws from a uniform generator (Box–Muller, one value per call). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. qPCR standard curve                                               */
/* ================================================================== */

export const QP = { starts: [1e6, 1e5, 1e4, 1e3, 1e2], reps: 3, threshold: 1e10, cycles: 50, exact: 10000, seed: 1993 };

/**
 * Each of 15 reactions (five tenfold dilutions in triplicate) is amplified
 * cycle by cycle. While fewer than 10 000 molecules are present each one is
 * copied with probability E (a seeded Bernoulli draw per molecule); above
 * that the number of copies is drawn from the normal approximation
 * N(NE, NE(1 − E)). C_t is the cycle at which N first reaches 10¹⁰,
 * interpolated on a log scale. A least-squares line of C_t against
 * log₁₀ N₀ gives the slope s and the efficiency 10^(−1/s) − 1.
 */
export function qpcrRun(E: number) {
  const rnd = parkMiller(QP.seed + Math.round(E * 100));
  const z = gauss(rnd);
  const xs: number[] = [];
  const cts: number[] = [];
  for (const n0 of QP.starts) {
    for (let rep = 0; rep < QP.reps; rep++) {
      let n = n0;
      let ct = NaN;
      for (let c = 1; c <= QP.cycles; c++) {
        let copies: number;
        if (n < QP.exact) {
          copies = 0;
          for (let i = 0; i < n; i++) if (rnd() < E) copies += 1;
        } else {
          copies = Math.max(0, Math.round(n * E + Math.sqrt(n * E * (1 - E)) * z()));
        }
        const next = n + copies;
        if (next >= QP.threshold) {
          ct = c - 1 + Math.log(QP.threshold / n) / Math.log(next / n);
          break;
        }
        n = next;
      }
      xs.push(Math.log10(n0));
      cts.push(ct);
    }
  }
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = cts.reduce((a, b) => a + b, 0) / cts.length;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (cts[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const slope = sxy / sxx;
  const Efit = 10 ** (-1 / slope) - 1;
  return { slope, Efit: Efit * 100, cts, shift: Math.log(10) / Math.log(1 + E) };
}

const QP_WAY = [
  { text: 'Run a tenfold dilution series and fit C_t against log₁₀ of the starting amount', score: 1, why: 'The slope of the standard curve gives the efficiency.' },
  { text: 'Measure one sample’s C_t', score: 0, why: 'One C_t depends on the starting amount, which you would need to know.' },
];

function QpArt({ E }: { E: number }) {
  const curves = [1e6, 1e4, 1e2].map((n0, j) => {
    const pts: string[] = [];
    for (let c = 0; c <= 40; c++) {
      const n = Math.min(n0 * (1 + E) ** c, 3e10);
      const y = 95 - (Math.log10(n) - 2) * 9.5;
      pts.push(`${c === 0 ? 'M' : 'L'}${(20 + c * 6.5).toFixed(1)} ${y.toFixed(1)}`);
    }
    return <path key={j} d={pts.join(' ')} fill="none" stroke={j % 2 ? SAGE : WINE} strokeWidth="1.2" />;
  });
  const ty = 95 - 8 * 9.5;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Amplification curves for three dilutions">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <line x1="20" y1={ty} x2="285" y2={ty} stroke={INK} strokeDasharray="3 3" />
      {curves}
      <text x="8" y="106" fontSize="8" fill={INK}>log copies per cycle, 10⁶, 10⁴, 10² starts (dashed: threshold)</text>
    </svg>
  );
}

const qCache = new Map<number, ReturnType<typeof qpcrRun>>();
const qr = (x: number) => {
  if (!qCache.has(x)) qCache.set(x, qpcrRun(x));
  return qCache.get(x) as ReturnType<typeof qpcrRun>;
};

export const QpcrCurve = makePractical({
  id: 'qpcr-standard-curve',
  recordTitle: 'qPCR standard curve',
  conditionLabel: 'true efficiency',
  conditions: [0.8, 0.9, 0.95, 1].map((x) => ({ value: x, label: `E = ${Math.round(x * 100)} %` })),
  summaryKey: 'Efit',
  predict: {
    question: 'At 100 % efficiency, how many cycles earlier does a sample with ten times more template cross the threshold?',
    options: ['About 3.3 cycles', 'About 10 cycles', 'About 1 cycle'],
    answer: 0,
    explain: 'Each cycle doubles the DNA, and 2^3.32 ≈ 10.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser amplifies {QP.starts.length} tenfold dilutions in triplicate, copying each molecule at random with probability E per cycle (seeded), and reads C_t at {QP.threshold.toExponential(0)} copies.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the amplification efficiency?', why: 'C_t moves by a fixed number of cycles per tenfold dilution.', options: QP_WAY }),
    (ctx) => {
      const g = qr(ctx.cond);
      return {
        id: 'Efit',
        kind: 'tune',
        title: 'Fit the standard curve',
        instruction: `The standard curve has slope ${g.slope.toFixed(4)} cycles per decade, giving E = ${g.Efit.toFixed(2)} %. Set the dial to the fitted efficiency.`,
        why: 'E = 10^(−1/slope) − 1.',
        min: 50,
        max: 110,
        step: 0.01,
        start: 80,
        unit: '%',
        control: 'E',
        truth: g.Efit,
        tolerance: 0.05,
        art: () => <QpArt E={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = qr(ctx.cond);
      return {
        id: 'shift',
        kind: 'read',
        title: 'Predict the shift',
        instruction: `At the true efficiency of ${Math.round(ctx.cond * 100)} %, how many cycles should C_t move per tenfold dilution? (Three decimals.)`,
        why: 'ΔC_t = log 10/log(1 + E).',
        art: <div className="pk-formula">log 10 / log(1 + {ctx.cond}) = ?</div>,
        truth: g.shift,
        tolerance: 0.002,
        unit: 'cycles',
      };
    },
  ],
  outcome: (ctx) => {
    const g = qr(ctx.cond);
    return {
      row: { Efit: g.Efit, slope: g.slope, shift: g.shift, yours: num(ctx, 'shift', g.shift) },
      headline: (
        <p style={{ margin: 0 }}>
          The standard curve gives <strong>E = {g.Efit.toFixed(1)} %</strong> (true {Math.round(ctx.cond * 100)} %), with slope {g.slope.toFixed(3)} against {(-g.shift).toFixed(3)} expected.
        </p>
      ),
    };
  },
  columns: [
    { key: 'Efit', label: 'fitted E (%)', digits: 2 },
    { key: 'slope', label: 'slope (cycles/decade)', digits: 3 },
    { key: 'shift', label: 'expected ΔC_t', digits: 3 },
    { key: 'yours', label: 'your ΔC_t', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'Efit', {
      xDomain: [0.75, 1.05],
      yDomain: [70, 110],
      xLabel: 'true efficiency (dashed: perfect fit)',
      yLabel: 'fitted E (%)',
      curve: [[0.75, 75], [1.05, 105]],
    }),
});

/* ================================================================== */
/* 2. Transcriptional bursting                                          */
/* ================================================================== */

export const TB = { cells: 300, time: 150, koff: 0.9, k: 20, gamma: 0.1, seed: 2008 };

/**
 * Each of 300 cells starts with the promoter OFF and no mRNA, and is
 * simulated exactly (Gillespie's direct method, seeded) for 150 minutes:
 * the promoter switches on at k_on and off at k_off, makes mRNA at k while
 * ON, and each mRNA decays at γ. The mRNA counts at the end give the mean
 * and the Fano factor, compared with the telegraph model.
 */
export function burstRun(kon: number) {
  const rnd = parkMiller(TB.seed + Math.round(kon * 100));
  const ms: number[] = [];
  for (let c = 0; c < TB.cells; c++) {
    let t = 0;
    let on = 0;
    let m = 0;
    for (;;) {
      const a1 = on ? TB.koff : kon;
      const a2 = on ? TB.k : 0;
      const a3 = TB.gamma * m;
      const a0 = a1 + a2 + a3;
      t += -Math.log(Math.max(rnd(), 1e-12)) / a0;
      if (t > TB.time) break;
      const u = rnd() * a0;
      if (u < a1) on = 1 - on;
      else if (u < a1 + a2) m += 1;
      else m -= 1;
    }
    ms.push(m);
  }
  const mean = ms.reduce((a, b) => a + b, 0) / ms.length;
  const v = ms.reduce((a, b) => a + (b - mean) ** 2, 0) / (ms.length - 1);
  const s = kon + TB.koff;
  return {
    mean,
    fano: v / mean,
    meanTheory: (kon / s) * (TB.k / TB.gamma),
    fanoTheory: 1 + (TB.k * TB.koff) / (s * (s + TB.gamma)),
  };
}

const TB_WAY = [
  { text: 'Count mRNA in many identical cells and compare the variance with the mean', score: 1, why: 'Bursting shows up as cell-to-cell spread larger than a Poisson process gives.' },
  { text: 'Measure the average mRNA in a pooled sample', score: 0, why: 'Pooling hides the differences between cells.' },
];

function TbArt({ kon }: { kon: number }) {
  const rnd = parkMiller(7 + Math.round(kon * 100));
  let t = 0;
  let on = 0;
  let m = 0;
  const pts = ['M20 95'];
  while (t < 60) {
    const a1 = on ? TB.koff : kon;
    const a2 = on ? TB.k : 0;
    const a3 = TB.gamma * m;
    const a0 = a1 + a2 + a3;
    t += -Math.log(Math.max(rnd(), 1e-12)) / a0;
    const u = rnd() * a0;
    if (u < a1) on = 1 - on;
    else if (u < a1 + a2) m += 1;
    else m -= 1;
    pts.push(`L${(20 + Math.min(t, 60) * 4.4).toFixed(1)} ${(95 - Math.min(m, 85)).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="mRNA count in one cell over time">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <path d={pts.join(' ')} fill="none" stroke={kon > 0.2 ? SAGE : WINE} strokeWidth="1" />
      <text x="8" y="106" fontSize="8" fill={INK}>mRNA in one cell over 60 min for k_on = {kon} per min</text>
    </svg>
  );
}

const bCache = new Map<number, ReturnType<typeof burstRun>>();
const br = (x: number) => {
  if (!bCache.has(x)) bCache.set(x, burstRun(x));
  return bCache.get(x) as ReturnType<typeof burstRun>;
};

export const TelegraphBursting = makePractical({
  id: 'telegraph-bursting',
  recordTitle: 'Transcriptional bursting',
  conditionLabel: 'k_on (per min)',
  conditions: [0.05, 0.1, 0.3, 1].map((x) => ({ value: x, label: `k_on = ${x} per min` })),
  summaryKey: 'fano',
  predict: {
    question: 'As the promoter switches on more often (higher k_on, same burst size), what happens to the Fano factor?',
    options: ['It falls', 'It rises', 'It stays at 1'],
    answer: 0,
    explain: 'More frequent bursts average out: over these settings the model’s Fano factor falls from about 19 to about 6.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser simulates {TB.cells} cells exactly for {TB.time} minutes, with k_off = {TB.koff}, k = {TB.k} and γ = {TB.gamma} per minute, and counts their mRNA at the end.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you detect bursting?', why: 'Bursts make identical cells differ.', options: TB_WAY }),
    (ctx) => {
      const g = br(ctx.cond);
      return {
        id: 'fano',
        kind: 'tune',
        title: 'Measure the spread',
        instruction: `The cells have mean ${g.mean.toFixed(2)} mRNAs and a Fano factor (variance ÷ mean) of ${g.fano.toFixed(3)}. Set the dial to the Fano factor.`,
        why: 'A steady promoter would give a Fano factor of 1.',
        min: 0,
        max: 30,
        step: 0.001,
        start: 1,
        unit: '',
        control: 'Fano',
        truth: g.fano,
        tolerance: 0.005,
        art: () => <TbArt kon={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = br(ctx.cond);
      return {
        id: 'meanTheory',
        kind: 'read',
        title: 'Predict the mean',
        instruction: `For k_on = ${ctx.cond} per minute, what mean mRNA does the telegraph model give? (Two decimals.)`,
        why: 'Mean = k_on/(k_on + k_off) × k/γ.',
        art: <div className="pk-formula">{ctx.cond}/({ctx.cond} + {TB.koff}) × {TB.k}/{TB.gamma} = ?</div>,
        truth: g.meanTheory,
        tolerance: 0.01,
        unit: 'mRNAs',
      };
    },
  ],
  outcome: (ctx) => {
    const g = br(ctx.cond);
    return {
      row: { mean: g.mean, meanTheory: g.meanTheory, fano: g.fano, fanoTheory: g.fanoTheory, yours: num(ctx, 'meanTheory', g.meanTheory) },
      headline: (
        <p style={{ margin: 0 }}>
          The cells average <strong>{g.mean.toFixed(1)} mRNAs</strong> (model {g.meanTheory.toFixed(1)}) with a Fano factor of {g.fano.toFixed(1)} (model {g.fanoTheory.toFixed(1)}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'mean mRNA', digits: 2 },
    { key: 'meanTheory', label: 'model mean', digits: 2 },
    { key: 'fano', label: 'Fano factor', digits: 2 },
    { key: 'fanoTheory', label: 'model Fano', digits: 2 },
    { key: 'yours', label: 'your mean', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'fano', {
      xDomain: [0, 1.05],
      yDomain: [0, 25],
      xLabel: 'k_on (per min) (dashed: telegraph model)',
      yLabel: 'Fano factor',
      curve: Array.from({ length: 106 }, (_, i) => {
        const kon = i / 100;
        const s = kon + TB.koff;
        return [kon, 1 + (TB.k * TB.koff) / (s * (s + TB.gamma))] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Shotgun coverage                                                  */
/* ================================================================== */

export const SG = { genome: 100000, read: 150, seed: 2001 };

/**
 * N = round(cG/L) reads of 150 bp start at seeded random positions on a
 * circular 100 kb genome. The uncovered bases and the number of contigs
 * (maximal covered runs) are counted and compared with the Lander–Waterman
 * values e^(−c) and N e^(−c).
 */
export function shotgunRun(c: number) {
  const rnd = parkMiller(SG.seed + Math.round(c * 10));
  const G = SG.genome;
  const L = SG.read;
  const N = Math.round((c * G) / L);
  const diff = new Int32Array(G + 1);
  for (let i = 0; i < N; i++) {
    const s = Math.floor(rnd() * G);
    const e = s + L;
    diff[s] += 1;
    if (e <= G) diff[e] -= 1;
    else {
      diff[G] -= 1;
      diff[0] += 1;
      diff[e - G] -= 1;
    }
  }
  let depth = 0;
  let gaps = 0;
  const cov = new Uint8Array(G);
  for (let i = 0; i < G; i++) {
    depth += diff[i];
    if (depth > 0) cov[i] = 1;
    else gaps += 1;
  }
  let contigs = 0;
  for (let i = 0; i < G; i++) if (cov[i] && !cov[(i - 1 + G) % G]) contigs += 1;
  if (gaps === 0) contigs = 1;
  return { reads: N, uncovered: (100 * gaps) / G, theory: 100 * Math.exp(-c), contigs, contigTheory: N * Math.exp(-c) };
}

const SG_WAY = [
  { text: 'Place many random reads and count the bases no read covers', score: 1, why: 'Random placement leaves gaps whose share the Lander–Waterman model predicts.' },
  { text: 'Assume every base is covered c times', score: 0, why: 'Coverage is an average; random reads leave some bases uncovered.' },
];

function SgArt({ c }: { c: number }) {
  const rnd = parkMiller(5 + Math.round(c * 10));
  const n = Math.round(c * 12);
  const bars = Array.from({ length: n }, (_, i) => {
    const x = 20 + rnd() * 250;
    return <line key={i} x1={x} x2={x + 20} y1={88 - (i % 12) * 6} y2={88 - (i % 12) * 6} stroke={i % 2 ? SAGE : WINE} strokeWidth="2" />;
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Random reads stacked along a genome">
      <line x1="20" y1="94" x2="290" y2="94" stroke={INK} strokeWidth="2" />
      {bars}
      <text x="8" y="106" fontSize="8" fill={INK}>random reads along a genome at {c}× coverage (schematic)</text>
    </svg>
  );
}

const gCache = new Map<number, ReturnType<typeof shotgunRun>>();
const gr = (x: number) => {
  if (!gCache.has(x)) gCache.set(x, shotgunRun(x));
  return gCache.get(x) as ReturnType<typeof shotgunRun>;
};

export const ShotgunCoverage = makePractical({
  id: 'shotgun-coverage',
  recordTitle: 'Sequencing coverage',
  conditionLabel: 'coverage c',
  conditions: [1, 2, 4, 8].map((x) => ({ value: x, label: `${x}× coverage` })),
  summaryKey: 'uncovered',
  predict: {
    question: 'Going from 4× to 8× coverage, what happens to the share of bases left uncovered?',
    options: ['It falls about fiftyfold', 'It halves', 'It stays the same'],
    answer: 0,
    explain: 'The uncovered share is e^(−c): e^(−4) ≈ 1.8 % falls to e^(−8) ≈ 0.034 %.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places random {SG.read} bp reads on a circular {SG.genome.toLocaleString('en-GB')} bp genome (seeded) and counts the bases no read covers.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find how much of the genome is missed?', why: 'Reads fall at random positions.', options: SG_WAY }),
    (ctx) => {
      const g = gr(ctx.cond);
      return {
        id: 'uncovered',
        kind: 'tune',
        title: 'Count the gaps',
        instruction: `With ${g.reads} reads, ${g.uncovered.toFixed(3)} % of the genome is uncovered, in ${g.contigs} contigs. Set the dial to the uncovered percentage.`,
        why: 'Uncovered bases are those no read starts within 150 bp before.',
        min: 0,
        max: 50,
        step: 0.001,
        start: 25,
        unit: '%',
        control: 'gaps',
        truth: g.uncovered,
        tolerance: 0.002,
        art: () => <SgArt c={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = gr(ctx.cond);
      return {
        id: 'theory',
        kind: 'read',
        title: 'Predict the gaps',
        instruction: `What uncovered percentage does the Lander–Waterman model give at ${ctx.cond}×? (Three decimals.)`,
        why: 'The uncovered share is e^(−c).',
        art: <div className="pk-formula">100 × e^(−{ctx.cond}) = ?</div>,
        truth: g.theory,
        tolerance: 0.002,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = gr(ctx.cond);
    return {
      row: { uncovered: g.uncovered, theory: g.theory, contigs: g.contigs, contigTheory: g.contigTheory, yours: num(ctx, 'theory', g.theory) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond}× coverage <strong>{g.uncovered.toFixed(3)} %</strong> of bases are uncovered (model {g.theory.toFixed(3)} %), in {g.contigs} contigs (model {g.contigTheory.toFixed(1)}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'uncovered', label: 'uncovered (%)', digits: 3 },
    { key: 'theory', label: 'e^(−c) (%)', digits: 3 },
    { key: 'contigs', label: 'contigs', digits: 0 },
    { key: 'contigTheory', label: 'N e^(−c)', digits: 1 },
    { key: 'yours', label: 'your e^(−c)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'uncovered', {
      xDomain: [0, 8.5],
      yDomain: [0, 40],
      xLabel: 'coverage c (dashed: 100 e^(−c))',
      yLabel: 'uncovered bases (%)',
      curve: Array.from({ length: 86 }, (_, i) => [i / 10, 100 * Math.exp(-i / 10)] as [number, number]),
    }),
});
