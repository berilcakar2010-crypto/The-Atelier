/**
 * Analytical chemistry practicals. Each one runs the real computation in
 * the browser: four hundred determinations per matrix condition, by an
 * external calibration and by a standard addition, to show which
 * systematic error each method is vulnerable to; a two-hundred-thousand
 * trial Monte Carlo of a k-sigma detection limit, to show what the
 * three-sigma convention actually promises about false positives and
 * false negatives; and numerical integration of two overlapping
 * chromatographic peaks of unequal size, to show where the conventional
 * resolution target of 1.5 comes from.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws (Box–Muller, one value per call, two uniforms consumed). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. Which systematic error each calibration method is open to        */
/* ================================================================== */

export const CAL = { slope: 0.0982857142857143, intercept: 0.0185714285714285, truth: 5.0, spike: 5.0, sigma: 0.004, reps: 400, seed: 8821 };

/**
 * Determines the same sample by an external calibration and by a single
 * standard addition, in a matrix that multiplies the sensitivity by
 * (1 − suppression). Both the noise-free biases and the scatter over
 * `CAL.reps` repeats are reported.
 */
export function matrixRun(supPct: number) {
  const sup = supPct / 100;
  const eff = CAL.slope * (1 - sup);
  const rnd = parkMiller(CAL.seed + Math.round(supPct * 10));
  const g = gauss(rnd);
  let extSq = 0;
  let extSum = 0;
  let saSq = 0;
  let saSum = 0;
  const firstExt: number[] = [];
  for (let i = 0; i < CAL.reps; i++) {
    const sSamp = CAL.intercept * (1 - sup) + eff * CAL.truth + CAL.sigma * g();
    const ext = (sSamp - CAL.intercept) / CAL.slope;
    const sSpk = CAL.intercept * (1 - sup) + eff * (CAL.truth + CAL.spike) + CAL.sigma * g();
    const sa = (sSamp * CAL.spike) / (sSpk - sSamp);
    extSum += ext;
    extSq += (ext - CAL.truth) ** 2;
    saSum += sa;
    saSq += (sa - CAL.truth) ** 2;
    if (i < 40) firstExt.push(ext);
  }
  // Noise-free biases, as percentages of the true concentration.
  const s0 = CAL.intercept * (1 - sup) + eff * CAL.truth;
  const extBias = (100 * ((s0 - CAL.intercept) / CAL.slope - CAL.truth)) / CAL.truth;
  // The standard addition's own bias is the uncorrected blank in
  // concentration units, and it does NOT depend on the matrix at all.
  const saBias = (100 * (CAL.intercept / CAL.slope)) / CAL.truth;
  return {
    supPct,
    extBias,
    saBias,
    extBiasMag: Math.abs(extBias),
    extRms: (100 * Math.sqrt(extSq / CAL.reps)) / CAL.truth,
    saRms: (100 * Math.sqrt(saSq / CAL.reps)) / CAL.truth,
    extMean: extSum / CAL.reps,
    saMean: saSum / CAL.reps,
    firstExt,
  };
}

const CAL_WAY = [
  { text: 'Determine the same simulated sample both ways in each matrix, and separate each method’s noise-free bias from its scatter', score: 1, why: 'Only a simulation with a known truth can show that the two methods fail in different ways, which is the entire question.' },
  { text: 'Compare the two methods on a real sample and take the one that gives the higher recovery', score: 0, why: 'Neither result is known to be right, so a disagreement cannot be attributed, which is why the comparison is run against a known truth here.' },
];

function CalArt({ g }: { g: ReturnType<typeof matrixRun> }) {
  const sx = (v: number) => 20 + ((v - 2) * 270) / 5;
  const bars = [
    { label: 'external', v: g.extMean, c: WINE },
    { label: 'addition', v: g.saMean, c: SAGE },
  ];
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Mean result of each calibration method against the true concentration">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1={sx(CAL.truth).toFixed(1)} y1="18" x2={sx(CAL.truth).toFixed(1)} y2="95" stroke={INK} strokeDasharray="2 2" />
      <text x={(sx(CAL.truth) + 3).toFixed(1)} y="24" fontSize="7" fill={INK}>truth 5.00</text>
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect x="20" y={34 + i * 24} width={Math.max(sx(b.v) - 20, 0).toFixed(1)} height="14" fill={b.c} opacity="0.8" />
          <text x="23" y={44 + i * 24} fontSize="7" fill="#F2EBDD">{b.label} {b.v.toFixed(3)}</text>
        </g>
      ))}
      <text x="20" y="106" fontSize="7" fill={INK}>mg/L recovered, {g.supPct} % sensitivity suppression</text>
    </svg>
  );
}

const calCache = new Map<number, ReturnType<typeof matrixRun>>();
const calr = (x: number) => {
  if (!calCache.has(x)) calCache.set(x, matrixRun(x));
  return calCache.get(x) as ReturnType<typeof matrixRun>;
};

export const CalibrationVsAddition = makePractical({
  id: 'matrix-calibration-choice',
  recordTitle: 'Which error each method is open to',
  conditionLabel: 'sensitivity suppression (%)',
  conditions: [0, 10, 25, 40].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'extBiasMag',
  predict: {
    question: 'A sample matrix suppresses the instrument’s sensitivity. What happens to a determination by an external calibration curve, and to one by standard addition?',
    options: ['The calibration curve reads low in proportion to the suppression, while the standard addition does not', 'Both read low, since the signal is smaller either way', 'The standard addition reads low and the calibration curve does not, since the curve is prepared from pure standards', 'Neither is affected, because both use the same instrument'],
    answer: 0,
    explain: 'An external calibration converts the sample’s signal with a slope measured in pure standards, so a suppressed sensitivity translates directly into a low result. A standard addition measures the slope in the sample itself, so the suppression cancels. What does not cancel in a standard addition is an uncorrected blank, which is a separate and constant bias.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser determines a {CAL.truth.toFixed(2)} mg/L sample {CAL.reps} times by each method, in a matrix that multiplies the sensitivity by one minus this suppression, with noise of {CAL.sigma} absorbance units on every reading. The aqueous calibration has a slope of {CAL.slope.toFixed(5)} L/mg and an intercept of {CAL.intercept.toFixed(5)}.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish which calibration strategy survives a matrix effect?', why: 'Two wrong answers cannot be told apart without a known truth.', options: CAL_WAY }),
    (ctx) => {
      const g = calr(ctx.cond);
      return {
        id: 'bias',
        kind: 'tune',
        title: 'Record the external calibration’s bias',
        instruction: `At ${g.supPct} % suppression the external calibration is biased by ${g.extBias.toFixed(3)} % of the true concentration. Set the dial to the magnitude of that bias.`,
        why: 'This is the error that no amount of replication removes, because it is in the slope rather than in the scatter.',
        min: 0,
        max: 60,
        step: 0.001,
        start: 30,
        unit: '%',
        control: 'external-calibration bias',
        truth: g.extBiasMag,
        tolerance: 0.2,
        art: () => <CalArt g={g} />,
      };
    },
    (ctx) => {
      const g = calr(ctx.cond);
      return {
        id: 'sa',
        kind: 'read',
        title: 'Read off the standard addition’s own bias',
        instruction: 'The standard addition ignores the calibration’s intercept. By what percentage of the true concentration does that bias it, at this suppression? (Three decimals.)',
        why: 'The method that survives the matrix effect has a systematic error of its own, and it is worth knowing that it does not depend on the matrix.',
        art: <div className="pk-formula">bias = (intercept / slope) / c_true</div>,
        truth: g.saBias,
        tolerance: 0.05,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = calr(ctx.cond);
    return {
      row: { supPct: g.supPct, extBiasMag: g.extBiasMag, extRms: g.extRms, saBias: g.saBias, saRms: g.saRms, yours: num(ctx, 'bias', g.extBiasMag) },
      headline: (
        <p style={{ margin: 0 }}>
          At {g.supPct} % suppression the external calibration is <strong>{g.extBias.toFixed(1)} %</strong> in error while the standard addition stays at {g.saBias.toFixed(2)} % — a bias that comes from the uncorrected blank and is the same in every matrix. The addition is three to five times noisier, which is what it costs.
        </p>
      ),
    };
  },
  columns: [
    { key: 'supPct', label: 'sensitivity suppression (%)', digits: 0 },
    { key: 'extBiasMag', label: 'external calibration bias (%)', digits: 3 },
    { key: 'extRms', label: 'external total error (%)', digits: 3 },
    { key: 'saBias', label: 'standard addition bias (%)', digits: 3 },
    { key: 'saRms', label: 'standard addition total error (%)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'extBiasMag', {
      xDomain: [0, 40],
      yDomain: [0, 45],
      xLabel: 'sensitivity suppression (%)',
      yLabel: 'external calibration bias (%)',
    }),
});

/* ================================================================== */
/* 2. What a k-sigma detection limit promises                          */
/* ================================================================== */

export const LOD = { trials: 200000, sr: 0.006969320524371711, slope: 0.0982857142857143, seed: 5507 };

/**
 * Monte Carlo of a k-sigma detection limit: the false-positive rate on
 * pure blanks, and the false-negative rate for samples whose true signal
 * sits at the limit and at twice it.
 */
export function lodRun(k: number) {
  const rnd = parkMiller(LOD.seed + Math.round(k * 7));
  const g = gauss(rnd);
  let fp = 0;
  let fnAt = 0;
  let fnTwice = 0;
  for (let i = 0; i < LOD.trials; i++) {
    if (g() > k) fp++;
    if (k + g() < k) fnAt++;
    if (2 * k + g() < k) fnTwice++;
  }
  return {
    k,
    falsePos: (100 * fp) / LOD.trials,
    falseNegAtLimit: (100 * fnAt) / LOD.trials,
    falseNegAtTwice: (100 * fnTwice) / LOD.trials,
    limit: (k * LOD.sr) / LOD.slope,
  };
}

const LOD_WAY = [
  { text: 'Draw two hundred thousand blanks and two hundred thousand samples at the limit, and count how often each is misclassified', score: 1, why: 'The error rates are the definition of a detection limit, and counting them is the only way to see that they are not symmetric.' },
  { text: 'Measure twenty real blanks and take three times their standard deviation as the limit', score: 0, why: 'That computes the limit without ever asking what it promises, which is the question here.' },
];

function LodArt({ g }: { g: ReturnType<typeof lodRun> }) {
  const sx = (v: number) => 20 + ((v + 3) * 270) / 16;
  const bell = (mu: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -3 + (i * 16) / 80;
      const y = Math.exp(-0.5 * (x - mu) ** 2);
      pts.push(`${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${(92 - y * 62).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="The blank distribution and a sample at the limit, with the critical value between them">
      <line x1="20" y1="92" x2="292" y2="92" stroke={INK} />
      <path d={bell(0)} fill="none" stroke={SAGE} strokeWidth="1" />
      <path d={bell(g.k)} fill="none" stroke={WINE} strokeWidth="1" />
      <line x1={sx(g.k).toFixed(1)} y1="22" x2={sx(g.k).toFixed(1)} y2="92" stroke={INK} strokeDasharray="2 2" />
      <text x="20" y="104" fontSize="7" fill={INK}>blank (left) and a sample at {g.k.toFixed(0)}σ; half of the right curve lies below the line</text>
    </svg>
  );
}

const lodCache = new Map<number, ReturnType<typeof lodRun>>();
const lodr = (x: number) => {
  if (!lodCache.has(x)) lodCache.set(x, lodRun(x));
  return lodCache.get(x) as ReturnType<typeof lodRun>;
};

export const DetectionLimitRates = makePractical({
  id: 'detection-limit-error-rates',
  recordTitle: 'What a detection limit promises',
  conditionLabel: 'multiple of the blank standard deviation',
  conditions: [2, 3, 5, 10].map((x) => ({ value: x, label: `${x}σ` })),
  summaryKey: 'falsePos',
  predict: {
    question: 'A detection limit is set at three blank standard deviations above the blank mean. What is the chance of missing a sample whose true signal sits exactly at that limit?',
    options: ['About half, because its signal falls below the critical value half the time', 'About 0.1 %, the same as the false-positive rate', 'Zero, because its signal equals the critical value', 'About 7 %, from the uncertainty in the blank standard deviation'],
    answer: 0,
    explain: 'The critical value and the sample’s mean signal coincide at the limit, so the sample’s own scatter puts it below the line half the time. Raising k lowers the false-positive rate as fast as you like and leaves this 50 % untouched, which is why a limit of quantitation at ten sigma exists and why "not detected" is not a measurement of zero.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {LOD.trials.toLocaleString('en-GB')} blanks and {LOD.trials.toLocaleString('en-GB')} samples at each of two concentrations, with unit blank noise, and counts how often each lands on the wrong side of a critical value set at this many standard deviations.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find out what a k-sigma detection limit actually promises?', why: 'A convention can only be tested by counting its mistakes.', options: LOD_WAY }),
    (ctx) => {
      const g = lodr(ctx.cond);
      return {
        id: 'fp',
        kind: 'tune',
        title: 'Record the false-positive rate',
        instruction: `At ${g.k}σ, ${g.falsePos.toFixed(4)} % of pure blanks exceed the critical value. Set the dial to that percentage.`,
        why: 'This is the rate the convention is chosen to control, and it is the only one of the two that k improves.',
        min: 0,
        max: 5,
        step: 0.0001,
        start: 3,
        unit: '%',
        control: 'false-positive rate',
        truth: g.falsePos,
        tolerance: 0.05,
        art: () => <LodArt g={g} />,
      };
    },
    (ctx) => {
      const g = lodr(ctx.cond);
      return {
        id: 'fn',
        kind: 'read',
        title: 'Read off the false-negative rate at the limit',
        instruction: `What percentage of samples whose true signal sits exactly at the ${g.k}σ limit are reported as not detected? (One decimal.)`,
        why: 'If this number is near fifty at every k, then the detection limit is not a concentration at which the analyte is reliably seen.',
        art: <div className="pk-formula">P(signal &lt; critical value | mean = critical value)</div>,
        truth: g.falseNegAtLimit,
        tolerance: 1.5,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = lodr(ctx.cond);
    return {
      row: { k: g.k, falsePos: g.falsePos, falseNegAtLimit: g.falseNegAtLimit, falseNegAtTwice: g.falseNegAtTwice, limit: g.limit, yours: num(ctx, 'fp', g.falsePos) },
      headline: (
        <p style={{ margin: 0 }}>
          At {g.k}σ the false-positive rate is <strong>{g.falsePos.toFixed(4)} %</strong> while the false-negative rate at the limit is {g.falseNegAtLimit.toFixed(1)} % — essentially half, whatever k is. Raising k buys certainty about blanks and nothing at all about detection, which is why reporting at the limit needs a higher multiple.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k', label: 'multiple of the blank σ', digits: 0 },
    { key: 'falsePos', label: 'false positives (%)', digits: 4 },
    { key: 'falseNegAtLimit', label: 'false negatives at the limit (%)', digits: 2 },
    { key: 'falseNegAtTwice', label: 'false negatives at twice the limit (%)', digits: 4 },
    { key: 'limit', label: 'implied limit (mg/L)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'falsePos', {
      xDomain: [0, 10],
      yDomain: [0, 2.6],
      xLabel: 'multiple of the blank σ',
      yLabel: 'false positives (%)',
    }),
});

/* ================================================================== */
/* 3. Where the resolution target of 1.5 comes from                    */
/* ================================================================== */

export const RES = { sigma: 1.0, minor: 0.10, grid: 200001, span: 12 };

/**
 * Integrates two Gaussian chromatographic peaks of area 1 and
 * `RES.minor`, separated to give the stated resolution, by the
 * perpendicular-drop method at the valley between them, and reports the
 * error on the smaller peak's area.
 */
export function overlapRun(res: number) {
  const s = RES.sigma;
  const dt = 4 * res * s; // R = 2Δt/(w1+w2) with w = 4σ
  const lo = -RES.span;
  const hi = dt + RES.span;
  const n = RES.grid;
  const h = (hi - lo) / (n - 1);
  const k = 1 / (s * Math.sqrt(2 * Math.PI));
  const tot: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const x = lo + i * h;
    tot[i] = k * Math.exp(-0.5 * (x / s) ** 2) + RES.minor * k * Math.exp(-0.5 * ((x - dt) / s) ** 2);
  }
  // The valley: the minimum of the trace between the two peak maxima.
  const iLo = Math.max(Math.round((0 - lo) / h), 0);
  const iHi = Math.min(Math.round((dt - lo) / h), n - 1);
  let vi = iLo;
  for (let i = iLo; i <= iHi; i++) if (tot[i] < tot[vi]) vi = i;
  // Trapezoidal area from the valley to the end of the trace.
  let area = 0;
  for (let i = vi; i < n - 1; i++) area += 0.5 * (tot[i] + tot[i + 1]) * h;
  const errPct = (100 * (area - RES.minor)) / RES.minor;
  const trace: number[] = [];
  for (let i = 0; i < 160; i++) trace.push(tot[Math.round((i * (n - 1)) / 159)]);
  return { res, dt, valley: lo + vi * h, area, errPct, errMag: Math.abs(errPct), valleyHeight: tot[vi] / tot[iLo], trace, lo, hi };
}

const RES_WAY = [
  { text: 'Simulate two peaks of known area at each resolution and integrate them the way software does, by dropping a perpendicular at the valley', score: 1, why: 'The error can only be measured against areas that are known, and the integration must be the one actually used.' },
  { text: 'Integrate two real overlapping peaks and compare with the sum of their areas', score: 0, why: 'The sum is recovered correctly even when the split between them is badly wrong, so this measures nothing.' },
];

function ResArt({ g }: { g: ReturnType<typeof overlapRun> }) {
  const mx = Math.max(...g.trace);
  const sx = (i: number) => 20 + (i * 272) / 159;
  const d = g.trace.map((v, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${(92 - (v / mx) * 66).toFixed(1)}`).join(' ');
  const vi = ((g.valley - g.lo) / (g.hi - g.lo)) * 159;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Two overlapping chromatographic peaks with the perpendicular drop at the valley">
      <line x1="20" y1="92" x2="292" y2="92" stroke={INK} />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1" />
      <line x1={sx(vi).toFixed(1)} y1="22" x2={sx(vi).toFixed(1)} y2="92" stroke={SAGE} strokeDasharray="2 2" />
      <text x="20" y="104" fontSize="7" fill={INK}>R = {g.res.toFixed(2)}; the minor peak is a tenth of the major one</text>
    </svg>
  );
}

const resCache = new Map<number, ReturnType<typeof overlapRun>>();
const resr = (x: number) => {
  if (!resCache.has(x)) resCache.set(x, overlapRun(x));
  return resCache.get(x) as ReturnType<typeof overlapRun>;
};

export const ResolutionOverlap = makePractical({
  id: 'resolution-integration-error',
  recordTitle: 'Where the target of 1.5 comes from',
  conditionLabel: 'resolution',
  conditions: [0.6, 1.0, 1.5, 2.0].map((x) => ({ value: x, label: `${x.toFixed(1)}` })),
  summaryKey: 'errMag',
  predict: {
    question: 'Two chromatographic peaks overlap, one a tenth the area of the other, and the software integrates them by dropping a perpendicular at the valley between them. What happens to the smaller peak’s area as the resolution falls?',
    options: ['It is increasingly under-reported, because the larger peak’s tail is assigned to the wrong side of the drop', 'It is increasingly over-reported, because part of the larger peak is counted with it', 'It stays correct, because the total area is conserved', 'It becomes noisier but stays correct on average'],
    answer: 0,
    explain: 'The perpendicular drop puts the valley in the wrong place when the peaks are unequal: it falls closer to the smaller peak than the true boundary, so part of the smaller peak is assigned to the larger and the loss is one-sided. The total area is indeed conserved, which is exactly why integrating the sum reveals nothing.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds two Gaussian peaks of area 1.000 and {RES.minor.toFixed(2)} on a {RES.grid.toLocaleString('en-GB')}-point grid, separated to give this resolution, finds the valley between them and integrates from there to the end of the trace — the perpendicular-drop method that chromatography software uses by default.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure what incomplete resolution costs a quantitative result?', why: 'The split between two overlapping peaks is wrong even when their sum is right.', options: RES_WAY }),
    (ctx) => {
      const g = resr(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Record the error on the smaller peak',
        instruction: `At R = ${g.res.toFixed(2)} the perpendicular drop reports the minor peak ${g.errPct.toFixed(3)} % in error. Set the dial to the magnitude of that error.`,
        why: 'This is the quantitative cost of incomplete resolution, and it is what the conventional target of 1.5 is chosen to make negligible.',
        min: 0,
        max: 60,
        step: 0.001,
        start: 30,
        unit: '%',
        control: 'minor-peak area error',
        truth: g.errMag,
        tolerance: 0.3,
        art: () => <ResArt g={g} />,
      };
    },
    (ctx) => {
      const g = resr(ctx.cond);
      return {
        id: 'valley',
        kind: 'read',
        title: 'Read off where the valley sits',
        instruction: `How far from the major peak’s centre, in units of its standard deviation, does the valley fall at R = ${g.res.toFixed(2)}? (Three decimals.)`,
        why: 'If the valley were the true boundary the split would be exact; it is not, and seeing where it sits explains why the error is one-sided.',
        art: <div className="pk-formula">the minimum of the summed trace between the two maxima</div>,
        truth: g.valley,
        tolerance: 0.06,
        unit: 'σ',
      };
    },
  ],
  outcome: (ctx) => {
    const g = resr(ctx.cond);
    return {
      row: { res: g.res, errMag: g.errMag, errPct: g.errPct, valley: g.valley, area: g.area, yours: num(ctx, 'err', g.errMag) },
      headline: (
        <p style={{ margin: 0 }}>
          At R = {g.res.toFixed(2)} the minor peak is reported <strong>{g.errPct.toFixed(2)} %</strong> in error, with the valley at {g.valley.toFixed(2)}σ from the major peak rather than at the true boundary. By R = 1.5 the error is a fifth of a per cent; at R = 0.6 it is over forty.
        </p>
      ),
    };
  },
  columns: [
    { key: 'res', label: 'resolution', digits: 2 },
    { key: 'errMag', label: 'minor-peak error (%)', digits: 3 },
    { key: 'valley', label: 'valley position (σ from the major peak)', digits: 3 },
    { key: 'area', label: 'minor area reported (true 0.1000)', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'errMag', {
      xDomain: [0, 2],
      yDomain: [0, 45],
      xLabel: 'resolution',
      yLabel: 'minor-peak error (%)',
    }),
});
