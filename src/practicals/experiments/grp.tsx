/**
 * Gravitational Physics practicals. Each one runs the real computation in
 * the browser: a matched filter applied to a seeded, noisy data stream; a
 * least-squares fit of a binary pulsar's growing periastron shift; and a
 * Runge–Kutta integration of a black hole losing mass to Hawking radiation.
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
/* 1. Matched filtering                                                 */
/* ================================================================== */

export const MF = { samples: 4000, freq: 0.05, seed: 2016 };

/**
 * A data stream of 4000 samples: white Gaussian noise of unit standard
 * deviation (seeded Park–Miller with Box–Muller) plus a sinusoid of
 * amplitude A at 0.05 cycles per sample. The matched filter correlates the
 * data with the unit-amplitude template s and divides by √(Σs²), giving the
 * signal-to-noise ratio. Its expected value is A√(N/2). The filter is also
 * run on a second, signal-free stream to show the noise alone.
 */
export function mfRun(A: number) {
  const rnd = parkMiller(MF.seed + Math.round(A * 1000));
  const z = gauss(rnd);
  let dot = 0;
  let dotNoise = 0;
  let ss = 0;
  for (let i = 0; i < MF.samples; i++) {
    const s = Math.sin(2 * Math.PI * MF.freq * i);
    const n1 = z();
    const n2 = z();
    dot += (A * s + n1) * s;
    dotNoise += n2 * s;
    ss += s * s;
  }
  const norm = Math.sqrt(ss);
  return { snr: dot / norm, noiseOnly: dotNoise / norm, expected: A * Math.sqrt(MF.samples / 2), perSample: A };
}

const MF_WAY = [
  { text: 'Multiply the data by the expected waveform and add up over every sample', score: 1, why: 'The signal adds coherently while the noise adds only as √N.' },
  { text: 'Look for the largest single sample', score: 0, why: 'Each sample has a signal far below the noise.' },
];

function MfArt({ A }: { A: number }) {
  const pts = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 2.2} ${55 - 30 * A * Math.sin(2 * Math.PI * 0.05 * i)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A weak sinusoid hidden in noise">
      <rect x="20" y="25" width="265" height="60" fill={SAGE} opacity="0.2" />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.4" />
      <text x="8" y="106" fontSize="8" fill={INK}>signal of amplitude {A} inside noise of width 1 (shaded, schematic)</text>
    </svg>
  );
}

const mCache = new Map<number, ReturnType<typeof mfRun>>();
const mf = (x: number) => {
  if (!mCache.has(x)) mCache.set(x, mfRun(x));
  return mCache.get(x) as ReturnType<typeof mfRun>;
};

export const MatchedFilter = makePractical({
  id: 'matched-filter-snr',
  recordTitle: 'Matched filtering',
  conditionLabel: 'signal amplitude (noise σ = 1)',
  conditions: [0.05, 0.1, 0.2, 0.4].map((x) => ({ value: x, label: `A = ${x}` })),
  summaryKey: 'snr',
  predict: {
    question: 'A signal of amplitude 0.1 sits in noise of width 1 for 4000 samples. What signal-to-noise ratio can a matched filter reach?',
    options: ['About 4.5', 'About 0.1', 'About 4000'],
    answer: 0,
    explain: 'The filter gains √(N/2) ≈ 45 over a single sample: 0.1 × 44.7 ≈ 4.5.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser makes {MF.samples.toLocaleString('en-US')} samples of Gaussian noise with a seeded generator, adds a sinusoid of amplitude A, and correlates the data with the known waveform.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find a signal far weaker than the noise in each sample?', why: 'The waveform is known in advance.', options: MF_WAY }),
    (ctx) => {
      const g = mf(ctx.cond);
      return {
        id: 'snr',
        kind: 'tune',
        title: 'Read the filter output',
        instruction: `The matched filter gives a signal-to-noise ratio of ${g.snr.toFixed(3)}. Set the dial to it.`,
        why: `On a stream with no signal, the same filter gives ${g.noiseOnly.toFixed(3)}.`,
        min: 0,
        max: 25,
        step: 0.001,
        start: 12,
        unit: '',
        control: 'SNR',
        truth: g.snr,
        tolerance: 0.005,
        art: () => <MfArt A={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = mf(ctx.cond);
      return {
        id: 'expected',
        kind: 'read',
        title: 'Compare with the expectation',
        instruction: `The expected signal-to-noise ratio is A√(N/2). For A = ${ctx.cond} and N = ${MF.samples}, what is it? (Two decimals.)`,
        why: 'The mean of the filter output is the signal’s own norm; its noise has unit width.',
        art: <div className="pk-formula">{ctx.cond} × √({MF.samples}/2) = ?</div>,
        truth: g.expected,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mf(ctx.cond);
    return {
      row: { snr: g.snr, expected: g.expected, noiseOnly: g.noiseOnly, yours: num(ctx, 'expected', g.expected) },
      headline: (
        <p style={{ margin: 0 }}>
          A signal of amplitude {ctx.cond} gives <strong>SNR = {g.snr.toFixed(2)}</strong>, against {g.expected.toFixed(2)} expected; noise alone gives {g.noiseOnly.toFixed(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'snr', label: 'measured SNR', digits: 3 },
    { key: 'expected', label: 'A√(N/2)', digits: 2 },
    { key: 'noiseOnly', label: 'noise-only output', digits: 3 },
    { key: 'yours', label: 'your A√(N/2)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'snr', {
      xDomain: [0, 0.45],
      yDomain: [0, 20],
      xLabel: 'signal amplitude A (dashed: A√(N/2))',
      yLabel: 'matched-filter SNR',
      curve: [[0, 0], [0.45, 0.45 * Math.sqrt(2000)]],
    }),
});

/* ================================================================== */
/* 2. A binary pulsar's shrinking orbit                                 */
/* ================================================================== */

export const BP = { pb: 27906.98, pdot: 2.4025571672e-12, year: 3.156e7, perYear: 4, noise: 0.3, seed: 1974 };

/** Cumulative periastron shift (s) after t years for a decay rate Ṗb (s/s). */
export const shiftAt = (t: number, pdot = BP.pdot) => 0.5 * (pdot / BP.pb) * (t * BP.year) ** 2;

/**
 * Timing of a binary pulsar with the Hulse–Taylor period and the decay rate
 * that general relativity predicts for its masses and eccentricity. The
 * periastron arrives earlier by ½(Ṗb/Pb)t². It is measured four times a year
 * for T years, each with 0.3 s of seeded Gaussian error. A least-squares fit
 * of q t² (no free offset) gives q and its standard error; Ṗb = 2qPb/yr².
 */
export function bpRun(T: number) {
  const rnd = parkMiller(BP.seed + T);
  const z = gauss(rnd);
  const ts: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= BP.perYear * T; i++) {
    const t = i / BP.perYear;
    ts.push(t);
    ys.push(shiftAt(t) + BP.noise * z());
  }
  let s4 = 0;
  let sy = 0;
  for (let i = 0; i < ts.length; i++) {
    s4 += ts[i] ** 4;
    sy += ys[i] * ts[i] ** 2;
  }
  const q = sy / s4;
  let rss = 0;
  for (let i = 0; i < ts.length; i++) rss += (ys[i] - q * ts[i] ** 2) ** 2;
  const qErr = Math.sqrt(rss / (ts.length - 1) / s4);
  const scale = (2 * BP.pb) / BP.year ** 2 / 1e-12;
  const fit = q * scale;
  const err = qErr * scale;
  return { fit, err, gr: BP.pdot / 1e-12, pull: (fit - BP.pdot / 1e-12) / err, shift: shiftAt(T), points: ts.length };
}

const BP_WAY = [
  { text: 'Fit a parabola in time to the periastron shifts and read the decay rate from its curvature', score: 1, why: 'A steady Ṗb makes the shift grow as t².' },
  { text: 'Compare two single orbital periods measured a year apart', score: 0, why: 'The change in one period is far below the timing error.' },
];

function BpArt({ T }: { T: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 6.5} ${20 + 65 * (i / 40) ** 2}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A growing periastron shift">
      <line x1="20" y1="20" x2="285" y2="20" stroke={INK} />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>shift of periastron, growing as t² over {T} years (schematic)</text>
    </svg>
  );
}

const bCache = new Map<number, ReturnType<typeof bpRun>>();
const bp = (x: number) => {
  if (!bCache.has(x)) bCache.set(x, bpRun(x));
  return bCache.get(x) as ReturnType<typeof bpRun>;
};

export const BinaryPulsarDecay = makePractical({
  id: 'binary-pulsar-decay',
  recordTitle: 'A binary pulsar’s shrinking orbit',
  conditionLabel: 'years of timing',
  conditions: [5, 10, 20, 40].map((x) => ({ value: x, label: `${x} years` })),
  summaryKey: 'fit',
  predict: {
    question: 'If you time the pulsar for 20 years instead of 10, how much smaller does the error on Ṗb become?',
    options: ['About 6 times smaller', 'About 2 times smaller', 'No smaller'],
    answer: 0,
    explain: 'The error falls as T^(−5/2): twice the time gives 2^2.5 ≈ 5.7 times the precision.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser times a binary pulsar {BP.perYear} times a year, adds {BP.noise} s of noise with a seeded generator to each periastron time, and fits the shift that grows as t².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how fast the orbit shrinks?', why: 'Each period changes by only 76 μs a year.', options: BP_WAY }),
    (ctx) => {
      const g = bp(ctx.cond);
      return {
        id: 'fit',
        kind: 'tune',
        title: 'Fit the decay',
        instruction: `The fit gives |Ṗb| = ${g.fit.toFixed(4)} ± ${g.err.toFixed(4)} × 10⁻¹² from ${g.points} timings. Set the dial to |Ṗb|.`,
        why: `General relativity predicts ${g.gr.toFixed(4)} × 10⁻¹²; the fit is ${g.pull.toFixed(2)} errors away.`,
        min: 0,
        max: 6,
        step: 0.0001,
        start: 3,
        unit: '× 10⁻¹²',
        control: '|Ṗb|',
        truth: g.fit,
        tolerance: 0.0005,
        art: () => <BpArt T={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = bp(ctx.cond);
      return {
        id: 'shift',
        kind: 'read',
        title: 'Predict the shift',
        instruction: `With |Ṗb| = ${g.gr.toFixed(4)} × 10⁻¹², Pb = ${BP.pb} s and a year of ${BP.year} s, what is ½(Ṗb/Pb)t² after ${ctx.cond} years, in seconds? (Two decimals.)`,
        why: 'The shift adds up the small losses of every orbit.',
        art: <div className="pk-formula">½ × (Ṗb/Pb) × ({ctx.cond} yr)² = ?</div>,
        truth: g.shift,
        tolerance: Math.max(0.01, 0.001 * g.shift),
        unit: 's',
      };
    },
  ],
  outcome: (ctx) => {
    const g = bp(ctx.cond);
    return {
      row: { fit: g.fit, err: g.err, gr: g.gr, shift: g.shift, yours: num(ctx, 'shift', g.shift) },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond} years the fit gives <strong>|Ṗb| = {g.fit.toFixed(3)} ± {g.err.toFixed(3)} × 10⁻¹²</strong>, against {g.gr.toFixed(3)} × 10⁻¹² from general relativity.
        </p>
      ),
    };
  },
  columns: [
    { key: 'fit', label: 'fitted |Ṗb| (10⁻¹²)', digits: 4 },
    { key: 'err', label: '±', digits: 4 },
    { key: 'gr', label: 'GR |Ṗb|', digits: 4 },
    { key: 'shift', label: 'shift (s)', digits: 2 },
    { key: 'yours', label: 'your shift (s)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'fit', {
      xDomain: [0, 42],
      yDomain: [0, 5],
      xLabel: 'years of timing (dashed: general relativity)',
      yLabel: 'fitted |Ṗb| (10⁻¹²)',
      curve: [[0, BP.pdot / 1e-12], [42, BP.pdot / 1e-12]],
    }),
});

/* ================================================================== */
/* 3. Hawking evaporation                                               */
/* ================================================================== */

const HB = 1.0546e-34;
const C = 2.998e8;
const G = 6.674e-11;
const KB = 1.381e-23;
export const HAWK = { year: 3.156e7, rel: 0.001, stop: 0.001 };
/** dM/dt = −K/M², with K = ħc⁴/(15360πG²) in kg³/s (photons only). */
export const HAWK_K = (HB * C ** 4) / (15360 * Math.PI * G * G);

/**
 * Integrates dM/dt = −K/M² from M₀ (in 10¹¹ kg) by fourth-order Runge–Kutta,
 * with each time step set to 0.1 % of the current M/|dM/dt|, until the mass
 * falls below 0.1 % of M₀. The last part, M³/(3K), is added exactly (it is a
 * billionth of the total). The exact lifetime is M₀³/(3K).
 */
export function hawkRun(m0: number) {
  const M0 = m0 * 1e11;
  const f = (M: number) => -HAWK_K / (M * M);
  let M = M0;
  let t = 0;
  let steps = 0;
  while (M > HAWK.stop * M0) {
    const h = (HAWK.rel * M) / Math.abs(f(M));
    const k1 = f(M);
    const k2 = f(M + (h * k1) / 2);
    const k3 = f(M + (h * k2) / 2);
    const k4 = f(M + h * k3);
    M += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    t += h;
    steps += 1;
  }
  const tail = M ** 3 / (3 * HAWK_K);
  const life = (t + tail) / HAWK.year;
  const exact = M0 ** 3 / (3 * HAWK_K) / HAWK.year;
  const T0 = (HB * C ** 3) / (8 * Math.PI * G * M0 * KB);
  return { gyr: life / 1e9, exact: exact / 1e9, logt: Math.log10(life), relErr: life / exact - 1, T0: T0 / 1e9, steps };
}

const HK_WAY = [
  { text: 'Step dM/dt = −K/M² forward in time, with steps that shrink as the hole speeds up', score: 1, why: 'The loss rate grows without limit as M falls, so fixed steps would fail at the end.' },
  { text: 'Assume the hole loses mass at its starting rate', score: 0, why: 'The rate grows as 1/M²; that would give three times the true lifetime.' },
];

function HkArt({ m0 }: { m0: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${20 + i * 6.5} ${85 - 65 * Math.cbrt(Math.max(0, 1 - i / 40))}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Mass of an evaporating black hole against time">
      <line x1="20" y1="85" x2="285" y2="85" stroke={INK} />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>mass against time for M₀ = {m0} × 10¹¹ kg: slow at first, then sudden (schematic)</text>
    </svg>
  );
}

const hCache = new Map<number, ReturnType<typeof hawkRun>>();
const hk = (x: number) => {
  if (!hCache.has(x)) hCache.set(x, hawkRun(x));
  return hCache.get(x) as ReturnType<typeof hawkRun>;
};

export const HawkingEvaporation = makePractical({
  id: 'hawking-evaporation',
  recordTitle: 'Hawking evaporation',
  conditionLabel: 'starting mass (10¹¹ kg)',
  conditions: [0.1, 1, 1.73, 10].map((x) => ({ value: x, label: `${x} × 10¹¹ kg` })),
  summaryKey: 'logt',
  predict: {
    question: 'A hole of 10¹¹ kg lasts about 2.7 billion years. How long does one ten times heavier last?',
    options: ['A thousand times longer', 'Ten times longer', 'Ten times shorter'],
    answer: 0,
    explain: 'The lifetime grows as M³.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates a black hole’s mass loss dM/dt = −K/M² by Runge–Kutta, counting photons only, until almost nothing is left.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find how long the hole lasts?', why: 'Hawking power grows as the hole shrinks.', options: HK_WAY }),
    (ctx) => {
      const g = hk(ctx.cond);
      return {
        id: 'logt',
        kind: 'tune',
        title: 'Read the lifetime',
        instruction: `The integration took ${g.steps} steps and gives a lifetime of ${g.gyr.toPrecision(5)} billion years, so log₁₀(t/yr) = ${g.logt.toFixed(4)}. Set the dial to log₁₀(t/yr).`,
        why: `The starting temperature was ${g.T0.toPrecision(3)} × 10⁹ K.`,
        min: 0,
        max: 15,
        step: 0.0001,
        start: 8,
        unit: '',
        control: 'log₁₀(t/yr)',
        truth: g.logt,
        tolerance: 0.0005,
        art: () => <HkArt m0={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = hk(ctx.cond);
      return {
        id: 'exact',
        kind: 'read',
        title: 'Compare with the exact answer',
        instruction: `With K = ${HAWK_K.toPrecision(4)} kg³/s, what is M₀³/(3K) for M₀ = ${ctx.cond} × 10¹¹ kg, in billions of years? (Three significant figures; a year is ${HAWK.year} s.)`,
        why: 'Separating variables gives M² dM = −K dt, so t = M₀³/(3K).',
        art: <div className="pk-formula">({ctx.cond} × 10¹¹)³ / (3K) = ?</div>,
        truth: g.exact,
        tolerance: 0.005 * g.exact,
        unit: 'Gyr',
      };
    },
  ],
  outcome: (ctx) => {
    const g = hk(ctx.cond);
    return {
      row: { gyr: g.gyr, exact: g.exact, logt: g.logt, T0: g.T0, yours: num(ctx, 'exact', g.exact) },
      headline: (
        <p style={{ margin: 0 }}>
          A hole of {ctx.cond} × 10¹¹ kg evaporates in <strong>{g.gyr.toPrecision(4)} billion years</strong>; the exact formula gives {g.exact.toPrecision(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'gyr', label: 'integrated (Gyr)', digits: 4 },
    { key: 'exact', label: 'M₀³/(3K) (Gyr)', digits: 4 },
    { key: 'logt', label: 'log₁₀(t/yr)', digits: 4 },
    { key: 'T0', label: 'starting T (10⁹ K)', digits: 1 },
    { key: 'yours', label: 'your M₀³/(3K) (Gyr)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'logt', {
      xDomain: [9.8, 12.2],
      yDomain: [5, 14],
      x: (c) => Math.log10(c) + 11,
      xLabel: 'log₁₀ of starting mass in kg (dashed: M₀³/(3K))',
      yLabel: 'log₁₀ of lifetime in years',
      curve: [9.8, 12.2].map((x) => [x, 3 * x - Math.log10(3 * HAWK_K * HAWK.year)] as [number, number]),
    }),
});
