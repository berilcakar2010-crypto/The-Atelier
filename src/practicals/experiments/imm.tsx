/**
 * Immunology practicals. Each one runs the real computation in the browser:
 * an ELISA titration whose wells carry Gaussian reader noise and whose
 * dissociation constant is recovered by a grid least-squares fit; a
 * sampling experiment that draws B cells from a model repertoire and counts
 * how much of it a given depth recovers; and a randomised vaccine trial
 * repeated many times to show how the estimate of efficacy scatters.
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
/* 1. An ELISA standard curve                                           */
/* ================================================================== */

export const EL = { emax: 2, blank: 0.04, sd: 0.01, wells: 3, blanks: 8, points: 10, top: 1000, ratio: 3, seed: 4201, grid: 400 };

/** The ten antigen concentrations of the dilution series, in nM, highest first. */
export const elConcentrations = () => {
  const out: number[] = [];
  for (let i = 0; i < EL.points; i++) out.push(EL.top / EL.ratio ** i);
  return out;
};

/**
 * A titration of ten threefold dilutions, each read in triplicate, against
 * an antibody of dissociation constant kd (nM). A well reads
 * blank + emax·L/(L + kd) plus Gaussian reader noise. Eight blank wells
 * give the blank mean and its standard deviation, the detection limit is
 * taken as blank + 3 SD, and kd is recovered by least squares over a
 * logarithmic grid rather than by any closed form, so the fit is
 * independent of the model used to generate the data.
 */
export function elisaRun(kd: number) {
  const rnd = parkMiller(EL.seed + Math.round(10 * Math.log10(kd)));
  const z = gauss(rnd);
  const conc = elConcentrations();
  const blanks: number[] = [];
  for (let i = 0; i < EL.blanks; i++) blanks.push(EL.blank + EL.sd * z());
  const bMean = blanks.reduce((a, b) => a + b, 0) / EL.blanks;
  const bVar = blanks.reduce((a, b) => a + (b - bMean) ** 2, 0) / (EL.blanks - 1);
  const bSd = Math.sqrt(bVar);

  const reads: number[] = [];
  for (const L of conc) {
    let s = 0;
    for (let w = 0; w < EL.wells; w++) s += EL.blank + (EL.emax * L) / (L + kd) + EL.sd * z();
    reads.push(s / EL.wells);
  }

  // Least squares over a logarithmic grid of candidate dissociation constants.
  let best = 0;
  let bestSse = Infinity;
  for (let i = 0; i < EL.grid; i++) {
    const k = 0.01 * (1000 / 0.01) ** (i / (EL.grid - 1));
    let sse = 0;
    for (let j = 0; j < conc.length; j++) {
      const pred = bMean + (EL.emax * conc[j]) / (conc[j] + k);
      sse += (reads[j] - pred) ** 2;
    }
    if (sse < bestSse) {
      bestSse = sse;
      best = k;
    }
  }

  const lodAbs = bMean + 3 * bSd;
  const signal = lodAbs - bMean;
  const lodConc = (best * signal) / Math.max(EL.emax - signal, 1e-9);
  return { conc, reads, bMean, bSd, lodAbs, lodConc, fitKd: best, trueKd: kd, err: 100 * (best / kd - 1) };
}

const EL_WAY = [
  { text: 'Set the detection limit from the scatter of the blank wells', score: 1, why: 'The limit is where a reading becomes distinguishable from no antigen at all.' },
  { text: 'Set the detection limit at the lowest concentration on the plate', score: 0, why: 'That is an arbitrary choice of dilution series, not a property of the assay.' },
];

function ElArt({ g }: { g: ReturnType<typeof elisaRun> }) {
  const xs = g.conc.map((c) => Math.log10(c));
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  const px = (x: number) => 25 + ((x - lo) / (hi - lo)) * 255;
  const py = (a: number) => 96 - (80 * a) / 2.2;
  const pts = g.conc.map((c, i) => `${i === 0 ? 'M' : 'L'}${px(Math.log10(c)).toFixed(1)} ${py(g.reads[i]).toFixed(1)}`);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="ELISA standard curve">
      <line x1="25" y1="96" x2="285" y2="96" stroke={INK} />
      <line x1="25" y1="16" x2="25" y2="96" stroke={INK} />
      <line x1="25" y1={py(g.lodAbs).toFixed(1)} x2="285" y2={py(g.lodAbs).toFixed(1)} stroke={SAGE} strokeDasharray="3 3" />
      <path d={pts.reverse().join(' ')} fill="none" stroke={WINE} strokeWidth="1.3" />
      {g.conc.map((c, i) => (
        <circle key={i} cx={px(Math.log10(c))} cy={py(g.reads[i])} r="1.6" fill={WINE} />
      ))}
      <text x="4" y="107" fontSize="8" fill={INK}>absorbance against log concentration; the dashed line is the detection limit</text>
    </svg>
  );
}

const elCache = new Map<number, ReturnType<typeof elisaRun>>();
const elr = (x: number) => {
  if (!elCache.has(x)) elCache.set(x, elisaRun(x));
  return elCache.get(x) as ReturnType<typeof elisaRun>;
};

export const ElisaCurve = makePractical({
  id: 'elisa-standard-curve',
  recordTitle: 'An ELISA standard curve',
  conditionLabel: 'dissociation constant',
  conditions: [0.1, 1, 10, 100].map((x) => ({ value: x, label: `${x} nM` })),
  summaryKey: 'lodConc',
  predict: {
    question: 'The antibody is replaced by one with a ten times larger dissociation constant. What happens to the detection limit in concentration?',
    options: ['It rises roughly tenfold', 'It falls roughly tenfold', 'It does not change'],
    answer: 0,
    explain: 'A weaker antibody needs more antigen for the same signal, and the blank scatter that sets the limit is unchanged.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser reads {EL.points} threefold dilutions in triplicate plus {EL.blanks} blank wells, adds Gaussian reader noise of {EL.sd} absorbance to every well, and recovers the dissociation constant by least squares over a grid of {EL.grid} candidates.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the rule', instruction: 'How will you set the detection limit?', why: 'A limit has to be a property of the assay, not of the dilutions you happened to pipette.', options: EL_WAY }),
    (ctx) => {
      const g = elr(ctx.cond);
      return {
        id: 'lodAbs',
        kind: 'tune',
        title: 'Set the limit in absorbance',
        instruction: `The ${EL.blanks} blanks read ${g.bMean.toFixed(4)} with a standard deviation of ${g.bSd.toFixed(4)}. Set the dial to blank plus three standard deviations.`,
        why: 'Three standard deviations is the usual convention for a reading that is no longer the blank.',
        min: 0,
        max: 0.2,
        step: 0.0001,
        start: 0.1,
        unit: 'A',
        control: 'limit',
        truth: g.lodAbs,
        tolerance: 0.0005,
        art: () => <ElArt g={g} />,
      };
    },
    (ctx) => {
      const g = elr(ctx.cond);
      return {
        id: 'fitKd',
        kind: 'read',
        title: 'Read the fitted constant',
        instruction: `The least-squares fit over the grid returns a dissociation constant of ${g.fitKd.toFixed(3)} nM. Enter it. (Three decimals.)`,
        why: 'The fit uses the whole curve, so it is far steadier than reading the half-maximum off one point.',
        art: <div className="pk-formula">A = blank + 2·L/(L + K_d)</div>,
        truth: g.fitKd,
        tolerance: 0.01,
        unit: 'nM',
      };
    },
  ],
  outcome: (ctx) => {
    const g = elr(ctx.cond);
    return {
      row: { trueKd: g.trueKd, fitKd: g.fitKd, err: g.err, bSd: g.bSd, lodAbs: g.lodAbs, lodConc: g.lodConc, yours: num(ctx, 'fitKd', g.fitKd) },
      headline: (
        <p style={{ margin: 0 }}>
          The fit returns <strong>{g.fitKd.toFixed(3)} nM</strong> against {g.trueKd} nM set, a difference of {g.err.toFixed(1)} %, and the detection limit is {g.lodConc.toFixed(3)} nM.
        </p>
      ),
    };
  },
  columns: [
    { key: 'trueKd', label: 'K_d set (nM)', digits: 3 },
    { key: 'fitKd', label: 'K_d fitted (nM)', digits: 3 },
    { key: 'err', label: 'difference (%)', digits: 1 },
    { key: 'bSd', label: 'blank SD (A)', digits: 4 },
    { key: 'lodConc', label: 'detection limit (nM)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'lodConc', {
      xDomain: [0, 110],
      yDomain: [0, 2],
      xLabel: 'dissociation constant set (nM)',
      yLabel: 'detection limit (nM)',
    }),
});

/* ================================================================== */
/* 2. Sampling a repertoire                                             */
/* ================================================================== */

export const RP = { species: 200000, seed: 5503 };

/**
 * A model repertoire of 200 000 equally likely rearrangements is sampled at
 * a given depth of B cells, one draw at a time. The run reports how many
 * distinct clones were seen, how many were seen exactly once, and the
 * occupancy law S(1 − (1 − 1/S)^N) that both should follow. The real naive
 * repertoire is far larger and far from uniform; the sampling law is the
 * same one.
 */
export function repertoireRun(n: number) {
  const rnd = parkMiller(RP.seed + Math.round(n / 1000));
  const counts = new Int32Array(RP.species);
  for (let i = 0; i < n; i++) {
    const k = Math.min(RP.species - 1, Math.floor(rnd() * RP.species));
    counts[k] += 1;
  }
  let distinct = 0;
  let singles = 0;
  let maxCount = 0;
  for (let k = 0; k < RP.species; k++) {
    const c = counts[k];
    if (c > 0) distinct += 1;
    if (c === 1) singles += 1;
    if (c > maxCount) maxCount = c;
  }
  const p = 1 - 1 / RP.species;
  const expDistinct = RP.species * (1 - p ** n);
  const expSingles = n * p ** (n - 1);
  return { n, distinct, singles, maxCount, expDistinct, expSingles, coverage: (100 * distinct) / RP.species };
}

const RP_WAY = [
  { text: 'Compare the distinct clones found with S(1 − (1 − 1/S)^N)', score: 1, why: 'That is the expected occupancy when every rearrangement is equally likely.' },
  { text: 'Assume every cell sampled is a new clone', score: 0, why: 'Repeats begin as soon as the sample is an appreciable fraction of the repertoire.' },
];

function RpArt({ g }: { g: ReturnType<typeof repertoireRun> }) {
  const w = Math.max(2, Math.min(255, (255 * g.distinct) / RP.species));
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 420 }} aria-label="Fraction of the repertoire recovered">
      <rect x="25" y="20" width="255" height="22" fill="none" stroke={INK} />
      <rect x="25" y="20" width={w.toFixed(1)} height="22" fill={WINE} opacity="0.75" />
      <line x1="25" y1="48" x2={(25 + (255 * g.expDistinct) / RP.species).toFixed(1)} y2="48" stroke={SAGE} strokeWidth="2" />
      <text x="4" y="64" fontSize="8" fill={INK}>{g.coverage.toFixed(1)} % of the repertoire recovered; the lower bar is the expected value</text>
    </svg>
  );
}

const rpCache = new Map<number, ReturnType<typeof repertoireRun>>();
const rpr = (x: number) => {
  if (!rpCache.has(x)) rpCache.set(x, repertoireRun(x));
  return rpCache.get(x) as ReturnType<typeof repertoireRun>;
};

export const RepertoireSampling = makePractical({
  id: 'repertoire-sampling-depth',
  recordTitle: 'Sampling a B cell repertoire',
  conditionLabel: 'cells sampled',
  conditions: [20000, 50000, 100000, 200000].map((x) => ({ value: x, label: `${(x / 1000).toFixed(0)}k` })),
  summaryKey: 'coverage',
  predict: {
    question: 'The sample size is doubled from 100 000 to 200 000 cells in a repertoire of 200 000. Does the number of distinct clones double?',
    options: ['No, because repeats are already common at that depth', 'Yes, sampling is linear', 'No, it falls'],
    answer: 0,
    explain: 'Once a sample is a sizeable fraction of the repertoire, most additional cells are clones already seen.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws B cells one at a time from a model repertoire of {RP.species.toLocaleString('en-GB')} equally likely rearrangements and counts how many distinct clones and how many singletons the sample contains.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the comparison', instruction: 'Against what will you judge the number of clones found?', why: 'A sampling result needs a sampling law to be read against.', options: RP_WAY }),
    (ctx) => {
      const g = rpr(ctx.cond);
      return {
        id: 'coverage',
        kind: 'tune',
        title: 'Measure the coverage',
        instruction: `The sample contains ${g.distinct.toLocaleString('en-GB')} distinct clones out of ${RP.species.toLocaleString('en-GB')}. Set the dial to that as a percentage.`,
        why: 'Coverage is what a repertoire-sequencing study actually reports.',
        min: 0,
        max: 100,
        step: 0.01,
        start: 50,
        unit: '%',
        control: 'coverage',
        truth: g.coverage,
        tolerance: 0.05,
        art: () => <RpArt g={g} />,
      };
    },
    (ctx) => {
      const g = rpr(ctx.cond);
      return {
        id: 'expDistinct',
        kind: 'read',
        title: 'Predict the clones found',
        instruction: `With S = ${RP.species.toLocaleString('en-GB')} and N = ${g.n.toLocaleString('en-GB')}, what does S(1 − (1 − 1/S)^N) predict? (To the nearest whole clone.)`,
        why: 'Every rearrangement is equally likely here, so the occupancy law is exact.',
        art: <div className="pk-formula">S · (1 − (1 − 1/S)^N) = ?</div>,
        truth: g.expDistinct,
        tolerance: 2,
        unit: 'clones',
      };
    },
  ],
  outcome: (ctx) => {
    const g = rpr(ctx.cond);
    return {
      row: { n: g.n, distinct: g.distinct, expDistinct: g.expDistinct, singles: g.singles, expSingles: g.expSingles, coverage: g.coverage, yours: num(ctx, 'expDistinct', g.expDistinct) },
      headline: (
        <p style={{ margin: 0 }}>
          Sampling {g.n.toLocaleString('en-GB')} cells recovered <strong>{g.distinct.toLocaleString('en-GB')} distinct clones</strong> against {g.expDistinct.toFixed(0)} expected, which is {g.coverage.toFixed(1)} % of the repertoire, with {g.singles.toLocaleString('en-GB')} seen only once.
        </p>
      ),
    };
  },
  columns: [
    { key: 'n', label: 'cells sampled', digits: 0 },
    { key: 'distinct', label: 'clones found', digits: 0 },
    { key: 'expDistinct', label: 'clones expected', digits: 0 },
    { key: 'singles', label: 'singletons', digits: 0 },
    { key: 'coverage', label: 'coverage (%)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'coverage', {
      xDomain: [0, 220000],
      yDomain: [0, 100],
      xLabel: 'cells sampled',
      yLabel: 'repertoire recovered (%)',
    }),
});

/* ================================================================== */
/* 3. A randomised vaccine trial                                        */
/* ================================================================== */

export const VT = { arm: 5000, baseline: 0.02, trials: 100, seed: 9109 };

/**
 * A two-arm trial of 5000 people per arm is simulated 100 times. Every
 * participant in the control arm falls ill with probability 0.02 and every
 * vaccinated participant with probability 0.02(1 − VE), each decided by its
 * own uniform draw. Each trial's estimate is 1 − (a/n)/(b/n) and its
 * confidence interval is taken from the log relative risk, so the run
 * reports both the scatter of the estimate and how often the trial would
 * have concluded that the vaccine worked at all.
 */
export function trialRun(ve: number) {
  const rnd = parkMiller(VT.seed + Math.round(100 * ve));
  const pv = VT.baseline * (1 - ve);
  const ests: number[] = [];
  let significant = 0;
  let zeroCase = 0;
  for (let t = 0; t < VT.trials; t++) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < VT.arm; i++) if (rnd() < pv) a += 1;
    for (let i = 0; i < VT.arm; i++) if (rnd() < VT.baseline) b += 1;
    if (a === 0) {
      zeroCase += 1;
      ests.push(1);
      significant += 1;
      continue;
    }
    if (b === 0) {
      ests.push(1 - a / 0.5);
      continue;
    }
    const rr = a / b;
    ests.push(1 - rr);
    const se = Math.sqrt(1 / a - 1 / VT.arm + 1 / b - 1 / VT.arm);
    if (1 - rr * Math.exp(1.96 * se) > 0) significant += 1;
  }
  const mean = ests.reduce((x, y) => x + y, 0) / VT.trials;
  const varr = ests.reduce((x, y) => x + (y - mean) ** 2, 0) / (VT.trials - 1);
  return { ve, ests, mean: 100 * mean, sd: 100 * Math.sqrt(varr), power: (100 * significant) / VT.trials, zeroCase, bias: 100 * (mean - ve) };
}

const VT_WAY = [
  { text: 'Compare the attack rates of the two arms', score: 1, why: 'Efficacy is one minus the ratio of attack rates, which is what randomisation makes comparable.' },
  { text: 'Count the cases in the vaccinated arm alone', score: 0, why: 'Without a control arm there is nothing to compare the count against.' },
];

function VtArt({ g }: { g: ReturnType<typeof trialRun> }) {
  const bins = new Array(20).fill(0);
  for (const e of g.ests) {
    const i = Math.max(0, Math.min(19, Math.floor(((e + 0.5) / 1.5) * 20)));
    bins[i] += 1;
  }
  const max = Math.max(...bins, 1);
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 420 }} aria-label="Distribution of estimated efficacy">
      <line x1="20" y1="86" x2="288" y2="86" stroke={INK} />
      {bins.map((b, i) => (
        <rect key={i} x={20 + i * 13.2} y={86 - (70 * b) / max} width="12" height={(70 * b) / max} fill={WINE} opacity="0.75" />
      ))}
      <line x1={20 + ((g.ve + 0.5) / 1.5) * 264} y1="12" x2={20 + ((g.ve + 0.5) / 1.5) * 264} y2="86" stroke={SAGE} strokeDasharray="3 3" />
      <text x="4" y="97" fontSize="8" fill={INK}>estimated efficacy across {VT.trials} trials, from −50 % to +100 %; the dashed line is the truth</text>
    </svg>
  );
}

const vtCache = new Map<number, ReturnType<typeof trialRun>>();
const vtr = (x: number) => {
  if (!vtCache.has(x)) vtCache.set(x, trialRun(x));
  return vtCache.get(x) as ReturnType<typeof trialRun>;
};

export const VaccineTrial = makePractical({
  id: 'vaccine-trial-estimate',
  recordTitle: 'A randomised vaccine trial',
  conditionLabel: 'true efficacy',
  conditions: [0, 0.3, 0.6, 0.9].map((x) => ({ value: x, label: `${(100 * x).toFixed(0)} %` })),
  summaryKey: 'sd',
  predict: {
    question: 'The true efficacy is 0 %. How often will a trial of this size nonetheless report a confidence interval excluding zero?',
    options: ['About 1 trial in 40, which is the one-sided error rate', 'Never', 'About half the time'],
    answer: 0,
    explain: 'A 95 % two-sided interval leaves 2.5 % on each side, so a useless vaccine still looks effective occasionally.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {VT.trials} independent trials of {VT.arm.toLocaleString('en-GB')} people per arm. Every control participant falls ill with probability {VT.baseline}, and every vaccinated one with probability {VT.baseline}(1 − VE).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the estimator', instruction: 'How is efficacy obtained from a trial?', why: 'Randomisation exists so that two attack rates can be compared directly.', options: VT_WAY }),
    (ctx) => {
      const g = vtr(ctx.cond);
      return {
        id: 'sd',
        kind: 'tune',
        title: 'Measure the scatter',
        instruction: `Across the ${VT.trials} trials the estimated efficacy has a standard deviation of ${g.sd.toFixed(2)} percentage points. Set the dial to it.`,
        why: 'A single trial reports one draw from this distribution.',
        min: 0,
        max: 60,
        step: 0.01,
        start: 30,
        unit: 'points',
        control: 'SD',
        truth: g.sd,
        tolerance: 0.05,
        art: () => <VtArt g={g} />,
      };
    },
    (ctx) => {
      const g = vtr(ctx.cond);
      return {
        id: 'power',
        kind: 'read',
        title: 'Read the hit rate',
        instruction: `In what percentage of the ${VT.trials} trials did the confidence interval for efficacy exclude zero?`,
        why: 'At a true efficacy of zero this is the false-positive rate; above zero it is the power.',
        art: <div className="pk-formula">trials with lower bound &gt; 0, out of {VT.trials}</div>,
        truth: g.power,
        tolerance: 0.5,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = vtr(ctx.cond);
    return {
      row: { ve: 100 * g.ve, mean: g.mean, sd: g.sd, bias: g.bias, power: g.power, yours: num(ctx, 'power', g.power) },
      headline: (
        <p style={{ margin: 0 }}>
          The mean estimate is <strong>{g.mean.toFixed(1)} %</strong> against a true {(100 * g.ve).toFixed(0)} %, scattering by {g.sd.toFixed(1)} points, and {g.power.toFixed(0)} % of trials excluded zero.
        </p>
      ),
    };
  },
  columns: [
    { key: 've', label: 'true efficacy (%)', digits: 0 },
    { key: 'mean', label: 'mean estimate (%)', digits: 1 },
    { key: 'sd', label: 'SD (points)', digits: 2 },
    { key: 'bias', label: 'bias (points)', digits: 2 },
    { key: 'power', label: 'excluded zero (%)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'sd', {
      xDomain: [0, 100],
      yDomain: [0, 60],
      x: (c) => 100 * c,
      xLabel: 'true efficacy (%)',
      yLabel: 'scatter of the estimate (points)',
    }),
});
