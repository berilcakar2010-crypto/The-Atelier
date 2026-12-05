/**
 * Cosmology practicals. Each one runs the real computation in the browser:
 * a Runge–Kutta integration of the Friedmann equation for flat universes
 * with different amounts of dark energy; seeded Monte Carlo neutron decay
 * after weak freeze-out, giving the primordial helium fraction; and a χ² fit
 * of the CMB temperature to a noisy, seeded 40-channel spectrum.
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
/* 1. Integrating the Friedmann equation                                */
/* ================================================================== */

export const FRIEDMANN = { a0: 0.01, dt: 1e-4, H0: 70 };

/**
 * Flat universe with Ωm = 1 − ΩΛ. Time is in units of 1/H₀. Starting from
 * a = 0.01 at its matter-era time (2/3)a^(3/2)/√Ωm, da/dt = a√(Ωm/a³ + ΩΛ)
 * is stepped with fourth-order Runge–Kutta until a passes 1; the crossing is
 * found by linear interpolation. Returns H₀t₀, the age in Gyr for H₀ = 70,
 * the exact value, q₀ and the number of steps.
 */
export function friedmannRun(lam: number) {
  const m = 1 - lam;
  const f = (a: number) => a * Math.sqrt(m / (a * a * a) + lam);
  let a = FRIEDMANN.a0;
  let t = ((2 / 3) * a ** 1.5) / Math.sqrt(m);
  const h = FRIEDMANN.dt;
  let steps = 0;
  while (a < 1) {
    const k1 = f(a);
    const k2 = f(a + (h * k1) / 2);
    const k3 = f(a + (h * k2) / 2);
    const k4 = f(a + h * k3);
    const aNew = a + (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    if (aNew >= 1) {
      t += (h * (1 - a)) / (aNew - a);
      a = 1;
    } else {
      a = aNew;
      t += h;
    }
    steps += 1;
  }
  const exact = lam > 0 ? (2 * Math.asinh(Math.sqrt(lam / m))) / (3 * Math.sqrt(lam)) : 2 / 3;
  const gyr = 977.8 / FRIEDMANN.H0;
  return { h0t0: t, exact, age: t * gyr, q0: 1.5 * m - 1, steps };
}

const FR_WAY = [
  { text: 'Step da/dt = H₀a√(Ωm/a³ + ΩΛ) forward from a tiny a until a = 1', score: 1, why: 'The expansion rate changes with time, so it must be followed step by step.' },
  { text: 'Assume today’s expansion rate held for all time and take 1/H₀', score: 0, why: 'That is the Hubble time; the true age depends on how the rate has changed.' },
];

function FrArt({ lam }: { lam: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const a = i / 40;
    return `${i ? 'L' : 'M'}${20 + 260 * a} ${95 - 80 * a}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Scale factor growing with time">
      <line x1="20" y1="95" x2="285" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="8" stroke={INK} />
      <path d={pts} fill="none" stroke={SAGE} strokeDasharray="4 3" />
      <text x="24" y="14" fontSize="8" fill={INK}>a(t)</text>
      <text x="150" y="106" fontSize="8" fill={INK}>flat universe, ΩΛ = {lam}, Ωm = {(1 - lam).toFixed(1)}</text>
      <circle cx="280" cy="15" r="3" fill={WINE} />
    </svg>
  );
}

const fCache = new Map<number, ReturnType<typeof friedmannRun>>();
const fr = (x: number) => {
  if (!fCache.has(x)) fCache.set(x, friedmannRun(x));
  return fCache.get(x) as ReturnType<typeof friedmannRun>;
};

export const FriedmannExpansion = makePractical({
  id: 'friedmann-expansion',
  recordTitle: 'Integrating the Friedmann equation',
  conditionLabel: 'dark-energy fraction ΩΛ (flat)',
  conditions: [0, 0.5, 0.7, 0.9].map((x) => ({ value: x, label: `ΩΛ = ${x}` })),
  summaryKey: 'h0t0',
  predict: {
    question: 'A flat universe with ΩΛ = 0.7 and one with no dark energy share the same H₀ today. Which is older?',
    options: ['The one with dark energy', 'The one without', 'They are the same age'],
    answer: 0,
    explain: 'Matter decelerates the expansion, so a matter-only universe expanded faster in the past and reached today’s size sooner.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the Friedmann equation for a flat universe with fourth-order Runge–Kutta steps of {FRIEDMANN.dt} Hubble times, from a scale factor of {FRIEDMANN.a0} up to today, and reads off the age.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the age of the universe?', why: 'The expansion rate has not been constant.', options: FR_WAY }),
    (ctx) => {
      const g = fr(ctx.cond);
      return {
        id: 'h0t0',
        kind: 'tune',
        title: 'Read the age in Hubble times',
        instruction: `After ${g.steps} steps the scale factor reached 1 at H₀t = ${g.h0t0.toFixed(4)}. Set the dial to H₀t₀.`,
        why: `The exact value is ${g.exact.toFixed(4)}.`,
        min: 0.5,
        max: 1.5,
        step: 0.0001,
        start: 1,
        unit: '',
        control: 'H₀t₀',
        truth: g.h0t0,
        tolerance: 0.001,
        art: () => <FrArt lam={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = fr(ctx.cond);
      return {
        id: 'age',
        kind: 'read',
        title: 'Turn it into years',
        instruction: `For H₀ = 70 km/s/Mpc one Hubble time is 977.8/70 Gyr. With H₀t₀ = ${g.h0t0.toFixed(4)}, how old is the universe in Gyr? (Two decimals.)`,
        why: '1/H₀ = 977.8 Gyr divided by H₀ in km/s/Mpc.',
        art: <div className="pk-formula">{g.h0t0.toFixed(4)} × 977.8 / 70 = ?</div>,
        truth: g.age,
        tolerance: 0.01,
        unit: 'Gyr',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fr(ctx.cond);
    return {
      row: { h0t0: g.h0t0, exact: g.exact, age: g.age, q0: g.q0, yours: num(ctx, 'age', g.age) },
      headline: (
        <p style={{ margin: 0 }}>
          With ΩΛ = {ctx.cond} the universe is <strong>{g.age.toFixed(2)} Gyr</strong> old (H₀t₀ = {g.h0t0.toFixed(4)}, exact {g.exact.toFixed(4)}), and q₀ = {g.q0.toFixed(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'h0t0', label: 'H₀t₀ (Runge–Kutta)', digits: 4 },
    { key: 'exact', label: 'H₀t₀ (exact)', digits: 4 },
    { key: 'age', label: 'age (Gyr)', digits: 2 },
    { key: 'q0', label: 'q₀', digits: 2 },
    { key: 'yours', label: 'your age', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'h0t0', {
      xDomain: [0, 1],
      yDomain: [0.5, 1.4],
      xLabel: 'ΩΛ (dashed: exact formula)',
      yLabel: 'H₀t₀',
      curve: Array.from({ length: 41 }, (_, i) => {
        const l = Math.min(0.95, i * 0.025);
        const v = l > 0 ? (2 * Math.asinh(Math.sqrt(l / (1 - l)))) / (3 * Math.sqrt(l)) : 2 / 3;
        return [l, v] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Neutron freeze-out and primordial helium                           */
/* ================================================================== */

export const BBN = { nucleons: 100000, dm: 1.293, tau: 879.4, tNuc: 180, seed: 1948 };

/**
 * At freeze-out temperature kT the neutron-to-proton ratio is exp(−1.293/kT).
 * Of 100 000 nucleons, that fraction start as neutrons; each one then survives
 * the 180 s to deuterium formation with probability exp(−180/879.4), decided
 * by a seeded generator. Every surviving neutron ends up in helium-4, so the
 * helium mass fraction is Y = 2 × (surviving neutrons)/(all nucleons).
 */
export function bbnRun(kT: number) {
  const rnd = parkMiller(BBN.seed + Math.round(kT * 1000));
  const np = Math.exp(-BBN.dm / kT);
  const neutrons = Math.round((BBN.nucleons * np) / (1 + np));
  const pSurv = Math.exp(-BBN.tNuc / BBN.tau);
  let survived = 0;
  for (let i = 0; i < neutrons; i++) if (rnd() < pSurv) survived += 1;
  const Y = (2 * survived) / BBN.nucleons;
  const expected = (2 * pSurv * np) / (1 + np);
  return { np, neutrons, survived, Y, expected };
}

const BBN_WAY = [
  { text: 'Freeze the n/p ratio at kT, then let free neutrons decay until deuterium can form', score: 1, why: 'Both steps change the number of neutrons left to make helium.' },
  { text: 'Assume equal numbers of neutrons and protons', score: 0, why: 'The neutron is heavier, so it is suppressed by a Boltzmann factor.' },
];

function BbnArt({ kT }: { kT: number }) {
  const np = Math.exp(-1.293 / kT);
  const n = Math.round((20 * np) / (1 + np));
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Neutrons and protons at freeze-out">
      {Array.from({ length: 20 }, (_, i) => (
        <circle key={i} cx={20 + (i % 10) * 26} cy={30 + Math.floor(i / 10) * 30} r="9" fill={i < n ? WINE : SAGE} stroke={INK} />
      ))}
      <text x="8" y="100" fontSize="8" fill={INK}>kT = {kT} MeV: about {n} neutrons (dark) in 20 nucleons</text>
    </svg>
  );
}

const bCache = new Map<number, ReturnType<typeof bbnRun>>();
const bb = (x: number) => {
  if (!bCache.has(x)) bCache.set(x, bbnRun(x));
  return bCache.get(x) as ReturnType<typeof bbnRun>;
};

export const BbnFreezeout = makePractical({
  id: 'bbn-freezeout',
  recordTitle: 'Freeze-out and primordial helium',
  conditionLabel: 'freeze-out temperature kT (MeV)',
  conditions: [0.6, 0.7, 0.8, 0.9].map((x) => ({ value: x, label: `${x} MeV` })),
  summaryKey: 'Y',
  predict: {
    question: 'If the weak reactions froze out at a higher temperature, would the universe make more or less helium?',
    options: ['More', 'Less', 'The same'],
    answer: 0,
    explain: 'A hotter freeze-out leaves more neutrons, and nearly every neutron ends up in helium-4.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser follows {BBN.nucleons.toLocaleString('en-US')} nucleons. The neutron fraction is fixed at freeze-out; then each free neutron may decay (lifetime {BBN.tau} s) during the {BBN.tNuc} s before deuterium survives, decided by a seeded generator.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the model', instruction: 'How will you count the neutrons available for helium?', why: 'Helium-4 locks up the neutrons.', options: BBN_WAY }),
    (ctx) => {
      const g = bb(ctx.cond);
      return {
        id: 'np',
        kind: 'tune',
        title: 'Set the frozen ratio',
        instruction: `At kT = ${ctx.cond} MeV, exp(−1.293/kT) = ${g.np.toFixed(4)}. Set the dial to n/p.`,
        why: `That gives ${g.neutrons.toLocaleString('en-US')} neutrons, of which ${g.survived.toLocaleString('en-US')} survive decay.`,
        min: 0,
        max: 0.5,
        step: 0.0001,
        start: 0.4,
        unit: '',
        control: 'n/p',
        truth: g.np,
        tolerance: 0.001,
        art: () => <BbnArt kT={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = bb(ctx.cond);
      return {
        id: 'Y',
        kind: 'read',
        title: 'Weigh the helium',
        instruction: `${g.survived.toLocaleString('en-US')} neutrons survived out of ${BBN.nucleons.toLocaleString('en-US')} nucleons. Each helium-4 has two neutrons and two protons. What is the helium mass fraction Y? (Four decimals.)`,
        why: 'Y = 2 × surviving neutrons / all nucleons.',
        art: <div className="pk-formula">2 × {g.survived} / {BBN.nucleons} = ?</div>,
        truth: g.Y,
        tolerance: 0.0001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = bb(ctx.cond);
    return {
      row: { np: g.np, survived: g.survived, Y: g.Y, expected: g.expected, yours: num(ctx, 'Y', g.Y) },
      headline: (
        <p style={{ margin: 0 }}>
          Freeze-out at {ctx.cond} MeV gives n/p = {g.np.toFixed(3)} and a helium fraction <strong>Y = {g.Y.toFixed(4)}</strong> (expected {g.expected.toFixed(4)}; observed about 0.245).
        </p>
      ),
    };
  },
  columns: [
    { key: 'np', label: 'n/p at freeze-out', digits: 4 },
    { key: 'survived', label: 'surviving neutrons', digits: 0 },
    { key: 'Y', label: 'helium fraction Y', digits: 4 },
    { key: 'expected', label: 'expected Y', digits: 4 },
    { key: 'yours', label: 'your Y', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'Y', {
      xDomain: [0.5, 1],
      yDomain: [0, 0.4],
      xLabel: 'freeze-out kT in MeV (dashed: expected Y)',
      yLabel: 'helium mass fraction Y',
      curve: Array.from({ length: 51 }, (_, i) => {
        const k = 0.5 + i * 0.01;
        const np = Math.exp(-1.293 / k);
        return [k, (2 * Math.exp(-180 / 879.4) * np) / (1 + np)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Fitting the CMB temperature                                       */
/* ================================================================== */

export const CMBFIT = { channels: 40, fMin: 60, fMax: 600, T: 2.7255, hk: 0.047992, seed: 1965 };

/** Blackbody intensity shape ν³/(e^(hν/kT) − 1) at ν GHz, divided by its peak value at T₀. */
const peakNorm = (() => {
  let best = 0;
  for (let f = 100; f <= 220; f += 0.01) best = Math.max(best, f ** 3 / Math.expm1((CMBFIT.hk * f) / CMBFIT.T));
  return best;
})();
export const cmbShape = (f: number, T: number) => f ** 3 / Math.expm1((CMBFIT.hk * f) / T) / peakNorm;

/**
 * 40 channels evenly spaced from 60 to 600 GHz read the 2.7255 K blackbody
 * (scaled to a peak of 1) plus seeded Gaussian noise of a fixed fraction of
 * the peak. T is fitted by minimising χ² with a golden-section search on
 * [2, 3.5] K; its error comes from the curvature of χ² (Δχ² = 1).
 */
export function cmbFitRun(noisePct: number) {
  const rnd = parkMiller(CMBFIT.seed + Math.round(noisePct * 10));
  const g = gauss(rnd);
  const sigma = noisePct / 100;
  const nu = Array.from({ length: CMBFIT.channels }, (_, i) => CMBFIT.fMin + ((CMBFIT.fMax - CMBFIT.fMin) * i) / (CMBFIT.channels - 1));
  const data = nu.map((f) => cmbShape(f, CMBFIT.T) + sigma * g());
  const chi2 = (T: number) => nu.reduce((s, f, i) => s + ((data[i] - cmbShape(f, T)) / sigma) ** 2, 0);
  let lo = 2;
  let hi = 3.5;
  const gr = (Math.sqrt(5) - 1) / 2;
  for (let k = 0; k < 100; k++) {
    const c = hi - gr * (hi - lo);
    const d = lo + gr * (hi - lo);
    if (chi2(c) < chi2(d)) hi = d;
    else lo = c;
  }
  const T = (lo + hi) / 2;
  const h = 1e-4;
  const curv = (chi2(T + h) - 2 * chi2(T) + chi2(T - h)) / (h * h);
  const err = Math.sqrt(2 / curv);
  return { T, err, chi2: chi2(T), dof: CMBFIT.channels - 1, peakGHz: 58.789 * T, pull: (T - CMBFIT.T) / err };
}

const CMB_WAY = [
  { text: 'Fit a blackbody to all 40 channels by minimising χ²', score: 1, why: 'Every channel carries information about T, so the fit uses all of it.' },
  { text: 'Find the brightest channel and apply Wien’s law', score: 0, why: 'One noisy channel on a coarse grid gives a poor temperature.' },
];

function CmbArt({ noise }: { noise: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const f = 60 + i * 13.5;
    return `${i ? 'L' : 'M'}${20 + (f - 60) * 0.48} ${95 - 80 * cmbShape(f, CMBFIT.T)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Blackbody spectrum of the CMB">
      <line x1="20" y1="95" x2="285" y2="95" stroke={INK} />
      <path d={pts} fill="none" stroke={WINE} />
      <text x="8" y="106" fontSize="8" fill={INK}>60–600 GHz, noise {noise} % of the peak per channel</text>
    </svg>
  );
}

const cCache = new Map<number, ReturnType<typeof cmbFitRun>>();
const cf = (x: number) => {
  if (!cCache.has(x)) cCache.set(x, cmbFitRun(x));
  return cCache.get(x) as ReturnType<typeof cmbFitRun>;
};

export const CmbBlackbodyFit = makePractical({
  id: 'cmb-blackbody-fit',
  recordTitle: 'Fitting the CMB temperature',
  conditionLabel: 'noise per channel (% of peak)',
  conditions: [0.1, 1, 5, 10].map((x) => ({ value: x, label: `${x} %` })),
  summaryKey: 'T',
  predict: {
    question: 'Each channel has 10 % noise. How precisely can 40 channels fix the temperature?',
    options: ['To about 1 %', 'To about 10 %', 'Not at all'],
    answer: 0,
    explain: 'Forty channels average down the noise, and the whole shape of the curve constrains T.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser simulates a spectrometer with {CMBFIT.channels} channels from {CMBFIT.fMin} to {CMBFIT.fMax} GHz looking at a {CMBFIT.T} K blackbody, adds seeded Gaussian noise, and fits the temperature by least squares.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the temperature?', why: 'The noise is the same in every channel.', options: CMB_WAY }),
    (ctx) => {
      const g = cf(ctx.cond);
      return {
        id: 'T',
        kind: 'tune',
        title: 'Read the fitted temperature',
        instruction: `The best fit is T = ${g.T.toFixed(5)} ± ${g.err.toFixed(5)} K, with χ² = ${g.chi2.toFixed(1)} for ${g.dof} degrees of freedom. Set the dial to T.`,
        why: `The fit is ${g.pull.toFixed(2)} errors from the true 2.7255 K.`,
        min: 2,
        max: 3.5,
        step: 0.0001,
        start: 3,
        unit: 'K',
        control: 'T',
        truth: g.T,
        tolerance: Math.max(0.0005, g.err / 2),
        art: () => <CmbArt noise={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = cf(ctx.cond);
      return {
        id: 'peak',
        kind: 'read',
        title: 'Locate the peak',
        instruction: `Per unit frequency a blackbody peaks at 58.789 GHz per kelvin. With T = ${g.T.toFixed(5)} K, where is the peak, in GHz? (Two decimals.)`,
        why: 'Wien’s law in frequency form: ν is proportional to T.',
        art: <div className="pk-formula">58.789 × {g.T.toFixed(5)} = ?</div>,
        truth: g.peakGHz,
        tolerance: 0.01,
        unit: 'GHz',
      };
    },
  ],
  outcome: (ctx) => {
    const g = cf(ctx.cond);
    return {
      row: { T: g.T, err: g.err, chi2: g.chi2, pull: g.pull, yours: num(ctx, 'peak', g.peakGHz) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} % noise the fit gives <strong>T = {g.T.toFixed(4)} ± {g.err.toFixed(4)} K</strong> (χ² = {g.chi2.toFixed(1)} for {g.dof} degrees of freedom).
        </p>
      ),
    };
  },
  columns: [
    { key: 'T', label: 'fitted T (K)', digits: 5 },
    { key: 'err', label: 'error (K)', digits: 5 },
    { key: 'chi2', label: 'χ²', digits: 1 },
    { key: 'pull', label: 'off by (errors)', digits: 2 },
    { key: 'yours', label: 'your peak (GHz)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'err', {
      xDomain: [0, 11],
      yDomain: [0, 0.03],
      xLabel: 'noise per channel in % of the peak (dashed: proportional)',
      yLabel: 'error of fitted T (K)',
      curve: [[0, 0], [11, 11 * (cmbFitRun(10).err / 10)]],
    }),
});
