/**
 * Human Physiology practicals. Each one runs the real computation in the
 * browser: a Hodgkin–Huxley membrane stimulated for different durations
 * to trace a strength–duration curve; a clearance measurement repeated
 * with noisy samples to show how the error of the estimate falls with
 * the number of collections; and the oxygen cascade solved as a fixed
 * point so that a venous admixture produces its own arterial oxygen.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws from a uniform generator (Box–Muller, one value per call, two uniforms consumed). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. The strength–duration curve of an excitable membrane              */
/* ================================================================== */

export const HH = {
  cm: 1, gNa: 120, gK: 36, gL: 0.3, eNa: 50, eK: -77, eL: -54.387,
  v0: -65, dt: 0.005, tEnd: 20, tOn: 1, iters: 40, iMax: 200,
};

const safe = (num_: number, den: number) => (Math.abs(den) < 1e-9 ? 0.1 : num_ / den);

/** Hodgkin–Huxley rate constants at the model's reference temperature. */
export function rates(v: number) {
  const am = safe(0.1 * (v + 40), 1 - Math.exp(-(v + 40) / 10));
  const bm = 4 * Math.exp(-(v + 65) / 18);
  const ah = 0.07 * Math.exp(-(v + 65) / 20);
  const bh = 1 / (1 + Math.exp(-(v + 35) / 10));
  const an = safe(0.01 * (v + 55), 1 - Math.exp(-(v + 55) / 10));
  const bn = 0.125 * Math.exp(-(v + 65) / 80);
  return { am, bm, ah, bh, an, bn };
}

/**
 * One stimulation of the membrane: a square current of `amp` µA/cm² for
 * `dur` ms, applied at t = 1 ms, integrated by forward Euler. Returns
 * the peak voltage and the trace.
 */
export function hhRun(amp: number, dur: number) {
  const { am, bm, ah, bh, an, bn } = rates(HH.v0);
  let v = HH.v0;
  let m = am / (am + bm);
  let h = ah / (ah + bh);
  let n = an / (an + bn);
  const steps = Math.round(HH.tEnd / HH.dt);
  let peak = v;
  const trace: [number, number][] = [];
  for (let i = 0; i < steps; i++) {
    const t = i * HH.dt;
    const iStim = t >= HH.tOn && t < HH.tOn + dur ? amp : 0;
    const k = rates(v);
    const iNa = HH.gNa * m ** 3 * h * (v - HH.eNa);
    const iK = HH.gK * n ** 4 * (v - HH.eK);
    const iL = HH.gL * (v - HH.eL);
    const dv = (iStim - iNa - iK - iL) / HH.cm;
    v += HH.dt * dv;
    m += HH.dt * (k.am * (1 - m) - k.bm * m);
    h += HH.dt * (k.ah * (1 - h) - k.bh * h);
    n += HH.dt * (k.an * (1 - n) - k.bn * n);
    if (v > peak) peak = v;
    if (i % 40 === 0) trace.push([t, v]);
  }
  return { peak, fired: peak > 0, trace };
}

/** Threshold current for a given stimulus duration, by bisection on the amplitude. */
export function thresholdRun(dur: number) {
  let lo = 0;
  let hi = HH.iMax;
  for (let i = 0; i < HH.iters; i++) {
    const mid = (lo + hi) / 2;
    if (hhRun(mid, dur).fired) hi = mid;
    else lo = mid;
  }
  const iThresh = (lo + hi) / 2;
  const at = hhRun(iThresh * 1.02, dur);
  return { dur, iThresh, charge: iThresh * dur, peak: at.peak, trace: at.trace };
}

const HH_WAY = [
  { text: 'Bisect on the current amplitude at each duration and record where a spike first appears', score: 1, why: 'The threshold is a boundary, and bisection finds a boundary to any precision you ask for.' },
  { text: 'Apply one large current at each duration and read the peak voltage', score: 0, why: 'A suprathreshold current always gives a full spike, so the peak says nothing about where the threshold is.' },
];

function HhArt({ g }: { g: ReturnType<typeof thresholdRun> }) {
  const sx = (t: number) => 20 + (t * 270) / HH.tEnd;
  const sy = (v: number) => 95 - ((v + 80) * 75) / 130;
  const d = g.trace.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Membrane voltage just above threshold">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1="20" y1={sy(0).toFixed(1)} x2="292" y2={sy(0).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>time (ms) →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>{g.dur} ms stimulus, 2 % above threshold</text>
    </svg>
  );
}

const hhCache = new Map<number, ReturnType<typeof thresholdRun>>();
const hhr = (x: number) => {
  if (!hhCache.has(x)) hhCache.set(x, thresholdRun(x));
  return hhCache.get(x) as ReturnType<typeof thresholdRun>;
};

export const StrengthDuration = makePractical({
  id: 'strength-duration-threshold',
  recordTitle: 'How much current, for how long',
  conditionLabel: 'stimulus duration (ms)',
  conditions: [0.2, 0.5, 1, 5].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'iThresh',
  predict: {
    question: 'A brief stimulus and a long one both have to bring the membrane to threshold. How should the threshold current change as the stimulus is made longer?',
    options: ['It should fall, towards a floor set by the leak and by sodium inactivation', 'It should stay the same, since threshold is a voltage', 'It should rise, because a long stimulus leaks away'],
    answer: 0,
    explain: 'A longer stimulus has more time to charge the membrane capacitance, so less current is needed — but not indefinitely: beyond a few milliseconds the leak and the slow inactivation of sodium channels set a floor, the rheobase.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the Hodgkin–Huxley equations by forward Euler at {HH.dt} ms steps and bisects {HH.iters} times on the stimulus amplitude to find the smallest current, at this duration, that produces a spike.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you locate the threshold at a given stimulus duration?', why: 'A threshold is a boundary between two outcomes.', options: HH_WAY }),
    (ctx) => {
      const g = hhr(ctx.cond);
      return {
        id: 'ith',
        kind: 'tune',
        title: 'Find the threshold current',
        instruction: `With a ${g.dur} ms stimulus, bisection puts the threshold at ${g.iThresh.toFixed(3)} µA/cm². Set the dial to that current.`,
        why: 'Below it the membrane returns to rest; above it, sodium entry becomes self-sustaining.',
        min: 0,
        max: 200,
        step: 0.001,
        start: 120,
        unit: 'µA/cm²',
        control: 'threshold current',
        truth: g.iThresh,
        tolerance: 0.05,
        art: () => <HhArt g={g} />,
      };
    },
    (ctx) => {
      const g = hhr(ctx.cond);
      return {
        id: 'q',
        kind: 'read',
        title: 'Read the charge delivered',
        instruction: 'Multiply the threshold current by the stimulus duration. How much charge, in nC/cm², did it take? (Three decimals.)',
        why: 'If threshold were purely a matter of charging the capacitance, this product would be constant across durations.',
        art: <div className="pk-formula">Q = I × t</div>,
        truth: g.charge,
        tolerance: 0.05,
        unit: 'nC/cm²',
      };
    },
  ],
  outcome: (ctx) => {
    const g = hhr(ctx.cond);
    return {
      row: { dur: g.dur, iThresh: g.iThresh, charge: g.charge, peak: g.peak, yours: num(ctx, 'ith', g.iThresh) },
      headline: (
        <p style={{ margin: 0 }}>
          A {g.dur} ms stimulus needs <strong>{g.iThresh.toFixed(2)} µA/cm²</strong> to fire, delivering {g.charge.toFixed(2)} nC/cm² and reaching a peak of {g.peak.toFixed(0)} mV.
        </p>
      ),
    };
  },
  columns: [
    { key: 'dur', label: 'duration (ms)', digits: 1 },
    { key: 'iThresh', label: 'threshold current (µA/cm²)', digits: 3 },
    { key: 'charge', label: 'charge (nC/cm²)', digits: 3 },
    { key: 'peak', label: 'peak voltage (mV)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'iThresh', {
      xDomain: [0, 5],
      yDomain: [0, 100],
      xLabel: 'stimulus duration (ms)',
      yLabel: 'threshold current (µA/cm²)',
    }),
});

/* ================================================================== */
/* 2. How many collections a clearance needs                            */
/* ================================================================== */

export const CL = { trials: 400, seed: 7717, cvU: 0.08, cvP: 0.05, cvV: 0.10, uTrue: 60, pTrue: 1.0, vTrue: 1.5 };

/** The clearance a single noisy collection would report, in mL/min. */
function oneEstimate(g: () => number) {
  const u = CL.uTrue * (1 + CL.cvU * g());
  const p = CL.pTrue * (1 + CL.cvP * g());
  const v = CL.vTrue * (1 + CL.cvV * g());
  return (u * v) / p;
}

/**
 * The clearance study repeated `trials` times, each time averaging `n`
 * independent collections. Reports the spread of the estimate.
 */
export function clearanceRun(n: number) {
  const rnd = parkMiller(CL.seed + n);
  const g = gauss(rnd);
  const est: number[] = [];
  for (let t = 0; t < CL.trials; t++) {
    let s = 0;
    for (let k = 0; k < n; k++) s += oneEstimate(g);
    est.push(s / n);
  }
  const mean = est.reduce((a, b) => a + b, 0) / est.length;
  const varr = est.reduce((a, b) => a + (b - mean) ** 2, 0) / (est.length - 1);
  const sd = Math.sqrt(varr);
  const sorted = [...est].sort((a, b) => a - b);
  const q = (f: number) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(f * (sorted.length - 1))))];
  return {
    n,
    mean,
    sd,
    cv: (100 * sd) / mean,
    lo: q(0.025),
    hi: q(0.975),
    width: q(0.975) - q(0.025),
    est,
  };
}

const CL_WAY = [
  { text: 'Repeat the whole study many times and look at the spread of the estimates it returns', score: 1, why: 'The precision of an estimator is a property of its sampling distribution, which only repetition reveals.' },
  { text: 'Run the study once and quote the difference from the true clearance', score: 0, why: 'One study gives one error, which could be typical or could be a fluke.' },
];

function ClArt({ g }: { g: ReturnType<typeof clearanceRun> }) {
  const bins = 24;
  const lo = 70;
  const hi = 110;
  const counts = new Array(bins).fill(0) as number[];
  for (const e of g.est) {
    const b = Math.floor(((e - lo) / (hi - lo)) * bins);
    if (b >= 0 && b < bins) counts[b] += 1;
  }
  const max = Math.max(1, ...counts);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Spread of the clearance estimate">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      {counts.map((c, i) => (
        <rect key={i} x={(20 + (i * 272) / bins).toFixed(1)} y={(95 - (c * 72) / max).toFixed(1)} width={(272 / bins - 1.2).toFixed(1)} height={((c * 72) / max).toFixed(1)} fill={WINE} opacity="0.75" />
      ))}
      <line x1={(20 + ((90 - lo) / (hi - lo)) * 272).toFixed(1)} y1="20" x2={(20 + ((90 - lo) / (hi - lo)) * 272).toFixed(1)} y2="95" stroke={SAGE} strokeDasharray="2 2" />
      <text x="20" y="106" fontSize="7" fill={INK}>reported clearance (mL/min) →</text>
      <text x="170" y="106" fontSize="7" fill={INK}>{CL.trials} studies, {g.n} collection{g.n === 1 ? '' : 's'} each</text>
    </svg>
  );
}

const clCache = new Map<number, ReturnType<typeof clearanceRun>>();
const clr = (x: number) => {
  if (!clCache.has(x)) clCache.set(x, clearanceRun(x));
  return clCache.get(x) as ReturnType<typeof clearanceRun>;
};

export const ClearancePrecision = makePractical({
  id: 'clearance-sampling-precision',
  recordTitle: 'How many collections a clearance needs',
  conditionLabel: 'collections averaged',
  conditions: [1, 2, 4, 8].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'cv',
  predict: {
    question: 'Each collection measures urine creatinine, urine flow and plasma creatinine with its own error. What happens to the spread of the reported clearance as more collections are averaged?',
    options: ['It falls as one over the square root of the number averaged', 'It falls in proportion to the number averaged', 'It stays the same, since each collection has the same error'],
    answer: 0,
    explain: 'Averaging independent estimates divides the standard deviation by the square root of their number — so quadrupling the collections halves the spread, and nothing short of removing the measurement error does better.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs the clearance study {CL.trials} times at this number of collections, drawing each urine concentration, urine flow and plasma concentration with coefficients of variation of {(100 * CL.cvU).toFixed(0)} %, {(100 * CL.cvV).toFixed(0)} % and {(100 * CL.cvP).toFixed(0)} % around a true clearance of 90 mL/min.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how precise the clearance estimate is?', why: 'Precision is a property of the estimator, not of one result.', options: CL_WAY }),
    (ctx) => {
      const g = clr(ctx.cond);
      return {
        id: 'cv',
        kind: 'tune',
        title: 'Measure the spread',
        instruction: `Averaging ${g.n} collection${g.n === 1 ? '' : 's'}, the ${CL.trials} studies reported clearances with a coefficient of variation of ${g.cv.toFixed(3)} %. Set the dial to that figure.`,
        why: 'The coefficient of variation is the spread as a fraction of the value, which is what a clinician cares about.',
        min: 0,
        max: 20,
        step: 0.001,
        start: 12,
        unit: '%',
        control: 'coefficient of variation',
        truth: g.cv,
        tolerance: 0.05,
        art: () => <ClArt g={g} />,
      };
    },
    (ctx) => {
      const g = clr(ctx.cond);
      return {
        id: 'width',
        kind: 'read',
        title: 'Read the interval',
        instruction: 'How wide is the central 95 % of the reported clearances, in mL/min? (Two decimals.)',
        why: 'A clinical decision is made on an interval, so the width is the quantity that matters.',
        art: <div className="pk-formula">width = P97.5 − P2.5</div>,
        truth: g.width,
        tolerance: 0.2,
        unit: 'mL/min',
      };
    },
  ],
  outcome: (ctx) => {
    const g = clr(ctx.cond);
    return {
      row: { n: g.n, mean: g.mean, cv: g.cv, width: g.width, yours: num(ctx, 'cv', g.cv) },
      headline: (
        <p style={{ margin: 0 }}>
          With {g.n} collection{g.n === 1 ? '' : 's'} averaged, the reported clearance has a coefficient of variation of <strong>{g.cv.toFixed(2)} %</strong> around a mean of {g.mean.toFixed(1)} mL/min, and its central 95 % spans {g.width.toFixed(1)} mL/min.
        </p>
      ),
    };
  },
  columns: [
    { key: 'n', label: 'collections', digits: 0 },
    { key: 'mean', label: 'mean reported (mL/min)', digits: 2 },
    { key: 'cv', label: 'coefficient of variation (%)', digits: 3 },
    { key: 'width', label: 'central 95 % width (mL/min)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'cv', {
      xDomain: [0, 8],
      yDomain: [0, 16],
      xLabel: 'collections averaged',
      yLabel: 'coefficient of variation (%)',
    }),
});

/* ================================================================== */
/* 3. What a shunt does to arterial oxygen                              */
/* ================================================================== */

export const OX = { hb: 15, p50: 26, hill: 2.7, sol: 0.003, pAlv: 100, co: 50, vo2: 250, iters: 200 };

/** Haemoglobin saturation as a fraction, from oxygen partial pressure in mmHg. */
export const sat = (p: number) => p ** OX.hill / (p ** OX.hill + OX.p50 ** OX.hill);
/** Oxygen content in mL/dL from partial pressure. */
export const content = (p: number) => 1.34 * OX.hb * sat(p) + OX.sol * p;
/** Partial pressure, in mmHg, that gives a stated oxygen content, by bisection. */
export const pressureFor = (c: number) => {
  let lo = 0;
  let hi = 700;
  for (let i = 0; i < OX.iters; i++) {
    const mid = (lo + hi) / 2;
    if (content(mid) < c) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

/**
 * The oxygen cascade with a venous admixture of fraction `s`, solved as a
 * fixed point: arterial content mixes end-capillary and shunted venous
 * blood, and venous content is arterial content minus what the tissues
 * extract. Returns the arterial partial pressure and the gradient.
 */
export function shuntRun(sPct: number) {
  const s = sPct / 100;
  const cEnd = content(OX.pAlv);
  const extract = OX.vo2 / OX.co; // mL/dL taken up by the tissues
  let cArt = cEnd;
  for (let i = 0; i < OX.iters; i++) {
    const cVen = Math.max(0.01, cArt - extract);
    cArt = (1 - s) * cEnd + s * cVen;
  }
  const cVen = Math.max(0.01, cArt - extract);
  const pArt = pressureFor(cArt);
  const pVen = pressureFor(cVen);
  return {
    sPct,
    cEnd,
    cArt,
    cVen,
    pArt,
    pVen,
    satArt: 100 * sat(pArt),
    gradient: OX.pAlv - pArt,
    delivery: cArt * OX.co,
  };
}

const OX_WAY = [
  { text: 'Solve arterial and venous content together, since each depends on the other', score: 1, why: 'Shunted blood is venous blood, and venous content depends on what the arteries delivered — so the two have to be solved as one system.' },
  { text: 'Mix alveolar blood with a fixed venous content taken from a textbook', score: 0, why: 'That fixes the answer in advance: as the shunt grows, venous content falls too, and ignoring it understates the effect.' },
];

function OxArt({ g }: { g: ReturnType<typeof shuntRun> }) {
  const sx = (p: number) => 20 + (p * 270) / 120;
  const sy = (f: number) => 95 - f * 78;
  const d = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(sat(i)).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Where arterial and venous points sit on the binding curve">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <path d={d} fill="none" stroke={INK} strokeWidth="1" />
      <circle cx={sx(g.pArt).toFixed(1)} cy={sy(sat(g.pArt)).toFixed(1)} r="2.6" fill={WINE} />
      <circle cx={sx(g.pVen).toFixed(1)} cy={sy(sat(g.pVen)).toFixed(1)} r="2.6" fill={SAGE} />
      <text x="20" y="106" fontSize="7" fill={INK}>oxygen partial pressure (mmHg) →</text>
      <text x="165" y="106" fontSize="7" fill={INK}>shunt {g.sPct} %: arterial (dark), venous (light)</text>
    </svg>
  );
}

const oxCache = new Map<number, ReturnType<typeof shuntRun>>();
const oxr = (x: number) => {
  if (!oxCache.has(x)) oxCache.set(x, shuntRun(x));
  return oxCache.get(x) as ReturnType<typeof shuntRun>;
};

export const ShuntCascade = makePractical({
  id: 'shunt-oxygen-cascade',
  recordTitle: 'What a shunt does to arterial oxygen',
  conditionLabel: 'shunt fraction (%)',
  conditions: [0, 5, 15, 30].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'pArt',
  predict: {
    question: 'A fraction of the cardiac output bypasses ventilated alveoli entirely. What will the arterial oxygen partial pressure do as that fraction grows?',
    options: ['Fall steeply at first, because mixing is in content and the binding curve is flat near the top', 'Fall in proportion to the shunt fraction', 'Stay near 100 mmHg until the shunt exceeds half the output'],
    answer: 0,
    explain: 'Blood mixes by content, not by partial pressure. Near full saturation the binding curve is nearly flat, so a small loss of content costs a large fall in partial pressure — which is why a modest shunt produces a disproportionate drop.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser solves the cascade as a fixed point: end-capillary blood equilibrates with alveolar gas at {OX.pAlv} mmHg, the tissues remove {OX.vo2} mL/min at a cardiac output of {OX.co} dL/min, and the shunted fraction of venous blood is mixed back in until arterial and venous contents agree.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the model', instruction: 'How will you compute the arterial oxygen for a given shunt?', why: 'The shunted blood is the venous blood, so the two are not independent.', options: OX_WAY }),
    (ctx) => {
      const g = oxr(ctx.cond);
      return {
        id: 'pa',
        kind: 'tune',
        title: 'Find the arterial oxygen',
        instruction: `With a ${g.sPct} % shunt, the fixed point gives an arterial oxygen of ${g.pArt.toFixed(3)} mmHg. Set the dial to that pressure.`,
        why: 'The mixing happens in content; the partial pressure has to be recovered from the binding curve afterwards.',
        min: 20,
        max: 110,
        step: 0.001,
        start: 105,
        unit: 'mmHg',
        control: 'arterial oxygen partial pressure',
        truth: g.pArt,
        tolerance: 0.05,
        art: () => <OxArt g={g} />,
      };
    },
    (ctx) => {
      const g = oxr(ctx.cond);
      return {
        id: 'grad',
        kind: 'read',
        title: 'Read the gradient',
        instruction: 'How large is the alveolar-arterial oxygen gradient at this shunt, in mmHg? (Two decimals.)',
        why: 'The gradient is what a clinician measures, and a shunt is one of the few things that widens it badly.',
        art: <div className="pk-formula">A − a = 100 − PaO₂</div>,
        truth: g.gradient,
        tolerance: 0.1,
        unit: 'mmHg',
      };
    },
  ],
  outcome: (ctx) => {
    const g = oxr(ctx.cond);
    return {
      row: { sPct: g.sPct, pArt: g.pArt, satArt: g.satArt, cArt: g.cArt, gradient: g.gradient, yours: num(ctx, 'pa', g.pArt) },
      headline: (
        <p style={{ margin: 0 }}>
          A {g.sPct} % shunt leaves an arterial oxygen of <strong>{g.pArt.toFixed(1)} mmHg</strong> at {g.satArt.toFixed(1)} % saturation and {g.cArt.toFixed(2)} mL/dL of content, an alveolar-arterial gradient of {g.gradient.toFixed(1)} mmHg.
        </p>
      ),
    };
  },
  columns: [
    { key: 'sPct', label: 'shunt (%)', digits: 0 },
    { key: 'pArt', label: 'arterial oxygen (mmHg)', digits: 3 },
    { key: 'satArt', label: 'arterial saturation (%)', digits: 2 },
    { key: 'gradient', label: 'A − a gradient (mmHg)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'pArt', {
      xDomain: [0, 30],
      yDomain: [20, 110],
      xLabel: 'shunt fraction (%)',
      yLabel: 'arterial oxygen (mmHg)',
    }),
});
