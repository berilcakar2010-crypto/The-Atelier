/**
 * Developmental Biology practicals. Each one runs the real computation in the
 * browser: a synthesis–diffusion–degradation gradient integrated to steady
 * state on a grid and then sampled with noise and fitted; a clock-and-wavefront
 * simulation in which each somite boundary is read from an averaged noisy
 * clock phase; and a Moran model of neutral clone drift in a stem-cell niche.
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
/* 1. Morphogen gradient                                                */
/* ================================================================== */

export const MG = { L: 2000, dx: 10, dt: 1.5, steps: 10000, halfLife: 20, C0: 100, samples: 20, span: 500, sigma: 0.1, seed: 7103 };

/**
 * The morphogen is held at C0 at x = 0 and destroyed everywhere at rate
 * k = ln2/half-life. The diffusion equation is integrated by explicit Euler
 * on a grid of 200 nodes until it stops changing, with an absorbing far
 * boundary two kilometres away so the tail does not matter. Twenty points
 * over the first 500 μm are then read with 10 % lognormal error (seeded),
 * and λ is fitted as −1/slope of ln C against x.
 */
export function gradientRun(D: number) {
  const n = MG.L / MG.dx;
  const k = Math.LN2 / (MG.halfLife * 60);
  let c = new Float64Array(n + 1);
  let next = new Float64Array(n + 1);
  c[0] = MG.C0;
  for (let s = 0; s < MG.steps; s++) {
    for (let i = 1; i < n; i++) {
      next[i] = c[i] + MG.dt * ((D * (c[i + 1] - 2 * c[i] + c[i - 1])) / (MG.dx * MG.dx) - k * c[i]);
    }
    next[0] = MG.C0;
    next[n] = 0;
    const tmp = c;
    c = next;
    next = tmp;
  }
  const rnd = parkMiller(MG.seed + Math.round(D * 10));
  const z = gauss(rnd);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let j = 1; j <= MG.samples; j++) {
    const x = (MG.span * j) / MG.samples;
    const i = Math.round(x / MG.dx);
    xs.push(x);
    ys.push(Math.log(c[i] * Math.exp(MG.sigma * z())));
  }
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = ys.reduce((a, b) => a + b, 0) / ys.length;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const slope = sxy / sxx;
  return { lamFit: -1 / slope, lamTheory: Math.sqrt(D / k), profile: Array.from(c.slice(0, 60)) };
}

const MG_WAY = [
  { text: 'Sample the gradient at many points and fit a straight line to ln C against distance', score: 1, why: 'An exponential is a straight line on a log scale, and its slope is −1/λ.' },
  { text: 'Measure the concentration at one point', score: 0, why: 'One point cannot give a length scale.' },
];

function MgArt({ D }: { D: number }) {
  const k = Math.LN2 / (MG.halfLife * 60);
  const lam = Math.sqrt(D / k);
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = (i * 500) / 60;
    pts.push(`${i === 0 ? 'M' : 'L'}${(20 + (x * 265) / 500).toFixed(1)} ${(96 - 80 * Math.exp(-x / lam)).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Steady-state morphogen profile">
      <line x1="20" y1="96" x2="285" y2="96" stroke={INK} />
      <path d={pts.join(' ')} fill="none" stroke={WINE} strokeWidth="1.3" />
      <line x1="20" y1={96 - 80 / Math.E} x2="285" y2={96 - 80 / Math.E} stroke={SAGE} strokeDasharray="3 3" />
      <text x="8" y="106" fontSize="8" fill={INK}>concentration over 500 μm at D = {D} μm²/s (dashed: 1/e of the source)</text>
    </svg>
  );
}

const mgCache = new Map<number, ReturnType<typeof gradientRun>>();
const mgr = (x: number) => {
  if (!mgCache.has(x)) mgCache.set(x, gradientRun(x));
  return mgCache.get(x) as ReturnType<typeof gradientRun>;
};

export const MorphogenGradient = makePractical({
  id: 'morphogen-gradient-fit',
  recordTitle: 'Morphogen gradient',
  conditionLabel: 'diffusion coefficient',
  conditions: [1, 5, 10, 20].map((x) => ({ value: x, label: `D = ${x} μm²/s` })),
  summaryKey: 'lamFit',
  predict: {
    question: 'The diffusion coefficient is raised fourfold. What happens to the length scale of the gradient?',
    options: ['It doubles', 'It quadruples', 'It stays the same'],
    answer: 0,
    explain: 'λ = √(D/k), so four times the diffusion gives twice the reach.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the diffusion equation on a {MG.L / MG.dx}-node grid to steady state, then samples {MG.samples} points over {MG.span} μm with {Math.round(MG.sigma * 100)} % error (seeded) and fits λ.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the length scale of the gradient?', why: 'An exponential profile is a straight line on a log scale.', options: MG_WAY }),
    (ctx) => {
      const g = mgr(ctx.cond);
      return {
        id: 'lamFit',
        kind: 'tune',
        title: 'Fit the length scale',
        instruction: `The least-squares fit of ln C against distance gives λ = ${g.lamFit.toFixed(2)} μm. Set the dial to it.`,
        why: 'λ = −1/slope.',
        min: 10,
        max: 300,
        step: 0.01,
        start: 50,
        unit: 'μm',
        control: 'λ',
        truth: g.lamFit,
        tolerance: 0.05,
        art: () => <MgArt D={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = mgr(ctx.cond);
      return {
        id: 'lamTheory',
        kind: 'read',
        title: 'Predict the length scale',
        instruction: `With D = ${ctx.cond} μm²/s and a ${MG.halfLife}-minute half-life, what length scale does √(D/k) predict? (Two decimals.)`,
        why: 'k = ln2/half-life, and λ = √(D/k).',
        art: <div className="pk-formula">√({ctx.cond} / (ln 2 / {MG.halfLife * 60} s)) = ?</div>,
        truth: g.lamTheory,
        tolerance: 0.1,
        unit: 'μm',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mgr(ctx.cond);
    return {
      row: { lamFit: g.lamFit, lamTheory: g.lamTheory, err: 100 * (g.lamFit / g.lamTheory - 1), yours: num(ctx, 'lamTheory', g.lamTheory) },
      headline: (
        <p style={{ margin: 0 }}>
          The fitted length scale is <strong>{g.lamFit.toFixed(1)} μm</strong> against {g.lamTheory.toFixed(1)} μm predicted, a difference of {(100 * (g.lamFit / g.lamTheory - 1)).toFixed(1)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'lamFit', label: 'fitted λ (μm)', digits: 2 },
    { key: 'lamTheory', label: '√(D/k) (μm)', digits: 2 },
    { key: 'err', label: 'difference (%)', digits: 1 },
    { key: 'yours', label: 'your λ (μm)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'lamFit', {
      xDomain: [0, 22],
      yDomain: [0, 220],
      xLabel: 'diffusion coefficient (μm²/s)',
      yLabel: 'fitted λ (μm)',
    }),
});

/* ================================================================== */
/* 2. Clock and wavefront                                               */
/* ================================================================== */

export const CW = { v: 1.2, somites: 20, window: 16, sigma: 0.5, seed: 8231 };

/**
 * The wavefront retreats at 1.2 μm per minute. Boundary n would fall at
 * v·n·T if the clock were perfect; each cell's phase carries Gaussian noise
 * of 0.5 rad, and the boundary is read from the mean phase of a window of
 * 16 cells, so it is displaced by (vT/2π) times that averaged noise (seeded
 * draws). Somite lengths are the differences between successive boundaries.
 */
export function clockRun(T: number) {
  const rnd = parkMiller(CW.seed + Math.round(T));
  const z = gauss(rnd);
  const bounds: number[] = [];
  for (let n = 1; n <= CW.somites + 1; n++) {
    let s = 0;
    for (let w = 0; w < CW.window; w++) s += z();
    const eps = ((CW.v * T) / (2 * Math.PI)) * ((CW.sigma * s) / CW.window);
    bounds.push(CW.v * n * T + eps);
  }
  const lens: number[] = [];
  for (let i = 1; i < bounds.length; i++) lens.push(bounds[i] - bounds[i - 1]);
  const mean = lens.reduce((a, b) => a + b, 0) / lens.length;
  const varr = lens.reduce((a, b) => a + (b - mean) ** 2, 0) / (lens.length - 1);
  const sd = Math.sqrt(varr);
  return { mean, sd, cv: (100 * sd) / mean, meanTheory: CW.v * T, cvTheory: (100 * CW.sigma * Math.SQRT2) / (2 * Math.PI * Math.sqrt(CW.window)) };
}

const CW_WAY = [
  { text: 'Measure many somites and take the mean and the spread of their lengths', score: 1, why: 'One somite cannot show how reproducible the clock is.' },
  { text: 'Measure the first somite only', score: 0, why: 'A single length says nothing about variability.' },
];

function CwArt({ T }: { T: number }) {
  const L = CW.v * T;
  const bars = [0, 1, 2, 3, 4].map((i) => (
    <rect key={i} x={20 + i * 52} y={40} width={Math.min(48, (L * 48) / 180)} height="30" fill={i % 2 ? SAGE : WINE} />
  ));
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A row of somites at this clock period">
      <line x1="20" y1="80" x2="285" y2="80" stroke={INK} />
      {bars}
      <text x="8" y="100" fontSize="8" fill={INK}>somites of about {L.toFixed(0)} μm at a {T}-minute clock (drawn to scale up to 180 μm)</text>
    </svg>
  );
}

const cwCache = new Map<number, ReturnType<typeof clockRun>>();
const cwr = (x: number) => {
  if (!cwCache.has(x)) cwCache.set(x, clockRun(x));
  return cwCache.get(x) as ReturnType<typeof clockRun>;
};

export const ClockWavefront = makePractical({
  id: 'somite-clock-wavefront',
  recordTitle: 'Clock and wavefront',
  conditionLabel: 'clock period',
  conditions: [30, 60, 90, 150].map((x) => ({ value: x, label: `T = ${x} min` })),
  summaryKey: 'mean',
  predict: {
    question: 'The clock period is doubled while the wavefront keeps its speed. What happens to the somites?',
    options: ['They become twice as long', 'They become twice as short', 'They are unchanged'],
    answer: 0,
    explain: 'Somite length is wavefront speed times clock period.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser lays down {CW.somites} somites at a wavefront speed of {CW.v} μm/min, reading each boundary from the averaged phase of {CW.window} cells whose clocks carry {CW.sigma} rad of noise (seeded).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure somite length and its reproducibility?', why: 'Both the mean and the spread are needed.', options: CW_WAY }),
    (ctx) => {
      const g = cwr(ctx.cond);
      return {
        id: 'mean',
        kind: 'tune',
        title: 'Measure the somites',
        instruction: `The ${CW.somites} somites average ${g.mean.toFixed(3)} μm. Set the dial to that mean length.`,
        why: 'The mean of the measured lengths.',
        min: 10,
        max: 250,
        step: 0.01,
        start: 100,
        unit: 'μm',
        control: 'length',
        truth: g.mean,
        tolerance: 0.05,
        art: () => <CwArt T={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = cwr(ctx.cond);
      return {
        id: 'meanTheory',
        kind: 'read',
        title: 'Predict the length',
        instruction: `At ${CW.v} μm/min with a ${ctx.cond}-minute clock, how long should a somite be? (One decimal.)`,
        why: 'L = vT.',
        art: <div className="pk-formula">{CW.v} × {ctx.cond} = ?</div>,
        truth: g.meanTheory,
        tolerance: 0.1,
        unit: 'μm',
      };
    },
  ],
  outcome: (ctx) => {
    const g = cwr(ctx.cond);
    return {
      row: { mean: g.mean, meanTheory: g.meanTheory, cv: g.cv, cvTheory: g.cvTheory, yours: num(ctx, 'meanTheory', g.meanTheory) },
      headline: (
        <p style={{ margin: 0 }}>
          Somites average <strong>{g.mean.toFixed(1)} μm</strong> against {g.meanTheory.toFixed(1)} μm expected, varying by {g.cv.toFixed(2)} % against {g.cvTheory.toFixed(2)} % predicted.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'mean length (μm)', digits: 2 },
    { key: 'meanTheory', label: 'vT (μm)', digits: 1 },
    { key: 'cv', label: 'variation (%)', digits: 2 },
    { key: 'cvTheory', label: 'predicted variation (%)', digits: 2 },
    { key: 'yours', label: 'your vT (μm)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'mean', {
      xDomain: [0, 170],
      yDomain: [0, 220],
      xLabel: 'clock period (min, dashed: vT)',
      yLabel: 'mean somite length (μm)',
      curve: [[0, 0], [170, 204]],
    }),
});

/* ================================================================== */
/* 3. Clone drift in a niche                                            */
/* ================================================================== */

export const SD = { gens: 2, reps: 200, seed: 9377 };

/**
 * A niche of N stem cells starts with every cell its own clone. In each
 * Moran step one cell is chosen at random to divide and one at random to be
 * replaced, so the niche stays the same size and no clone has any advantage
 * (seeded draws). After two generations, that is 2N steps, the surviving
 * clones are counted over 200 replicate niches.
 */
export function drifttRun(N: number) {
  const rnd = parkMiller(SD.seed + N);
  const steps = SD.gens * N;
  let total = 0;
  let lost = 0;
  for (let rep = 0; rep < SD.reps; rep++) {
    const label = new Int32Array(N);
    for (let i = 0; i < N; i++) label[i] = i;
    for (let s = 0; s < steps; s++) {
      const born = Math.floor(rnd() * N);
      const died = Math.floor(rnd() * N);
      label[died] = label[born];
    }
    const seen = new Set<number>();
    for (let i = 0; i < N; i++) seen.add(label[i]);
    total += seen.size;
    if (seen.size === 1) lost += 1;
  }
  return { clones: total / SD.reps, size: N / (total / SD.reps), fixed: (100 * lost) / SD.reps };
}

const SD_WAY = [
  { text: 'Run many replicate niches and average the number of surviving clones', score: 1, why: 'Drift makes single niches differ widely.' },
  { text: 'Follow one niche and report its clone count', score: 0, why: 'One niche is a single draw from a broad distribution.' },
];

function SdArt({ N }: { N: number }) {
  const cells = Array.from({ length: Math.min(N, 32) }, (_, i) => (
    <circle key={i} cx={25 + (i % 16) * 17} cy={i < 16 ? 40 : 62} r="7" fill={i % 3 === 0 ? WINE : i % 3 === 1 ? SAGE : 'none'} stroke={INK} strokeWidth="0.8" />
  ));
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A niche of stem cells, each a different clone">
      {cells}
      <text x="8" y="95" fontSize="8" fill={INK}>a niche of {N} stem cells, each starting as its own clone</text>
    </svg>
  );
}

const sdCache = new Map<number, ReturnType<typeof drifttRun>>();
const sdr = (x: number) => {
  if (!sdCache.has(x)) sdCache.set(x, drifttRun(x));
  return sdCache.get(x) as ReturnType<typeof drifttRun>;
};

export const NicheDrift = makePractical({
  id: 'stem-cell-niche-drift',
  recordTitle: 'Clone drift in a niche',
  conditionLabel: 'niche size',
  conditions: [4, 8, 16, 32].map((x) => ({ value: x, label: `N = ${x}` })),
  summaryKey: 'clones',
  predict: {
    question: 'Every cell in a niche starts as its own clone and no clone has any advantage. What happens over time?',
    options: ['Clones are lost one by one until one remains', 'All clones persist equally', 'New clones appear'],
    answer: 0,
    explain: 'Neutral drift in a fixed-size pool ends in a single clone, however long it takes.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {SD.reps} replicate niches for {SD.gens} generations of Moran steps (seeded) and counts how many of the starting clones are left.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how fast clones are lost?', why: 'Drift is only visible across replicates.', options: SD_WAY }),
    (ctx) => {
      const g = sdr(ctx.cond);
      return {
        id: 'clones',
        kind: 'tune',
        title: 'Count the survivors',
        instruction: `Over ${SD.reps} niches, ${g.clones.toFixed(3)} clones survive on average. Set the dial to that number.`,
        why: 'The replicate mean estimates the expected clone count.',
        min: 1,
        max: 32,
        step: 0.005,
        start: 16,
        unit: '',
        control: 'clones',
        truth: g.clones,
        tolerance: 0.02,
        art: () => <SdArt N={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = sdr(ctx.cond);
      return {
        id: 'size',
        kind: 'read',
        title: 'Work out the clone size',
        instruction: `With ${ctx.cond} cells shared between ${g.clones.toFixed(3)} surviving clones, how large is the average clone? (Three decimals.)`,
        why: 'Average clone size is N divided by the number of clones.',
        art: <div className="pk-formula">{ctx.cond} / {g.clones.toFixed(3)} = ?</div>,
        truth: g.size,
        tolerance: 0.01,
        unit: 'cells',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sdr(ctx.cond);
    return {
      row: { clones: g.clones, size: g.size, share: (100 * g.clones) / ctx.cond, fixed: g.fixed, yours: num(ctx, 'size', g.size) },
      headline: (
        <p style={{ margin: 0 }}>
          After {SD.gens} generations <strong>{g.clones.toFixed(2)} of {ctx.cond}</strong> clones survive, an average of {g.size.toFixed(2)} cells each; {g.fixed.toFixed(1)} % of niches already hold one clone only.
        </p>
      ),
    };
  },
  columns: [
    { key: 'clones', label: 'surviving clones', digits: 3 },
    { key: 'size', label: 'mean clone size', digits: 3 },
    { key: 'share', label: 'share of start (%)', digits: 1 },
    { key: 'fixed', label: 'niches down to one (%)', digits: 1 },
    { key: 'yours', label: 'your clone size', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'clones', {
      xDomain: [0, 34],
      yDomain: [0, 14],
      xLabel: 'niche size',
      yLabel: 'surviving clones after 2 generations',
    }),
});
