/**
 * Particle Physics practicals. Each one runs the real computation in the
 * browser on seeded pseudo-random events: Z → μ⁺μ⁻ decays whose muon
 * momenta are smeared by a tracker resolution, rebuilt into an invariant-mass
 * peak; a muon-neutrino beam with a spread of energies sent through
 * oscillation over several baselines; and muon decay times recorded in a
 * 10 μs window, fitted by maximum likelihood.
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
/* 1. An invariant-mass peak                                           */
/* ================================================================== */

export const ZMM = { events: 2000, seed: 1983, mZ: 91.1876, gZ: 2.4955, mMu: 0.105658 };

/**
 * Z bosons with Breit–Wigner masses, a random boost along the beam
 * (|β| ≤ 0.5) and isotropic decay to μ⁺μ⁻. Each muon momentum is multiplied
 * by (1 + σ g), g standard normal, and the pair mass is rebuilt. Returns the
 * mean rebuilt mass and the RMS of m_rec/m_true − 1 (per cent).
 */
export function zPeakRun(sigmaPct: number) {
  const rnd = parkMiller(ZMM.seed + Math.round(sigmaPct * 100));
  const g = gauss(rnd);
  const s = sigmaPct / 100;
  let sumM = 0;
  let sumR2 = 0;
  for (let i = 0; i < ZMM.events; i++) {
    const mTrue = ZMM.mZ + (ZMM.gZ / 2) * Math.tan(Math.PI * (rnd() - 0.5) * 0.98);
    const cth = 2 * rnd() - 1;
    const sth = Math.sqrt(1 - cth * cth);
    const ph = 2 * Math.PI * rnd();
    const beta = rnd() - 0.5;
    const gam = 1 / Math.sqrt(1 - beta * beta);
    const pStar = Math.sqrt((mTrue / 2) ** 2 - ZMM.mMu ** 2);
    const eStar = mTrue / 2;
    const mu = [1, -1].map((sg) => {
      const px = sg * pStar * sth * Math.cos(ph);
      const py = sg * pStar * sth * Math.sin(ph);
      const pzS = sg * pStar * cth;
      const pz = gam * (pzS + beta * eStar);
      const p = Math.hypot(px, py, pz);
      const k = 1 + s * g();
      return [px * k, py * k, pz * k, p * k];
    });
    const E = mu.map((v) => Math.sqrt(v[3] * v[3] + ZMM.mMu ** 2));
    const px = mu[0][0] + mu[1][0];
    const py = mu[0][1] + mu[1][1];
    const pz = mu[0][2] + mu[1][2];
    const mRec = Math.sqrt(Math.max(0, (E[0] + E[1]) ** 2 - px * px - py * py - pz * pz));
    sumM += mRec;
    sumR2 += (mRec / mTrue - 1) ** 2;
  }
  const meanM = sumM / ZMM.events;
  const resPct = 100 * Math.sqrt(sumR2 / ZMM.events);
  return { meanM, resPct, predicted: sigmaPct / Math.SQRT2 };
}

const Z_WAY = [
  { text: 'Rebuild each pair’s invariant mass from both muon four-momenta, then compare the spread with the momentum resolution', score: 1, why: 'Only the invariant mass is the same whatever the Z’s own motion.' },
  { text: 'Add the two muon energies', score: 0, why: 'The energy sum depends on how fast the Z moves; it is not the Z mass.' },
];

function ZArt({ sigma }: { sigma: number }) {
  const w = 6 + sigma * 10;
  const pts = Array.from({ length: 61 }, (_, i) => {
    const x = i / 60;
    const d = (x - 0.5) * 120;
    const y = 1 / (1 + (d / w) ** 2);
    return `${20 + x * 260},${95 - y * 80}`;
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Sketch of the rebuilt Z peak">
      <line x1="20" y1="95" x2="280" y2="95" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.3" points={pts.join(' ')} />
      <line x1="150" y1="12" x2="150" y2="95" stroke={SAGE} strokeDasharray="3 3" strokeWidth="0.8" />
      <text x="20" y="107" fontSize="8" fill={INK}>μ⁺μ⁻ mass (sketch; wider with σ = {sigma} %)</text>
    </svg>
  );
}

const zCache = new Map<number, ReturnType<typeof zPeakRun>>();
const zp = (s: number) => {
  if (!zCache.has(s)) zCache.set(s, zPeakRun(s));
  return zCache.get(s) as ReturnType<typeof zPeakRun>;
};

export const InvariantMassPeak = makePractical({
  id: 'invariant-mass-peak',
  recordTitle: 'An invariant-mass peak',
  conditionLabel: 'momentum resolution σ',
  conditions: [0.5, 1, 2, 4].map((s) => ({ value: s, label: `σ = ${s} %` })),
  summaryKey: 'resPct',
  predict: {
    question: 'Each muon momentum is measured with relative resolution σ. How wide will the rebuilt Z mass be, relative to its true mass?',
    options: ['About 2σ', 'About σ/√2', 'About σ²'],
    answer: 1,
    explain: 'M ∝ √(p₁p₂) for light muons, so δM/M = ½√(δ₁² + δ₂²) = σ/√2.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser makes {ZMM.events} Z bosons with masses spread by their natural width ({ZMM.gZ} GeV), boosts each along the beam and decays it to μ⁺μ⁻. Each muon momentum is then smeared by the tracker resolution σ, and the pair mass is rebuilt from the four-momenta.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the Z mass from its muons?', why: 'The Z moves along the beam differently in every event.', options: Z_WAY }),
    (ctx) => {
      const g = zp(ctx.cond);
      return {
        id: 'meanM',
        kind: 'tune',
        title: 'Read the peak',
        instruction: `Averaged over ${ZMM.events} events the rebuilt mass is ${g.meanM.toFixed(3)} GeV. Set the dial to it.`,
        why: `The true Z mass is ${ZMM.mZ} GeV; small shifts come from the smearing and the width.`,
        min: 85,
        max: 97,
        step: 0.001,
        start: 88,
        unit: 'GeV',
        control: 'mean mass',
        truth: g.meanM,
        tolerance: 0.01,
        art: () => <ZArt sigma={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = zp(ctx.cond);
      return {
        id: 'resPct',
        kind: 'read',
        title: 'How wide is the smearing?',
        instruction: `The RMS of m_rebuilt/m_true − 1 is ${g.resPct.toFixed(3)} %. What does σ/√2 predict, in per cent? (Three decimals.)`,
        why: 'Comparing measured spread with the prediction tests the error propagation.',
        art: <div className="pk-formula">{ctx.cond} / √2 = ?</div>,
        truth: g.predicted,
        tolerance: 0.002,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = zp(ctx.cond);
    return {
      row: { meanM: g.meanM, resPct: g.resPct, predicted: g.predicted, yours: num(ctx, 'resPct', g.predicted) },
      headline: (
        <p style={{ margin: 0 }}>
          With σ = {ctx.cond} %, the mass resolution is <strong>{g.resPct.toFixed(3)} %</strong>, against σ/√2 = {g.predicted.toFixed(3)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'meanM', label: 'mean mass (GeV)', digits: 3 },
    { key: 'resPct', label: 'measured spread (%)', digits: 3 },
    { key: 'predicted', label: 'σ/√2 (%)', digits: 3 },
    { key: 'yours', label: 'your σ/√2', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'resPct', {
      xDomain: [0, 4.5],
      yDomain: [0, 3.5],
      xLabel: 'momentum resolution σ in per cent (dashed: σ/√2)',
      yLabel: 'mass spread (%)',
      curve: [[0, 0], [4.5, 4.5 / Math.SQRT2]],
    }),
});

/* ================================================================== */
/* 2. Neutrino oscillation over several baselines                       */
/* ================================================================== */

export const NUOSC = { neutrinos: 5000, seed: 1998, dm2: 2.5e-3, peak: 0.6, spread: 0.2 };

/** Two-flavour ν_μ survival with maximal mixing. */
export const pSurvive = (L: number, E: number) => 1 - Math.sin((1.267 * NUOSC.dm2 * L) / E) ** 2;

/**
 * Seeded beam: E = 0.6 exp(0.2 g) GeV, g standard normal. Each neutrino
 * survives with probability P(L, E). Returns the surviving fraction, the
 * average of P over the drawn energies, and P at the peak energy.
 */
export function oscRun(L: number) {
  const rnd = parkMiller(NUOSC.seed + L);
  const g = gauss(rnd);
  let kept = 0;
  let expected = 0;
  for (let i = 0; i < NUOSC.neutrinos; i++) {
    const E = NUOSC.peak * Math.exp(NUOSC.spread * g());
    const p = pSurvive(L, E);
    expected += p;
    if (rnd() < p) kept++;
  }
  const frac = kept / NUOSC.neutrinos;
  return { kept, frac, expected: expected / NUOSC.neutrinos, atPeak: pSurvive(L, NUOSC.peak), se: Math.sqrt((frac * (1 - frac)) / NUOSC.neutrinos) };
}

/** Spectrum-averaged survival on a fixed grid of energies (for the chart). */
export function averagedSurvival(L: number) {
  let s = 0;
  const n = 400;
  for (let i = 0; i < n; i++) {
    const z = -3 + (6 * (i + 0.5)) / n;
    const w = Math.exp(-z * z / 2);
    s += w * pSurvive(L, NUOSC.peak * Math.exp(NUOSC.spread * z));
  }
  let ws = 0;
  for (let i = 0; i < n; i++) { const z = -3 + (6 * (i + 0.5)) / n; ws += Math.exp(-z * z / 2); }
  return s / ws;
}

const OSC_WAY = [
  { text: 'Count how many muon neutrinos arrive at each baseline and compare with the number sent, using the whole energy spectrum', score: 1, why: 'Disappearance is measured by counting, and a real beam is not monoenergetic.' },
  { text: 'Assume every neutrino has the peak energy and read the survival formula once', score: 0, why: 'The spread of energies blurs the oscillation, especially at long baselines.' },
];

function OscArt({ L }: { L: number }) {
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = (i / 80) * 1000;
    return `${20 + x * 0.26},${95 - pSurvive(x, NUOSC.peak) * 80}`;
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Survival against baseline at 0.6 GeV">
      <line x1="20" y1="95" x2="280" y2="95" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={SAGE} strokeWidth="1.1" points={pts.join(' ')} />
      <line x1={20 + L * 0.26} y1="12" x2={20 + L * 0.26} y2="95" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="107" fontSize="8" fill={INK}>survival at 0.6 GeV, 0–1000 km; detector at {L} km</text>
    </svg>
  );
}

const oscCache = new Map<number, ReturnType<typeof oscRun>>();
const osc = (L: number) => {
  if (!oscCache.has(L)) oscCache.set(L, oscRun(L));
  return oscCache.get(L) as ReturnType<typeof oscRun>;
};

export const NeutrinoOscillation = makePractical({
  id: 'neutrino-oscillation',
  recordTitle: 'Neutrino oscillation over several baselines',
  conditionLabel: 'baseline L',
  conditions: [150, 295, 500, 810].map((L) => ({ value: L, label: `L = ${L} km` })),
  summaryKey: 'frac',
  predict: {
    question: 'A muon-neutrino beam peaking at 0.6 GeV is sent to detectors at 150, 295, 500 and 810 km. Where will the fewest survive?',
    options: ['150 km', '295 km', '810 km'],
    answer: 1,
    explain: 'At 0.6 GeV the first oscillation maximum is near 298 km.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {NUOSC.neutrinos} muon neutrinos with energies spread around {NUOSC.peak} GeV and lets each one survive with the two-flavour probability for Δm² = {NUOSC.dm2} eV² and maximal mixing. You count the survivors at each baseline.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the oscillation?', why: 'The beam has a spread of energies.', options: OSC_WAY }),
    (ctx) => {
      const g = osc(ctx.cond);
      return {
        id: 'frac',
        kind: 'tune',
        title: 'Read the surviving fraction',
        instruction: `${g.kept} of ${NUOSC.neutrinos} muon neutrinos arrive as muon neutrinos. Set the dial to the surviving fraction.`,
        why: `Its standard error is about ${g.se.toFixed(4)}.`,
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'fraction',
        truth: g.frac,
        tolerance: 0.002,
        art: () => <OscArt L={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = osc(ctx.cond);
      return {
        id: 'atPeak',
        kind: 'read',
        title: 'Compare with a single energy',
        instruction: `What survival probability does the formula give at exactly ${NUOSC.peak} GeV for L = ${ctx.cond} km? (Three decimals.)`,
        why: `Averaged over this beam’s spectrum the expectation is ${g.expected.toFixed(3)}; the difference shows how the energy spread blurs the oscillation.`,
        art: <div className="pk-formula">1 − sin²(1.267 × {NUOSC.dm2} × {ctx.cond} / {NUOSC.peak}) = ?</div>,
        truth: g.atPeak,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = osc(ctx.cond);
    return {
      row: { frac: g.frac, expected: g.expected, atPeak: g.atPeak, yours: num(ctx, 'atPeak', g.atPeak) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} km, <strong>{(100 * g.frac).toFixed(1)} %</strong> survive (spectrum average {(100 * g.expected).toFixed(1)} %, single-energy formula {(100 * g.atPeak).toFixed(1)} %).
        </p>
      ),
    };
  },
  columns: [
    { key: 'frac', label: 'surviving fraction', digits: 4 },
    { key: 'expected', label: 'spectrum average', digits: 4 },
    { key: 'atPeak', label: 'at 0.6 GeV', digits: 4 },
    { key: 'yours', label: 'your value', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'frac', {
      xDomain: [0, 900],
      yDomain: [0, 1],
      xLabel: 'baseline L in km (dashed: spectrum-averaged survival)',
      yLabel: 'surviving fraction',
      curve: Array.from({ length: 46 }, (_, i) => [i * 20, averagedSurvival(i * 20)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. The muon lifetime                                                */
/* ================================================================== */

export const MULIFE = { tau: 2.197, window: 10, seed: 1940 };

/** Mean decay time of an exponential with lifetime τ cut off at T. */
export const truncMean = (tau: number, T = MULIFE.window) => tau - (T * Math.exp(-T / tau)) / (1 - Math.exp(-T / tau));

/**
 * N decay times drawn from exp(−t/τ) and kept only inside [0, T] (the rest
 * are redrawn). The maximum-likelihood τ solves mean(t) = truncMean(τ), by
 * bisection; its error is estimated as τ̂/√N.
 */
export function muonRun(N: number) {
  const rnd = parkMiller(MULIFE.seed + N);
  let sum = 0;
  for (let i = 0; i < N; i++) {
    let t = Infinity;
    while (!(t < MULIFE.window)) t = -MULIFE.tau * Math.log(Math.max(rnd(), 1e-12));
    sum += t;
  }
  const mean = sum / N;
  let lo = 0.05;
  let hi = 50;
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (truncMean(mid) < mean) lo = mid;
    else hi = mid;
  }
  const tauHat = (lo + hi) / 2;
  const err = tauHat / Math.sqrt(N);
  return { mean, tauHat, err, pull: (tauHat - MULIFE.tau) / err };
}

const MU_WAY = [
  { text: 'Fit τ by maximum likelihood, allowing for the 10 μs window that cuts off long decays', score: 1, why: 'The window removes late decays, so the plain average is biased low.' },
  { text: 'Take the average decay time as τ', score: 0, why: 'With a 10 μs window the average falls short of τ by about 0.1 μs.' },
];

function MuArt() {
  const pts = Array.from({ length: 51 }, (_, i) => {
    const t = (i / 50) * MULIFE.window;
    return `${20 + t * 26},${95 - Math.exp(-t / MULIFE.tau) * 80}`;
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Exponential decay curve in the 10 microsecond window">
      <line x1="20" y1="95" x2="280" y2="95" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={pts.join(' ')} />
      <text x="20" y="107" fontSize="8" fill={INK}>decay time 0–10 μs (sketch of exp(−t/τ))</text>
    </svg>
  );
}

const muCache = new Map<number, ReturnType<typeof muonRun>>();
const mr = (N: number) => {
  if (!muCache.has(N)) muCache.set(N, muonRun(N));
  return muCache.get(N) as ReturnType<typeof muonRun>;
};

export const MuonLifetime = makePractical({
  id: 'muon-lifetime',
  recordTitle: 'The muon lifetime',
  conditionLabel: 'number of decays N',
  conditions: [100, 400, 1600, 6400].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'tauHat',
  predict: {
    question: 'How does the statistical error on the fitted lifetime change when you record four times as many decays?',
    options: ['It halves', 'It quarters', 'It stays the same'],
    answer: 0,
    explain: 'The error falls as 1/√N.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws decay times of stopped muons from an exponential with the true lifetime, keeping only those inside a {MULIFE.window} μs window as a real timing gate would. You fit the lifetime and its error.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the lifetime?', why: 'The window cuts off the longest decays.', options: MU_WAY }),
    (ctx) => {
      const g = mr(ctx.cond);
      return {
        id: 'tauHat',
        kind: 'tune',
        title: 'Read the fitted lifetime',
        instruction: `The ${ctx.cond} recorded times average ${g.mean.toFixed(4)} μs. Allowing for the window, the maximum-likelihood lifetime is ${g.tauHat.toFixed(4)} μs. Set the dial to it.`,
        why: 'The fit solves mean(t) = τ − T e^(−T/τ)/(1 − e^(−T/τ)).',
        min: 1,
        max: 3.5,
        step: 0.0001,
        start: 1.2,
        unit: 'μs',
        control: 'τ',
        truth: g.tauHat,
        tolerance: 0.002,
        art: () => <MuArt />,
      };
    },
    (ctx) => {
      const g = mr(ctx.cond);
      return {
        id: 'err',
        kind: 'read',
        title: 'Estimate the error',
        instruction: `Estimate the statistical error as τ̂/√N. What is it, in μs? (Four decimals.)`,
        why: 'For an exponential, each decay carries the same information, so the error scales as 1/√N.',
        art: <div className="pk-formula">{g.tauHat.toFixed(4)} / √{ctx.cond} = ?</div>,
        truth: g.err,
        tolerance: 0.0002,
        unit: 'μs',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mr(ctx.cond);
    return {
      row: { tauHat: g.tauHat, err: g.err, pull: g.pull, yours: num(ctx, 'err', g.err) },
      headline: (
        <p style={{ margin: 0 }}>
          With N = {ctx.cond}, τ = <strong>{g.tauHat.toFixed(3)} ± {g.err.toFixed(3)} μs</strong>, {Math.abs(g.pull).toFixed(1)} errors from {MULIFE.tau} μs.
        </p>
      ),
    };
  },
  columns: [
    { key: 'tauHat', label: 'fitted τ (μs)', digits: 4 },
    { key: 'err', label: 'error (μs)', digits: 4 },
    { key: 'pull', label: 'pull', digits: 2 },
    { key: 'yours', label: 'your error', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'tauHat', {
      xDomain: [1.8, 4],
      yDomain: [1.6, 2.8],
      x: (n) => Math.log10(n),
      xLabel: 'log₁₀ N (dashed: true τ = 2.197 μs)',
      yLabel: 'fitted τ (μs)',
      curve: [[1.8, MULIFE.tau], [4, MULIFE.tau]],
    }),
});
