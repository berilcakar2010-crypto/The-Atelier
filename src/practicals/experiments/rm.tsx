/**
 * Research Methodology practicals. Each one runs many simulated studies in
 * the browser on seeded data and counts what happens: power against sample
 * size (with the exaggeration of significant estimates), false positives from
 * peeking at the data, and how unreliable measures shrink a correlation.
 * Nothing is faked; the only things that change between runs are the
 * condition, the seed and the learner’s choices.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal CDF (Abramowitz–Stegun erf approximation, error < 1.5e-7). */
export function phi(z: number): number {
  const x = z / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return 0.5 * (1 + Math.sign(x) * y);
}

/* ================================================================== */
/* 1. Power and sample size                                             */
/* ================================================================== */

export const TRUE_D = 0.4;
export const N_STUDIES = 400;

/**
 * Runs 400 two-group studies with n per group, a true standardised effect of
 * 0.4 and outcome SD known to be 1, each analysed with a two-sided z-test at
 * α = 0.05. Returns the power and the mean estimate among significant studies.
 */
export function powerStudies(n: number, seed: number) {
  const r = rng(seed);
  let sig = 0;
  let sumSigEst = 0;
  let sumEst = 0;
  const se = Math.sqrt(2 / n);
  for (let s = 0; s < N_STUDIES; s++) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < n; i++) {
      a += gauss(r) + TRUE_D;
      b += gauss(r);
    }
    const est = a / n - b / n;
    sumEst += est;
    if (Math.abs(est / se) > 1.959964) {
      sig++;
      sumSigEst += est;
    }
  }
  const meanSig = sig ? sumSigEst / sig : NaN;
  return { sig, power: sig / N_STUDIES, meanSig, meanAll: sumEst / N_STUDIES, exaggeration: sig ? meanSig / TRUE_D : NaN };
}
/** Theoretical power of the same two-sided z-test. */
export const powerTheory = (n: number) => phi(TRUE_D * Math.sqrt(n / 2) - 1.959964) + phi(-TRUE_D * Math.sqrt(n / 2) - 1.959964);

const POWER_PLAN = [
  { text: 'Fix n and the test before collecting data', score: 1, why: 'A fixed plan keeps the 5% error rate honest and makes power calculable.' },
  { text: 'Collect data until the result looks significant', score: 0.2, why: 'Optional stopping inflates false positives (see the peeking practical).' },
];

function Studies({ n, seed, cursor }: { n: number; seed: number; cursor: number }) {
  // Draw the first 60 study estimates as dots on a number line, with the significance cut-offs.
  const r = rng(seed);
  const se = Math.sqrt(2 / n);
  const pts: number[] = [];
  for (let s = 0; s < 60; s++) {
    let a = 0;
    let b = 0;
    for (let i = 0; i < n; i++) {
      a += gauss(r) + TRUE_D;
      b += gauss(r);
    }
    pts.push(a / n - b / n);
  }
  const X = (d: number) => 20 + ((d + 1) / 2.6) * 260;
  const cut = 1.959964 * se;
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Estimated effects of 60 simulated studies, with the significance cut-offs">
      <line x1="20" y1="120" x2="280" y2="120" stroke={INK} />
      {[-1, 0, 0.4, 1, 1.6].map((t) => <text key={t} x={X(t)} y="134" fontSize="8" textAnchor="middle" fill={INK}>{t}</text>)}
      <rect x={X(-cut)} y="20" width={Math.max(0, X(cut) - X(-cut))} height="100" fill={CAMEL} opacity="0.2" />
      <line x1={X(TRUE_D)} y1="20" x2={X(TRUE_D)} y2="122" stroke={SAGE} strokeWidth="1.6" strokeDasharray="5 3" />
      {pts.map((d, i) => <circle key={i} cx={X(Math.max(-1, Math.min(1.6, d)))} cy={110 - (i % 15) * 6} r="2.6" fill={Math.abs(d) > cut ? WINE : CAMEL} stroke={INK} strokeWidth="0.3" />)}
      <text x="22" y="156" fontSize="8" fill={INK}>shaded: not significant · dashed: true effect 0.4</text>
      <text x="280" y="14" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const PowerN = makePractical({
  id: 'power-n',
  recordTitle: 'Power and exaggeration against sample size',
  conditionLabel: 'n per group',
  conditions: [10, 20, 50, 100, 200].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'power',
  predict: {
    question: 'With small samples, what do the studies that do reach significance report?',
    options: ['An effect larger than the true one', 'About the true effect', 'An effect smaller than the true one'],
    answer: 0,
    explain: 'Only estimates that happen to come out large clear the bar, so significant small studies exaggerate the effect (the “winner’s curse”).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A treatment truly raises scores by 0.4 standard deviations. Your browser runs 400 independent two-group studies at the sample size you are given and tests each one at α = 0.05. Choose how to plan the studies, read off how many found the effect, and compare the estimates of those that did.
    </p>
  ),
  steps: [
    () => ({ id: 'plan', kind: 'choice', title: 'Plan the studies', instruction: 'How will each study decide when to stop?', why: 'Power only means something for a fixed design.', options: POWER_PLAN }),
    (ctx) => {
      const s = powerStudies(ctx.cond, ctx.seed);
      return {
        id: 'power',
        kind: 'tune',
        title: 'Read the power',
        instruction: `n = ${ctx.cond} per group. ${s.sig} of the ${N_STUDIES} studies were significant. Set the dial to the estimated power.`,
        why: 'Power is the fraction of studies that detect a real effect.',
        min: 0,
        max: 1,
        step: 0.0025,
        start: 0.5,
        unit: '',
        control: 'Power',
        truth: s.power,
        tolerance: 0.005,
        art: (v) => <Studies n={ctx.cond} seed={ctx.seed} cursor={v} />,
      };
    },
    (ctx) => {
      const s = powerStudies(ctx.cond, ctx.seed);
      return {
        id: 'exag',
        kind: 'read',
        title: 'The winner’s curse',
        instruction: `The significant studies estimated the effect at ${s.meanSig.toFixed(3)} on average (all 400 studies: ${s.meanAll.toFixed(3)}). The true effect is 0.4. What is the exaggeration ratio (mean significant estimate ÷ 0.4)?`,
        why: 'Selecting on significance selects lucky overestimates.',
        art: <div className="pk-formula">exaggeration = mean significant estimate / true effect</div>,
        truth: s.exaggeration,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = powerStudies(ctx.cond, ctx.seed);
    return {
      row: { power: s.power, exag: num(ctx, 'exag', s.exaggeration), theory: powerTheory(ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          With n = {ctx.cond} per group, <strong>{(100 * s.power).toFixed(1)}%</strong> of studies found the effect (theory {(100 * powerTheory(ctx.cond)).toFixed(1)}%), and those that did overstated it by a factor of {s.exaggeration.toFixed(2)}. {ctx.cond <= 20 ? 'Small studies mostly miss the effect, and the few that “find” it exaggerate it.' : ctx.cond >= 200 ? 'Large studies nearly always find it, and their estimates are close to the truth.' : 'Compare smaller and larger n to see both curves.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'power', label: 'power (simulated)', digits: 3 },
    { key: 'theory', label: 'power (theory)', digits: 3 },
    { key: 'exag', label: 'exaggeration ratio', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'power', {
      xDomain: [0, 210],
      yDomain: [0, 1],
      xLabel: 'n per group',
      yLabel: 'power',
      curve: Array.from({ length: 101 }, (_, i) => [2 + i * 2, powerTheory(2 + i * 2)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Peeking: optional stopping under a true null                       */
/* ================================================================== */

export const PEEK_STUDIES = 2000;
export const PEEK_NMAX = 100;

/**
 * Runs 2,000 one-sample studies of a true null (mean 0, SD 1), each collecting
 * up to 100 observations and testing |z| > 1.96 at `looks` equally spaced
 * interim analyses; a study stops (and is counted significant) at the first
 * significant look. Returns the false-positive count and rate.
 */
export function peekStudies(looks: number, seed: number) {
  const r = rng(seed);
  const at = new Set(Array.from({ length: looks }, (_, i) => Math.round(((i + 1) * PEEK_NMAX) / looks)));
  let fp = 0;
  for (let s = 0; s < PEEK_STUDIES; s++) {
    let sum = 0;
    for (let i = 1; i <= PEEK_NMAX; i++) {
      sum += gauss(r);
      if (at.has(i) && Math.abs(sum / Math.sqrt(i)) > 1.959964) {
        fp++;
        break;
      }
    }
  }
  return { fp, rate: fp / PEEK_STUDIES };
}

const PEEK_RULE = [
  { text: 'Count every look as a test that could produce a false positive', score: 1, why: 'Each interim analysis is another chance to cross the line by luck.' },
  { text: 'Only the final, stopping analysis counts', score: 0.2, why: 'The analyses you ignored still decided when you stopped.' },
];

function Walk({ looks, seed, cursor }: { looks: number; seed: number; cursor: number }) {
  // Plot the z path of the first 12 simulated studies against n, with ±1.96 and the looks.
  const r = rng(seed);
  const X = (n: number) => 30 + (n / PEEK_NMAX) * 250;
  const Y = (z: number) => 75 - Math.max(-3.5, Math.min(3.5, z)) * 18;
  const paths: string[] = [];
  for (let s = 0; s < 12; s++) {
    let sum = 0;
    const pts: string[] = [];
    for (let i = 1; i <= PEEK_NMAX; i++) {
      sum += gauss(r);
      pts.push(`${i === 1 ? 'M' : 'L'}${X(i).toFixed(1)} ${Y(sum / Math.sqrt(i)).toFixed(1)}`);
    }
    paths.push(pts.join(' '));
  }
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="z statistics of 12 null studies as data accumulate, with the ±1.96 lines and the interim looks">
      {[1.959964, -1.959964].map((z) => <line key={z} x1="30" y1={Y(z)} x2="280" y2={Y(z)} stroke={WINE} strokeDasharray="5 3" />)}
      <line x1="30" y1={Y(0)} x2="280" y2={Y(0)} stroke={INK} strokeWidth="0.6" />
      {Array.from({ length: looks }, (_, i) => Math.round(((i + 1) * PEEK_NMAX) / looks)).map((n) => <line key={n} x1={X(n)} y1="10" x2={X(n)} y2="140" stroke={SAGE} strokeWidth="0.8" />)}
      {paths.map((d, i) => <path key={i} d={d} fill="none" stroke={CAMEL} strokeWidth="0.8" opacity="0.8" />)}
      <text x="30" y="155" fontSize="8" fill={INK}>observations →  (green lines: looks; red: z = ±1.96)</text>
      <text x="280" y="10" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const Peeking = makePractical({
  id: 'peeking',
  recordTitle: 'False-positive rate against the number of interim looks',
  conditionLabel: 'Looks at the data',
  conditions: [1, 2, 5, 10, 20].map((k) => ({ value: k, label: `${k} look${k > 1 ? 's' : ''}` })),
  summaryKey: 'rate',
  predict: {
    question: 'There is no real effect. You test after every 10 observations and stop as soon as p < 0.05. How often will you “find” an effect?',
    options: ['More than 5% of the time', 'Exactly 5% of the time', 'Less than 5% of the time'],
    answer: 0,
    explain: 'Every look is another chance for noise to cross the line, so the overall false-positive rate climbs well above 5%.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Here the null hypothesis is true: the population mean really is 0. Your browser runs 2,000 studies that each collect up to 100 observations and run a z-test at each planned look, stopping at the first p &lt; 0.05. Read how many studies falsely “discover” an effect.
    </p>
  ),
  steps: [
    () => ({ id: 'rule', kind: 'choice', title: 'What counts as a test?', instruction: 'When a study looks at its data several times, which analyses can produce a false positive?', why: 'Simmons and colleagues showed how flexible stopping inflates false positives.', options: PEEK_RULE }),
    (ctx) => {
      const p = peekStudies(ctx.cond, ctx.seed);
      return {
        id: 'rate',
        kind: 'tune',
        title: 'Read the false-positive rate',
        instruction: `${ctx.cond} look${ctx.cond > 1 ? 's' : ''} per study. ${p.fp} of the ${PEEK_STUDIES} null studies stopped with p < 0.05. Set the dial to the false-positive rate.`,
        why: 'Every one of these “discoveries” is false, because there is no effect.',
        min: 0,
        max: 0.5,
        step: 0.0025,
        start: 0.25,
        unit: '',
        control: 'False-positive rate',
        truth: p.rate,
        tolerance: 0.005,
        art: (v) => <Walk looks={ctx.cond} seed={ctx.seed} cursor={v} />,
      };
    },
    (ctx) => {
      const p = peekStudies(ctx.cond, ctx.seed);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Against the nominal 5%',
        instruction: `The false-positive rate was ${p.rate.toFixed(4)}. How many times the nominal α = 0.05 is that?`,
        why: 'A ratio above 1 means the reported p-values understate the chance of a false alarm.',
        art: <div className="pk-formula">inflation = false-positive rate / 0.05</div>,
        truth: p.rate / 0.05,
        tolerance: 0.05,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const p = peekStudies(ctx.cond, ctx.seed);
    return {
      row: { rate: p.rate, ratio: num(ctx, 'ratio', p.rate / 0.05) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} look{ctx.cond > 1 ? 's' : ''}, <strong>{(100 * p.rate).toFixed(1)}%</strong> of studies of a non-existent effect reported one. {ctx.cond === 1 ? 'One planned analysis keeps the rate near the nominal 5%.' : 'Preregistering the stopping rule, or using a sequential design with adjusted thresholds, keeps the error rate at 5%.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'rate', label: 'false-positive rate', digits: 3 },
    { key: 'ratio', label: '× nominal 5%', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'rate', {
      xDomain: [-0.1, 1.4],
      yDomain: [0, 0.4],
      xLabel: 'log₁₀ looks',
      yLabel: 'false-positive rate',
      x: (k) => Math.log10(k),
    }),
});

/* ================================================================== */
/* 3. Reliability attenuates correlation                                */
/* ================================================================== */

export const TRUE_R = 0.5;
export const N_PEOPLE = 1000;

/**
 * Simulates 1,000 people whose true scores correlate 0.5, then measures both
 * with reliability ρ (observed = true + error, error variance chosen so that
 * true variance / observed variance = ρ). Returns the observed correlation,
 * the summary numbers used to compute it, and Spearman’s correction.
 */
export function attenuation(rel: number, seed: number) {
  const r = rng(seed);
  const xs: number[] = [];
  const ys: number[] = [];
  const e = rel >= 1 ? 0 : Math.sqrt((1 - rel) / rel);
  for (let i = 0; i < N_PEOPLE; i++) {
    const tx = gauss(r);
    const ty = TRUE_R * tx + Math.sqrt(1 - TRUE_R ** 2) * gauss(r);
    xs.push(tx + e * gauss(r));
    ys.push(ty + e * gauss(r));
  }
  const mx = xs.reduce((a, b) => a + b, 0) / N_PEOPLE;
  const my = ys.reduce((a, b) => a + b, 0) / N_PEOPLE;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < N_PEOPLE; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  const cov = sxy / (N_PEOPLE - 1);
  const sx = Math.sqrt(sxx / (N_PEOPLE - 1));
  const sy = Math.sqrt(syy / (N_PEOPLE - 1));
  const robs = cov / (sx * sy);
  return { xs, ys, cov, sx, sy, robs, corrected: robs / rel };
}

const REL_FIX = [
  { text: 'Improve the measure (more items, better training) before collecting data', score: 1, why: 'Reliable measures recover the real relationship directly.' },
  { text: 'Collect more participants with the same noisy measures', score: 0.3, why: 'More people make the attenuated correlation more precise, but no larger.' },
];

function Scatter({ xs, ys, cursor }: { xs: number[]; ys: number[]; cursor: number }) {
  const X = (x: number) => 150 + Math.max(-4, Math.min(4, x)) * 30;
  const Y = (y: number) => 85 - Math.max(-4, Math.min(4, y)) * 18;
  return (
    <svg viewBox="0 0 300 170" width="100%" style={{ maxWidth: 400 }} aria-label="Scatter plot of the two observed measures">
      <line x1="30" y1="85" x2="270" y2="85" stroke={INK} strokeWidth="0.5" />
      <line x1="150" y1="10" x2="150" y2="160" stroke={INK} strokeWidth="0.5" />
      {xs.slice(0, 300).map((x, i) => <circle key={i} cx={X(x)} cy={Y(ys[i])} r="1.8" fill={WINE} opacity="0.5" />)}
      <text x="290" y="14" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your r ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const Attenuation = makePractical({
  id: 'reliability-r',
  recordTitle: 'Observed correlation against measurement reliability',
  conditionLabel: 'Reliability ρ',
  conditions: [0.3, 0.5, 0.7, 0.9, 1].map((v) => ({ value: v, label: `ρ = ${v}` })),
  summaryKey: 'robs',
  predict: {
    question: 'Two traits truly correlate at 0.5. You measure both with noisy questionnaires. What correlation will you see?',
    options: ['Lower than 0.5', 'About 0.5', 'Higher than 0.5'],
    answer: 0,
    explain: 'Random measurement error adds variance that is unrelated to the other variable, so the observed correlation shrinks towards 0 (it is attenuated).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser simulates 1,000 people whose true scores on two traits correlate at 0.5, then measures both traits with the reliability you are given. Compute the observed correlation from the covariance and standard deviations, then correct it for unreliability.
    </p>
  ),
  steps: [
    () => ({ id: 'fix', kind: 'choice', title: 'Plan the measurement', instruction: 'Your pilot shows the questionnaires are unreliable. What helps most?', why: 'Sample size cannot fix a biased (attenuated) estimate.', options: REL_FIX }),
    (ctx) => {
      const a = attenuation(ctx.cond, ctx.seed);
      return {
        id: 'robs',
        kind: 'tune',
        title: 'Compute the correlation',
        instruction: `ρ = ${ctx.cond}. The covariance of the observed scores is ${a.cov.toFixed(4)}, and their SDs are ${a.sx.toFixed(4)} and ${a.sy.toFixed(4)}. Set the dial to r = cov / (sₓ s_y).`,
        why: 'Pearson’s r is the covariance divided by both standard deviations.',
        min: 0,
        max: 0.7,
        step: 0.0025,
        start: 0.35,
        unit: '',
        control: 'r',
        truth: a.robs,
        tolerance: 0.005,
        art: (v) => <Scatter xs={a.xs} ys={a.ys} cursor={v} />,
      };
    },
    (ctx) => {
      const a = attenuation(ctx.cond, ctx.seed);
      return {
        id: 'corrected',
        kind: 'read',
        title: 'Correct for attenuation',
        instruction: `Both measures have reliability ${ctx.cond}. Spearman’s correction divides the observed r (${a.robs.toFixed(4)}) by √(ρₓ ρ_y) = ${ctx.cond}. What is the corrected correlation?`,
        why: 'The correction estimates the correlation between the true scores.',
        art: <div className="pk-formula">r_true ≈ r_obs / √(ρₓ ρ_y)</div>,
        truth: a.corrected,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const a = attenuation(ctx.cond, ctx.seed);
    return {
      row: { robs: a.robs, corrected: num(ctx, 'corrected', a.corrected) },
      headline: (
        <p style={{ margin: 0 }}>
          With reliability {ctx.cond}, the observed correlation was <strong>{a.robs.toFixed(3)}</strong> (expected 0.5 × {ctx.cond} = {(TRUE_R * ctx.cond).toFixed(2)}); corrected, {a.corrected.toFixed(3)}. {ctx.cond < 0.6 ? 'Poor measures can hide a real relationship almost entirely.' : 'Good measures keep most of the true relationship.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'robs', label: 'observed r', digits: 3 },
    { key: 'corrected', label: 'corrected r', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'robs', {
      xDomain: [0.2, 1.05],
      yDomain: [0, 0.6],
      xLabel: 'reliability ρ',
      yLabel: 'observed correlation',
      curve: [[0.2, 0.1], [1.05, 0.525]],
    }),
});
