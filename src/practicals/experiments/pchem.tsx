/**
 * Physical chemistry practicals. Each one runs the real computation in the
 * browser: four hundred van ’t Hoff fits per temperature range, over a
 * curve generated with a non-zero ΔCp, to show that widening the range
 * buys precision at the cost of a bias; the heat capacity of a diatomic
 * from an explicit sum over rotational and vibrational levels, to show
 * equipartition being approached and not reached; and the Franck–Condon
 * progression of two displaced harmonic wells, from numerically
 * integrated wavefunction overlaps, to show that the strongest band
 * measures the change in geometry.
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

/** Least-squares slope of y against x. */
const slope = (x: number[], y: number[]) => {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sxx += (x[i] - mx) ** 2;
  }
  return { slope: sxy / sxx, sxx };
};

const R = 8.314;
const H = 6.62607015e-34;
const HBAR = 1.054571817e-34;
const KB = 1.380649e-23;
const CCM = 2.99792458e10;
const AMU = 1.66053906660e-27;

/* ================================================================== */
/* 1. What widening a van ’t Hoff plot buys, and what it costs          */
/* ================================================================== */

export const VH = { dh298: 50000, dcp: -40, lnK298: 2, points: 16, sigma: 0.05, reps: 400, seed: 4211, steps: 4000 };

/**
 * The exact ln K at temperature t for a reaction whose enthalpy varies
 * linearly with temperature, obtained by integrating
 * d ln K/dT = ΔH(T)/RT² by the trapezoidal rule. No constant-ΔH°
 * assumption is made here: that assumption is what the practical measures.
 */
export function exactLnK(t: number) {
  if (Math.abs(t - 298) < 1e-12) return VH.lnK298;
  const n = VH.steps;
  const h = (t - 298) / n;
  let s = 0;
  for (let i = 0; i <= n; i++) {
    const ti = 298 + i * h;
    const f = (VH.dh298 + VH.dcp * (ti - 298)) / (R * ti * ti);
    s += (i === 0 || i === n ? 0.5 : 1) * f;
  }
  return VH.lnK298 + s * h;
}

/**
 * Fits ΔH° from `VH.reps` noisy van ’t Hoff plots spanning ±`half` K
 * about 298 K, and reports the root mean square error, the noise-free
 * bias that a constant-ΔH° fit leaves behind, and the random error the
 * least-squares lever arm predicts.
 */
export function vantHoffFit(half: number) {
  const ts: number[] = [];
  for (let i = 0; i < VH.points; i++) ts.push(298 - half + (2 * half * i) / (VH.points - 1));
  const x = ts.map((t) => 1 / t);
  const y0 = ts.map(exactLnK);
  const noiseFree = -slope(x, y0).slope * R - VH.dh298;
  const sxx = slope(x, y0).sxx;
  const rnd = parkMiller(VH.seed + Math.round(half));
  const g = gauss(rnd);
  let sq = 0;
  let sum = 0;
  const firstY: number[] = [];
  for (let rep = 0; rep < VH.reps; rep++) {
    const y = y0.map((v) => v + VH.sigma * g());
    if (rep === 0) firstY.push(...y);
    const e = -slope(x, y).slope * R - VH.dh298;
    sum += e;
    sq += e * e;
  }
  return {
    half,
    rms: Math.sqrt(sq / VH.reps),
    mean: sum / VH.reps,
    bias: noiseFree,
    theory: (R * VH.sigma) / Math.sqrt(sxx),
    fitted: VH.dh298 + noiseFree,
    ts,
    y0,
    firstY,
  };
}

const VH_WAY = [
  { text: 'Generate the curve with a temperature-dependent enthalpy, fit a straight line, and separate the random scatter from the offset that survives at zero noise', score: 1, why: 'Only a simulation whose true answer is known can separate a bias from a random error, which is the whole question here.' },
  { text: 'Fit a straight line to real data and quote the standard error of the slope', score: 0, why: 'A standard error reports the random part only, and says nothing about the systematic offset a constant-ΔH° fit introduces.' },
];

function VhArt({ g }: { g: ReturnType<typeof vantHoffFit> }) {
  const xs = g.ts.map((t) => 1 / t);
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  const ylo = Math.min(...g.firstY, ...g.y0);
  const yhi = Math.max(...g.firstY, ...g.y0);
  const sx = (v: number) => 20 + ((v - lo) * 270) / Math.max(hi - lo, 1e-12);
  const sy = (v: number) => 95 - ((v - ylo) * 78) / Math.max(yhi - ylo, 1e-12);
  const d = g.y0.map((v, i) => `${i ? 'L' : 'M'}${sx(xs[i]).toFixed(1)} ${sy(v).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="A van ’t Hoff plot of ln K against reciprocal temperature">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <path d={d} fill="none" stroke={SAGE} strokeWidth="1" />
      {g.firstY.map((v, i) => (
        <circle key={i} cx={sx(xs[i]).toFixed(1)} cy={sy(v).toFixed(1)} r="1.5" fill={WINE} />
      ))}
      <text x="20" y="106" fontSize="7" fill={INK}>1/T →</text>
      <text x="130" y="106" fontSize="7" fill={INK}>±{g.half} K about 298 K, fitted ΔH° = {(g.fitted / 1000).toFixed(2)} kJ/mol</text>
    </svg>
  );
}

const vhCache = new Map<number, ReturnType<typeof vantHoffFit>>();
const vhr = (x: number) => {
  if (!vhCache.has(x)) vhCache.set(x, vantHoffFit(x));
  return vhCache.get(x) as ReturnType<typeof vantHoffFit>;
};

export const VantHoffFit = makePractical({
  id: 'vant-hoff-range-fit',
  recordTitle: 'What a wider temperature range buys',
  conditionLabel: 'temperature half-range (K)',
  conditions: [10, 25, 50, 100].map((x) => ({ value: x, label: `±${x}` })),
  summaryKey: 'bias',
  predict: {
    question: 'A reaction enthalpy is fitted from the slope of ln K against 1/T. The real enthalpy changes slowly with temperature. What happens as the measured range is widened?',
    options: ['The random error falls, but a systematic offset grows, because the real plot is not a straight line', 'The error falls throughout, so the widest range is always best', 'Nothing changes, since the slope is the slope'],
    answer: 0,
    explain: 'A non-zero ΔCp curves a van ’t Hoff plot. Over a narrow range the curvature is invisible and the fit is limited by noise; over a wide range the lever arm is long and the noise matters little, but the straight line is now fitting a curve and returns an enthalpy that belongs to no single temperature. There is an optimum range, and it is not the widest one.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the exact ln K curve for a reaction with ΔH°(298) = {VH.dh298 / 1000} kJ/mol and ΔCp = {VH.dcp} J K⁻¹ mol⁻¹ by integrating d ln K/dT, takes {VH.points} points over this range about 298 K, and fits a straight line {VH.reps} times with noise of {VH.sigma} on every ln K.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you separate the random error of a van ’t Hoff fit from its systematic offset?', why: 'A bias and a random error behave differently as the measurement improves.', options: VH_WAY }),
    (ctx) => {
      const g = vhr(ctx.cond);
      return {
        id: 'bias',
        kind: 'tune',
        title: 'Record the systematic offset',
        instruction: `Over ±${g.half} K, the noise-free fit returns an enthalpy ${g.bias.toFixed(2)} J/mol away from ΔH°(298). Set the dial to that figure.`,
        why: 'This is the part of the error that a quieter measurement does not remove, so it decides how wide a range is worth using.',
        min: 0,
        max: 1200,
        step: 0.1,
        start: 600,
        unit: 'J/mol',
        control: 'noise-free bias',
        truth: g.bias,
        tolerance: 1.5,
        art: () => <VhArt g={g} />,
      };
    },
    (ctx) => {
      const g = vhr(ctx.cond);
      return {
        id: 'thy',
        kind: 'read',
        title: 'Compare with the lever-arm prediction',
        instruction: `For these ${VH.points} points at a noise of ${VH.sigma}, what random error in ΔH° does least squares predict, in J/mol? (One decimal.)`,
        why: 'The random part is predictable from the geometry of the fit alone, which is what lets the remainder be attributed to the bias.',
        art: <div className="pk-formula">σ(ΔH°) = Rσ / √Σ(1/T − ⟨1/T⟩)²</div>,
        truth: g.theory,
        tolerance: 2,
        unit: 'J/mol',
      };
    },
  ],
  outcome: (ctx) => {
    const g = vhr(ctx.cond);
    return {
      row: { half: g.half, bias: g.bias, rms: g.rms, theory: g.theory, fitted: g.fitted / 1000, yours: num(ctx, 'bias', g.bias) },
      headline: (
        <p style={{ margin: 0 }}>
          Over ±{g.half} K the fit is biased by <strong>{g.bias.toFixed(0)} J/mol</strong> against a random error of {g.theory.toFixed(0)}, for a total of {g.rms.toFixed(0)}. The total is smallest at ±50 K and worse at ±100 K — the widest range is not the best one.
        </p>
      ),
    };
  },
  columns: [
    { key: 'half', label: 'temperature half-range (K)', digits: 0 },
    { key: 'bias', label: 'noise-free bias (J/mol)', digits: 2 },
    { key: 'theory', label: 'predicted random error (J/mol)', digits: 1 },
    { key: 'rms', label: 'total root mean square error (J/mol)', digits: 1 },
    { key: 'fitted', label: 'fitted ΔH° (kJ/mol)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'bias', {
      xDomain: [0, 100],
      yDomain: [0, 900],
      xLabel: 'temperature half-range (K)',
      yLabel: 'noise-free bias (J/mol)',
    }),
});

/* ================================================================== */
/* 2. Watching equipartition switch on                                  */
/* ================================================================== */

export const CV = { bWave: 10.585, nuWave: 2990, jMax: 400, vMax: 60 };

/** Mean molecular energy, in J, from an explicit sum over rotational and vibrational levels. */
export function meanEnergy(t: number) {
  let wr = 0;
  let er = 0;
  for (let j = 0; j <= CV.jMax; j++) {
    const e = H * CCM * CV.bWave * j * (j + 1);
    const w = (2 * j + 1) * Math.exp(-e / (KB * t));
    wr += w;
    er += w * e;
  }
  let wv = 0;
  let ev = 0;
  for (let v = 0; v <= CV.vMax; v++) {
    const e = H * CCM * CV.nuWave * v;
    const w = Math.exp(-e / (KB * t));
    wv += w;
    ev += w * e;
  }
  return 1.5 * KB * t + er / wr + ev / wv;
}

/**
 * The molar heat capacity of a diatomic at temperature t, in units of R,
 * obtained by differentiating the mean energy numerically rather than
 * from any closed-form expression.
 */
export function heatCapacity(t: number) {
  const h = t * 1e-4;
  const cv = (meanEnergy(t + h) - meanEnergy(t - h)) / (2 * h) / KB;
  const thetaRot = (H * CCM * CV.bWave) / KB;
  const thetaVib = (H * CCM * CV.nuWave) / KB;
  const trace: [number, number][] = [];
  for (let k = 0; k <= 40; k++) {
    const tt = 100 + k * 100;
    trace.push([tt, (meanEnergy(tt + tt * 1e-4) - meanEnergy(tt - tt * 1e-4)) / (2 * tt * 1e-4) / KB]);
  }
  return {
    t,
    cvOverR: cv,
    vibPart: cv - 2.5,
    classical: 3.5,
    reachedPct: (cv / 3.5) * 100,
    thetaRot,
    thetaVib,
    ratio: t / thetaVib,
    trace,
  };
}

const CV_WAY = [
  { text: 'Sum the Boltzmann factors over the rotational and vibrational levels explicitly and differentiate the mean energy numerically', score: 1, why: 'Equipartition is a high-temperature limit, so testing it needs the exact level sum rather than the limit it tends to.' },
  { text: 'Count the quadratic degrees of freedom and multiply by half R', score: 0, why: 'That is the equipartition prediction itself, so it cannot be used to find out where equipartition holds.' },
];

function CvArt({ g }: { g: ReturnType<typeof heatCapacity> }) {
  const sx = (t: number) => 20 + (t * 270) / 4200;
  const sy = (c: number) => 95 - ((c - 2.4) * 78) / 1.2;
  const clamp = (v: number) => Math.max(14, Math.min(100, v));
  const d = g.trace.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${clamp(sy(p[1])).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Heat capacity of a diatomic against temperature">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1="20" y1={clamp(sy(3.5)).toFixed(1)} x2="292" y2={clamp(sy(3.5)).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <line x1="20" y1={clamp(sy(2.5)).toFixed(1)} x2="292" y2={clamp(sy(2.5)).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <circle cx={sx(g.t).toFixed(1)} cy={clamp(sy(g.cvOverR)).toFixed(1)} r="2" fill={INK} />
      <text x="20" y="106" fontSize="7" fill={INK}>temperature (K) →</text>
      <text x="130" y="106" fontSize="7" fill={INK}>5R/2 and 7R/2 marked; here C_V = {g.cvOverR.toFixed(3)}R</text>
    </svg>
  );
}

const cvCache = new Map<number, ReturnType<typeof heatCapacity>>();
const cvr = (x: number) => {
  if (!cvCache.has(x)) cvCache.set(x, heatCapacity(x));
  return cvCache.get(x) as ReturnType<typeof heatCapacity>;
};

export const DiatomicHeatCapacity = makePractical({
  id: 'diatomic-heat-capacity',
  recordTitle: 'Watching a degree of freedom wake up',
  conditionLabel: 'temperature (K)',
  conditions: [300, 1000, 2000, 4000].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'cvOverR',
  predict: {
    question: 'A diatomic gas has a vibrational characteristic temperature of about 4300 K. How should its heat capacity behave between 300 K and 4000 K?',
    options: ['It should rise from 5R/2 towards 7R/2 gradually, without reaching it even at 4000 K', 'It should sit at 5R/2 until 4300 K and then jump to 7R/2', 'It should be 7R/2 throughout, since equipartition counts all the degrees of freedom'],
    answer: 0,
    explain: 'The vibrational contribution switches on over a range of temperature comparable to θ_vib itself, not at a threshold. At 300 K it contributes essentially nothing; at 4000 K, with T/θ_vib = 0.93, it has delivered about nine tenths of its classical R — and it keeps approaching without arriving.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser sums the Boltzmann factors over {CV.jMax + 1} rotational levels of a diatomic with B̃ = {CV.bWave} cm⁻¹ and {CV.vMax + 1} vibrational levels at ν̃ = {CV.nuWave} cm⁻¹, adds the translational 3kT/2, and differentiates the mean energy numerically to get the heat capacity.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find out where equipartition holds?', why: 'A limit cannot be used to test itself.', options: CV_WAY }),
    (ctx) => {
      const g = cvr(ctx.cond);
      return {
        id: 'cv',
        kind: 'tune',
        title: 'Record the heat capacity',
        instruction: `At ${g.t} K the level sum gives C_V,m = ${g.cvOverR.toFixed(4)}R. Set the dial to that multiple of R.`,
        why: 'This is the quantity a calorimeter measures, and comparing it with 5R/2 and 7R/2 says which motions are awake.',
        min: 2.4,
        max: 3.6,
        step: 0.0001,
        start: 3.5,
        unit: 'R',
        control: 'molar heat capacity',
        truth: g.cvOverR,
        tolerance: 0.004,
        art: () => <CvArt g={g} />,
      };
    },
    (ctx) => {
      const g = cvr(ctx.cond);
      return {
        id: 'vib',
        kind: 'read',
        title: 'Isolate the vibrational part',
        instruction: `Translation and rotation together give 5R/2. How much of the classical vibrational R has been delivered at ${g.t} K? (Four decimals, as a multiple of R.)`,
        why: 'Subtracting the fully classical contributions leaves the one degree of freedom that is still switching on.',
        art: <div className="pk-formula">C_vib/R = C_V/R − 5/2</div>,
        truth: g.vibPart,
        tolerance: 0.004,
        unit: 'R',
      };
    },
  ],
  outcome: (ctx) => {
    const g = cvr(ctx.cond);
    return {
      row: { t: g.t, cvOverR: g.cvOverR, vibPart: g.vibPart, reachedPct: g.reachedPct, ratio: g.ratio, yours: num(ctx, 'cv', g.cvOverR) },
      headline: (
        <p style={{ margin: 0 }}>
          At {g.t} K the heat capacity is <strong>{g.cvOverR.toFixed(3)}R</strong>, which is {g.reachedPct.toFixed(1)} % of the classical 7R/2. With T/θ_vib = {g.ratio.toFixed(3)}, the vibration has delivered {g.vibPart.toFixed(3)}R of its eventual R — gradually, and never quite all of it.
        </p>
      ),
    };
  },
  columns: [
    { key: 't', label: 'temperature (K)', digits: 0 },
    { key: 'cvOverR', label: 'C_V,m / R', digits: 4 },
    { key: 'vibPart', label: 'vibrational part / R', digits: 4 },
    { key: 'ratio', label: 'T / θ_vib', digits: 4 },
    { key: 'reachedPct', label: 'share of the classical 7R/2 (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'cvOverR', {
      xDomain: [0, 4000],
      yDomain: [2.4, 3.6],
      xLabel: 'temperature (K)',
      yLabel: 'C_V,m / R',
    }),
});

/* ================================================================== */
/* 3. What the strongest band of a progression measures                 */
/* ================================================================== */

export const FC = { nuWave: 2990, vMax: 40, grid: 20001, span: 12 };
const MU_HCL = ((1.00783 * 34.9689) / (1.00783 + 34.9689)) * AMU;

/**
 * The Franck–Condon factors of a progression from the ground vibrational
 * state of one harmonic well into the levels of a second well of the same
 * frequency displaced by `drPm` picometres, obtained by numerically
 * integrating the overlap of Hermite wavefunctions on a grid.
 */
export function franckCondon(drPm: number) {
  const omega = 2 * Math.PI * CCM * FC.nuWave;
  const a = Math.sqrt((MU_HCL * omega) / HBAR);
  const d = drPm * 1e-12 * a;
  const n = FC.grid;
  const q0 = -FC.span;
  const q1 = FC.span + d;
  const h = (q1 - q0) / (n - 1);
  // Overlap integrals of the ground wavefunction of the lower well with
  // each wavefunction of the displaced upper well, by the trapezoidal rule.
  const sums = new Array<number>(FC.vMax + 1).fill(0);
  const pre = Math.pow(Math.PI, -0.25);
  for (let i = 0; i < n; i++) {
    const q = q0 + i * h;
    const w = i === 0 || i === n - 1 ? 0.5 : 1;
    const g = pre * Math.exp((-q * q) / 2);
    const x = q - d;
    let pm2 = pre * Math.exp((-x * x) / 2);
    let pm1 = Math.SQRT2 * x * pm2;
    sums[0] += w * g * pm2;
    if (FC.vMax >= 1) sums[1] += w * g * pm1;
    for (let k = 2; k <= FC.vMax; k++) {
      const cur = Math.sqrt(2 / k) * x * pm1 - Math.sqrt((k - 1) / k) * pm2;
      sums[k] += w * g * cur;
      pm2 = pm1;
      pm1 = cur;
    }
  }
  const f = sums.map((s) => (s * h) ** 2);
  const tot = f.reduce((p, q) => p + q, 0);
  const norm = f.map((v) => v / tot);
  let peakV = 0;
  for (let k = 1; k <= FC.vMax; k++) if (norm[k] > norm[peakV]) peakV = k;
  return {
    drPm,
    s: (d * d) / 2,
    displacement: d,
    factors: norm,
    peakV,
    peakFraction: norm[peakV],
    ratio10: norm[1] / norm[0],
    total: tot,
  };
}

const FC_WAY = [
  { text: 'Integrate the overlap of the ground wavefunction with each level of the displaced well, and find which band is strongest', score: 1, why: 'The Franck–Condon factor is a squared overlap, so computing it means doing that integral.' },
  { text: 'Assume the strongest band is always the 0 → 0 transition and scale the rest by the Boltzmann factor', score: 0, why: 'The progression’s intensities come from wavefunction overlap at fixed geometry, not from thermal populations of the upper state.' },
];

function FcArt({ g }: { g: ReturnType<typeof franckCondon> }) {
  const show = Math.min(FC.vMax, Math.max(8, g.peakV + 6));
  const sx = (v: number) => 20 + (v * 270) / show;
  const sy = (f: number) => 95 - (f * 78) / Math.max(g.peakFraction, 1e-9);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="A Franck–Condon vibrational progression">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      {g.factors.slice(0, show + 1).map((f, v) => (
        <line key={v} x1={sx(v).toFixed(1)} y1="95" x2={sx(v).toFixed(1)} y2={sy(f).toFixed(1)} stroke={v === g.peakV ? WINE : SAGE} strokeWidth={v === g.peakV ? 2 : 1.2} />
      ))}
      <text x="20" y="106" fontSize="7" fill={INK}>upper-state vibrational level v′ →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>Δr = {g.drPm} pm, strongest band v′ = {g.peakV}</text>
    </svg>
  );
}

const fcCache = new Map<number, ReturnType<typeof franckCondon>>();
const fcr = (x: number) => {
  if (!fcCache.has(x)) fcCache.set(x, franckCondon(x));
  return fcCache.get(x) as ReturnType<typeof franckCondon>;
};

export const FranckCondonProgression = makePractical({
  id: 'franck-condon-progression',
  recordTitle: 'What the strongest band measures',
  conditionLabel: 'bond-length change on excitation (pm)',
  conditions: [10, 20, 35, 50].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'peakFraction',
  predict: {
    question: 'An electronic transition is vertical, so the nuclei do not move during it. How should the shape of the vibrational progression depend on how much the bond length changes on excitation?',
    options: ['A larger change pushes the strongest band to higher v′ and spreads the intensity over more bands', 'The 0 → 0 band is always strongest, whatever the geometry change', 'A larger change makes the whole progression weaker without changing its shape'],
    answer: 0,
    explain: 'The intensity of each band is the squared overlap of the ground-state wavefunction with an upper-state one at the same nuclear geometry. If the wells coincide, that overlap is largest for v′ = 0. Displace the upper well and the vertical transition lands where the upper wavefunction has amplitude at the old geometry, which is higher up the well — so the maximum moves and the intensity spreads.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the overlap of the ground vibrational wavefunction with each of {FC.vMax + 1} levels of a second harmonic well of the same frequency ({FC.nuWave} cm⁻¹) displaced by this much, on a {FC.grid}-point grid, and reports the resulting progression.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you compute the intensity of each band in the progression?', why: 'A band intensity here is a squared wavefunction overlap.', options: FC_WAY }),
    (ctx) => {
      const g = fcr(ctx.cond);
      return {
        id: 'peak',
        kind: 'tune',
        title: 'Record the strongest band’s share',
        instruction: `With Δr = ${g.drPm} pm the strongest band is v′ = ${g.peakV}, carrying ${(g.peakFraction * 100).toFixed(3)} % of the progression’s intensity. Set the dial to that percentage.`,
        why: 'How concentrated the progression is says as much about the geometry change as which band is strongest.',
        min: 0,
        max: 100,
        step: 0.001,
        start: 90,
        unit: '%',
        control: 'strongest band’s share',
        truth: g.peakFraction * 100,
        tolerance: 0.3,
        art: () => <FcArt g={g} />,
      };
    },
    (ctx) => {
      const g = fcr(ctx.cond);
      return {
        id: 's',
        kind: 'read',
        title: 'Read off the displacement parameter',
        instruction: `For two wells of equal frequency, the ratio of the 0 → 1 band to the 0 → 0 band equals the dimensionless displacement parameter S. What is it here? (Four decimals.)`,
        why: 'Two band intensities therefore give the geometry change directly, without the excited state ever being isolated.',
        art: <div className="pk-formula">I(0→1)/I(0→0) = S = ½(Δq)²</div>,
        truth: g.s,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fcr(ctx.cond);
    return {
      row: { drPm: g.drPm, s: g.s, peakV: g.peakV, peakFraction: g.peakFraction * 100, ratio10: g.ratio10, yours: num(ctx, 'peak', g.peakFraction * 100) },
      headline: (
        <p style={{ margin: 0 }}>
          A {g.drPm} pm change of bond length gives S = <strong>{g.s.toFixed(3)}</strong>, puts the strongest band at v′ = {g.peakV}, and leaves it only {(g.peakFraction * 100).toFixed(1)} % of the total intensity. The progression’s shape is a measurement of a geometry you never see directly.
        </p>
      ),
    };
  },
  columns: [
    { key: 'drPm', label: 'bond-length change (pm)', digits: 0 },
    { key: 's', label: 'displacement parameter S', digits: 4 },
    { key: 'peakV', label: 'strongest band v′', digits: 0 },
    { key: 'peakFraction', label: 'its share of the intensity (%)', digits: 3 },
    { key: 'ratio10', label: 'I(0→1)/I(0→0)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'peakFraction', {
      xDomain: [0, 50],
      yDomain: [0, 70],
      xLabel: 'bond-length change (pm)',
      yLabel: 'strongest band’s share (%)',
    }),
});
