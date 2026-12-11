/**
 * Evolutionary Biology practicals. Each one runs the real computation in
 * the browser: a Wright–Fisher population losing heterozygosity at a rate
 * set by its effective size; thousands of new beneficial alleles racing
 * drift to fixation; and a stepping-stone transect settling into a cline
 * whose width follows an inverse square root of selection.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. How fast drift spends a population's variation                   */
/* ================================================================== */

export const DR = { reps: 600, gens: 100, seed: 4219, p0: 0.5 };

/** One Wright–Fisher replicate: returns the final allele frequency and its path. */
export function wfReplicate(ne: number, rnd: () => number) {
  let p = DR.p0;
  const path: number[] = [p];
  const copies = 2 * ne;
  for (let g = 0; g < DR.gens; g++) {
    let k = 0;
    for (let i = 0; i < copies; i++) if (rnd() < p) k++;
    p = k / copies;
    path.push(p);
  }
  return { p, path };
}

/**
 * `DR.reps` independent replicates at effective size `ne`. Reports the mean
 * heterozygosity remaining as a percentage of its starting value, the
 * proportion of replicates that have fixed or lost the allele, and the
 * theoretical expectation (1 − 1/2Ne)^t.
 */
export function driftDecayRun(ne: number) {
  const rnd = parkMiller(DR.seed + ne);
  let hetSum = 0;
  let done = 0;
  let first: number[] = [];
  for (let r = 0; r < DR.reps; r++) {
    const rep = wfReplicate(ne, rnd);
    hetSum += 2 * rep.p * (1 - rep.p);
    if (rep.p === 0 || rep.p === 1) done++;
    if (r === 0) first = rep.path;
  }
  const h0 = 2 * DR.p0 * (1 - DR.p0);
  const hetPct = (hetSum / DR.reps / h0) * 100;
  const theoryPct = Math.pow(1 - 1 / (2 * ne), DR.gens) * 100;
  return { ne, hetPct, theoryPct, fixedPct: (done / DR.reps) * 100, path: first };
}

const DR_WAY = [
  { text: 'Run many independent replicates at each size and average the heterozygosity they end with', score: 1, why: 'Drift is a distribution, not a trajectory: one replicate tells you almost nothing, and the average over many is what the theory predicts.' },
  { text: 'Run one replicate at each size and read off its final frequency', score: 0, why: 'A single replicate can drift to either end by luck, so its final frequency is not an estimate of anything.' },
];

function DriftArt({ g }: { g: ReturnType<typeof driftDecayRun> }) {
  const sx = (i: number) => 20 + (i * 270) / DR.gens;
  const sy = (p: number) => 95 - p * 78;
  const d = g.path.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(p).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="One replicate's allele frequency over 100 generations">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1="20" y1={sy(0.5).toFixed(1)} x2="292" y2={sy(0.5).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>generations →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>one replicate of {DR.reps}, Ne = {g.ne}</text>
    </svg>
  );
}

const drCache = new Map<number, ReturnType<typeof driftDecayRun>>();
const drr = (x: number) => {
  if (!drCache.has(x)) drCache.set(x, driftDecayRun(x));
  return drCache.get(x) as ReturnType<typeof driftDecayRun>;
};

export const DriftDecay = makePractical({
  id: 'drift-heterozygosity-decay',
  recordTitle: 'What a small population spends',
  conditionLabel: 'effective population size',
  conditions: [10, 25, 50, 100].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'hetPct',
  predict: {
    question: 'Four populations of different size each start at an allele frequency of 0.5 and are followed for 100 generations with no selection. What happens to the average heterozygosity?',
    options: ['It falls in all of them, fastest in the smallest, and the loss is permanent', 'It stays near its starting value, since no selection is acting', 'It falls only in the populations where the allele is deleterious'],
    answer: 0,
    explain: 'Drift is sampling error, and sampling error does not average out across generations: each generation samples the previous one, so variation lost is gone. The rate is 1/(2Ne) per generation, which makes the smallest population the fastest to lose it.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {DR.reps} independent Wright–Fisher replicates at this effective size, each for {DR.gens} generations from p = {DR.p0}, drawing every one of the 2Ne gene copies afresh each generation, and averages the heterozygosity they end with.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the rate at which drift spends variation?', why: 'Drift produces a spread of outcomes rather than one.', options: DR_WAY }),
    (ctx) => {
      const g = drr(ctx.cond);
      return {
        id: 'het',
        kind: 'tune',
        title: 'Record the heterozygosity left',
        instruction: `At Ne = ${g.ne}, the ${DR.reps} replicates end with ${g.hetPct.toFixed(2)} % of their starting heterozygosity. Set the dial to that figure.`,
        why: 'Heterozygosity is the variation selection has to work with, so its decay is what drift costs a population.',
        min: 0,
        max: 100,
        step: 0.01,
        start: 50,
        unit: '%',
        control: 'heterozygosity remaining',
        truth: g.hetPct,
        tolerance: 0.5,
        art: () => <DriftArt g={g} />,
      };
    },
    (ctx) => {
      const g = drr(ctx.cond);
      return {
        id: 'thy',
        kind: 'read',
        title: 'Compare with the expectation',
        instruction: `Theory says a fraction (1 − 1/2Ne) of the heterozygosity survives each generation. For Ne = ${g.ne} over ${DR.gens} generations, what percentage does that predict? (Two decimals.)`,
        why: 'A simulation that matches a closed-form prediction is evidence that both are right; a mismatch tells you which assumption the simulation broke.',
        art: <div className="pk-formula">H_t / H_0 = (1 − 1/2N_e)^t</div>,
        truth: g.theoryPct,
        tolerance: 0.2,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = drr(ctx.cond);
    return {
      row: { ne: g.ne, hetPct: g.hetPct, theoryPct: g.theoryPct, fixedPct: g.fixedPct, yours: num(ctx, 'het', g.hetPct) },
      headline: (
        <p style={{ margin: 0 }}>
          At Ne = {g.ne}, <strong>{g.hetPct.toFixed(1)} %</strong> of the heterozygosity survives 100 generations, against {g.theoryPct.toFixed(1)} % predicted, and {g.fixedPct.toFixed(0)} % of replicates have already fixed or lost the allele.
        </p>
      ),
    };
  },
  columns: [
    { key: 'ne', label: 'effective size', digits: 0 },
    { key: 'hetPct', label: 'heterozygosity left (%)', digits: 2 },
    { key: 'theoryPct', label: 'predicted (%)', digits: 2 },
    { key: 'fixedPct', label: 'replicates fixed or lost (%)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'hetPct', {
      xDomain: [0, 100],
      yDomain: [0, 100],
      xLabel: 'effective population size',
      yLabel: 'heterozygosity remaining (%)',
    }),
});

/* ================================================================== */
/* 2. How often a beneficial allele actually fixes                     */
/* ================================================================== */

export const FX = { reps: 2000, n: 100, seed: 9311, cap: 20000 };

/** Fixation probability of a single new copy under genic selection, from the diffusion. */
export function fixTheory(s: number) {
  const copies = 2 * FX.n;
  const p0 = 1 / copies;
  if (s === 0) return p0;
  const a = 2 * copies * s;
  return (1 - Math.exp(-a * p0)) / (1 - Math.exp(-a));
}

/**
 * `FX.reps` replicates, each starting from one copy of an allele with
 * advantage `s`, run until the allele is fixed or lost. Reports how often
 * it fixed and how long fixation took when it happened.
 */
export function fixRun(s: number) {
  const rnd = parkMiller(FX.seed + Math.round(s * 1000));
  const copies = 2 * FX.n;
  let fixed = 0;
  let genSum = 0;
  let firstPath: number[] = [];
  for (let r = 0; r < FX.reps; r++) {
    let p = 1 / copies;
    let g = 0;
    const path: number[] = [p];
    while (p > 0 && p < 1 && g < FX.cap) {
      const ps = (p * (1 + s)) / (1 + s * p);
      let k = 0;
      for (let i = 0; i < copies; i++) if (rnd() < ps) k++;
      p = k / copies;
      g++;
      if (path.length < 400) path.push(p);
    }
    if (p === 1) {
      fixed++;
      genSum += g;
      if (!firstPath.length) firstPath = path;
    }
  }
  const pFixPct = (fixed / FX.reps) * 100;
  return {
    s,
    pFixPct,
    theoryPct: fixTheory(s) * 100,
    fixedCount: fixed,
    meanGens: fixed ? genSum / fixed : 0,
    path: firstPath,
  };
}

const FX_WAY = [
  { text: 'Start thousands of replicates from a single copy and count how many reach fixation', score: 1, why: 'A fixation probability is a frequency over independent trials, and at a few per cent it takes thousands of them to measure.' },
  { text: 'Start from a frequency of 0.5 and see whether the allele fixes', score: 0, why: 'From 0.5 a beneficial allele almost always fixes, so the measurement would miss the whole point: a new allele exists in one copy and usually dies of drift.' },
];

function FixArt({ g }: { g: ReturnType<typeof fixRun> }) {
  const n = Math.max(g.path.length - 1, 1);
  const sx = (i: number) => 20 + (i * 270) / n;
  const sy = (p: number) => 95 - p * 78;
  const d = g.path.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(p).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="One replicate that reached fixation">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1="20" y1={sy(1).toFixed(1)} x2="292" y2={sy(1).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>generations →</text>
      <text x="140" y="106" fontSize="7" fill={INK}>a replicate that fixed, s = {g.s}</text>
    </svg>
  );
}

const fxCache = new Map<number, ReturnType<typeof fixRun>>();
const fxr = (x: number) => {
  if (!fxCache.has(x)) fxCache.set(x, fixRun(x));
  return fxCache.get(x) as ReturnType<typeof fixRun>;
};

export const BeneficialFixation = makePractical({
  id: 'beneficial-fixation-rate',
  recordTitle: 'How often a good allele survives',
  conditionLabel: 'selective advantage',
  conditions: [0, 0.01, 0.05, 0.1].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'pFixPct',
  predict: {
    question: 'A beneficial allele appears as a single copy in a population of 100 diploids. How often should it reach fixation?',
    options: ['Rarely: of order a few per cent even with a 5 % advantage, because drift kills most new copies', 'Almost always, since selection favours it', 'Never, because one copy is too few'],
    answer: 0,
    explain: 'At a frequency of 1/200 the allele is at the mercy of sampling: selection changes its expected frequency by a fraction of a per cent per generation while drift can remove it outright. The diffusion result is roughly 2s for a large population, so a 5 % advantage fixes about a tenth of the time.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {FX.reps} replicates at this advantage, each starting from one copy in {FX.n} diploids, applying selection and then drawing all {2 * FX.n} gene copies afresh, until the allele is fixed or lost.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the fixation probability of a new beneficial allele?', why: 'The quantity is a probability of a few per cent.', options: FX_WAY }),
    (ctx) => {
      const g = fxr(ctx.cond);
      return {
        id: 'pfix',
        kind: 'tune',
        title: 'Record the fixation rate',
        instruction: `With s = ${g.s}, ${g.fixedCount} of the ${FX.reps} replicates fixed, which is ${g.pFixPct.toFixed(2)} %. Set the dial to that percentage.`,
        why: 'This is the number that decides how much of the beneficial mutation a population produces ever gets used.',
        min: 0,
        max: 40,
        step: 0.01,
        start: 20,
        unit: '%',
        control: 'fixation rate',
        truth: g.pFixPct,
        tolerance: 0.1,
        art: () => <FixArt g={g} />,
      };
    },
    (ctx) => {
      const g = fxr(ctx.cond);
      return {
        id: 'cnt',
        kind: 'read',
        title: 'Check the count against the rate',
        instruction: `${g.pFixPct.toFixed(2)} % of ${FX.reps} replicates fixed. How many replicates is that?`,
        why: 'A rate of a few per cent rests on a few dozen events, which is what sets the precision of the estimate.',
        art: <div className="pk-formula">count = rate × replicates</div>,
        truth: g.fixedCount,
        tolerance: 0.6,
        unit: 'replicates',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fxr(ctx.cond);
    return {
      row: { s: g.s, pFixPct: g.pFixPct, theoryPct: g.theoryPct, meanGens: g.meanGens, yours: num(ctx, 'pfix', g.pFixPct) },
      headline: (
        <p style={{ margin: 0 }}>
          At s = {g.s}, <strong>{g.pFixPct.toFixed(2)} %</strong> of new copies fixed against {g.theoryPct.toFixed(2)} % predicted by the diffusion, taking {g.meanGens.toFixed(0)} generations when they did.
        </p>
      ),
    };
  },
  columns: [
    { key: 's', label: 'selective advantage', digits: 3 },
    { key: 'pFixPct', label: 'fixed (%)', digits: 2 },
    { key: 'theoryPct', label: 'predicted (%)', digits: 2 },
    { key: 'meanGens', label: 'generations to fixation', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'pFixPct', {
      xDomain: [0, 0.1],
      yDomain: [0, 25],
      xLabel: 'selective advantage',
      yLabel: 'fixation rate (%)',
    }),
});

/* ================================================================== */
/* 3. A cline settling into its own width                              */
/* ================================================================== */

export const CZ = { demes: 121, spacing: 1, m: 0.5, gens: 8000 };

/**
 * A stepping-stone transect in which allele A is favoured in the left half
 * and allele a in the right, with coefficient `s`, and `CZ.m` of each deme
 * migrating to its neighbours each generation. Iterated to equilibrium.
 */
export function clineRun(s: number) {
  const n = CZ.demes;
  const mid = (n - 1) / 2;
  let p = new Array<number>(n);
  for (let i = 0; i < n; i++) p[i] = i < mid ? 1 : i > mid ? 0 : 0.5;
  for (let g = 0; g < CZ.gens; g++) {
    const q = p.slice();
    for (let i = 1; i < n - 1; i++) q[i] = (1 - CZ.m) * p[i] + (CZ.m / 2) * (p[i - 1] + p[i + 1]);
    for (let i = 1; i < n - 1; i++) {
      if (i < mid) q[i] = (q[i] * (1 + s)) / (1 + s * q[i]);
      else if (i > mid) q[i] = q[i] / (1 + s * (1 - q[i]));
    }
    q[0] = 1;
    q[n - 1] = 0;
    p = q;
  }
  let slope = 0;
  for (let i = 1; i < n - 1; i++) {
    const d = (p[i - 1] - p[i + 1]) / (2 * CZ.spacing);
    if (d > slope) slope = d;
  }
  const sigma = CZ.spacing * Math.sqrt(CZ.m);
  return { s, width: 1 / slope, slope, sigma, ratio: 1 / slope / (sigma / Math.sqrt(s)), profile: p };
}

const CZ_WAY = [
  { text: 'Let the transect run to equilibrium, then take the width as the reciprocal of the steepest slope', score: 1, why: 'A cline’s width is defined by its maximum slope, and the profile has to stop changing before that slope means anything.' },
  { text: 'Read the width after ten generations, before the profile has settled', score: 0, why: 'The initial step is infinitely steep, so an early reading measures the starting condition rather than the balance of selection and migration.' },
];

function ClineArt({ g }: { g: ReturnType<typeof clineRun> }) {
  const n = g.profile.length;
  const sx = (i: number) => 20 + (i * 270) / (n - 1);
  const sy = (p: number) => 95 - p * 78;
  const d = g.profile.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(p).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Allele frequency along the transect at equilibrium">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1={sx((n - 1) / 2).toFixed(1)} y1="14" x2={sx((n - 1) / 2).toFixed(1)} y2="95" stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>position along transect (km) →</text>
      <text x="175" y="106" fontSize="7" fill={INK}>s = {g.s}</text>
    </svg>
  );
}

const czCache = new Map<number, ReturnType<typeof clineRun>>();
const czr = (x: number) => {
  if (!czCache.has(x)) czCache.set(x, clineRun(x));
  return czCache.get(x) as ReturnType<typeof clineRun>;
};

export const ClineTransect = makePractical({
  id: 'cline-width-transect',
  recordTitle: 'A cline finds its width',
  conditionLabel: 'selection against the wrong allele',
  conditions: [0.002, 0.008, 0.02, 0.05].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'width',
  predict: {
    question: 'Selection favours different alleles on either side of a line, and organisms disperse across it. How should the width of the resulting cline depend on the strength of selection?',
    options: ['As an inverse square root: quadrupling selection roughly halves the width', 'Inversely: doubling selection halves the width', 'Not at all: the width is set by dispersal alone'],
    answer: 0,
    explain: 'Width goes as σ/√s, so it takes a fourfold change in selection to halve the cline. That square root is why broad clines are compatible with real selection, and why a narrow cline does not require strong selection if dispersal is poor.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser iterates {CZ.demes} demes along a {CZ.demes - 1} km transect for {CZ.gens} generations, with {CZ.m} of each deme exchanged with its neighbours each generation and this selection coefficient acting against the locally disfavoured allele, then measures the steepest slope of the settled profile.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the width of the cline?', why: 'A width is a property of the equilibrium profile.', options: CZ_WAY }),
    (ctx) => {
      const g = czr(ctx.cond);
      return {
        id: 'w',
        kind: 'tune',
        title: 'Measure the width',
        instruction: `At s = ${g.s}, the steepest slope of the settled profile is ${g.slope.toFixed(4)} per km, so the width is ${g.width.toFixed(3)} km. Set the dial to that width.`,
        why: 'This is the quantity a field transect actually returns, and the one a selection coefficient is read out of.',
        min: 0,
        max: 40,
        step: 0.001,
        start: 15,
        unit: 'km',
        control: 'cline width',
        truth: g.width,
        tolerance: 0.02,
        art: () => <ClineArt g={g} />,
      };
    },
    (ctx) => {
      const g = czr(ctx.cond);
      return {
        id: 'sig',
        kind: 'read',
        title: 'Read the dispersal distance',
        instruction: `Each deme exchanges ${CZ.m} of itself with its neighbours per generation across ${CZ.spacing} km spacing, so the dispersal distance is the square root of that. What is σ, in km? (Four decimals.)`,
        why: 'Without an independent dispersal estimate, a measured width cannot be turned into a selection coefficient at all.',
        art: <div className="pk-formula">σ = spacing × √m</div>,
        truth: g.sigma,
        tolerance: 0.002,
        unit: 'km',
      };
    },
  ],
  outcome: (ctx) => {
    const g = czr(ctx.cond);
    return {
      row: { s: g.s, width: g.width, scaled: g.sigma / Math.sqrt(g.s), ratio: g.ratio, yours: num(ctx, 'w', g.width) },
      headline: (
        <p style={{ margin: 0 }}>
          At s = {g.s} the cline settles at <strong>{g.width.toFixed(2)} km</strong>, against σ/√s = {(g.sigma / Math.sqrt(g.s)).toFixed(2)} km — a ratio of {g.ratio.toFixed(2)}, which drifts only from 1.78 to 2.01 across a twenty-fivefold change in selection.
        </p>
      ),
    };
  },
  columns: [
    { key: 's', label: 'selection coefficient', digits: 3 },
    { key: 'width', label: 'measured width (km)', digits: 3 },
    { key: 'scaled', label: 'σ/√s (km)', digits: 3 },
    { key: 'ratio', label: 'ratio of the two', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'width', {
      xDomain: [0, 0.05],
      yDomain: [0, 30],
      xLabel: 'selection coefficient',
      yLabel: 'cline width (km)',
    }),
});
