/**
 * Genetics & Genomics practicals. Each one runs the real computation in the
 * browser: repeated test crosses scored with a chi-square test, to measure
 * the power to detect linkage; truncation selection on a seeded quantitative
 * trait, to recover the heritability from the response; and a seeded
 * Wright–Fisher population carrying a homing gene drive.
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
/* 1. Power to detect linkage                                           */
/* ================================================================== */

export const LK = { n: 200, trials: 500, crit: 3.841, seed: 3301 };

/**
 * Each trial scores a test cross of 200 offspring from a doubly
 * heterozygous parent: every offspring is recombinant with probability r
 * (a seeded Bernoulli draw). The 2 × 2 table of the two genes is reduced to
 * the chi-square for a 1 : 1 : 1 : 1 ratio, which for this cross is
 * χ² = N(1 − 2r̂)², with 1 degree of freedom. The power is the share of
 * 500 trials over the 5 % critical value 3.841.
 */
export function linkageRun(r: number) {
  const rnd = parkMiller(LK.seed + Math.round(r * 1000));
  let hits = 0;
  let sum = 0;
  let sumChi = 0;
  for (let t = 0; t < LK.trials; t++) {
    let rec = 0;
    for (let i = 0; i < LK.n; i++) if (rnd() < r) rec += 1;
    const rhat = rec / LK.n;
    const chi = LK.n * (1 - 2 * rhat) ** 2;
    sum += rhat;
    sumChi += chi;
    if (chi > LK.crit) hits += 1;
  }
  return { power: (100 * hits) / LK.trials, meanR: sum / LK.trials, meanChi: sumChi / LK.trials, expChi: LK.n * (1 - 2 * r) ** 2 + 4 * r * (1 - r) };
}

const LK_WAY = [
  { text: 'Score many independent test crosses and count how often χ² passes the critical value', score: 1, why: 'The power of a test is the share of samples in which it rejects.' },
  { text: 'Score one test cross and report whether it was significant', score: 0, why: 'One result cannot measure how often the test works.' },
];

function LkArt({ r }: { r: number }) {
  const bars = [0.5 * (1 - r), 0.5 * (1 - r), 0.5 * r, 0.5 * r];
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Expected shares of the four test-cross classes">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      {bars.map((b, i) => (
        <rect key={i} x={30 + i * 62} y={96 - b * 170} width="40" height={Math.max(b * 170, 0.5)} fill={i < 2 ? WINE : SAGE} />
      ))}
      <text x="8" y="106" fontSize="8" fill={INK}>parental, parental, recombinant, recombinant (r = {r.toFixed(2)})</text>
    </svg>
  );
}

const lkCache = new Map<number, ReturnType<typeof linkageRun>>();
const lkr = (x: number) => {
  if (!lkCache.has(x)) lkCache.set(x, linkageRun(x));
  return lkCache.get(x) as ReturnType<typeof linkageRun>;
};

export const LinkagePower = makePractical({
  id: 'linkage-test-power',
  recordTitle: 'Power to detect linkage',
  conditionLabel: 'recombination fraction',
  conditions: [0.5, 0.45, 0.4, 0.3].map((x) => ({ value: x, label: `r = ${x}` })),
  summaryKey: 'power',
  predict: {
    question: 'With 200 offspring, how far below 0.5 must the recombination fraction be before linkage is usually detected?',
    options: ['Around 0.4 or lower', 'Any value below 0.5', 'Only below 0.1'],
    answer: 0,
    explain: 'The chi-square grows with N(1 − 2r)², so small departures from 0.5 need far more offspring.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser scores {LK.trials} independent test crosses of {LK.n} offspring each (seeded), computes χ² for a 1 : 1 : 1 : 1 ratio in every one, and counts how often it passes 3.841.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how often linkage is detected?', why: 'Power is a property of repeated sampling, not of one cross.', options: LK_WAY }),
    (ctx) => {
      const g = lkr(ctx.cond);
      return {
        id: 'power',
        kind: 'tune',
        title: 'Read the power',
        instruction: `Of ${LK.trials} test crosses, ${Math.round((g.power * LK.trials) / 100)} gave χ² above 3.841. Set the dial to that percentage.`,
        why: 'The power is the share of samples in which the test rejects.',
        min: 0,
        max: 100,
        step: 0.2,
        start: 50,
        unit: '%',
        control: 'power',
        truth: g.power,
        tolerance: 0.3,
        art: () => <LkArt r={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = lkr(ctx.cond);
      return {
        id: 'chi',
        kind: 'read',
        title: 'Predict the mean χ²',
        instruction: `With r = ${ctx.cond}, what mean χ² do you expect over many crosses of ${LK.n} offspring? (One decimal.)`,
        why: 'The mean of N(1 − 2r̂)² is N(1 − 2r)² + 4r(1 − r).',
        art: <div className="pk-formula">{LK.n}(1 − 2 × {ctx.cond})² + 4 × {ctx.cond}(1 − {ctx.cond}) = ?</div>,
        truth: g.expChi,
        tolerance: 0.2,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = lkr(ctx.cond);
    return {
      row: { power: g.power, meanR: g.meanR, meanChi: g.meanChi, expChi: g.expChi, yours: num(ctx, 'chi', g.expChi) },
      headline: (
        <p style={{ margin: 0 }}>
          At r = {ctx.cond} linkage is detected in <strong>{g.power.toFixed(1)} %</strong> of crosses, with mean χ² {g.meanChi.toFixed(2)} against {g.expChi.toFixed(2)} expected.
        </p>
      ),
    };
  },
  columns: [
    { key: 'power', label: 'power (%)', digits: 1 },
    { key: 'meanR', label: 'mean r̂', digits: 4 },
    { key: 'meanChi', label: 'mean χ²', digits: 2 },
    { key: 'expChi', label: 'expected χ²', digits: 2 },
    { key: 'yours', label: 'your χ²', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'power', {
      xDomain: [0.25, 0.55],
      yDomain: [0, 100],
      xLabel: 'recombination fraction',
      yLabel: 'power (%)',
    }),
});

/* ================================================================== */
/* 2. Truncation selection                                              */
/* ================================================================== */

export const TS = { n: 2000, keep: 0.2, seed: 4507 };

/**
 * Each of 2000 individuals is given a breeding value A ~ N(0, h²) and an
 * environmental deviation E ~ N(0, 1 − h²), so the phenotype P = A + E has
 * unit variance (seeded draws). The top 20 % by phenotype are kept: the
 * selection differential S is their mean phenotype. Each selected pair makes
 * one offspring with breeding value (A₁ + A₂)/2 + N(0, h²/2) and a fresh
 * environmental deviation; the response R is the offspring mean. The
 * realised heritability is R/S.
 */
export function truncationRun(h2: number) {
  const rnd = parkMiller(TS.seed + Math.round(h2 * 100));
  const z = gauss(rnd);
  const sdA = Math.sqrt(h2);
  const sdE = Math.sqrt(1 - h2);
  const pop: { a: number; p: number }[] = [];
  for (let i = 0; i < TS.n; i++) {
    const a = sdA * z();
    pop.push({ a, p: a + sdE * z() });
  }
  const sorted = [...pop].sort((x, y) => y.p - x.p);
  const kept = sorted.slice(0, Math.round(TS.n * TS.keep));
  const S = kept.reduce((s, x) => s + x.p, 0) / kept.length;
  let off = 0;
  for (let i = 0; i < kept.length; i++) {
    const m = kept[i];
    const f = kept[(i + 1) % kept.length];
    const a = (m.a + f.a) / 2 + Math.sqrt(h2 / 2) * z();
    off += a + sdE * z();
  }
  const R = off / kept.length;
  return { S, R, realised: S === 0 ? 0 : R / S, expR: h2 * 1.3998 };
}

const TS_WAY = [
  { text: 'Keep the best fifth, breed them, and compare the offspring mean with the selected mean', score: 1, why: 'R/S is the realised heritability.' },
  { text: 'Compare the best individual with the population mean', score: 0, why: 'One individual says nothing about what is inherited.' },
];

function TsArt({ h2 }: { h2: number }) {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = -3 + (i * 6) / 60;
    const y = 95 - 80 * Math.exp(-0.5 * x * x);
    pts.push(`${i === 0 ? 'M' : 'L'}${(20 + (x + 3) * 44).toFixed(1)} ${y.toFixed(1)}`);
  }
  const cut = 20 + (0.8416 + 3) * 44;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Normal phenotype distribution with the top fifth marked">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <path d={pts.join(' ')} fill="none" stroke={WINE} strokeWidth="1.3" />
      <line x1={cut} y1="15" x2={cut} y2="96" stroke={SAGE} strokeDasharray="3 3" />
      <text x="8" y="106" fontSize="8" fill={INK}>phenotype in standard deviations (dashed: top 20 % cut, h² = {h2})</text>
    </svg>
  );
}

const tsCache = new Map<number, ReturnType<typeof truncationRun>>();
const tsr = (x: number) => {
  if (!tsCache.has(x)) tsCache.set(x, truncationRun(x));
  return tsCache.get(x) as ReturnType<typeof truncationRun>;
};

export const TruncationSelection = makePractical({
  id: 'truncation-selection',
  recordTitle: 'Truncation selection',
  conditionLabel: 'true heritability',
  conditions: [0.2, 0.4, 0.6, 0.8].map((x) => ({ value: x, label: `h² = ${x}` })),
  summaryKey: 'realised',
  predict: {
    question: 'Keeping the top 20 % of a trait with unit variance, what selection differential do you expect?',
    options: ['About 1.4 standard deviations', 'About 0.2', 'About 3'],
    answer: 0,
    explain: 'The mean of the top 20 % of a standard normal is φ(0.8416)/0.2 ≈ 1.40.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds {TS.n} individuals with breeding values and environmental deviations (seeded), keeps the best {Math.round(TS.keep * 100)} %, breeds them, and measures the response.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the heritability from the experiment?', why: 'The breeder’s equation links the response to the selection differential.', options: TS_WAY }),
    (ctx) => {
      const g = tsr(ctx.cond);
      return {
        id: 'realised',
        kind: 'tune',
        title: 'Recover the heritability',
        instruction: `The selected parents were ${g.S.toFixed(3)} above the mean and their offspring ${g.R.toFixed(3)}. Set the dial to the realised heritability R/S.`,
        why: 'h² = R/S.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'h²',
        truth: g.realised,
        tolerance: 0.004,
        art: () => <TsArt h2={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = tsr(ctx.cond);
      return {
        id: 'expR',
        kind: 'read',
        title: 'Predict the response',
        instruction: `With h² = ${ctx.cond} and a selection differential of 1.400 standard deviations, what response do you expect? (Three decimals.)`,
        why: 'R = h²S.',
        art: <div className="pk-formula">{ctx.cond} × 1.400 = ?</div>,
        truth: g.expR,
        tolerance: 0.004,
        unit: 'sd',
      };
    },
  ],
  outcome: (ctx) => {
    const g = tsr(ctx.cond);
    return {
      row: { realised: g.realised, S: g.S, R: g.R, expR: g.expR, yours: num(ctx, 'expR', g.expR) },
      headline: (
        <p style={{ margin: 0 }}>
          The realised heritability is <strong>{g.realised.toFixed(3)}</strong> against a true {ctx.cond}, from S = {g.S.toFixed(3)} and R = {g.R.toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'realised', label: 'realised h²', digits: 3 },
    { key: 'S', label: 'S (sd)', digits: 3 },
    { key: 'R', label: 'R (sd)', digits: 3 },
    { key: 'expR', label: 'expected R', digits: 3 },
    { key: 'yours', label: 'your R', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'realised', {
      xDomain: [0.1, 0.9],
      yDomain: [0, 1],
      xLabel: 'true heritability (dashed: perfect recovery)',
      yLabel: 'realised h²',
      curve: [[0.1, 0.1], [0.9, 0.9]],
    }),
});

/* ================================================================== */
/* 3. Gene drive spread                                                 */
/* ================================================================== */

export const GD = { N: 500, gens: 8, q0: 0.05, reps: 20, seed: 5711 };

/**
 * Twenty replicate Wright–Fisher populations of 500 diploids start at a
 * drive frequency of 0.05. In each generation a gamete carries the drive
 * with probability q + e·q(1 − q), the effect of germ-line conversion in
 * heterozygotes, and 1000 gametes are drawn (seeded Bernoulli draws) to make
 * the next generation. The mean final frequency over replicates is compared
 * with the deterministic recursion.
 */
export function driveRun(e: number) {
  const rnd = parkMiller(GD.seed + Math.round(e * 100));
  let sum = 0;
  let fixed = 0;
  const path: number[] = [];
  for (let rep = 0; rep < GD.reps; rep++) {
    let q = GD.q0;
    for (let g = 0; g < GD.gens; g++) {
      const p = Math.min(1, q + e * q * (1 - q));
      let count = 0;
      for (let i = 0; i < 2 * GD.N; i++) if (rnd() < p) count += 1;
      q = count / (2 * GD.N);
      if (rep === 0) path.push(q);
    }
    sum += q;
    if (q >= 0.99) fixed += 1;
  }
  let d = GD.q0;
  for (let g = 0; g < GD.gens; g++) d = Math.min(1, d + e * d * (1 - d));
  return { mean: sum / GD.reps, det: d, fixedShare: (100 * fixed) / GD.reps, path };
}

const GD_WAY = [
  { text: 'Run several replicate populations and average the final frequency', score: 1, why: 'Drift makes single runs differ, so replicates are needed.' },
  { text: 'Run one population and take its final frequency as the answer', score: 0, why: 'One run can drift far from the expectation, especially while the drive is rare.' },
];

function GdArt({ e }: { e: number }) {
  const pts: string[] = [];
  let q = GD.q0;
  for (let g = 0; g <= GD.gens; g++) {
    pts.push(`${g === 0 ? 'M' : 'L'}${(20 + (g * 265) / GD.gens).toFixed(1)} ${(96 - q * 80).toFixed(1)}`);
    q = Math.min(1, q + e * q * (1 - q));
  }
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Deterministic spread of the drive allele">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <path d={pts.join(' ')} fill="none" stroke={WINE} strokeWidth="1.3" />
      <text x="8" y="106" fontSize="8" fill={INK}>drive frequency over {GD.gens} generations at e = {e}</text>
    </svg>
  );
}

const gdCache = new Map<number, ReturnType<typeof driveRun>>();
const gdr = (x: number) => {
  if (!gdCache.has(x)) gdCache.set(x, driveRun(x));
  return gdCache.get(x) as ReturnType<typeof driveRun>;
};

export const GeneDriveSpread = makePractical({
  id: 'gene-drive-spread',
  recordTitle: 'Gene drive spread',
  conditionLabel: 'conversion efficiency',
  conditions: [0, 0.5, 0.8, 0.95].map((x) => ({ value: x, label: `e = ${x}` })),
  summaryKey: 'mean',
  predict: {
    question: 'With no conversion (e = 0), what happens to an allele at 0.05 over 15 generations in a population of 500?',
    options: ['It stays near 0.05, drifting a little', 'It spreads to fixation', 'It is always lost'],
    answer: 0,
    explain: 'Without conversion the allele is neutral, so only drift moves it, and eight generations in 500 diploids is a short time.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {GD.reps} replicate Wright–Fisher populations of {GD.N} diploids for {GD.gens} generations (seeded), with germ-line conversion in heterozygotes.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how far the drive spreads?', why: 'A single drifting population is a noisy estimate.', options: GD_WAY }),
    (ctx) => {
      const g = gdr(ctx.cond);
      return {
        id: 'mean',
        kind: 'tune',
        title: 'Read the final frequency',
        instruction: `Over ${GD.reps} replicates the mean final drive frequency is ${g.mean.toFixed(4)}. Set the dial to it.`,
        why: 'The replicate mean estimates the expected frequency.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.05,
        unit: '',
        control: 'q',
        truth: g.mean,
        tolerance: 0.004,
        art: () => <GdArt e={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = gdr(ctx.cond);
      return {
        id: 'det',
        kind: 'read',
        title: 'Predict without drift',
        instruction: `Iterating q + ${ctx.cond}q(1 − q) from 0.05 for ${GD.gens} generations, what frequency do you expect? (Three decimals.)`,
        why: 'The deterministic recursion ignores sampling.',
        art: <div className="pk-formula">q′ = q + {ctx.cond} q(1 − q), {GD.gens} times</div>,
        truth: g.det,
        tolerance: 0.004,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = gdr(ctx.cond);
    return {
      row: { mean: g.mean, det: g.det, fixedShare: g.fixedShare, yours: num(ctx, 'det', g.det) },
      headline: (
        <p style={{ margin: 0 }}>
          At e = {ctx.cond} the drive reaches a mean <strong>{g.mean.toFixed(3)}</strong> after {GD.gens} generations, against {g.det.toFixed(3)} without drift; {g.fixedShare.toFixed(0)} % of replicates passed 0.99.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'mean final q', digits: 3 },
    { key: 'det', label: 'deterministic q', digits: 3 },
    { key: 'fixedShare', label: 'replicates past 0.99 (%)', digits: 0 },
    { key: 'yours', label: 'your q', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'mean', {
      xDomain: [-0.05, 1],
      yDomain: [0, 1.05],
      xLabel: 'conversion efficiency',
      yLabel: 'mean final drive frequency',
    }),
});
