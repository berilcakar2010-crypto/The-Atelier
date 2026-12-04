/**
 * Special Relativity practicals. Each one runs the real computation in the
 * browser: seeded cosmic-ray muons decaying with dilated lifetimes on their
 * way through 10 km of atmosphere; a constant-proper-acceleration rocket
 * integrated step by step with fourth-order Runge–Kutta; and seeded neutral
 * pion decays boosted into the lab, from which the photons’ opening angles
 * and invariant mass are measured. Randomness comes from a seeded Park–Miller
 * generator, so every run of a condition gives the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

const C = 2.998e8;
const gammaOf = (b: number) => 1 / Math.sqrt(1 - b * b);

/* ================================================================== */
/* 1. Muons through the atmosphere                                      */
/* ================================================================== */

export const MUON = { tau: 2.197e-6, L: 10e3, N: 20000 };

/** Fraction of N seeded muons at speed β whose dilated decay range exceeds 10 km. */
export function muonSurvival(beta: number) {
  const { tau, L, N } = MUON;
  const rnd = parkMiller(800 + Math.round(beta * 1000));
  const g = gammaOf(beta);
  let alive = 0;
  for (let i = 0; i < N; i++) {
    const t = -tau * Math.log(1 - rnd()); // proper decay time
    if (g * beta * C * t > L) alive++;
  }
  const f = alive / N;
  const theory = Math.exp(-L / (g * beta * C * tau));
  const galilean = Math.exp(-L / (beta * C * tau));
  return { alive, f, theory, galilean, ratio: f / theory, se: Math.sqrt((theory * (1 - theory)) / N) };
}

const MUON_WAY = [
  { text: 'Draw each muon’s decay time in its own frame and stretch it by γ before converting to distance', score: 1, why: 'The lifetime 2.197 μs is a proper time; the Earth frame sees it dilated.' },
  { text: 'Use the rest-frame lifetime directly as the Earth-frame time', score: 0.2, why: 'That ignores time dilation and predicts almost no survivors.' },
];

function MuonArt({ f, theory }: { f: number; theory: number }) {
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="Fraction of muons surviving 10 km, measured and predicted">
      <rect x="10" y="15" width="280" height="14" fill="none" stroke={INK} strokeWidth="0.6" />
      <rect x="10" y="15" width={280 * f} height="14" fill={WINE} opacity="0.7" />
      <line x1={10 + 280 * theory} y1="8" x2={10 + 280 * theory} y2="36" stroke={SAGE} strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="10" y="55" fontSize="10" fill={INK}>measured (bar) and e^(−L/γβcτ) (dashed)</text>
    </svg>
  );
}

const muonCache = new Map<number, ReturnType<typeof muonSurvival>>();
const muon = (b: number) => {
  if (!muonCache.has(b)) muonCache.set(b, muonSurvival(b));
  return muonCache.get(b) as ReturnType<typeof muonSurvival>;
};

export const MuonSurvival = makePractical({
  id: 'muon-survival',
  recordTitle: 'Muons surviving the atmosphere',
  conditionLabel: 'muon speed β',
  conditions: [0.9, 0.99, 0.995, 0.999].map((b) => ({ value: b, label: `β = ${b}` })),
  summaryKey: 'f',
  predict: {
    question: 'Muons made 10 km up live 2.197 μs at rest. Without time dilation fewer than one in a million would reach the ground even at 0.999c. With it, how does the surviving fraction change from 0.9c to 0.999c?',
    options: ['It stays near zero', 'It rises steeply, to most of the muons near 0.999c', 'It falls'],
    answer: 1,
    explain: 'The mean range γβcτ grows from about 1.4 km to 14.7 km.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {MUON.N.toLocaleString('en')} seeded decay times from an exponential law with mean 2.197 μs, stretches each by γ, and counts the muons that travel more than 10 km before decaying.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you turn decay times into distances?', why: 'The lifetime is measured in the muon’s rest frame.', options: MUON_WAY }),
    (ctx) => {
      const g = muon(ctx.cond);
      return {
        id: 'f',
        kind: 'tune',
        title: 'Read the surviving fraction',
        instruction: `${g.alive} of ${MUON.N} muons reached the ground. Set the dial to the fraction ${g.f.toFixed(4)}.`,
        why: 'This is the measured survival probability.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'fraction',
        truth: g.f,
        tolerance: 0.0005,
        art: () => <MuonArt f={g.f} theory={g.theory} />,
      };
    },
    (ctx) => {
      const g = muon(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the dilated decay law',
        instruction: `The dilated law predicts e^(−L/γβcτ) = ${g.theory.toFixed(4)}. Enter the ratio measured/predicted (three decimals).`,
        why: 'A ratio near 1 confirms time dilation; the Galilean prediction would be ' + g.galilean.toExponential(1) + '.',
        art: <div className="pk-formula">{g.f.toFixed(4)} / {g.theory.toFixed(4)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = muon(ctx.cond);
    return {
      row: { f: g.f, theory: g.theory, galilean: g.galilean, yours: num(ctx, 'f', g.f) },
      headline: (
        <p style={{ margin: 0 }}>
          At β = {ctx.cond}, <strong>{(100 * g.f).toFixed(2)} %</strong> of the muons survive, against {(100 * g.theory).toFixed(2)} % predicted with time dilation.
        </p>
      ),
    };
  },
  columns: [
    { key: 'f', label: 'surviving fraction', digits: 4 },
    { key: 'theory', label: 'e^(−L/γβcτ)', digits: 4 },
    { key: 'galilean', label: 'without dilation', digits: 8 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'f', {
      xDomain: [0.89, 1],
      yDomain: [0, 1],
      xLabel: 'speed β (dashed: e^(−L/γβcτ))',
      yLabel: 'fraction surviving 10 km',
      curve: Array.from({ length: 56 }, (_, i) => {
        const b = 0.89 + i * 0.002;
        return [b, Math.exp(-MUON.L / (gammaOf(b) * b * C * MUON.tau))] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. The constant-acceleration rocket                                  */
/* ================================================================== */

export const ROCKET = { g: 9.81, year: 365.25 * 86400, steps: 4000 };

/**
 * Integrates u = γβ, Earth time t and distance x against proper time τ for a
 * rocket with constant proper acceleration g, using fourth-order Runge–Kutta:
 * du/dτ = (g/c)√(1 + u²), dt/dτ = √(1 + u²), dx/dτ = c u.
 */
export function rocket(tauYears: number) {
  const { g, year, steps } = ROCKET;
  const T = tauYears * year;
  const h = T / steps;
  const f = (s: number[]) => {
    const gam = Math.sqrt(1 + s[0] * s[0]);
    return [(g / C) * gam, gam, C * s[0]];
  };
  let s = [0, 0, 0];
  for (let i = 0; i < steps; i++) {
    const k1 = f(s);
    const k2 = f(s.map((v, j) => v + (h / 2) * k1[j]));
    const k3 = f(s.map((v, j) => v + (h / 2) * k2[j]));
    const k4 = f(s.map((v, j) => v + h * k3[j]));
    s = s.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  const ly = C * year;
  const phi = (g * T) / C;
  return {
    beta: s[0] / Math.sqrt(1 + s[0] * s[0]),
    t: s[1] / year,
    x: s[2] / ly,
    betaExact: Math.tanh(phi),
    tExact: (C / g) * Math.sinh(phi) / year,
    xExact: ((C * C) / g) * (Math.cosh(phi) - 1) / ly,
    newtonV: (g * T) / C,
  };
}

const ROCKET_WAY = [
  { text: 'Keep the acceleration felt on board fixed at g and step the motion forward in the crew’s proper time', score: 1, why: 'Constant proper acceleration is what the crew feel; the Earth sees the acceleration fall.' },
  { text: 'Use v = gt and x = ½gt² in the Earth frame', score: 0.2, why: 'Newtonian motion exceeds c after about a year.' },
];

function RocketArt({ x }: { x: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const tau = (i / 40) * 4;
    const r = (ROCKET.g * tau * ROCKET.year) / C;
    const ly = ((C / ROCKET.g) * (Math.cosh(r) - 1)) / ROCKET.year;
    const ty = ((C / ROCKET.g) * Math.sinh(r)) / ROCKET.year;
    return [ly, ty];
  });
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label="Hyperbolic world line of the rocket on a spacetime diagram">
      <line x1="10" y1="110" x2="290" y2="110" stroke={INK} strokeWidth="0.6" />
      <line x1="10" y1="110" x2="10" y2="5" stroke={INK} strokeWidth="0.6" />
      <line x1="10" y1="110" x2="115" y2="5" stroke={SAGE} strokeWidth="0.8" strokeDasharray="3 2" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.3" points={pts.map(([a, b]) => `${10 + 3.4 * a},${110 - 3.4 * b}`).join(' ')} />
      <circle cx={10 + 3.4 * x} cy="110" r="2.5" fill={WINE} />
    </svg>
  );
}

const rocketCache = new Map<number, ReturnType<typeof rocket>>();
const rk = (t: number) => {
  if (!rocketCache.has(t)) rocketCache.set(t, rocket(t));
  return rocketCache.get(t) as ReturnType<typeof rocket>;
};

export const HyperbolicRocket = makePractical({
  id: 'hyperbolic-rocket',
  recordTitle: 'A rocket at a steady 1 g',
  conditionLabel: 'proper time on board τ (years)',
  conditions: [0.5, 1, 2, 4].map((t) => ({ value: t, label: `τ = ${t} yr` })),
  summaryKey: 'x',
  predict: {
    question: 'A rocket accelerates at a steady 9.81 m/s² as felt by its crew. After 4 years on board, roughly how far from Earth is it in the Earth frame?',
    options: ['About 8 light-years, as ½gτ² would give', 'About 29 light-years', 'More than 100 light-years'],
    answer: 1,
    explain: 'x = (c²/g)(cosh(gτ/c) − 1) grows exponentially with proper time: about 29 ly after 4 years.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the rocket’s motion in {ROCKET.steps} fourth-order Runge–Kutta steps of the crew’s proper time, keeping the acceleration they feel fixed at 9.81 m/s².
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you model a steady 1 g?', why: 'The crew feel a constant acceleration in their instantaneous rest frame.', options: ROCKET_WAY }),
    (ctx) => {
      const g = rk(ctx.cond);
      return {
        id: 't',
        kind: 'tune',
        title: 'Read the Earth time',
        instruction: `When ${ctx.cond} years have passed on board, Earth clocks read ${g.t.toFixed(3)} years. Set the dial to it.`,
        why: 'Earth time runs ahead because the rocket’s γ keeps growing.',
        min: 0,
        max: 35,
        step: 0.001,
        start: 10,
        unit: 'yr',
        control: 't',
        truth: g.t,
        tolerance: 0.005,
        art: () => <RocketArt x={g.x} />,
      };
    },
    (ctx) => {
      const g = rk(ctx.cond);
      return {
        id: 'x',
        kind: 'read',
        title: 'Read the distance',
        instruction: `The integration puts the rocket at ${g.x.toFixed(4)} light-years with β = ${g.beta.toFixed(6)}. Enter the distance in light-years (two decimals).`,
        why: `The exact hyperbolic motion gives ${g.xExact.toFixed(4)} ly; Newton would give a speed of ${g.newtonV.toFixed(2)}c.`,
        art: <div className="pk-formula">x ≈ {g.x.toFixed(4)} ly</div>,
        truth: g.x,
        tolerance: 0.01,
        unit: 'ly',
      };
    },
  ],
  outcome: (ctx) => {
    const g = rk(ctx.cond);
    return {
      row: { x: g.x, t: g.t, beta: g.beta, yours: num(ctx, 't', g.t) },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond} years on board the rocket is <strong>{g.x.toFixed(2)} ly</strong> out, {g.t.toFixed(2)} Earth years after launch, moving at β = {g.beta.toFixed(5)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'x', label: 'distance (ly)', digits: 4 },
    { key: 't', label: 'Earth time (yr)', digits: 3 },
    { key: 'beta', label: 'β', digits: 6 },
    { key: 'yours', label: 'your reading (yr)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'x', {
      xDomain: [0, 4.2],
      yDomain: [0, 32],
      xLabel: 'proper time τ, years (dashed: (c²/g)(cosh(gτ/c) − 1))',
      yLabel: 'distance from Earth, ly',
      curve: Array.from({ length: 43 }, (_, i) => {
        const tau = i * 0.1;
        const r = (ROCKET.g * tau * ROCKET.year) / C;
        return [tau, ((C / ROCKET.g) * (Math.cosh(r) - 1)) / ROCKET.year] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Neutral pions decaying in flight                                  */
/* ================================================================== */

export const PION = { m: 134.98, N: 4000 };

/** Boosts N seeded isotropic π⁰ → γγ decays to lab energy E (MeV); returns the smallest opening angle and invariant masses. */
export function pionDecays(E: number) {
  const { m, N } = PION;
  const g = E / m;
  const b = Math.sqrt(1 - 1 / (g * g));
  const es = m / 2;
  const rnd = parkMiller(900 + Math.round(E));
  let minAngle = Math.PI;
  let mSum = 0;
  let mMax = 0;
  for (let i = 0; i < N; i++) {
    const ct = 2 * rnd() - 1;
    const st = Math.sqrt(1 - ct * ct);
    const ph = 2 * Math.PI * rnd();
    const p1 = [es * st * Math.cos(ph), es * st * Math.sin(ph), g * es * (ct + b)];
    const p2 = [-es * st * Math.cos(ph), -es * st * Math.sin(ph), g * es * (-ct + b)];
    const e1 = g * es * (1 + b * ct);
    const e2 = g * es * (1 - b * ct);
    const cosA = (p1[0] * p2[0] + p1[1] * p2[1] + p1[2] * p2[2]) / (Math.hypot(...p1) * Math.hypot(...p2));
    const a = Math.acos(Math.max(-1, Math.min(1, cosA)));
    if (a < minAngle) minAngle = a;
    const M = Math.sqrt(Math.max(0, 2 * e1 * e2 * (1 - cosA)));
    mSum += M;
    mMax = Math.max(mMax, Math.abs(M - m));
  }
  const theory = 2 * Math.asin(1 / g);
  const deg = 180 / Math.PI;
  return { gamma: g, minDeg: minAngle * deg, theoryDeg: theory * deg, ratio: minAngle / theory, meanMass: mSum / N, maxMassErr: mMax };
}

const PION_WAY = [
  { text: 'Decay each pion at rest in a random direction, then Lorentz-boost both photons into the lab', score: 1, why: 'Decays are isotropic only in the pion’s rest frame.' },
  { text: 'Send the two photons in random lab directions', score: 0.2, why: 'That ignores the boost that folds the photons forward.' },
];

function ConeArt({ deg }: { deg: number }) {
  const h = Math.min(deg, 170) / 2;
  const rad = (h * Math.PI) / 180;
  return (
    <svg viewBox="0 0 300 90" width="100%" style={{ maxWidth: 400 }} aria-label="Smallest opening angle between the two photons">
      <line x1="30" y1="45" x2="290" y2="45" stroke={INK} strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="30" y1="45" x2={30 + 240 * Math.cos(rad)} y2={45 - 240 * Math.sin(rad)} stroke={WINE} strokeWidth="1.3" />
      <line x1="30" y1="45" x2={30 + 240 * Math.cos(rad)} y2={45 + 240 * Math.sin(rad)} stroke={WINE} strokeWidth="1.3" />
      <circle cx="30" cy="45" r="3" fill={SAGE} />
    </svg>
  );
}

const pionCache = new Map<number, ReturnType<typeof pionDecays>>();
const pion = (e: number) => {
  if (!pionCache.has(e)) pionCache.set(e, pionDecays(e));
  return pionCache.get(e) as ReturnType<typeof pionDecays>;
};

export const PionPhotons = makePractical({
  id: 'pion-photons',
  recordTitle: 'Photon pairs from neutral pions in flight',
  conditionLabel: 'pion energy E (MeV)',
  conditions: [200, 500, 1000, 5000].map((e) => ({ value: e, label: `E = ${e} MeV` })),
  summaryKey: 'minDeg',
  predict: {
    question: 'Neutral pions of 200 to 5000 MeV decay into two photons. How does the smallest angle between the photons change as the energy rises?',
    options: ['It stays at 180°', 'It shrinks, roughly as 2/γ', 'It grows'],
    answer: 1,
    explain: 'The minimum opening angle obeys sin(θ_min/2) = 1/γ.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser decays {PION.N.toLocaleString('en')} seeded neutral pions in random directions in their rest frame, boosts both photons into the lab, and measures the opening angle and invariant mass of every pair.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you generate the photon directions?', why: 'The pion’s rest frame is the only frame where the decay is isotropic.', options: PION_WAY }),
    (ctx) => {
      const g = pion(ctx.cond);
      return {
        id: 'minDeg',
        kind: 'tune',
        title: 'Read the smallest opening angle',
        instruction: `Across all decays the smallest opening angle was ${g.minDeg.toFixed(3)}°. Set the dial to it.`,
        why: 'The photons are never closer together than this.',
        min: 0,
        max: 180,
        step: 0.001,
        start: 90,
        unit: '°',
        control: 'θ_min',
        truth: g.minDeg,
        tolerance: 0.005,
        art: () => <ConeArt deg={g.minDeg} />,
      };
    },
    (ctx) => {
      const g = pion(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with 2 arcsin(1/γ)',
        instruction: `With γ = ${g.gamma.toFixed(3)}, 2 arcsin(1/γ) = ${g.theoryDeg.toFixed(3)}°. Enter the ratio of the measured minimum to it (four decimals).`,
        why: `The minimum comes from decays perpendicular to the flight, which random sampling only approaches, so the ratio is at least 1. The mean invariant mass was ${g.meanMass.toFixed(3)} MeV/c².`,
        art: <div className="pk-formula">{g.minDeg.toFixed(3)} / {g.theoryDeg.toFixed(3)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = pion(ctx.cond);
    return {
      row: { minDeg: g.minDeg, theoryDeg: g.theoryDeg, meanMass: g.meanMass, yours: num(ctx, 'minDeg', g.minDeg) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} MeV the photons are never closer than <strong>{g.minDeg.toFixed(3)}°</strong>, against 2 arcsin(1/γ) = {g.theoryDeg.toFixed(3)}°; every pair reconstructs to {g.meanMass.toFixed(2)} MeV/c².
        </p>
      ),
    };
  },
  columns: [
    { key: 'minDeg', label: 'smallest angle (°)', digits: 3 },
    { key: 'theoryDeg', label: '2 arcsin(1/γ) (°)', digits: 3 },
    { key: 'meanMass', label: 'mean invariant mass (MeV/c²)', digits: 3 },
    { key: 'yours', label: 'your reading (°)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'minDeg', {
      xDomain: [2.2, 3.8],
      yDomain: [0, 90],
      x: (c) => Math.log10(c),
      xLabel: 'log₁₀ E (MeV) (dashed: 2 arcsin(1/γ))',
      yLabel: 'smallest opening angle, degrees',
      curve: Array.from({ length: 33 }, (_, i) => {
        const L = 2.2 + i * 0.05;
        const g = 10 ** L / PION.m;
        return [L, (2 * Math.asin(1 / g) * 180) / Math.PI] as [number, number];
      }),
    }),
});
