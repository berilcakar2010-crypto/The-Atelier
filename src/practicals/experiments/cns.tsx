/**
 * Computational Neuroscience practicals: the f–I curve of a model neuron
 * under current clamp, paired-pulse ratios of a dynamic synapse, and choosing
 * a spike-detection threshold. All three run on stated models; the parameters
 * are illustrative and listed in the practical metadata.
 */
import { rng, gauss, condChart, INK, WINE, CAMEL } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. f–I curve of a leaky integrate-and-fire neuron                   */
/* ================================================================== */

/** LIF interspike interval (ms): EL = reset = −70, θ = −50 mV, τ = 10 ms, R = 10 MΩ, refractory 2 ms. */
export const lifIsi = (I: number) => (10 * I > 20 ? 2 + 10 * Math.log((10 * I) / (10 * I - 20)) : Infinity);
/** LIF firing rate (Hz). */
export const lifF = (I: number) => (Number.isFinite(lifIsi(I)) ? 1000 / lifIsi(I) : 0);

const CLAMP = [
  { text: 'Zero the holding current and average the interval over ten spikes', score: 1, why: 'The injected current is then exactly the command, and averaging cuts the timing jitter about threefold.' },
  { text: 'Leave the −0.2 nA holding current on', score: 0.5, why: 'The neuron receives 0.2 nA less than you think, so every rate comes out low and rheobase seems higher.' },
  { text: 'Measure a single interval', score: 0.6, why: 'One interval carries the full jitter of about 0.3 ms, three times the averaged error.' },
];

function SpikeRaster({ isi, cursor }: { isi: number; cursor: number }) {
  const W = 260;
  const X = (ms: number) => 10 + (ms / 60) * W;
  const spikes: number[] = [];
  if (Number.isFinite(isi)) for (let t = isi; t <= 60; t += isi) spikes.push(t);
  return (
    <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 360 }} aria-label="Membrane potential trace with a cursor">
      <rect x="5" y="5" width="270" height="95" rx="6" fill="#1f2a33" />
      {spikes.map((t) => (
        <line key={t} x1={X(t)} y1="20" x2={X(t)} y2="85" stroke="#cfe3f2" strokeWidth="1.4" />
      ))}
      <line x1={X(0)} y1="85" x2={X(60)} y2="85" stroke="#cfe3f2" strokeWidth="0.8" />
      <line x1={X(0)} y1="12" x2={X(Math.min(60, cursor))} y2="12" stroke={CAMEL} strokeWidth="2" />
      <line x1={X(Math.min(60, cursor))} y1="8" x2={X(Math.min(60, cursor))} y2="92" stroke={CAMEL} strokeWidth="1.2" />
      {[0, 20, 40, 60].map((t) => (
        <text key={t} x={X(t)} y="114" fontSize="8" textAnchor="middle" fill={INK}>{t} ms</text>
      ))}
    </svg>
  );
}

export const LifFiCurve = makePractical({
  id: 'lif-fi-curve',
  recordTitle: 'Firing rate against injected current',
  conditionLabel: 'Injected current',
  conditions: [2.2, 2.5, 3, 4, 6].map((i) => ({ value: i, label: `${i} nA` })),
  summaryKey: 'rate',
  predict: {
    question: 'You double the current from 3 to 6 nA. What happens to the firing rate?',
    options: ['It rises, but by less than double', 'It exactly doubles', 'It more than doubles'],
    answer: 0,
    explain: 'Near rheobase the f–I curve is steep; further up it bends over, and the 2 ms refractory period caps the rate at 500 Hz.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Inject constant current into a model neuron (a leaky integrate-and-fire cell with a 2 ms refractory period) and measure the interspike interval with a cursor. Convert it to a firing rate and build the f–I curve from rheobase upwards.
    </p>
  ),
  steps: [
    () => ({ id: 'setup', kind: 'choice', title: 'Set up the clamp', instruction: 'How will you inject current and measure the interval?', why: 'Small current errors matter most near rheobase, where the curve is steepest.', options: CLAMP }),
    (ctx) => {
      const k = num(ctx, 'setup', 0);
      const I = k === 1 ? ctx.cond - 0.2 : ctx.cond;
      const jitter = (k === 2 ? 0.3 : 0.1) * gauss(rng(ctx.seed));
      const truth = lifIsi(I) + jitter;
      return {
        id: 'isi',
        kind: 'tune',
        title: 'Measure the interval',
        instruction: 'Drag the cursor from the start of the trace to the first spike to read the interspike interval.',
        why: 'With reset at rest, every interval equals the first one in this model.',
        min: 1,
        max: 60,
        step: 0.01,
        start: 30,
        unit: 'ms',
        control: 'Cursor',
        truth,
        tolerance: 0.15,
        art: (v) => <SpikeRaster isi={truth} cursor={v} />,
      };
    },
    (ctx) => {
      const isi = num(ctx, 'isi', lifIsi(ctx.cond));
      return {
        id: 'rate',
        kind: 'read',
        title: 'Firing rate',
        instruction: `Rate = 1000 / ISI with ISI = ${isi.toFixed(2)} ms.`,
        why: 'Rate in hertz is the reciprocal of the interval in seconds.',
        art: <div className="pk-formula">1000 / {isi.toFixed(2)} = ?</div>,
        truth: 1000 / isi,
        tolerance: 0.5,
        unit: 'Hz',
      };
    },
  ],
  outcome: (ctx) => {
    const isi = num(ctx, 'isi', lifIsi(ctx.cond));
    const rate = num(ctx, 'rate', 1000 / isi);
    return {
      row: { isi, rate },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} nA the interval was <strong>{isi.toFixed(2)} ms</strong>, a rate of <strong>{rate.toFixed(1)} Hz</strong>. The model predicts {lifF(ctx.cond).toFixed(1)} Hz; rheobase is 2 nA.
        </p>
      ),
    };
  },
  columns: [
    { key: 'isi', label: 'ISI (ms)', digits: 2 },
    { key: 'rate', label: 'rate (Hz)', digits: 1 },
  ],
  chart: (runs) => condChart(runs, 'rate', { xDomain: [2, 6.2], yDomain: [0, 220], xLabel: 'injected current (nA)', yLabel: 'rate (Hz)', curve: Array.from({ length: 42 }, (_, i) => 2.01 + (i * 4.19) / 41).map((I) => [I, lifF(I)] as [number, number]) }),
});

/* ================================================================== */
/* 2. Paired-pulse ratio of a depressing synapse                       */
/* ================================================================== */

/** Tsodyks–Markram responses (u jumps before release): U 0.5, τD 800 ms, τF 20 ms. */
export function tmPair(isi: number, U = 0.5, tD = 800, tF = 20): [number, number] {
  let u = U;
  const r1 = u;
  let x = 1 - r1;
  u *= Math.exp(-isi / tF);
  x = 1 - (1 - x) * Math.exp(-isi / tD);
  u += U * (1 - u);
  return [r1, u * x];
}
/** Model paired-pulse ratio. */
export const tmPpr = (isi: number) => {
  const [a, b] = tmPair(isi);
  return b / a;
};
/** Absolute synaptic strength (pA): EPSC = A·u·x. */
export const A_SYN = 400;

const PAIR = [
  { text: 'Wait 10 s between pairs and keep the stimulus constant', score: 1, why: 'The synapse fully recovers before each pair, and the same fibres are stimulated.' },
  { text: 'Repeat pairs every 2 s', score: 0.5, why: 'The synapse has not recovered: the first EPSC starts from a partly refilled pool (about 94% of its rested size, modelled here on the first EPSC only), so PPR comes out too high.' },
  { text: 'Turn the stimulus up for the second pulse', score: 0.3, why: 'More fibres are recruited, so the second EPSC is about 20% too large and depression is hidden.' },
];

function Epsc({ a1, a2, isi, cursor, which }: { a1: number; a2: number; isi: number; cursor: number; which: 1 | 2 }) {
  const span = Math.min(900, isi + 60);
  const X = (ms: number) => 10 + (ms / span) * 260;
  const Y = (pA: number) => 20 + (pA / 450) * 80;
  const pts: string[] = [];
  for (let i = 0; i <= 400; i++) {
    const t = (i / 400) * span;
    const s = (t0: number, a: number) => (t < t0 ? 0 : a * (Math.exp(-(t - t0) / 5) - Math.exp(-(t - t0) / 0.5)) / 0.7);
    pts.push(`${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(s(5, a1) + s(5 + isi, a2)).toFixed(1)}`);
  }
  const peakT = which === 1 ? 6.3 : 6.3 + isi;
  return (
    <svg viewBox="0 0 280 130" width="100%" style={{ maxWidth: 360 }} aria-label={`Paired EPSCs ${isi} ms apart`}>
      <rect x="5" y="5" width="270" height="105" rx="6" fill="#1f2a33" />
      <path d={pts.join(' ')} fill="none" stroke="#cfe3f2" strokeWidth="1.3" />
      <line x1={X(peakT) - 12} y1={Y(cursor)} x2={X(peakT) + 12} y2={Y(cursor)} stroke={CAMEL} strokeWidth="1.6" />
      <text x="140" y="124" fontSize="8" textAnchor="middle" fill={INK}>inward current plotted downwards; cursor on EPSC {which}</text>
    </svg>
  );
}

export const TmPairedPulse = makePractical({
  id: 'tm-paired-pulse',
  recordTitle: 'Paired-pulse ratio against interval',
  conditionLabel: 'Interval',
  conditions: [20, 50, 100, 200, 400, 800].map((t) => ({ value: t, label: `${t} ms` })),
  summaryKey: 'ppr',
  predict: {
    question: 'Two pulses are delivered 50 ms apart at a high-release synapse. What will the second response be?',
    options: ['Smaller than the first', 'Larger than the first', 'The same'],
    answer: 0,
    explain: 'Half the resources are used by the first spike and recover over about a second, so the second EPSC is roughly half the first.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Stimulate a synapse twice at different intervals and record the two excitatory postsynaptic currents (EPSCs). Measure each peak, compute the paired-pulse ratio, and plot it against the interval to watch the synapse recover. The synapse follows the Tsodyks–Markram model.
    </p>
  ),
  steps: [
    () => ({ id: 'protocol', kind: 'choice', title: 'Choose the protocol', instruction: 'How will you deliver the pairs?', why: 'Short-term plasticity lasts about a second, so history matters.', options: PAIR }),
    (ctx) => {
      const k = num(ctx, 'protocol', 0);
      const [r1, r2] = tmPair(ctx.cond);
      const g = rng(ctx.seed);
      const a1 = A_SYN * r1 * (k === 1 ? 1 - 0.75 * Math.exp(-2000 / 800) : 1) * (1 + 0.02 * gauss(g));
      const a2 = A_SYN * r2 * (k === 2 ? 1.2 : 1) * (1 + 0.02 * gauss(g));
      return {
        id: 'a1',
        kind: 'tune',
        title: 'First EPSC',
        instruction: 'Move the cursor to the peak of the first EPSC.',
        why: 'Peaks are read from baseline; the second EPSC sits on the tail of the first only at short intervals.',
        min: 0,
        max: 450,
        step: 0.5,
        start: 400,
        unit: 'pA',
        control: 'Cursor',
        truth: a1,
        tolerance: 3,
        art: (v) => <Epsc a1={a1} a2={a2} isi={ctx.cond} cursor={v} which={1} />,
      };
    },
    (ctx) => {
      const k = num(ctx, 'protocol', 0);
      const [r1, r2] = tmPair(ctx.cond);
      const g = rng(ctx.seed);
      const a1 = A_SYN * r1 * (k === 1 ? 1 - 0.75 * Math.exp(-2000 / 800) : 1) * (1 + 0.02 * gauss(g));
      const a2 = A_SYN * r2 * (k === 2 ? 1.2 : 1) * (1 + 0.02 * gauss(g));
      return {
        id: 'a2',
        kind: 'tune',
        title: 'Second EPSC',
        instruction: 'Move the cursor to the peak of the second EPSC.',
        why: 'The second peak reflects the resources left and the utilisation at the second spike.',
        min: 0,
        max: 450,
        step: 0.5,
        start: 400,
        unit: 'pA',
        control: 'Cursor',
        truth: a2,
        tolerance: 3,
        art: (v) => <Epsc a1={a1} a2={a2} isi={ctx.cond} cursor={v} which={2} />,
      };
    },
    (ctx) => {
      const a1 = num(ctx, 'a1', 200);
      const a2 = num(ctx, 'a2', 100);
      return {
        id: 'ppr',
        kind: 'read',
        title: 'Paired-pulse ratio',
        instruction: `PPR = EPSC2 / EPSC1 with ${a2.toFixed(1)} and ${a1.toFixed(1)} pA.`,
        why: 'Below 1 means depression, above 1 facilitation.',
        art: <div className="pk-formula">{a2.toFixed(1)} / {a1.toFixed(1)} = ?</div>,
        truth: a2 / Math.max(a1, 1e-9),
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const a1 = num(ctx, 'a1', 200);
    const a2 = num(ctx, 'a2', 100);
    const ppr = num(ctx, 'ppr', a2 / a1);
    return {
      row: { a1, a2, ppr },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} ms the EPSCs were {a1.toFixed(0)} and {a2.toFixed(0)} pA: <strong>PPR = {ppr.toFixed(3)}</strong>. The model gives {tmPpr(ctx.cond).toFixed(3)}; the ratio climbs back towards 1 with a time constant near τD = 800 ms.
        </p>
      ),
    };
  },
  columns: [
    { key: 'a1', label: 'EPSC1 (pA)', digits: 0 },
    { key: 'a2', label: 'EPSC2 (pA)', digits: 0 },
    { key: 'ppr', label: 'PPR', digits: 3 },
  ],
  chart: (runs) => condChart(runs, 'ppr', { xDomain: [0, 850], yDomain: [0, 1.2], xLabel: 'interval (ms)', yLabel: 'paired-pulse ratio', curve: Array.from({ length: 41 }, (_, i) => 10 + i * 20).map((t) => [t, tmPpr(t)] as [number, number]) }),
});

/* ================================================================== */
/* 3. Choosing a spike-detection threshold                              */
/* ================================================================== */

/** Noise SD of the filtered recording (μV) and its median |x|. */
export const SIGMA_N = 30;
export const MEDIAN_ABS = SIGMA_N * 0.6745;
/** Twenty planted spike amplitudes (μV), fixed so every run sees the same unit. */
export const AMPS: number[] = (() => {
  const g = rng(20261202);
  return Array.from({ length: 20 }, () => 150 + 35 * gauss(g));
})();
/** Expected noise crossings in the 1 s record at threshold θ (Rice-type rate, 400/s at zero). */
export const falseAlarms = (theta: number) => Math.round(400 * Math.exp(-((theta / SIGMA_N) ** 2) / 2));
export const hitsAt = (theta: number) => AMPS.filter((a) => a > theta).length;
/** Misses plus false alarms at threshold θ. */
export const detErrors = (theta: number) => 20 - hitsAt(theta) + falseAlarms(theta);

const NOISE = [
  { text: 'Estimate σ as median(|x|) / 0.6745', score: 1, why: 'The median ignores the spikes, so σ̂ matches the true noise.' },
  { text: 'Use the standard deviation of the whole trace', score: 0.5, why: 'Spikes inflate it: here σ̂ comes out 15% too large, so the threshold is too high.' },
  { text: 'Use the peak-to-peak range divided by 6', score: 0.4, why: 'Large spikes dominate the range: σ̂ comes out 40% too large.' },
];
const NOISE_FACTOR = [1, 1.15, 1.4];

function Recording({ theta }: { theta: number }) {
  const g = rng(7);
  const X = (i: number) => 10 + (i / 600) * 260;
  const Y = (uV: number) => 60 - (uV / 250) * 50;
  const pts: string[] = [];
  const spikeAt = new Map(AMPS.map((a, j) => [20 + j * 29, a]));
  for (let i = 0; i <= 600; i++) {
    const s = spikeAt.get(i);
    const v = s !== undefined ? -s : SIGMA_N * gauss(g);
    pts.push(`${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(-v).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 360 }} aria-label="Filtered extracellular recording with a detection threshold">
      <rect x="5" y="5" width="270" height="105" rx="6" fill="#1f2a33" />
      <path d={pts.join(' ')} fill="none" stroke="#cfe3f2" strokeWidth="0.7" />
      <line x1="10" y1={Y(Math.min(240, theta))} x2="270" y2={Y(Math.min(240, theta))} stroke={WINE} strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="140" y="118" fontSize="8" textAnchor="middle" fill={INK}>spikes plotted upwards; dashed line = threshold</text>
    </svg>
  );
}

export const SpikeThreshold = makePractical({
  id: 'spike-threshold',
  recordTitle: 'Detection errors against threshold multiple',
  conditionLabel: 'Threshold multiple k',
  conditions: [2, 3, 3.5, 4, 5].map((k) => ({ value: k, label: `k = ${k}` })),
  summaryKey: 'errors',
  predict: {
    question: 'You raise the threshold from 2σ to 5σ. How do misses and false alarms change?',
    options: ['False alarms fall, misses rise', 'Both fall', 'Both rise'],
    answer: 0,
    explain: 'Noise crossings fall steeply with threshold, but small spikes start to be missed: the total error is U-shaped.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A one-second filtered recording holds 20 spikes from one unit in Gaussian noise. Estimate the noise level, set the threshold at k times it, and count misses and false alarms. Repeat for several k to find the best trade-off, following the robust rule of Quiroga, Nadasdy and Ben-Shaul (2004).
    </p>
  ),
  steps: [
    () => ({ id: 'noise', kind: 'choice', title: 'Estimate the noise', instruction: 'How will you estimate the noise standard deviation?', why: 'The threshold is only as good as the noise estimate.', options: NOISE }),
    (ctx) => {
      const k = num(ctx, 'noise', 0);
      const sig = (MEDIAN_ABS / 0.6745) * NOISE_FACTOR[k];
      return {
        id: 'theta',
        kind: 'read',
        title: 'Compute the threshold',
        instruction: `Your estimate is σ̂ = ${sig.toFixed(2)} μV. Threshold = k × σ̂ with k = ${ctx.cond}.`,
        why: 'Thresholds are set in units of the noise so they transfer between recordings.',
        art: <div className="pk-formula">{ctx.cond} × {sig.toFixed(2)} = ?</div>,
        truth: ctx.cond * sig,
        tolerance: 0.5,
        unit: 'μV',
      };
    },
    (ctx) => {
      const th = num(ctx, 'theta', ctx.cond * SIGMA_N);
      return {
        id: 'line',
        kind: 'tune',
        title: 'Place the threshold line',
        instruction: `Drag the dashed line to ${th.toFixed(1)} μV.`,
        why: 'Every crossing of this line will be treated as a spike.',
        min: 0,
        max: 250,
        step: 0.1,
        start: 240,
        unit: 'μV',
        control: 'Threshold',
        truth: th,
        tolerance: 1,
        art: (v) => <Recording theta={v} />,
      };
    },
    (ctx) => {
      const th = num(ctx, 'line', ctx.cond * SIGMA_N);
      const h = hitsAt(th);
      const fa = falseAlarms(th);
      return {
        id: 'errors',
        kind: 'read',
        title: 'Count the errors',
        instruction: `The detector marked ${h + fa} events; ${h} of them were the 20 true spikes. Misses + false alarms = ?`,
        why: 'Misses are true spikes not marked; false alarms are marked events that were noise.',
        art: <div className="pk-formula">(20 − {h}) + ({h + fa} − {h}) = ?</div>,
        truth: 20 - h + fa,
        tolerance: 0.4,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const th = num(ctx, 'line', ctx.cond * SIGMA_N);
    const errors = num(ctx, 'errors', detErrors(th));
    return {
      row: { theta: th, misses: 20 - hitsAt(th), fa: falseAlarms(th), errors },
      headline: (
        <p style={{ margin: 0 }}>
          At k = {ctx.cond} the threshold was {th.toFixed(1)} μV: {20 - hitsAt(th)} misses and {falseAlarms(th)} false alarms, <strong>{errors.toFixed(0)} errors</strong> in all. Low thresholds drown in noise; high ones lose the smaller spikes.
        </p>
      ),
    };
  },
  columns: [
    { key: 'theta', label: 'threshold (μV)', digits: 1 },
    { key: 'misses', label: 'misses', digits: 0 },
    { key: 'fa', label: 'false alarms', digits: 0 },
    { key: 'errors', label: 'errors', digits: 0 },
  ],
  chart: (runs) => condChart(runs, 'errors', { xDomain: [1.8, 5.2], yDomain: [0, 60], xLabel: 'threshold multiple k', yLabel: 'misses + false alarms', curve: Array.from({ length: 35 }, (_, i) => 1.8 + i * 0.1).map((k) => [k, detErrors(k * SIGMA_N)] as [number, number]) }),
});
