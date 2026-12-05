/**
 * Astrophysics practicals. Each one runs the real computation in the
 * browser: Runge–Kutta integration of the Lane–Emden equation for model
 * stars; a seeded Monte Carlo of photons scattering through a slab; and a
 * least-squares fit of the apparent speed of a jet blob to seeded, noisy
 * positions.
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
/* 1. Polytropic stars                                                  */
/* ================================================================== */

export const LANE = { h: 0.001, xi0: 0.001 };

/**
 * Lane–Emden equation θ'' + (2/ξ)θ' + θⁿ = 0 with θ(0) = 1, θ'(0) = 0.
 * Starts at ξ₀ = 0.001 from the series θ = 1 − ξ²/6 + nξ⁴/120, then takes
 * fourth-order Runge–Kutta steps of 0.001 until θ turns negative. The
 * surface ξ₁ and θ'(ξ₁) are found by linear interpolation; the central to
 * mean density ratio is ξ₁/(3|θ'(ξ₁)|).
 */
export function laneRun(n: number) {
  const f = (x: number, t: number, p: number): [number, number] => [p, -(Math.max(t, 0) ** n) - (2 * p) / x];
  let x = LANE.xi0;
  let t = 1 - x * x / 6 + (n * x ** 4) / 120;
  let p = -x / 3 + (n * x ** 3) / 30;
  const h = LANE.h;
  for (let k = 0; k < 100000; k++) {
    const [a1, b1] = f(x, t, p);
    const [a2, b2] = f(x + h / 2, t + (h * a1) / 2, p + (h * b1) / 2);
    const [a3, b3] = f(x + h / 2, t + (h * a2) / 2, p + (h * b2) / 2);
    const [a4, b4] = f(x + h, t + h * a3, p + h * b3);
    const t2 = t + (h * (a1 + 2 * a2 + 2 * a3 + a4)) / 6;
    const p2 = p + (h * (b1 + 2 * b2 + 2 * b3 + b4)) / 6;
    if (t2 <= 0) {
      const s = t / (t - t2);
      const xi1 = x + s * h;
      const dth = p + s * (p2 - p);
      return { xi1, dth: -dth, ratio: xi1 / (3 * -dth) };
    }
    x += h;
    t = t2;
    p = p2;
  }
  return { xi1: NaN, dth: NaN, ratio: NaN };
}

const LE_WAY = [
  { text: 'Step the Lane–Emden equation outwards from the centre until the density falls to zero', score: 1, why: 'The first zero of θ is the star’s surface.' },
  { text: 'Assume uniform density, so every polytrope has the same structure', score: 0, why: 'Only n = 0 has uniform density.' },
];

function LeArt({ n }: { n: number }) {
  const rows = Array.from({ length: 41 }, (_, i) => {
    const x = i / 40;
    const th = Math.max(0, 1 - x * x) ** (1 + n / 2);
    return `${i ? 'L' : 'M'}${20 + 260 * x} ${90 - 70 * th}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Density against radius in a model star">
      <line x1="20" y1="90" x2="285" y2="90" stroke={INK} />
      <path d={rows} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>density from centre to surface, polytrope n = {n} (schematic)</text>
    </svg>
  );
}

const leCache = new Map<number, ReturnType<typeof laneRun>>();
const le = (x: number) => {
  if (!leCache.has(x)) leCache.set(x, laneRun(x));
  return leCache.get(x) as ReturnType<typeof laneRun>;
};

export const LaneEmden = makePractical({
  id: 'lane-emden-polytrope',
  recordTitle: 'Polytropic stars',
  conditionLabel: 'polytropic index n',
  conditions: [1, 1.5, 3, 4].map((x) => ({ value: x, label: `n = ${x}` })),
  summaryKey: 'xi1',
  predict: {
    question: 'Going from n = 1.5 (a fully convective star) to n = 3 (closer to the Sun), how does the central concentration change?',
    options: ['It grows several-fold', 'It stays about the same', 'It falls'],
    answer: 0,
    explain: 'ρc/ρ̄ rises from about 6 to about 54: softer stars are far more centrally concentrated.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the Lane–Emden equation θ″ + (2/ξ)θ′ + θⁿ = 0 outwards from the centre by Runge–Kutta, in steps of {LANE.h}, until the density θⁿ reaches zero at the surface ξ₁.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the structure of the model star?', why: 'Hydrostatic equilibrium with P ∝ ρ^(1+1/n) is the Lane–Emden equation.', options: LE_WAY }),
    (ctx) => {
      const g = le(ctx.cond);
      return {
        id: 'xi1',
        kind: 'tune',
        title: 'Find the surface',
        instruction: `θ first reaches zero at ξ₁ = ${g.xi1.toFixed(4)}. Set the dial to ξ₁.`,
        why: `There the slope is θ′ = −${g.dth.toFixed(5)}.`,
        min: 0,
        max: 16,
        step: 0.0001,
        start: 8,
        unit: '',
        control: 'ξ₁',
        truth: g.xi1,
        tolerance: 0.0005,
        art: () => <LeArt n={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = le(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Measure the concentration',
        instruction: `The central-to-mean density ratio is ξ₁/(3|θ′(ξ₁)|). With ξ₁ = ${g.xi1.toFixed(4)} and |θ′| = ${g.dth.toFixed(5)}, what is it? (Two decimals.)`,
        why: 'The mean density follows from the mass, which the slope at the surface fixes.',
        art: <div className="pk-formula">{g.xi1.toFixed(4)} / (3 × {g.dth.toFixed(5)}) = ?</div>,
        truth: g.ratio,
        tolerance: Math.max(0.01, 0.0005 * g.ratio),
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = le(ctx.cond);
    return {
      row: { xi1: g.xi1, dth: g.dth, ratio: g.ratio, yours: num(ctx, 'ratio', g.ratio) },
      headline: (
        <p style={{ margin: 0 }}>
          For n = {ctx.cond} the surface is at <strong>ξ₁ = {g.xi1.toFixed(4)}</strong>, and the centre is {g.ratio.toFixed(2)} times denser than the average.
        </p>
      ),
    };
  },
  columns: [
    { key: 'xi1', label: 'ξ₁', digits: 4 },
    { key: 'dth', label: '|θ′(ξ₁)|', digits: 5 },
    { key: 'ratio', label: 'ρc/ρ̄', digits: 2 },
    { key: 'yours', label: 'your ρc/ρ̄', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'xi1', {
      xDomain: [0, 5],
      yDomain: [0, 16],
      xLabel: 'polytropic index n (n = 5 extends to infinity)',
      yLabel: 'surface ξ₁',
    }),
});

/* ================================================================== */
/* 2. Photons through a scattering slab                                 */
/* ================================================================== */

export const SLAB = { photons: 5000, seed: 1916 };

/**
 * A slab of pure isotropic scatterers with optical depth τ. Each photon
 * enters at the base moving straight up (μ = 1), travels an optical path
 * −ln u to its next interaction, and scatters into a new direction with
 * μ = 2u − 1, until it leaves through the top (transmitted) or the base
 * (reflected). Uniform numbers come from a seeded Park–Miller generator.
 */
export function slabRun(tau: number) {
  const rnd = parkMiller(SLAB.seed + Math.round(tau * 100));
  let trans = 0;
  let direct = 0;
  let scatT = 0;
  for (let i = 0; i < SLAB.photons; i++) {
    let z = 0;
    let mu = 1;
    let k = 0;
    for (;;) {
      z += mu * -Math.log(Math.max(rnd(), 1e-12));
      if (z >= tau) {
        trans += 1;
        if (k === 0) direct += 1;
        scatT += k;
        break;
      }
      if (z < 0) break;
      k += 1;
      mu = 2 * rnd() - 1;
    }
  }
  const N = SLAB.photons;
  const T = trans / N;
  return {
    trans: 100 * T,
    err: 100 * Math.sqrt((T * (1 - T)) / N),
    direct: (100 * direct) / N,
    expDirect: 100 * Math.exp(-tau),
    refl: 100 - 100 * T,
    meanScat: trans ? scatT / trans : 0,
  };
}

const SLAB_WAY = [
  { text: 'Follow many photons one interaction at a time, scattering each in a random direction', score: 1, why: 'Monte Carlo transfer follows the physics directly.' },
  { text: 'Use e^(−τ) for the light that gets through', score: 0, why: 'That counts only unscattered photons; scattered ones can still get through.' },
];

function SlabArt({ tau }: { tau: number }) {
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Photons random-walking through a slab">
      <rect x="20" y="20" width="260" height="60" fill={SAGE} opacity="0.25" stroke={INK} />
      <path d="M150 95 L150 70 L120 55 L170 45 L140 30 L160 10" fill="none" stroke={WINE} strokeWidth="1.4" />
      <text x="8" y="106" fontSize="8" fill={INK}>a photon random-walking through optical depth {tau} (schematic)</text>
    </svg>
  );
}

const sCache = new Map<number, ReturnType<typeof slabRun>>();
const sl = (x: number) => {
  if (!sCache.has(x)) sCache.set(x, slabRun(x));
  return sCache.get(x) as ReturnType<typeof slabRun>;
};

export const PhotonSlab = makePractical({
  id: 'photon-escape-slab',
  recordTitle: 'Photons through a scattering slab',
  conditionLabel: 'optical depth τ',
  conditions: [0.5, 1, 2, 5].map((x) => ({ value: x, label: `τ = ${x}` })),
  summaryKey: 'trans',
  predict: {
    question: 'A slab of optical depth 5 scatters but never absorbs. Roughly what fraction of photons gets through?',
    options: ['About a quarter', 'Under 1 % (e⁻⁵)', 'All of them'],
    answer: 0,
    explain: 'Only 0.7 % pass unscattered, but scattered photons random-walk and many still emerge from the top.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser sends {SLAB.photons.toLocaleString('en-US')} photons into a slab that scatters light in random directions without absorbing it, using a seeded random generator, and counts those that come out of the top.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the light that gets through?', why: 'Scattering changes direction without destroying photons.', options: SLAB_WAY }),
    (ctx) => {
      const g = sl(ctx.cond);
      return {
        id: 'trans',
        kind: 'tune',
        title: 'Count the photons',
        instruction: `${g.trans.toFixed(2)} % ± ${g.err.toFixed(2)} % of the photons left through the top, after ${g.meanScat.toFixed(1)} scatterings on average. Set the dial to the transmitted percentage.`,
        why: `${g.direct.toFixed(2)} % went straight through without scattering.`,
        min: 0,
        max: 100,
        step: 0.01,
        start: 50,
        unit: '%',
        control: 'transmitted',
        truth: g.trans,
        tolerance: 0.02,
        art: () => <SlabArt tau={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = sl(ctx.cond);
      return {
        id: 'direct',
        kind: 'read',
        title: 'Compare with no scattering',
        instruction: `A purely absorbing slab would pass 100 e^(−τ) %. For τ = ${ctx.cond}, what is that? (Two decimals.)`,
        why: 'This is also the expected share of photons that cross without scattering.',
        art: <div className="pk-formula">100 × e^(−{ctx.cond}) = ?</div>,
        truth: g.expDirect,
        tolerance: 0.01,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sl(ctx.cond);
    return {
      row: { trans: g.trans, err: g.err, direct: g.direct, expDirect: g.expDirect, meanScat: g.meanScat, yours: num(ctx, 'direct', g.expDirect) },
      headline: (
        <p style={{ margin: 0 }}>
          At τ = {ctx.cond}, <strong>{g.trans.toFixed(2)} %</strong> of the photons got through, against {g.expDirect.toFixed(2)} % for a purely absorbing slab.
        </p>
      ),
    };
  },
  columns: [
    { key: 'trans', label: 'transmitted (%)', digits: 2 },
    { key: 'err', label: '± (%)', digits: 2 },
    { key: 'direct', label: 'unscattered (%)', digits: 2 },
    { key: 'expDirect', label: '100 e^(−τ)', digits: 2 },
    { key: 'meanScat', label: 'scatterings', digits: 1 },
    { key: 'yours', label: 'your 100 e^(−τ)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'trans', {
      xDomain: [0, 5.5],
      yDomain: [0, 100],
      xLabel: 'optical depth τ (dashed: 100 e^(−τ))',
      yLabel: 'photons transmitted (%)',
      curve: Array.from({ length: 56 }, (_, i) => [i * 0.1, 100 * Math.exp(-i * 0.1)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. A superluminal jet                                                */
/* ================================================================== */

export const JET = { gamma: 10, epochs: 13, years: 6, noise: 0.3, seed: 1977 };

/** Apparent transverse speed (units of c) for speed β at angle θ (degrees). */
export const betaApp = (beta: number, thDeg: number) => {
  const t = (thDeg * Math.PI) / 180;
  return (beta * Math.sin(t)) / (1 - beta * Math.cos(t));
};

/**
 * A blob with Lorentz factor 10 moves at angle θ to our line of sight. Its
 * apparent position on the sky (in light-years) is β_app × t, observed at 13
 * epochs half a year apart, each with 0.3 light-years of Gaussian noise from
 * a seeded generator. A least-squares straight line gives the apparent speed
 * and its standard error; the Doppler factor is 1/(γ(1 − β cos θ)).
 */
export function jetRun(th: number) {
  const g = JET.gamma;
  const beta = Math.sqrt(1 - 1 / (g * g));
  const truth = betaApp(beta, th);
  const rnd = parkMiller(JET.seed + Math.round(th * 10));
  const z = gauss(rnd);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < JET.epochs; i++) {
    const t = (JET.years * i) / (JET.epochs - 1);
    xs.push(t);
    ys.push(truth * t + JET.noise * z());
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
  const err = Math.sqrt(rss / (n - 2) / sxx);
  const doppler = 1 / (g * (1 - beta * Math.cos((th * Math.PI) / 180)));
  return { fit: slope, err, truth, pull: (slope - truth) / err, doppler, beta };
}

const JET_WAY = [
  { text: 'Fit a straight line to the blob’s position against time; the slope is its apparent speed', score: 1, why: 'Using every epoch averages down the noise.' },
  { text: 'Divide the last position by the elapsed time', score: 0, why: 'That uses one noisy point and ignores the rest.' },
];

function JetArt({ th }: { th: number }) {
  const a = (th * Math.PI) / 180;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A jet seen at a small angle">
      <circle cx="40" cy="80" r="5" fill={INK} />
      <line x1="40" y1="80" x2="290" y2="80" stroke={SAGE} strokeDasharray="4 3" />
      <line x1="40" y1="80" x2={40 + 200 * Math.cos(a)} y2={80 - 200 * Math.sin(a)} stroke={WINE} strokeWidth="2" />
      <text x="8" y="106" fontSize="8" fill={INK}>jet at {th}° to the line of sight (dashed, towards us)</text>
    </svg>
  );
}

const jCache = new Map<number, ReturnType<typeof jetRun>>();
const jt = (x: number) => {
  if (!jCache.has(x)) jCache.set(x, jetRun(x));
  return jCache.get(x) as ReturnType<typeof jetRun>;
};

export const SuperluminalJet = makePractical({
  id: 'superluminal-jet',
  recordTitle: 'A superluminal jet',
  conditionLabel: 'angle to the line of sight (°)',
  conditions: [2, 5, 10, 30].map((x) => ({ value: x, label: `${x}°` })),
  summaryKey: 'fit',
  predict: {
    question: 'A jet with γ = 10 points almost straight at us (2°). Compared with one at 5°, its blobs seem to cross the sky…',
    options: ['More slowly', 'Faster', 'At the same speed'],
    answer: 0,
    explain: 'The apparent speed peaks near cos θ = β (about 5.7°); pointing straighter at us, the motion is mostly along the line of sight.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places a blob with Lorentz factor {JET.gamma} on the sky at {JET.epochs} epochs over {JET.years} years, adds {JET.noise} light-years of noise from a seeded generator, and fits its apparent speed.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the blob’s speed across the sky?', why: 'Each position is noisy.', options: JET_WAY }),
    (ctx) => {
      const g = jt(ctx.cond);
      return {
        id: 'fit',
        kind: 'tune',
        title: 'Read the apparent speed',
        instruction: `The fit gives β_app = ${g.fit.toFixed(4)} ± ${g.err.toFixed(4)} (light-years per year). Set the dial to β_app.`,
        why: `The fit is ${g.pull.toFixed(2)} errors from the model value.`,
        min: 0,
        max: 12,
        step: 0.0001,
        start: 6,
        unit: 'c',
        control: 'β_app',
        truth: g.fit,
        tolerance: 0.001,
        art: () => <JetArt th={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = jt(ctx.cond);
      return {
        id: 'model',
        kind: 'read',
        title: 'Compare with the formula',
        instruction: `With β = ${g.beta.toFixed(5)} and θ = ${ctx.cond}°, what is β sin θ/(1 − β cos θ)? (Two decimals.)`,
        why: 'The blob nearly keeps up with its own light.',
        art: <div className="pk-formula">β sin θ / (1 − β cos θ) = ?</div>,
        truth: g.truth,
        tolerance: 0.01,
        unit: 'c',
      };
    },
  ],
  outcome: (ctx) => {
    const g = jt(ctx.cond);
    return {
      row: { fit: g.fit, err: g.err, truth: g.truth, doppler: g.doppler, yours: num(ctx, 'model', g.truth) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond}° the blob appears to move at <strong>{g.fit.toFixed(3)} c</strong>; the model gives {g.truth.toFixed(3)} c and a Doppler factor of {g.doppler.toFixed(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'fit', label: 'fitted β_app', digits: 3 },
    { key: 'err', label: '±', digits: 3 },
    { key: 'truth', label: 'model β_app', digits: 3 },
    { key: 'doppler', label: 'Doppler factor', digits: 2 },
    { key: 'yours', label: 'your β_app', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'fit', {
      xDomain: [0, 32],
      yDomain: [0, 11],
      xLabel: 'angle to the line of sight (°) (dashed: model)',
      yLabel: 'apparent speed (c)',
      curve: Array.from({ length: 63 }, (_, i) => {
        const t = 0.5 + i * 0.5;
        return [t, betaApp(Math.sqrt(0.99), t)] as [number, number];
      }),
    }),
});
