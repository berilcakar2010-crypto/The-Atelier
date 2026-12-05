/**
 * Astronomy practicals. Each one runs the real computation in the browser
 * on seeded pseudo-random measurements: a noisy light curve of a planet
 * transiting a Sun-like star, whose depth gives the planet’s size; repeated
 * parallax measurements of stars at several distances; and a Hubble diagram
 * of galaxies with peculiar velocities and distance errors, fitted for H₀.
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
/* 1. A transit light curve                                             */
/* ================================================================== */

export const TRANSIT = { points: 400, inTransit: 120, noisePpm: 300, starKm: 695700, earthKm: 6371, seed: 1995 };

/**
 * 400 brightness readings (relative flux 1 out of transit), the middle 120
 * inside a box-shaped transit of depth (R_p/R⋆)², each with Gaussian noise of
 * 300 ppm. Returns the true and measured depth (ppm), its error, and the
 * radius inferred from the measured depth.
 */
export function transitRun(rEarth: number) {
  const rnd = parkMiller(TRANSIT.seed + Math.round(rEarth * 100));
  const g = gauss(rnd);
  const trueDepth = ((rEarth * TRANSIT.earthKm) / TRANSIT.starKm) ** 2;
  const start = (TRANSIT.points - TRANSIT.inTransit) / 2;
  let sumIn = 0;
  let sumOut = 0;
  for (let i = 0; i < TRANSIT.points; i++) {
    const inside = i >= start && i < start + TRANSIT.inTransit;
    const f = 1 - (inside ? trueDepth : 0) + 1e-6 * TRANSIT.noisePpm * g();
    if (inside) sumIn += f;
    else sumOut += f;
  }
  const outN = TRANSIT.points - TRANSIT.inTransit;
  const mOut = sumOut / outN;
  const mIn = sumIn / TRANSIT.inTransit;
  const depth = (1e6 * (mOut - mIn)) / mOut;
  const err = TRANSIT.noisePpm * Math.sqrt(1 / TRANSIT.inTransit + 1 / outN);
  const radius = depth > 0 ? (Math.sqrt(depth / 1e6) * TRANSIT.starKm) / TRANSIT.earthKm : 0;
  return { trueDepth: 1e6 * trueDepth, depth, err, signif: depth / err, radius };
}

const TRANSIT_WAY = [
  { text: 'Average the readings inside and outside the dip and take the difference', score: 1, why: 'Averaging many readings beats the noise down by √n.' },
  { text: 'Take the lowest single reading as the bottom of the dip', score: 0, why: 'The lowest point is mostly a noise spike, so it overstates the depth.' },
];

function TransitArt({ rEarth }: { rEarth: number }) {
  const rp = Math.max(1.5, (rEarth / 109) * 40);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A planet crossing the face of its star">
      <circle cx="150" cy="52" r="40" fill={SAGE} opacity="0.35" stroke={INK} />
      <circle cx="150" cy="52" r={rp} fill={INK} />
      <text x="8" y="106" fontSize="8" fill={INK}>planet of {rEarth} Earth radii crossing a Sun-like star (to scale)</text>
    </svg>
  );
}

const tCache = new Map<number, ReturnType<typeof transitRun>>();
const tr = (x: number) => {
  if (!tCache.has(x)) tCache.set(x, transitRun(x));
  return tCache.get(x) as ReturnType<typeof transitRun>;
};

export const ExoplanetTransit = makePractical({
  id: 'exoplanet-transit',
  recordTitle: 'A transit light curve',
  conditionLabel: 'planet radius (Earth radii)',
  conditions: [1, 2.5, 4, 11.2].map((x) => ({ value: x, label: `${x} R⊕` })),
  summaryKey: 'depth',
  predict: {
    question: 'An Earth-size planet crosses a Sun-like star while each reading has 300 ppm of noise. Can 400 readings detect it?',
    options: ['Easily, at more than 10σ', 'Only weakly, at a few σ', 'No: the dip is invisible'],
    answer: 1,
    explain: 'The 84 ppm dip is far below the noise of one reading, but averaging 120 readings brings the error to about 33 ppm.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser makes {TRANSIT.points} brightness readings of a Sun-like star, {TRANSIT.inTransit} of them during a transit, each with {TRANSIT.noisePpm} ppm of random noise from a seeded generator. You measure the depth and turn it into the planet’s size.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the depth of the dip?', why: 'Single readings are dominated by noise.', options: TRANSIT_WAY }),
    (ctx) => {
      const g = tr(ctx.cond);
      return {
        id: 'depth',
        kind: 'tune',
        title: 'Read the depth',
        instruction: `Outside minus inside, the mean brightness fell by ${g.depth.toFixed(1)} ± ${g.err.toFixed(1)} ppm. Set the dial to the depth.`,
        why: `That is a ${g.signif.toFixed(1)}σ signal.`,
        min: 0,
        max: 15000,
        step: 0.1,
        start: 12000,
        unit: 'ppm',
        control: 'depth',
        truth: g.depth,
        tolerance: Math.max(2, 0.002 * g.depth),
        art: () => <TransitArt rEarth={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = tr(ctx.cond);
      return {
        id: 'radius',
        kind: 'read',
        title: 'Size the planet',
        instruction: `R_p = √(depth) × 695 700 km. With a depth of ${g.depth.toFixed(1)} ppm, what is the radius in Earth radii (6371 km)? (Two decimals.)`,
        why: 'Depth is the fraction of the star’s disc that the planet covers.',
        art: <div className="pk-formula">√({g.depth.toFixed(1)} × 10⁻⁶) × 695 700 / 6371 = ?</div>,
        truth: g.radius,
        tolerance: 0.01,
        unit: 'R⊕',
      };
    },
  ],
  outcome: (ctx) => {
    const g = tr(ctx.cond);
    return {
      row: { depth: g.depth, err: g.err, trueDepth: g.trueDepth, radius: g.radius, yours: num(ctx, 'radius', g.radius) },
      headline: (
        <p style={{ margin: 0 }}>
          The {ctx.cond} R⊕ planet dimmed the star by <strong>{g.depth.toFixed(0)} ± {g.err.toFixed(0)} ppm</strong> (true {g.trueDepth.toFixed(0)}), giving R = {g.radius.toFixed(2)} R⊕.
        </p>
      ),
    };
  },
  columns: [
    { key: 'depth', label: 'measured depth (ppm)', digits: 1 },
    { key: 'err', label: 'error (ppm)', digits: 1 },
    { key: 'trueDepth', label: 'true depth (ppm)', digits: 1 },
    { key: 'radius', label: 'inferred radius (R⊕)', digits: 2 },
    { key: 'yours', label: 'your radius', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'depth', {
      xDomain: [0, 12],
      yDomain: [0, 11000],
      xLabel: 'planet radius in Earth radii (dashed: (R_p/R⋆)²)',
      yLabel: 'measured depth (ppm)',
      curve: Array.from({ length: 61 }, (_, i) => {
        const x = i * 0.2;
        return [x, 1e6 * ((x * 6371) / 695700) ** 2] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Parallax distances                                                */
/* ================================================================== */

export const PARALLAX = { measures: 25, sigmaMas: 1, seed: 1838 };

/**
 * A star at d parsecs has a true parallax of 1000/d milliarcseconds. It is
 * measured 25 times with Gaussian errors of 1 mas; the mean parallax gives
 * the distance and its relative error.
 */
export function parallaxRun(d: number) {
  const rnd = parkMiller(PARALLAX.seed + d);
  const g = gauss(rnd);
  const p = 1000 / d;
  let sum = 0;
  for (let i = 0; i < PARALLAX.measures; i++) sum += p + PARALLAX.sigmaMas * g();
  const pHat = sum / PARALLAX.measures;
  const err = PARALLAX.sigmaMas / Math.sqrt(PARALLAX.measures);
  const dist = 1000 / pHat;
  return { pTrue: p, pHat, err, dist, relErr: (100 * err) / pHat, offPct: 100 * (dist / d - 1) };
}

const PAR_WAY = [
  { text: 'Average many measurements of the shift, then take 1/p', score: 1, why: 'Averaging shrinks the parallax error before it is turned into a distance.' },
  { text: 'Use the single largest measured shift', score: 0, why: 'The largest value is biased high, so the star would seem too close.' },
];

function ParArt({ d }: { d: number }) {
  const shift = Math.min(60, 600 / d);
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Parallax shift of a star seen from two sides of Earth’s orbit">
      <ellipse cx="150" cy="90" rx="50" ry="10" fill="none" stroke={INK} strokeDasharray="3 3" />
      <circle cx="100" cy="90" r="3" fill={SAGE} />
      <circle cx="200" cy="90" r="3" fill={SAGE} />
      <circle cx="150" cy="30" r="4" fill={WINE} />
      <line x1="100" y1="90" x2={150 + shift} y2="8" stroke={INK} strokeWidth="0.6" />
      <line x1="200" y1="90" x2={150 - shift} y2="8" stroke={INK} strokeWidth="0.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>star at {d} pc (shift exaggerated)</text>
    </svg>
  );
}

const pCache = new Map<number, ReturnType<typeof parallaxRun>>();
const prr = (d: number) => {
  if (!pCache.has(d)) pCache.set(d, parallaxRun(d));
  return pCache.get(d) as ReturnType<typeof parallaxRun>;
};

export const StellarParallax = makePractical({
  id: 'parallax-distance',
  recordTitle: 'Parallax distances',
  conditionLabel: 'true distance (pc)',
  conditions: [10, 100, 300, 1000].map((d) => ({ value: d, label: `${d} pc` })),
  summaryKey: 'relErr',
  predict: {
    question: 'Each star is measured 25 times with 1 mas errors. How does the distance error change from 100 pc to 1000 pc?',
    options: ['It stays the same', 'It grows about tenfold', 'It shrinks'],
    answer: 1,
    explain: 'The parallax error is fixed at 0.2 mas while the parallax falls tenfold, so the relative error grows tenfold.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser measures a star’s parallax {PARALLAX.measures} times, each with a random error of {PARALLAX.sigmaMas} milliarcsecond, and turns the mean into a distance.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you turn the measurements into a distance?', why: 'Single measurements scatter by 1 mas.', options: PAR_WAY }),
    (ctx) => {
      const g = prr(ctx.cond);
      return {
        id: 'pHat',
        kind: 'tune',
        title: 'Read the parallax',
        instruction: `The mean of ${PARALLAX.measures} measurements is ${g.pHat.toFixed(3)} ± ${g.err.toFixed(3)} mas. Set the dial to it.`,
        why: 'The error of the mean is 1 mas / √25.',
        min: 0,
        max: 120,
        step: 0.001,
        start: 60,
        unit: 'mas',
        control: 'parallax',
        truth: g.pHat,
        tolerance: 0.005,
        art: () => <ParArt d={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = prr(ctx.cond);
      return {
        id: 'dist',
        kind: 'read',
        title: 'Find the distance',
        instruction: `d = 1000 / p (p in mas). With p = ${g.pHat.toFixed(3)} mas, how far is the star, in parsecs? (One decimal.)`,
        why: 'One arcsecond of parallax is one parsec.',
        art: <div className="pk-formula">1000 / {g.pHat.toFixed(3)} = ?</div>,
        truth: g.dist,
        tolerance: Math.max(0.1, 0.0005 * g.dist),
        unit: 'pc',
      };
    },
  ],
  outcome: (ctx) => {
    const g = prr(ctx.cond);
    return {
      row: { pHat: g.pHat, dist: g.dist, relErr: g.relErr, offPct: g.offPct, yours: num(ctx, 'dist', g.dist) },
      headline: (
        <p style={{ margin: 0 }}>
          The star truly at {ctx.cond} pc measured <strong>{g.dist.toFixed(1)} pc</strong>, with a relative error of {g.relErr.toFixed(2)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'pHat', label: 'mean parallax (mas)', digits: 3 },
    { key: 'dist', label: 'distance (pc)', digits: 1 },
    { key: 'relErr', label: 'relative error (%)', digits: 2 },
    { key: 'offPct', label: 'off from true (%)', digits: 2 },
    { key: 'yours', label: 'your distance', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'relErr', {
      xDomain: [0, 1100],
      yDomain: [0, 35],
      xLabel: 'true distance in pc (dashed: 0.2 mas × d / 1000 mas pc)',
      yLabel: 'relative error (%)',
      curve: [[0, 0], [1100, 22]],
    }),
});

/* ================================================================== */
/* 3. A Hubble diagram                                                  */
/* ================================================================== */

export const HUBBLE = { galaxies: 30, H0: 70, vPec: 300, distErr: 0.1, seed: 1929 };

/**
 * 30 galaxies spread evenly in distance from dmax/10 to dmax (Mpc). Each
 * recedes at H₀d plus a random peculiar velocity of 300 km/s, and its
 * distance is measured with a 10 % random error. H₀ is fitted by least
 * squares through the origin.
 */
export function hubbleRun(dmax: number) {
  const rnd = parkMiller(HUBBLE.seed + dmax);
  const g = gauss(rnd);
  let sxy = 0;
  let sxx = 0;
  const pts: [number, number][] = [];
  for (let i = 0; i < HUBBLE.galaxies; i++) {
    const d = dmax / 10 + ((dmax - dmax / 10) * i) / (HUBBLE.galaxies - 1);
    const v = HUBBLE.H0 * d + HUBBLE.vPec * g();
    const dm = d * (1 + HUBBLE.distErr * g());
    pts.push([dm, v]);
    sxy += dm * v;
    sxx += dm * dm;
  }
  const H = sxy / sxx;
  let rss = 0;
  for (const [x, y] of pts) rss += (y - H * x) ** 2;
  const err = Math.sqrt(rss / (HUBBLE.galaxies - 1) / sxx);
  return { H, err, age: 977.8 / H };
}

const HUB_WAY = [
  { text: 'Fit a straight line through the origin to velocity against distance for all 30 galaxies', score: 1, why: 'Every galaxy contributes, and the fit weights the distant ones, whose peculiar motions matter least.' },
  { text: 'Divide the velocity of the nearest galaxy by its distance', score: 0, why: 'Nearby galaxies are dominated by their own peculiar motions.' },
];

function HubArt({ dmax }: { dmax: number }) {
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Galaxies receding faster the farther they are">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={40 + i * 55} cy="45" rx={10 - i} ry={5 - i * 0.6} fill={WINE} opacity="0.7" />
          <line x1={52 + i * 55} y1="45" x2={60 + i * 62} y2="45" stroke={SAGE} strokeWidth="1.2" />
        </g>
      ))}
      <text x="8" y="106" fontSize="8" fill={INK}>30 galaxies out to {dmax} Mpc; arrows grow with distance</text>
    </svg>
  );
}

const hCache = new Map<number, ReturnType<typeof hubbleRun>>();
const hr = (d: number) => {
  if (!hCache.has(d)) hCache.set(d, hubbleRun(d));
  return hCache.get(d) as ReturnType<typeof hubbleRun>;
};

export const HubbleDiagram = makePractical({
  id: 'hubble-diagram',
  recordTitle: 'A Hubble diagram',
  conditionLabel: 'farthest galaxy (Mpc)',
  conditions: [10, 30, 100, 300].map((d) => ({ value: d, label: `out to ${d} Mpc` })),
  summaryKey: 'H',
  predict: {
    question: 'Galaxies have random motions of 300 km/s on top of the expansion. Which sample gives the most precise H₀?',
    options: ['Galaxies out to 10 Mpc', 'Galaxies out to 300 Mpc', 'All samples are equally good'],
    answer: 1,
    explain: 'At 300 Mpc the expansion speed (about 20 000 km/s) dwarfs the random 300 km/s.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places {HUBBLE.galaxies} galaxies, gives each an expansion speed of {HUBBLE.H0} km/s/Mpc times its distance plus a random {HUBBLE.vPec} km/s, measures each distance with a {100 * HUBBLE.distErr} % error, and fits H₀.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find H₀?', why: 'Each galaxy has its own motion as well as the expansion.', options: HUB_WAY }),
    (ctx) => {
      const g = hr(ctx.cond);
      return {
        id: 'H',
        kind: 'tune',
        title: 'Read the fit',
        instruction: `The fitted slope is ${g.H.toFixed(2)} ± ${g.err.toFixed(2)} km/s/Mpc. Set the dial to it.`,
        why: 'The slope of velocity against distance is H₀.',
        min: 40,
        max: 110,
        step: 0.01,
        start: 100,
        unit: 'km/s/Mpc',
        control: 'H₀',
        truth: g.H,
        tolerance: 0.05,
        art: () => <HubArt dmax={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = hr(ctx.cond);
      return {
        id: 'age',
        kind: 'read',
        title: 'Find the Hubble time',
        instruction: `1/H₀ = 977.8 Gyr / H₀. With H₀ = ${g.H.toFixed(2)}, what is the Hubble time, in Gyr? (Two decimals.)`,
        why: 'Running the expansion backwards gives the time scale of the universe.',
        art: <div className="pk-formula">977.8 / {g.H.toFixed(2)} = ?</div>,
        truth: g.age,
        tolerance: 0.01,
        unit: 'Gyr',
      };
    },
  ],
  outcome: (ctx) => {
    const g = hr(ctx.cond);
    return {
      row: { H: g.H, err: g.err, age: g.age, yours: num(ctx, 'age', g.age) },
      headline: (
        <p style={{ margin: 0 }}>
          Galaxies out to {ctx.cond} Mpc gave <strong>H₀ = {g.H.toFixed(1)} ± {g.err.toFixed(1)} km/s/Mpc</strong>, a Hubble time of {g.age.toFixed(2)} Gyr.
        </p>
      ),
    };
  },
  columns: [
    { key: 'H', label: 'fitted H₀', digits: 2 },
    { key: 'err', label: 'error', digits: 2 },
    { key: 'age', label: 'Hubble time (Gyr)', digits: 2 },
    { key: 'yours', label: 'your Hubble time', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'H', {
      xDomain: [0, 320],
      yDomain: [40, 110],
      xLabel: 'farthest galaxy in Mpc (dashed: the true 70)',
      yLabel: 'fitted H₀ (km/s/Mpc)',
      curve: [[0, 70], [320, 70]],
    }),
});
