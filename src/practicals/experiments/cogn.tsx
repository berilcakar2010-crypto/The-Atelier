/**
 * Cognitive Neuroscience practicals. Each one runs the real computation
 * in the browser: a canonical haemodynamic response convolved with an
 * event train whose intervals are jittered while the event count is held
 * fixed, to measure how much detection efficiency a design gains for
 * nothing; an equal-variance signal detection observer whose criterion
 * is moved at a fixed true sensitivity, to measure how badly a hit rate
 * alone misreports memory; and the closed-form first-passage statistics
 * of a two-boundary diffusion, to trace the speed–accuracy trade-off as
 * a single parameter rather than as a strategy.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { normalCdf, normalQuantile } from '../../lib/stats';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Round half away from zero, so that the TypeScript and Python ports bin an onset identically. */
const binIndex = (x: number) => Math.floor(x + 0.5);

/* ================================================================== */
/* 1. What jitter buys a design, at no cost in scanning time           */
/* ================================================================== */

export const FMRI = { tr: 1.0, dur: 600.0, kernel: 32.0, meanIsi: 4.0, events: 140, reps: 40, seed: 4242, onset: 10.0 };

const gammaPdf = (t: number, a: number) => {
  // Γ(a) for the integer shapes used here (6 and 16).
  let g = 1;
  for (let i = 2; i < a; i += 1) g *= i;
  return (Math.pow(t, a - 1) * Math.exp(-t)) / g;
};
/** The canonical double-gamma haemodynamic response at time t seconds. */
export const hrf = (t: number) => (t > 0 ? gammaPdf(Math.max(t, 1e-9), 6) - gammaPdf(Math.max(t, 1e-9), 16) / 6 : 0);

/** Park–Miller minimal standard generator, so that every run is reproducible across ports. */
export const parkMillerSeq = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const KERNEL: number[] = [];
for (let t = 0; t < FMRI.kernel; t += FMRI.tr) KERNEL.push(hrf(t));
const NSCAN = Math.round(FMRI.dur / FMRI.tr);

/** One realisation: places the fixed number of events with jittered, rescaled intervals and returns the detection efficiency. */
export const fmriRealisation = (jitter: number, rnd: () => number) => {
  const iv: number[] = [];
  for (let i = 0; i < FMRI.events; i += 1) iv.push(FMRI.meanIsi + jitter * (rnd() - 0.5) * 2);
  const tot = iv.reduce((a, b) => a + b, 0);
  const scale = (FMRI.events * FMRI.meanIsi) / tot;
  const stick = new Array<number>(NSCAN).fill(0);
  let time = FMRI.onset;
  let placed = 0;
  for (const v of iv) {
    const idx = binIndex(time / FMRI.tr);
    if (idx >= 0 && idx < NSCAN) {
      stick[idx] = 1;
      placed += 1;
    }
    time += v * scale;
  }
  const x = new Array<number>(NSCAN).fill(0);
  for (let i = 0; i < NSCAN; i += 1) {
    if (stick[i] === 0) continue;
    for (let k = 0; k < KERNEL.length && i + k < NSCAN; k += 1) x[i + k] += KERNEL[k];
  }
  let m = 0;
  for (let i = 0; i < NSCAN; i += 1) m += x[i];
  m /= NSCAN;
  let eff = 0;
  for (let i = 0; i < NSCAN; i += 1) eff += (x[i] - m) * (x[i] - m);
  return { eff, placed, x: x.map((v) => v - m) };
};

/** Averages the detection efficiency over the fixed number of realisations and keeps the first for the chart. */
export function fmriRun(jitter: number) {
  const rnd = parkMillerSeq(FMRI.seed);
  const effs: number[] = [];
  let placed = 0;
  let first: number[] = [];
  for (let i = 0; i < FMRI.reps; i += 1) {
    const r = fmriRealisation(jitter, rnd);
    effs.push(r.eff);
    placed = r.placed;
    if (i === 0) first = r.x;
  }
  const eff = effs.reduce((a, b) => a + b, 0) / effs.length;
  const sd = Math.sqrt(effs.reduce((a, b) => a + (b - eff) * (b - eff), 0) / effs.length);
  return { jitter, eff, sd, placed, trace: first };
}

const FMRI_BASE = 1.716203326289833;

const FMRI_WAY = [
  { text: 'Hold the number of events fixed and rescale the jittered intervals so the train still spans the scan', score: 1, why: 'Only then is jitter the single thing that differs, so the gain cannot be attributed to more events or a longer train.' },
  { text: 'Draw jittered intervals and let the event count fall where it may', score: 0, why: 'The count then rises with jitter, because short intervals outnumber long ones in the placement, and the comparison is confounded.' },
  { text: 'Compare a jittered design with a periodic one at a longer scan duration', score: 0, why: 'Extra scanning time improves any design and is exactly the cost the exercise is meant to avoid.' },
];

function FmriArt({ g }: { g: ReturnType<typeof fmriRun> }) {
  const n = 240;
  const lo = Math.min(...g.trace.slice(0, n));
  const hi = Math.max(...g.trace.slice(0, n));
  const px = (i: number) => 20 + (i / (n - 1)) * 265;
  const py = (v: number) => 62 - ((v - lo) / Math.max(hi - lo, 1e-9)) * 48;
  let d = '';
  for (let i = 0; i < n; i += 1) d += `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)},${py(g.trace[i]).toFixed(1)} `;
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Predicted BOLD time course for the event train">
      <line x1="20" y1="62" x2="285" y2="62" stroke={INK} strokeWidth="0.6" />
      <path d={d.trim()} fill="none" stroke={g.jitter > 0 ? SAGE : WINE} strokeWidth="1.1" />
      <text x="20" y="74" fontSize="7" fill={INK}>
        first four minutes of the demeaned regressor; jitter ±{g.jitter.toFixed(1)} s, {g.placed} events, efficiency {g.eff.toFixed(3)}
      </text>
    </svg>
  );
}

const fmriCache = new Map<number, ReturnType<typeof fmriRun>>();
const fmr = (x: number) => {
  if (!fmriCache.has(x)) fmriCache.set(x, fmriRun(x));
  return fmriCache.get(x) as ReturnType<typeof fmriRun>;
};

export const DesignJitterEfficiency = makePractical({
  id: 'fmri-design-jitter-efficiency',
  recordTitle: 'What jitter buys a design, at no cost in scanning time',
  conditionLabel: 'interval jitter (± s)',
  conditions: [0, 1, 2, 3.5].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'eff',
  predict: {
    question: 'An event train of exactly 140 events is placed over a ten-minute scan, with a mean interval of 4 s. The intervals are then jittered, and rescaled so that the train still spans the same time and the event count is unchanged. What happens to the detection efficiency of the convolved regressor?',
    options: [
      'It rises severalfold, because the predicted signal acquires variance that a periodic train has no way to produce',
      'It is unchanged, because the same events occur over the same scan and the haemodynamic response is linear',
      'It falls, because irregular timing makes the response harder to model',
      'It rises and then falls, because very large jitter produces intervals too short for the response to recover',
    ],
    answer: 0,
    explain: 'Detection efficiency is the sum of squares of the demeaned convolved regressor. A periodic train at 4 s produces responses that overlap identically everywhere, so after the first ten seconds the predicted signal is almost flat and contributes almost no variance. Jittering creates stretches where events bunch and stretches where they are sparse, so the predicted signal rises and falls, and it is that variation the regression exploits. The gain here is a factor of four for a reordering of the same events.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser convolves a {FMRI.events}-event train with the canonical double-gamma response over {(FMRI.dur / 60).toFixed(0)} minutes at a {FMRI.tr.toFixed(0)} s repetition time, averaging {FMRI.reps} realisations from a fixed seed. The event count and the span are held constant; only the jitter changes.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you isolate the effect of jitter itself?', why: 'Jitter changes the event count unless the intervals are rescaled, and then the comparison measures two things at once.', options: FMRI_WAY }),
    (ctx) => {
      const g = fmr(ctx.cond);
      return {
        id: 'eff',
        kind: 'tune',
        title: 'Record the detection efficiency',
        instruction: `At a jitter of ±${g.jitter} s the mean detection efficiency over ${FMRI.reps} realisations is ${g.eff.toFixed(6)}. Set the dial to that value.`,
        why: 'This is the quantity that decides how many participants the experiment needs, and it is set by the design rather than by the scanner.',
        min: 0,
        max: 10,
        step: 0.000001,
        start: 2,
        unit: '',
        control: 'detection efficiency',
        truth: g.eff,
        tolerance: 0.0005,
        art: () => <FmriArt g={g} />,
      };
    },
    (ctx) => {
      const g = fmr(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Read off the gain over the periodic design',
        instruction: 'By what factor does this design’s efficiency exceed that of the unjittered train? (Four decimals.)',
        why: 'The ratio is what the design change bought, and it bought it without one extra second of scanning.',
        art: <div className="pk-formula">E(jitter) ÷ E(0), with E = x′x for the demeaned convolved regressor</div>,
        truth: g.eff / FMRI_BASE,
        tolerance: 0.0005,
        unit: '×',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fmr(ctx.cond);
    return {
      row: { jitter: g.jitter, eff: g.eff, sd: g.sd, ratio: g.eff / FMRI_BASE, placed: g.placed, yours: num(ctx, 'eff', g.eff) },
      headline: (
        <p style={{ margin: 0 }}>
          A jitter of ±{g.jitter} s gives a detection efficiency of <strong>{g.eff.toFixed(4)}</strong> against {FMRI_BASE.toFixed(4)} for the periodic train, a factor of {(g.eff / FMRI_BASE).toFixed(4)}, with {g.placed} events placed in both and a between-realisation standard deviation of {g.sd.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'jitter', label: 'jitter (± s)', digits: 1 },
    { key: 'placed', label: 'events placed', digits: 0 },
    { key: 'eff', label: 'detection efficiency', digits: 6 },
    { key: 'sd', label: 'standard deviation across runs', digits: 6 },
    { key: 'ratio', label: 'gain over periodic', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'eff', {
      xDomain: [0, 3.5],
      yDomain: [0, 7.5],
      xLabel: 'interval jitter (± s)',
      yLabel: 'detection efficiency',
    }),
});

/* ================================================================== */
/* 2. What a hit rate reports when the criterion moves                 */
/* ================================================================== */

export const SDT = { dTrue: 1.5, floorFa: 0.01 };

/** Hit and false alarm rates for an equal-variance observer at criterion c with true sensitivity d. */
export const sdtRates = (c: number, d = SDT.dTrue) => ({ h: 1 - normalCdf(c - d / 2), f: 1 - normalCdf(c + d / 2) });

/** Recovers the sensitivity and criterion, and the sensitivity a hit rate alone would imply. */
export function sdtRun(c: number) {
  const { h, f } = sdtRates(c);
  const dp = normalQuantile(h) - normalQuantile(f);
  const naive = normalQuantile(h) - normalQuantile(SDT.floorFa);
  return {
    c,
    hit: 100 * h,
    fa: 100 * f,
    dp,
    naive,
    bias: (100 * (naive - SDT.dTrue)) / SDT.dTrue,
    acc: 100 * 0.5 * (h + (1 - f)),
  };
}

const SDT_WAY = [
  { text: 'Compute the sensitivity from both rates and compare it with what the hit rate alone would imply', score: 1, why: 'The point of the exercise is the gap between the two, and only computing both exposes it.' },
  { text: 'Report the hit rate and note whether it changed', score: 0, why: 'That is the error being demonstrated: the hit rate moves by 36 points while the sensitivity does not move at all.' },
  { text: 'Report overall accuracy, since it uses both kinds of trial', score: 0, why: 'Accuracy is a non-monotone function of criterion at fixed sensitivity, so it rises and then falls across this range.' },
];

function SdtArt({ g }: { g: ReturnType<typeof sdtRun> }) {
  const px = (z: number) => 150 + z * 42;
  const py = (p: number) => 62 - p * 115;
  const pdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
  const path = (mu: number) => {
    let d = '';
    for (let k = 0; k <= 80; k += 1) {
      const z = -3.2 + (6.4 * k) / 80;
      d += `${k === 0 ? 'M' : 'L'}${px(z).toFixed(1)},${py(pdf(z - mu)).toFixed(1)} `;
    }
    return d.trim();
  };
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Signal detection distributions and criterion">
      <line x1="15" y1="62" x2="285" y2="62" stroke={INK} strokeWidth="0.6" />
      <path d={path(-SDT.dTrue / 2)} fill="none" stroke={INK} strokeWidth="1" />
      <path d={path(SDT.dTrue / 2)} fill="none" stroke={SAGE} strokeWidth="1" />
      <line x1={px(g.c)} y1="12" x2={px(g.c)} y2="62" stroke={WINE} strokeWidth="1.2" />
      <text x="15" y="74" fontSize="7" fill={INK}>
        criterion {g.c.toFixed(1)}: hits {g.hit.toFixed(1)} %, false alarms {g.fa.toFixed(1)} %, d′ {g.dp.toFixed(3)}
      </text>
    </svg>
  );
}

const sdtCache = new Map<number, ReturnType<typeof sdtRun>>();
const sdr = (x: number) => {
  if (!sdtCache.has(x)) sdtCache.set(x, sdtRun(x));
  return sdtCache.get(x) as ReturnType<typeof sdtRun>;
};

export const RecognitionCriterionShift = makePractical({
  id: 'recognition-criterion-shift',
  recordTitle: 'What a hit rate reports when only the criterion moves',
  conditionLabel: 'response criterion',
  conditions: [-1, -0.5, 0, 0.5].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'bias',
  predict: {
    question: 'An equal-variance observer has a true sensitivity of exactly 1.5 throughout. Only the response criterion is moved, from −1.0 to +0.5. What happens to the hit rate and to the recovered sensitivity?',
    options: [
      'The hit rate falls from 96 % to 60 % while the recovered sensitivity stays at 1.5',
      'Both fall, because a stricter criterion makes the observer less sensitive',
      'The hit rate falls and the recovered sensitivity rises, because false alarms fall faster',
      'Neither changes, because the criterion affects only confidence ratings',
    ],
    answer: 0,
    explain: 'Sensitivity is the distance between the two evidence distributions and the criterion is where the cut is placed; they are independent by construction. Moving the cut moves hits and false alarms together, so the hit rate changes by 36 percentage points while z(H) − z(F) does not change at all. A measure that uses only the hit rate therefore reports a change in memory where there is none.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places two unit-variance evidence distributions {SDT.dTrue.toFixed(1)} apart and moves the decision criterion between them, reporting the hit rate, the false alarm rate, the recovered sensitivity and the sensitivity a hit rate alone would imply if false alarms were assumed to sit at {(100 * SDT.floorFa).toFixed(0)} %.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish what the hit rate alone reports?', why: 'The whole point is a comparison between two estimates, so both have to be computed.', options: SDT_WAY }),
    (ctx) => {
      const g = sdr(ctx.cond);
      return {
        id: 'bias',
        kind: 'tune',
        title: 'Record the overestimate',
        instruction: `At a criterion of ${g.c}, a hit-rate-only estimate of sensitivity overstates the true 1.5 by ${g.bias.toFixed(4)} %. Set the dial to that value.`,
        why: 'The bias is systematic and one-directional, which makes it far more dangerous than noise.',
        min: 0,
        max: 220,
        step: 0.0001,
        start: 100,
        unit: '%',
        control: 'overestimate of sensitivity',
        truth: g.bias,
        tolerance: 0.01,
        art: () => <SdtArt g={g} />,
      };
    },
    (ctx) => {
      const g = sdr(ctx.cond);
      return {
        id: 'dp',
        kind: 'read',
        title: 'Read off the recovered sensitivity',
        instruction: 'What sensitivity does z(H) − z(F) recover at this criterion? (Three decimals.)',
        why: 'It is the same at every criterion, which is the entire argument for reporting it rather than the hit rate.',
        art: <div className="pk-formula">d′ = z(H) − z(F), against the true 1.5</div>,
        truth: g.dp,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sdr(ctx.cond);
    return {
      row: { c: g.c, hit: g.hit, fa: g.fa, dp: g.dp, naive: g.naive, bias: g.bias, acc: g.acc, yours: num(ctx, 'bias', g.bias) },
      headline: (
        <p style={{ margin: 0 }}>
          At a criterion of {g.c} the observer hits {g.hit.toFixed(2)} % and false-alarms {g.fa.toFixed(2)} %. The recovered sensitivity is <strong>{g.dp.toFixed(3)}</strong>, unchanged, while a hit-rate-only estimate gives {g.naive.toFixed(3)} — an overstatement of {g.bias.toFixed(2)} %. Accuracy is {g.acc.toFixed(2)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'c', label: 'criterion', digits: 1 },
    { key: 'hit', label: 'hit rate (%)', digits: 4 },
    { key: 'fa', label: 'false alarm rate (%)', digits: 4 },
    { key: 'dp', label: 'recovered d′', digits: 4 },
    { key: 'bias', label: 'hit-rate-only overestimate (%)', digits: 4 },
    { key: 'acc', label: 'accuracy (%)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'bias', {
      xDomain: [-1, 0.5],
      yDomain: [0, 180],
      xLabel: 'response criterion',
      yLabel: 'overestimate of sensitivity (%)',
    }),
});

/* ================================================================== */
/* 3. Speed and accuracy as one parameter                              */
/* ================================================================== */

export const DDM = { v: 0.3, s: 1.0 };

/** Closed-form first-passage statistics of an unbiased two-boundary diffusion. */
export function ddmRun(a: number) {
  const k = (DDM.v * a) / (DDM.s * DDM.s);
  return {
    a,
    k,
    err: 100 / (1 + Math.exp(k)),
    mdt: (a / (2 * DDM.v)) * Math.tanh(k / 2),
  };
}

const DDM_WAY = [
  { text: 'Compute the error rate and the mean decision time from the same parameter set and report both', score: 1, why: 'The trade-off is only visible when the two outputs of one parameter change are read together.' },
  { text: 'Report the error rate and hold the decision time fixed by design', score: 0, why: 'The decision time is not a free design choice here; it follows from the boundary that sets the error rate.' },
  { text: 'Fit the boundary to the error rate and then measure the decision time separately', score: 0, why: 'That treats one prediction as an input and discards the test, which was that three quantities follow from three parameters.' },
];

function DdmArt({ g }: { g: ReturnType<typeof ddmRun> }) {
  const px = (t: number) => 20 + (t / 1.6) * 265;
  const py = (v: number) => 37 - (v / 2.6) * 25;
  let d = '';
  for (let i = 0; i <= 60; i += 1) {
    const t = (1.6 * i) / 60;
    d += `${i === 0 ? 'M' : 'L'}${px(t).toFixed(1)},${py(DDM.v * t).toFixed(1)} `;
  }
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Diffusion boundaries and mean evidence path">
      <line x1="20" y1={py(g.a / 2)} x2="285" y2={py(g.a / 2)} stroke={WINE} strokeWidth="1" />
      <line x1="20" y1={py(-g.a / 2)} x2="285" y2={py(-g.a / 2)} stroke={WINE} strokeWidth="1" />
      <line x1="20" y1={py(0)} x2="285" y2={py(0)} stroke={INK} strokeWidth="0.4" strokeDasharray="2 2" />
      <path d={d.trim()} fill="none" stroke={SAGE} strokeWidth="1.1" />
      <text x="20" y="74" fontSize="7" fill={INK}>
        boundary separation {g.a.toFixed(2)}, k = {g.k.toFixed(3)}: {g.err.toFixed(2)} % errors in {g.mdt.toFixed(3)} s
      </text>
    </svg>
  );
}

const ddmCache = new Map<number, ReturnType<typeof ddmRun>>();
const ddr = (x: number) => {
  if (!ddmCache.has(x)) ddmCache.set(x, ddmRun(x));
  return ddmCache.get(x) as ReturnType<typeof ddmRun>;
};

export const BoundarySpeedAccuracy = makePractical({
  id: 'drift-boundary-speed-accuracy',
  recordTitle: 'Speed and accuracy as one parameter of a decision',
  conditionLabel: 'boundary separation',
  conditions: [0.8, 1.2, 1.6, 2.4].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'err',
  predict: {
    question: 'An unbiased two-boundary diffusion has a drift rate of 0.3 and unit noise. The boundary separation is raised from 0.8 to 2.4. What happens to the error rate and the mean decision time?',
    options: [
      'Errors fall from 44.0 % to 32.7 % while the decision time rises from 0.159 s to 1.381 s',
      'Both fall, because a wider boundary collects more evidence in less time',
      'Errors fall and the decision time is unchanged, since the drift rate did not change',
      'Errors rise, because more evidence means more opportunity for noise to cross the wrong boundary',
    ],
    answer: 0,
    explain: 'The error rate is 1/(1 + e^k) with k = va/s², which falls as the boundary widens, and the mean decision time is (a/2v)·tanh(k/2), which rises. One parameter moves both, in opposite directions, which is why the speed–accuracy trade-off is a property of the decision process rather than a strategy layered on top of it. Note the asymmetry of the prices: tripling the boundary buys 11 percentage points of accuracy and costs a factor of 8.7 in time.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser evaluates the closed-form first-passage statistics of an unbiased Wiener diffusion at a drift rate of {DDM.v} and unit noise, with no non-decision time. Changing the condition changes the boundary separation and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the trade-off?', why: 'A single dependent variable cannot show a trade-off, because both outputs follow from the same parameter.', options: DDM_WAY }),
    (ctx) => {
      const g = ddr(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Record the error rate',
        instruction: `At a boundary separation of ${g.a} the predicted error rate is ${g.err.toFixed(5)} %. Set the dial to that value.`,
        why: 'This is one of the two numbers a boundary change produces, and reading it alone is how a policy difference gets mistaken for a processing difference.',
        min: 0,
        max: 50,
        step: 0.00001,
        start: 40,
        unit: '%',
        control: 'error rate',
        truth: g.err,
        tolerance: 0.002,
        art: () => <DdmArt g={g} />,
      };
    },
    (ctx) => {
      const g = ddr(ctx.cond);
      return {
        id: 'mdt',
        kind: 'read',
        title: 'Read off the mean decision time',
        instruction: 'What is the mean decision time at this boundary separation, in seconds? (Four decimals.)',
        why: 'It is the price of the accuracy just recorded, and the two together are the trade-off.',
        art: <div className="pk-formula">T = (a ÷ 2v) · tanh(k ÷ 2), with k = va ÷ s²</div>,
        truth: g.mdt,
        tolerance: 0.0005,
        unit: 's',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ddr(ctx.cond);
    return {
      row: { a: g.a, k: g.k, err: g.err, mdt: g.mdt, yours: num(ctx, 'err', g.err) },
      headline: (
        <p style={{ margin: 0 }}>
          A boundary separation of {g.a} gives k = {g.k.toFixed(3)}, an error rate of <strong>{g.err.toFixed(3)} %</strong> and a mean decision time of {g.mdt.toFixed(4)} s. One parameter sets both, which is why a reaction time reported without an accuracy is uninterpretable.
        </p>
      ),
    };
  },
  columns: [
    { key: 'a', label: 'boundary separation', digits: 2 },
    { key: 'k', label: 'k = va/s²', digits: 4 },
    { key: 'err', label: 'error rate (%)', digits: 5 },
    { key: 'mdt', label: 'mean decision time (s)', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'err', {
      xDomain: [0.8, 2.4],
      yDomain: [30, 46],
      xLabel: 'boundary separation',
      yLabel: 'error rate (%)',
    }),
});
