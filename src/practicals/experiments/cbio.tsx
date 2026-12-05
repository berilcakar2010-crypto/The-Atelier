/**
 * Cell Biology practicals. Each one runs the real computation in the
 * browser: seeded random walks of lipids in a membrane, analysed by their
 * mean-square displacement; seeded stepping of kinesin motors with
 * exponential waiting times; and a least-squares fit of noisy receptor
 * saturation-binding data.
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
/* 1. Membrane random walk                                              */
/* ================================================================== */

export const RW = { particles: 400, steps: 200, dt: 0.01, seed: 1970 };

/**
 * 400 lipids start at the origin and take 200 Gaussian steps of 0.01 s,
 * each coordinate moving by √(2DΔt) × a standard normal draw (seeded). The
 * ensemble mean-square displacement at every lag is fitted by a line
 * through the origin, MSD = 4D_fit t, by least squares.
 */
export function walkRun(D: number) {
  const z = gauss(parkMiller(RW.seed + Math.round(D * 100)));
  const s = Math.sqrt(2 * D * RW.dt);
  const msd = new Array(RW.steps).fill(0);
  for (let p = 0; p < RW.particles; p++) {
    let x = 0;
    let y = 0;
    for (let k = 0; k < RW.steps; k++) {
      x += s * z();
      y += s * z();
      msd[k] += x * x + y * y;
    }
  }
  let sty = 0;
  let stt = 0;
  for (let k = 0; k < RW.steps; k++) {
    msd[k] /= RW.particles;
    const t = (k + 1) * RW.dt;
    sty += t * msd[k];
    stt += t * t;
  }
  const Dfit = sty / stt / 4;
  const T = RW.steps * RW.dt;
  return { Dfit, msdEnd: msd[RW.steps - 1], expectedEnd: 4 * D * T };
}

const RW_WAY = [
  { text: 'Track many molecules and fit their mean-square displacement against time', score: 1, why: 'For two-dimensional diffusion MSD = 4Dt, so the slope gives D.' },
  { text: 'Measure how far one molecule ends up from where it started', score: 0, why: 'One random walk scatters too much to give D.' },
];

function RwArt({ D }: { D: number }) {
  const z = gauss(parkMiller(11 + Math.round(D * 100)));
  const s = Math.sqrt(2 * D * RW.dt) * 12;
  const paths = Array.from({ length: 4 }, () => {
    let x = 150;
    let y = 55;
    const pts = [`M${x} ${y}`];
    for (let k = 0; k < 120; k++) {
      x += s * z();
      y += s * z();
      pts.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Random walks of four lipids in a membrane">
      <rect x="5" y="5" width="290" height="90" fill="none" stroke={INK} strokeDasharray="2 3" />
      {paths.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 2 ? SAGE : WINE} strokeWidth="1" />)}
      <text x="8" y="106" fontSize="8" fill={INK}>four lipid paths for D = {D} μm²/s (schematic scale)</text>
    </svg>
  );
}

const wCache = new Map<number, ReturnType<typeof walkRun>>();
const wr = (x: number) => {
  if (!wCache.has(x)) wCache.set(x, walkRun(x));
  return wCache.get(x) as ReturnType<typeof walkRun>;
};

export const MembraneWalk = makePractical({
  id: 'membrane-random-walk',
  recordTitle: 'Membrane diffusion',
  conditionLabel: 'true D (μm²/s)',
  conditions: [0.1, 0.5, 1, 2].map((x) => ({ value: x, label: `D = ${x} μm²/s` })),
  summaryKey: 'Dfit',
  predict: {
    question: 'If a lipid diffuses four times faster, how much farther does it typically get in the same time?',
    options: ['Twice as far', 'Four times as far', 'Sixteen times as far'],
    answer: 0,
    explain: 'The root-mean-square distance is √(4Dt), so it grows as the square root of D.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser moves {RW.particles} lipids for {RW.steps} random steps of {RW.dt} s each, using a seeded generator, and fits their mean-square displacement.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the diffusion coefficient?', why: 'Diffusion is a random walk.', options: RW_WAY }),
    (ctx) => {
      const g = wr(ctx.cond);
      return {
        id: 'Dfit',
        kind: 'tune',
        title: 'Fit the slope',
        instruction: `The mean-square displacement after ${RW.steps * RW.dt} s is ${g.msdEnd.toFixed(4)} μm², and the fitted slope gives D = ${g.Dfit.toFixed(4)} μm²/s. Set the dial to the fitted D.`,
        why: 'The slope of MSD against time is 4D in two dimensions.',
        min: 0,
        max: 3,
        step: 0.0001,
        start: 1.5,
        unit: 'μm²/s',
        control: 'D',
        truth: g.Dfit,
        tolerance: 0.0005,
        art: () => <RwArt D={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = wr(ctx.cond);
      return {
        id: 'expectedEnd',
        kind: 'read',
        title: 'Predict the spread',
        instruction: `For D = ${ctx.cond} μm²/s, what mean-square displacement do you expect after ${RW.steps * RW.dt} s, in μm²? (Three decimals.)`,
        why: 'MSD = 4Dt.',
        art: <div className="pk-formula">4 × {ctx.cond} × {RW.steps * RW.dt} = ?</div>,
        truth: g.expectedEnd,
        tolerance: 0.001,
        unit: 'μm²',
      };
    },
  ],
  outcome: (ctx) => {
    const g = wr(ctx.cond);
    return {
      row: { Dfit: g.Dfit, msdEnd: g.msdEnd, expectedEnd: g.expectedEnd, yours: num(ctx, 'expectedEnd', g.expectedEnd) },
      headline: (
        <p style={{ margin: 0 }}>
          The fit gives <strong>D = {g.Dfit.toFixed(3)} μm²/s</strong> (true {ctx.cond}); after 2 s the MSD is {g.msdEnd.toFixed(3)} μm² against {g.expectedEnd.toFixed(3)} expected.
        </p>
      ),
    };
  },
  columns: [
    { key: 'Dfit', label: 'fitted D (μm²/s)', digits: 4 },
    { key: 'msdEnd', label: 'MSD at 2 s (μm²)', digits: 3 },
    { key: 'expectedEnd', label: '4Dt (μm²)', digits: 3 },
    { key: 'yours', label: 'your 4Dt', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'Dfit', {
      xDomain: [0, 2.2],
      yDomain: [0, 2.4],
      xLabel: 'true D (μm²/s) (dashed: perfect fit)',
      yLabel: 'fitted D (μm²/s)',
      curve: [[0, 0], [2.2, 2.2]],
    }),
});

/* ================================================================== */
/* 2. Kinesin stepping                                                  */
/* ================================================================== */

export const KS = { motors: 200, time: 2, step: 8, kcat: 100, km: 50, seed: 1985 };

/**
 * Each of 200 kinesins takes 8 nm steps forward after exponentially
 * distributed waits with rate k = k_cat[ATP]/(K_m + [ATP]) (seeded), for
 * 2 s. The mean speed and the randomness parameter r = var(x)/(d · mean x)
 * are computed; a single rate-limiting step gives r = 1.
 */
export function stepRun(atp: number) {
  const rnd = parkMiller(KS.seed + Math.round(atp));
  const k = (KS.kcat * atp) / (KS.km + atp);
  const xs: number[] = [];
  for (let m = 0; m < KS.motors; m++) {
    let t = 0;
    let n = 0;
    for (;;) {
      t += -Math.log(Math.max(rnd(), 1e-12)) / k;
      if (t > KS.time) break;
      n += 1;
    }
    xs.push(n * KS.step);
  }
  const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
  const v = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / (xs.length - 1);
  return { speed: mean / KS.time / 1000, expected: (KS.step * k) / 1000, randomness: v / (KS.step * mean) };
}

const KS_WAY = [
  { text: 'Follow many motors, average their distance, and compare the spread with a Poisson process', score: 1, why: 'Single motors step at random times; many runs give the speed and how random it is.' },
  { text: 'Time one step of one motor', score: 0, why: 'Waits between steps vary randomly; one wait says little.' },
];

function KsArt({ atp }: { atp: number }) {
  const rnd = parkMiller(3 + Math.round(atp));
  const k = (KS.kcat * atp) / (KS.km + atp);
  const lines = Array.from({ length: 4 }, (_, j) => {
    let t = 0;
    let n = 0;
    const pts = [`M20 ${90 - j * 2}`];
    for (;;) {
      const nt = t - Math.log(Math.max(rnd(), 1e-12)) / k;
      if (nt > 0.5) break;
      pts.push(`L${20 + nt * 520} ${90 - j * 2 - n * 1.3}`);
      n += 1;
      pts.push(`L${20 + nt * 520} ${90 - j * 2 - n * 1.3}`);
      t = nt;
    }
    return pts.join(' ');
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Staircase traces of kinesin steps">
      <line x1="20" y1="92" x2="285" y2="92" stroke={INK} />
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 2 ? SAGE : WINE} strokeWidth="1" />)}
      <text x="8" y="106" fontSize="8" fill={INK}>position against time for four motors at {atp} μM ATP (first 0.5 s)</text>
    </svg>
  );
}

const sCache = new Map<number, ReturnType<typeof stepRun>>();
const sr = (x: number) => {
  if (!sCache.has(x)) sCache.set(x, stepRun(x));
  return sCache.get(x) as ReturnType<typeof stepRun>;
};

export const KinesinSteps = makePractical({
  id: 'kinesin-stepping',
  recordTitle: 'Kinesin stepping',
  conditionLabel: 'ATP (μM)',
  conditions: [10, 50, 200, 1000].map((x) => ({ value: x, label: `${x} μM ATP` })),
  summaryKey: 'speed',
  predict: {
    question: 'Raising ATP from 200 μM to 1000 μM (K_m = 50 μM) changes kinesin’s speed by roughly how much?',
    options: ['Less than 20 %', 'About fivefold', 'Not at all'],
    answer: 0,
    explain: 'At 200 μM the motor already runs at 80 % of its maximum; at 1000 μM it reaches 95 %.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {KS.motors} motors for {KS.time} s. Each takes {KS.step} nm steps after random waits whose average rate follows the ATP concentration.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the motor’s speed and its randomness?', why: 'Each step needs one ATP and happens at a random moment.', options: KS_WAY }),
    (ctx) => {
      const g = sr(ctx.cond);
      return {
        id: 'speed',
        kind: 'tune',
        title: 'Measure the speed',
        instruction: `The motors travel at ${g.speed.toFixed(4)} μm/s on average, with randomness ${g.randomness.toFixed(3)}. Set the dial to the speed.`,
        why: 'Speed is the mean distance divided by the time.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: 'μm/s',
        control: 'v',
        truth: g.speed,
        tolerance: 0.0005,
        art: () => <KsArt atp={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = sr(ctx.cond);
      return {
        id: 'expected',
        kind: 'read',
        title: 'Compare with Michaelis–Menten',
        instruction: `With V_max = 0.8 μm/s and K_m = ${KS.km} μM, what speed do you expect at ${ctx.cond} μM ATP? (Three decimals.)`,
        why: 'v = V_max[ATP]/(K_m + [ATP]).',
        art: <div className="pk-formula">0.8 × {ctx.cond} / ({KS.km} + {ctx.cond}) = ?</div>,
        truth: g.expected,
        tolerance: 0.001,
        unit: 'μm/s',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sr(ctx.cond);
    return {
      row: { speed: g.speed, expected: g.expected, randomness: g.randomness, yours: num(ctx, 'expected', g.expected) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} μM ATP the motors moved at <strong>{g.speed.toFixed(3)} μm/s</strong> (expected {g.expected.toFixed(3)}), with randomness {g.randomness.toFixed(2)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'speed', label: 'mean speed (μm/s)', digits: 4 },
    { key: 'expected', label: 'Michaelis–Menten (μm/s)', digits: 3 },
    { key: 'randomness', label: 'randomness', digits: 3 },
    { key: 'yours', label: 'your prediction', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'speed', {
      xDomain: [0, 1050],
      yDomain: [0, 0.9],
      xLabel: 'ATP (μM) (dashed: 0.8[ATP]/(50 + [ATP]))',
      yLabel: 'mean speed (μm/s)',
      curve: Array.from({ length: 105 }, (_, i) => {
        const a = i * 10;
        return [a, (0.8 * a) / (50 + a)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Receptor binding                                                  */
/* ================================================================== */

export const RB = { bmax: 10000, ligands: [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50], noise: 0.04, seed: 1972 };

/** Least-squares B_max for a given K_d (linear in B_max) and its residual sum of squares. */
function bindSse(kd: number, L: number[], B: number[]) {
  let fy = 0;
  let ff = 0;
  for (let i = 0; i < L.length; i++) {
    const f = L[i] / (kd + L[i]);
    fy += f * B[i];
    ff += f * f;
  }
  const bmax = fy / ff;
  let sse = 0;
  for (let i = 0; i < L.length; i++) sse += (B[i] - (bmax * L[i]) / (kd + L[i])) ** 2;
  return { bmax, sse };
}

/**
 * Bound receptors B = B_max L/(K_d + L) at nine ligand concentrations, each
 * with 4 % Gaussian error (seeded). For each trial K_d the best B_max is
 * found by linear least squares; K_d is chosen on a log grid of 2001 points
 * from 0.01 to 100 nM and refined by golden-section search.
 */
export function bindRun(kd: number) {
  const z = gauss(parkMiller(RB.seed + Math.round(kd * 100)));
  const L = RB.ligands;
  const B = L.map((l) => ((RB.bmax * l) / (kd + l)) * (1 + RB.noise * z()));
  let best = 0.01;
  let bestS = Infinity;
  for (let i = 0; i <= 2000; i++) {
    const k = 10 ** (-2 + (4 * i) / 2000);
    const s = bindSse(k, L, B).sse;
    if (s < bestS) {
      bestS = s;
      best = k;
    }
  }
  let a = best / 10 ** (4 / 2000);
  let b = best * 10 ** (4 / 2000);
  const g = (Math.sqrt(5) - 1) / 2;
  for (let it = 0; it < 100; it++) {
    const c = b - g * (b - a);
    const d = a + g * (b - a);
    if (bindSse(c, L, B).sse < bindSse(d, L, B).sse) b = d;
    else a = c;
  }
  const kfit = (a + b) / 2;
  return { kd: kfit, bmax: bindSse(kfit, L, B).bmax, b2: (RB.bmax * 2) / (kd + 2), bound: B };
}

const RB_WAY = [
  { text: 'Measure binding over a wide range of ligand concentrations and fit the saturation curve', score: 1, why: 'Both the plateau (B_max) and the half-way point (K_d) must be seen.' },
  { text: 'Measure binding at one high concentration and call it K_d', score: 0, why: 'A high concentration shows B_max, not K_d.' },
];

function RbArt({ kd }: { kd: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const l = 10 ** (-1 + (i / 40) * 2.7);
    return `${i ? 'L' : 'M'}${20 + i * 6.5} ${90 - (70 * l) / (kd + l)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A sigmoid saturation-binding curve on a log axis">
      <line x1="20" y1="90" x2="285" y2="90" stroke={INK} />
      <line x1="20" y1="20" x2="285" y2="20" stroke={SAGE} strokeDasharray="4 3" />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>bound receptors against log ligand for K_d = {kd} nM; dashed: B_max</text>
    </svg>
  );
}

const bCache = new Map<number, ReturnType<typeof bindRun>>();
const br = (x: number) => {
  if (!bCache.has(x)) bCache.set(x, bindRun(x));
  return bCache.get(x) as ReturnType<typeof bindRun>;
};

export const ReceptorBinding = makePractical({
  id: 'receptor-binding-fit',
  recordTitle: 'Receptor binding',
  conditionLabel: 'true K_d (nM)',
  conditions: [0.5, 1, 2, 5].map((x) => ({ value: x, label: `K_d = ${x} nM` })),
  summaryKey: 'kd',
  predict: {
    question: 'At a ligand concentration equal to K_d, what fraction of receptors is bound?',
    options: ['Half', 'All of them', 'A tenth'],
    answer: 0,
    explain: 'θ = L/(K_d + L) = 1/2 when L = K_d.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser measures bound receptors at {RB.ligands.length} ligand concentrations from {RB.ligands[0]} to {RB.ligands[RB.ligands.length - 1]} nM, each with {RB.noise * 100} % random error from a seeded generator, and fits K_d and B_max.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the receptor’s K_d?', why: 'K_d is the ligand concentration that fills half the receptors.', options: RB_WAY }),
    (ctx) => {
      const g = br(ctx.cond);
      return {
        id: 'kd',
        kind: 'tune',
        title: 'Fit the curve',
        instruction: `The bound counts are ${g.bound.map((v) => v.toFixed(0)).join(', ')}. The fit gives K_d = ${g.kd.toFixed(4)} nM and B_max = ${g.bmax.toFixed(0)}. Set the dial to K_d.`,
        why: 'The fit minimises the squared differences between the curve and the data.',
        min: 0,
        max: 8,
        step: 0.0001,
        start: 4,
        unit: 'nM',
        control: 'K_d',
        truth: g.kd,
        tolerance: 0.0005,
        art: () => <RbArt kd={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = br(ctx.cond);
      return {
        id: 'b2',
        kind: 'read',
        title: 'Predict the binding',
        instruction: `With the true B_max = ${RB.bmax} and K_d = ${ctx.cond} nM, how many receptors are bound at 2 nM? (Nearest whole number.)`,
        why: 'B = B_max L/(K_d + L).',
        art: <div className="pk-formula">{RB.bmax} × 2 / ({ctx.cond} + 2) = ?</div>,
        truth: g.b2,
        tolerance: 1,
        unit: 'receptors',
      };
    },
  ],
  outcome: (ctx) => {
    const g = br(ctx.cond);
    return {
      row: { kd: g.kd, bmax: g.bmax, b2: g.b2, yours: num(ctx, 'b2', g.b2) },
      headline: (
        <p style={{ margin: 0 }}>
          The fit gives <strong>K_d = {g.kd.toFixed(3)} nM</strong> (true {ctx.cond}) and B_max = {g.bmax.toFixed(0)} (true {RB.bmax}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'kd', label: 'fitted K_d (nM)', digits: 3 },
    { key: 'bmax', label: 'fitted B_max', digits: 0 },
    { key: 'b2', label: 'true bound at 2 nM', digits: 0 },
    { key: 'yours', label: 'your bound at 2 nM', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'kd', {
      xDomain: [0, 5.5],
      yDomain: [0, 6.5],
      xLabel: 'true K_d (nM) (dashed: perfect fit)',
      yLabel: 'fitted K_d (nM)',
      curve: [[0, 0], [5.5, 5.5]],
    }),
});
