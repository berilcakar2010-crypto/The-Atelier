/**
 * General Relativity practicals. Each one runs the real computation in the
 * browser: Runge–Kutta integration of the relativistic orbit equation for
 * the perihelion shift; ray tracing of light past the Sun for the deflection
 * angle; and a least-squares fit of the chirp mass to a seeded, noisy
 * gravitational-wave frequency track.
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

const G = 6.674e-11;
const C = 2.998e8;
const MSUN = 1.989e30;
const ARCSEC = 180 * 3600 / Math.PI;

/** One fourth-order Runge–Kutta step for u'' = f(u) written as (u, w = u'). */
function rk4(u: number, w: number, h: number, f: (u: number) => number): [number, number] {
  const k1u = w;
  const k1w = f(u);
  const k2u = w + (h * k1w) / 2;
  const k2w = f(u + (h * k1u) / 2);
  const k3u = w + (h * k2w) / 2;
  const k3w = f(u + (h * k2u) / 2);
  const k4u = w + h * k3w;
  const k4w = f(u + h * k3u);
  return [u + (h * (k1u + 2 * k2u + 2 * k3u + k4u)) / 6, w + (h * (k1w + 2 * k2w + 2 * k3w + k4w)) / 6];
}

/* ================================================================== */
/* 1. The perihelion shift                                              */
/* ================================================================== */

export const PRECESS = { e: 0.2, steps: 20000 };

/**
 * Orbit of eccentricity 0.2 and semi-latus rectum p (units of GM/c²) round a
 * Schwarzschild mass, in u = 1/r with G = c = M = 1:
 * u'' + u = M/L² + 3u², with M/L² = (p − 3 − e²)/p² so that u = (1 ± e)/p
 * are the turning points. Starting at perihelion u = (1 + e)/p, u' = 0, RK4
 * steps of 2π/20 000 run until u' changes from positive to negative (the
 * next perihelion), located by linear interpolation. Returns the shift per
 * orbit in degrees and the first-order formula 6π/p.
 */
export function precessRun(p: number) {
  const k0 = (p - 3 - PRECESS.e ** 2) / (p * p);
  const f = (u: number) => k0 + 3 * u * u - u;
  const h = (2 * Math.PI) / PRECESS.steps;
  let u = (1 + PRECESS.e) / p;
  let w = 0;
  let k = 0;
  let passedAphelion = false;
  let phi = NaN;
  while (k < 3 * PRECESS.steps) {
    const [u2, w2] = rk4(u, w, h, f);
    if (!passedAphelion && w < 0 && w2 >= 0) passedAphelion = true;
    if (passedAphelion && w > 0 && w2 <= 0) {
      phi = (k + w / (w - w2)) * h;
      break;
    }
    u = u2;
    w = w2;
    k += 1;
  }
  const shift = ((phi - 2 * Math.PI) * 180) / Math.PI;
  const approx = (6 * Math.PI) / p * (180 / Math.PI);
  return { shift, approx, ratio: shift / approx, rPeri: p / (1 + PRECESS.e) };
}

const PR_WAY = [
  { text: 'Step the relativistic orbit equation from one perihelion to the next and measure the angle', score: 1, why: 'The extra 3u² term makes the orbit fail to close; integrating shows by how much.' },
  { text: 'Use Kepler’s ellipse, which closes after exactly 360°', score: 0, why: 'A Newtonian ellipse has no shift at all.' },
];

function PrArt({ p }: { p: number }) {
  const s = Math.min(1, 20 / p);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A precessing orbit">
      <circle cx="150" cy="55" r="4" fill={INK} />
      <ellipse cx="150" cy="55" rx={90 * s + 20} ry={40 * s + 10} fill="none" stroke={SAGE} />
      <ellipse cx="150" cy="55" rx={90 * s + 20} ry={40 * s + 10} fill="none" stroke={WINE} strokeDasharray="4 3" transform="rotate(12 150 55)" />
      <text x="8" y="106" fontSize="8" fill={INK}>orbit with p = {p} GM/c², e = 0.2 (shift exaggerated)</text>
    </svg>
  );
}

const pCache = new Map<number, ReturnType<typeof precessRun>>();
const pr = (x: number) => {
  if (!pCache.has(x)) pCache.set(x, precessRun(x));
  return pCache.get(x) as ReturnType<typeof precessRun>;
};

export const PerihelionShift = makePractical({
  id: 'schwarzschild-precession',
  recordTitle: 'The perihelion shift',
  conditionLabel: 'semi-latus rectum p (GM/c²)',
  conditions: [10, 20, 50, 100].map((x) => ({ value: x, label: `p = ${x}` })),
  summaryKey: 'shift',
  predict: {
    question: 'An orbit 10 times closer to its black hole than another. How does its shift per orbit compare?',
    options: ['More than 10 times larger', 'Exactly 10 times larger', 'The same'],
    answer: 0,
    explain: 'To first order the shift is 6πGM/(c²p), ten times larger; close in, higher-order terms add much more.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the relativistic orbit equation u″ + u = M/L² + 3u² (with G = c = M = 1) by Runge–Kutta, in {PRECESS.steps.toLocaleString('en-US')} steps per turn, for orbits of eccentricity {PRECESS.e}, and finds where the next perihelion falls.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the shift of the perihelion?', why: 'The effect is small far out and large close in.', options: PR_WAY }),
    (ctx) => {
      const g = pr(ctx.cond);
      return {
        id: 'shift',
        kind: 'tune',
        title: 'Read the shift',
        instruction: `The next perihelion came ${g.shift.toFixed(4)}° after a full turn. Set the dial to the shift.`,
        why: `The perihelion is at r = ${g.rPeri.toFixed(2)} GM/c².`,
        min: 0,
        max: 250,
        step: 0.001,
        start: 125,
        unit: '°',
        control: 'shift',
        truth: g.shift,
        tolerance: Math.max(0.002, 0.002 * g.shift),
        art: () => <PrArt p={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = pr(ctx.cond);
      return {
        id: 'approx',
        kind: 'read',
        title: 'Compare with the formula',
        instruction: `The first-order formula is 6π/p radians. For p = ${ctx.cond}, what is it in degrees? (Three decimals.)`,
        why: 'This is the formula used for Mercury, where p is about 4 × 10⁷.',
        art: <div className="pk-formula">6π/{ctx.cond} × 180/π = ?</div>,
        truth: g.approx,
        tolerance: 0.001,
        unit: '°',
      };
    },
  ],
  outcome: (ctx) => {
    const g = pr(ctx.cond);
    return {
      row: { shift: g.shift, approx: g.approx, ratio: g.ratio, yours: num(ctx, 'approx', g.approx) },
      headline: (
        <p style={{ margin: 0 }}>
          At p = {ctx.cond} the perihelion moves <strong>{g.shift.toFixed(3)}°</strong> per orbit; the first-order formula gives {g.approx.toFixed(3)}° (ratio {g.ratio.toFixed(3)}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'shift', label: 'shift per orbit (°)', digits: 3 },
    { key: 'approx', label: '6π/p (°)', digits: 3 },
    { key: 'ratio', label: 'ratio', digits: 3 },
    { key: 'yours', label: 'your 6π/p', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'shift', {
      xDomain: [0, 110],
      yDomain: [0, 230],
      xLabel: 'p in GM/c² (dashed: 6π/p)',
      yLabel: 'perihelion shift per orbit (°)',
      curve: Array.from({ length: 51 }, (_, i) => {
        const x = 8 + i * 2;
        return [x, 1080 / x] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Light bending by the Sun                                          */
/* ================================================================== */

export const BEND = { steps: 20000 };

/**
 * A light ray passing the Sun at impact parameter b (solar radii). In
 * u = 1/r (units of 1/R☉), u'' + u = 3mu² with m = GM☉/(c²R☉). The closest
 * approach u₀ solves 1/b² = u₀² − 2mu₀³ (Newton’s method). RK4 steps of
 * (π/2)/20 000 run from closest approach until u falls to 0; the deflection
 * is twice the excess of that angle over π/2.
 */
export function bendRun(b: number) {
  const m = (G * MSUN) / (C * C * 6.957e8);
  let u0 = 1 / b;
  for (let i = 0; i < 50; i++) u0 -= (u0 * u0 - 2 * m * u0 ** 3 - 1 / (b * b)) / (2 * u0 - 6 * m * u0 * u0);
  const f = (u: number) => 3 * m * u * u - u;
  const h = Math.PI / 2 / BEND.steps;
  let u = u0;
  let w = 0;
  let k = 0;
  let phi = NaN;
  while (k < 2 * BEND.steps) {
    const [u2, w2] = rk4(u, w, h, f);
    if (u2 <= 0) {
      phi = (k + u / (u - u2)) * h;
      break;
    }
    u = u2;
    w = w2;
    k += 1;
  }
  const defl = 2 * (phi - Math.PI / 2) * ARCSEC;
  const approx = ((4 * m) / b) * ARCSEC;
  return { defl, approx, ratio: defl / approx, u0 };
}

const BEND_WAY = [
  { text: 'Trace the ray with the relativistic orbit equation for light', score: 1, why: 'Light follows a null geodesic; the 3mu² term bends it.' },
  { text: 'Treat light as a fast Newtonian particle', score: 0, why: 'That gives only half the bending.' },
];

function BendArt({ b }: { b: number }) {
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A light ray bending past the Sun">
      <circle cx="150" cy="70" r="20" fill={SAGE} opacity="0.5" stroke={INK} />
      <path d={`M10 ${70 - 20 - 4 * b} Q150 ${70 - 20 - 4 * b - 6} 290 ${70 - 20 - 4 * b + 4}`} fill="none" stroke={WINE} />
      <text x="8" y="106" fontSize="8" fill={INK}>ray at b = {b} R☉ (bending exaggerated)</text>
    </svg>
  );
}

const bCache = new Map<number, ReturnType<typeof bendRun>>();
const bd = (x: number) => {
  if (!bCache.has(x)) bCache.set(x, bendRun(x));
  return bCache.get(x) as ReturnType<typeof bendRun>;
};

export const LightBending = makePractical({
  id: 'light-bending-sun',
  recordTitle: 'Light bending by the Sun',
  conditionLabel: 'impact parameter b (solar radii)',
  conditions: [1, 2, 5, 10].map((x) => ({ value: x, label: `${x} R☉` })),
  summaryKey: 'defl',
  predict: {
    question: 'A ray passing at twice the Sun’s radius instead of grazing it. How much is it bent?',
    options: ['Half as much', 'A quarter as much', 'The same'],
    answer: 0,
    explain: 'The deflection 4GM/(c²b) falls as 1/b.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser traces a light ray past the Sun by integrating the null-geodesic equation u″ + u = 3mu², with m = GM☉/(c²R☉) ≈ 2.12 × 10⁻⁶, in {BEND.steps.toLocaleString('en-US')} Runge–Kutta steps from closest approach outwards.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the bending?', why: 'Space curvature doubles the naive result.', options: BEND_WAY }),
    (ctx) => {
      const g = bd(ctx.cond);
      return {
        id: 'defl',
        kind: 'tune',
        title: 'Read the deflection',
        instruction: `The ray left at an angle that gives a total deflection of ${g.defl.toFixed(4)}″. Set the dial to it.`,
        why: 'Twice the excess over a quarter turn, because the path is symmetric.',
        min: 0,
        max: 2,
        step: 0.0001,
        start: 1,
        unit: '″',
        control: 'deflection',
        truth: g.defl,
        tolerance: 0.001,
        art: () => <BendArt b={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = bd(ctx.cond);
      return {
        id: 'approx',
        kind: 'read',
        title: 'Compare with 4GM/(c²b)',
        instruction: `With 4GM☉/(c²R☉) = 1.7515″, what does the formula give at b = ${ctx.cond} R☉, in arcseconds? (Four decimals.)`,
        why: 'The weak-field formula falls as 1/b.',
        art: <div className="pk-formula">1.7515 / {ctx.cond} = ?</div>,
        truth: g.approx,
        tolerance: 0.0002,
        unit: '″',
      };
    },
  ],
  outcome: (ctx) => {
    const g = bd(ctx.cond);
    return {
      row: { defl: g.defl, approx: g.approx, ratio: g.ratio, yours: num(ctx, 'approx', g.approx) },
      headline: (
        <p style={{ margin: 0 }}>
          At b = {ctx.cond} R☉ the ray is bent by <strong>{g.defl.toFixed(4)}″</strong>; 4GM/(c²b) gives {g.approx.toFixed(4)}″.
        </p>
      ),
    };
  },
  columns: [
    { key: 'defl', label: 'traced deflection (″)', digits: 4 },
    { key: 'approx', label: '4GM/(c²b) (″)', digits: 4 },
    { key: 'ratio', label: 'ratio', digits: 5 },
    { key: 'yours', label: 'your value', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'defl', {
      xDomain: [0, 11],
      yDomain: [0, 2],
      xLabel: 'impact parameter in solar radii (dashed: 4GM/(c²b))',
      yLabel: 'deflection (″)',
      curve: Array.from({ length: 51 }, (_, i) => {
        const x = 0.8 + i * 0.2;
        return [x, 1.7515 / x] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Fitting a chirp                                                   */
/* ================================================================== */

export const CHIRP = { samples: 40, fStart: 20, fCap: 250, noise: 0.02, seed: 2015 };

const tauOf = (f: number, mc: number) => (5 / 256) * (Math.PI * f) ** (-8 / 3) * ((G * mc * MSUN) / C ** 3) ** (-5 / 3);
const fOf = (tau: number, mc: number) => (1 / Math.PI) * (5 / (256 * tau)) ** (3 / 8) * ((G * mc * MSUN) / C ** 3) ** (-5 / 8);

/**
 * An equal-mass binary of chirp mass Mc (M☉) sweeps upward in frequency as
 * f = (1/π)(5/256τ)^(3/8)(GMc/c³)^(−5/8), with τ the time to merger. Forty
 * readings are taken at equal time steps from 20 Hz up to the smaller of
 * 250 Hz and 0.8 of the ISCO frequency of the total mass 2^(6/5)Mc; each has
 * 2 % Gaussian noise from a seeded generator. A straight line fitted to
 * f^(−8/3) against time gives the slope (256/5)π^(8/3)(GMc/c³)^(5/3), hence Mc.
 */
export function chirpRun(mc: number) {
  const rnd = parkMiller(CHIRP.seed + Math.round(mc * 10));
  const g = gauss(rnd);
  const mTot = 2 ** 1.2 * mc;
  const fIsco = C ** 3 / (6 ** 1.5 * Math.PI * G * mTot * MSUN);
  const fEnd = Math.min(CHIRP.fCap, 0.8 * fIsco);
  const t0 = tauOf(CHIRP.fStart, mc);
  const t1 = tauOf(fEnd, mc);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < CHIRP.samples; i++) {
    const t = ((t0 - t1) * i) / (CHIRP.samples - 1);
    const f = fOf(t0 - t, mc) * (1 + CHIRP.noise * g());
    xs.push(t);
    ys.push(f ** (-8 / 3));
  }
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2;
    sxy += (xs[i] - mx) * (ys[i] - my);
  }
  const slope = sxy / sxx;
  const icpt = my - slope * mx;
  let rss = 0;
  for (let i = 0; i < n; i++) rss += (ys[i] - icpt - slope * xs[i]) ** 2;
  const se = Math.sqrt(rss / (n - 2) / sxx);
  const k = (256 / 5) * Math.PI ** (8 / 3);
  const mcFit = ((-slope / k) ** 0.6 * C ** 3) / G / MSUN;
  const err = 0.6 * mcFit * (se / Math.abs(slope));
  return { mcFit, err, fEnd, duration: t0 - t1, total: 2 ** 1.2 * mcFit, pull: (mcFit - mc) / err };
}

const CHIRP_WAY = [
  { text: 'Fit a straight line to f^(−8/3) against time; its slope fixes the chirp mass', score: 1, why: 'The leading-order chirp makes f^(−8/3) fall linearly to merger.' },
  { text: 'Read the highest frequency and assume it is the ISCO', score: 0, why: 'The last reading is noisy and is not the ISCO.' },
];

function ChirpArt({ mc }: { mc: number }) {
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = i / 80;
    const amp = 6 + 30 * x ** 2;
    return `${i ? 'L' : 'M'}${10 + 280 * x} ${55 + amp * Math.sin(40 * x + 60 * x ** 4)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A gravitational-wave chirp">
      <path d={pts} fill="none" stroke={WINE} />
      <text x="8" y="106" fontSize="8" fill={INK}>an inspiral of chirp mass {mc} M☉ (schematic)</text>
    </svg>
  );
}

const cCache = new Map<number, ReturnType<typeof chirpRun>>();
const ch = (x: number) => {
  if (!cCache.has(x)) cCache.set(x, chirpRun(x));
  return cCache.get(x) as ReturnType<typeof chirpRun>;
};

export const ChirpMassFit = makePractical({
  id: 'gw-chirp-fit',
  recordTitle: 'Fitting a chirp',
  conditionLabel: 'true chirp mass (M☉)',
  conditions: [1.2, 5, 15, 28.1].map((x) => ({ value: x, label: `${x} M☉` })),
  summaryKey: 'mcFit',
  predict: {
    question: 'Which chirp lasts longest above 20 Hz: a neutron-star pair or a pair of 30 M☉ black holes?',
    options: ['The neutron-star pair', 'The black-hole pair', 'They last the same time'],
    answer: 0,
    explain: 'The time to merger from a given frequency scales as Mc^(−5/3): light binaries chirp for longer.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser generates the frequency track of an inspiralling equal-mass binary, takes {CHIRP.samples} readings at equal time steps from {CHIRP.fStart} Hz, adds {CHIRP.noise * 100} % noise from a seeded generator, and fits the chirp mass by least squares.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you weigh the binary?', why: 'The whole frequency track carries the information.', options: CHIRP_WAY }),
    (ctx) => {
      const g = ch(ctx.cond);
      return {
        id: 'mc',
        kind: 'tune',
        title: 'Read the chirp mass',
        instruction: `Over ${g.duration < 1 ? (g.duration * 1000).toFixed(0) + ' ms' : g.duration.toFixed(2) + ' s'}, up to ${g.fEnd.toFixed(0)} Hz, the fit gives Mc = ${g.mcFit.toFixed(4)} ± ${g.err.toFixed(4)} M☉. Set the dial to Mc.`,
        why: `The fit is ${g.pull.toFixed(2)} errors from the true value.`,
        min: 0,
        max: 40,
        step: 0.0001,
        start: 20,
        unit: 'M☉',
        control: 'Mc',
        truth: g.mcFit,
        tolerance: Math.max(0.0005, 0.001 * g.mcFit),
        art: () => <ChirpArt mc={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = ch(ctx.cond);
      return {
        id: 'total',
        kind: 'read',
        title: 'Weigh the pair',
        instruction: `For equal masses, the total mass is 2^(6/5) × Mc. With Mc = ${g.mcFit.toFixed(4)} M☉, what is it? (Two decimals.)`,
        why: 'For two masses m, Mc = m^(6/5)/(2m)^(1/5) = 2^(−1/5)m, so 2m = 2^(6/5)Mc.',
        art: <div className="pk-formula">2.2974 × {g.mcFit.toFixed(4)} = ?</div>,
        truth: g.total,
        tolerance: 0.01,
        unit: 'M☉',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ch(ctx.cond);
    return {
      row: { mcFit: g.mcFit, err: g.err, pull: g.pull, duration: g.duration, yours: num(ctx, 'total', g.total) },
      headline: (
        <p style={{ margin: 0 }}>
          The fit gives <strong>Mc = {g.mcFit.toFixed(3)} ± {g.err.toFixed(3)} M☉</strong> (true {ctx.cond}), a total of {g.total.toFixed(2)} M☉ for equal masses.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mcFit', label: 'fitted Mc (M☉)', digits: 4 },
    { key: 'err', label: 'error (M☉)', digits: 4 },
    { key: 'pull', label: 'off by (errors)', digits: 2 },
    { key: 'duration', label: 'track length (s)', digits: 3 },
    { key: 'yours', label: 'your total (M☉)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'mcFit', {
      xDomain: [0, 30],
      yDomain: [0, 32],
      xLabel: 'true chirp mass in M☉ (dashed: equality)',
      yLabel: 'fitted chirp mass (M☉)',
      curve: [[0, 0], [30, 30]],
    }),
});
