/**
 * General Biology practicals. Each one runs the real computation in the
 * browser: a seeded Wright–Fisher simulation of genetic drift in many
 * replicate populations; a Hanes–Woolf fit of seeded, noisy enzyme rates;
 * and a Runge–Kutta integration of logistic population growth.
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
/* 1. Genetic drift                                                     */
/* ================================================================== */

export const WF = { reps: 200, gens: 40, p0: 0.5, seed: 1931 };

/**
 * Wright–Fisher drift: each of 200 replicate populations of N diploid
 * individuals starts with allele frequency 0.5. Every generation, the 2N
 * gene copies of the next generation are drawn independently from the
 * current frequency (seeded Park–Miller). After 40 generations the mean
 * heterozygosity 2p(1 − p) across replicates is compared with
 * H₀(1 − 1/2N)^t, and the share of populations that lost an allele is counted.
 */
export function driftRun(N: number) {
  const rnd = parkMiller(WF.seed + N);
  let hSum = 0;
  let fixed = 0;
  for (let k = 0; k < WF.reps; k++) {
    let p = WF.p0;
    for (let g = 0; g < WF.gens; g++) {
      let c = 0;
      for (let i = 0; i < 2 * N; i++) if (rnd() < p) c += 1;
      p = c / (2 * N);
    }
    hSum += 2 * p * (1 - p);
    if (p === 0 || p === 1) fixed += 1;
  }
  const H = hSum / WF.reps;
  const expected = 2 * WF.p0 * (1 - WF.p0) * (1 - 1 / (2 * N)) ** WF.gens;
  return { H, expected, fixed: (100 * fixed) / WF.reps };
}

const WF_WAY = [
  { text: 'Simulate many replicate populations, drawing each generation’s gene copies at random', score: 1, why: 'Drift is random, so its average effect shows only across many replicates.' },
  { text: 'Follow one population and assume its frequency stays at 0.5', score: 0, why: 'Without selection the expected frequency stays 0.5, but each population wanders.' },
];

function WfArt({ N }: { N: number }) {
  const rnd = parkMiller(7 + N);
  const lines = Array.from({ length: 5 }, () => {
    let p = 0.5;
    const pts = [`M20 ${90 - 70 * p}`];
    for (let g = 1; g <= 40; g++) {
      let c = 0;
      for (let i = 0; i < 2 * N; i++) if (rnd() < p) c += 1;
      p = c / (2 * N);
      pts.push(`L${20 + g * 6.5} ${90 - 70 * p}`);
    }
    return pts.join(' ');
  });
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="Allele frequencies drifting in five populations">
      <line x1="20" y1="90" x2="285" y2="90" stroke={INK} />
      <line x1="20" y1="20" x2="285" y2="20" stroke={INK} strokeDasharray="2 3" />
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke={i % 2 ? SAGE : WINE} strokeWidth="1.2" />)}
      <text x="8" y="106" fontSize="8" fill={INK}>allele frequency in five populations of N = {N} over 40 generations</text>
    </svg>
  );
}

const dCache = new Map<number, ReturnType<typeof driftRun>>();
const dr = (x: number) => {
  if (!dCache.has(x)) dCache.set(x, driftRun(x));
  return dCache.get(x) as ReturnType<typeof driftRun>;
};

export const GeneticDrift = makePractical({
  id: 'wright-fisher-drift',
  recordTitle: 'Genetic drift',
  conditionLabel: 'population size N',
  conditions: [10, 25, 50, 100].map((x) => ({ value: x, label: `N = ${x}` })),
  summaryKey: 'H',
  predict: {
    question: 'Two alleles start at 50 % in populations of 10 individuals. After 40 generations, how many populations have lost one allele?',
    options: ['Most of them', 'Almost none', 'Exactly half'],
    answer: 0,
    explain: 'With 2N = 20 gene copies, drift is strong: theory puts heterozygosity at about 0.064, and in this run about four in five populations lose an allele.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser follows {WF.reps} populations for {WF.gens} generations. Each generation, every gene copy is drawn at random from the previous one, using a seeded generator.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the effect of chance on allele frequencies?', why: 'No selection acts here.', options: WF_WAY }),
    (ctx) => {
      const g = dr(ctx.cond);
      return {
        id: 'H',
        kind: 'tune',
        title: 'Measure heterozygosity',
        instruction: `After ${WF.gens} generations the mean heterozygosity is ${g.H.toFixed(4)}, and ${g.fixed.toFixed(1)} % of populations have lost an allele. Set the dial to the heterozygosity.`,
        why: 'Heterozygosity 2p(1 − p) is 0.5 at the start and 0 once an allele is lost.',
        min: 0,
        max: 0.5,
        step: 0.0001,
        start: 0.25,
        unit: '',
        control: 'H',
        truth: g.H,
        tolerance: 0.0005,
        art: () => <WfArt N={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = dr(ctx.cond);
      return {
        id: 'expected',
        kind: 'read',
        title: 'Compare with theory',
        instruction: `Theory predicts H₀(1 − 1/2N)^t. With H₀ = 0.5, N = ${ctx.cond} and t = ${WF.gens}, what is it? (Three decimals.)`,
        why: 'Each generation two gene copies are identical by descent with probability 1/2N.',
        art: <div className="pk-formula">0.5 × (1 − 1/{2 * ctx.cond})^{WF.gens} = ?</div>,
        truth: g.expected,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = dr(ctx.cond);
    return {
      row: { H: g.H, expected: g.expected, fixed: g.fixed, yours: num(ctx, 'expected', g.expected) },
      headline: (
        <p style={{ margin: 0 }}>
          With N = {ctx.cond}, heterozygosity fell to <strong>{g.H.toFixed(3)}</strong> (theory {g.expected.toFixed(3)}), and {g.fixed.toFixed(1)} % of populations lost an allele.
        </p>
      ),
    };
  },
  columns: [
    { key: 'H', label: 'mean H', digits: 4 },
    { key: 'expected', label: '0.5(1 − 1/2N)^40', digits: 4 },
    { key: 'fixed', label: 'allele lost (%)', digits: 1 },
    { key: 'yours', label: 'your prediction', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'H', {
      xDomain: [0, 105],
      yDomain: [0, 0.5],
      xLabel: 'population size N (dashed: 0.5(1 − 1/2N)^40)',
      yLabel: 'mean heterozygosity after 40 generations',
      curve: Array.from({ length: 100 }, (_, i) => {
        const n = 5 + i;
        return [n, 0.5 * (1 - 1 / (2 * n)) ** WF.gens] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Enzyme kinetics                                                   */
/* ================================================================== */

export const MM = { vmax: 100, subs: [0.25, 0.5, 1, 2, 4, 8, 16], noise: 0.03, seed: 1913 };

/**
 * Rates v = V_max[S]/(K_m + [S]) at seven substrate concentrations, each
 * with 3 % Gaussian measurement error (seeded). A Hanes–Woolf plot of [S]/v
 * against [S] is a straight line with slope 1/V_max and intercept
 * K_m/V_max; a least-squares fit gives both.
 */
export function mmRun(km: number) {
  const z = gauss(parkMiller(MM.seed + Math.round(km * 100)));
  const xs = MM.subs;
  const vs = xs.map((s) => ((MM.vmax * s) / (km + s)) * (1 + MM.noise * z()));
  const ys = xs.map((s, i) => s / vs[i]);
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
  const vmax = 1 / slope;
  return { km: icpt * vmax, vmax, v2: (MM.vmax * 2) / (km + 2), rates: vs };
}

const MM_WAY = [
  { text: 'Measure rates over a wide range of substrate concentrations and fit the Michaelis–Menten curve through a straight-line plot', score: 1, why: 'A Hanes–Woolf plot turns the curve into a line whose slope and intercept give V_max and K_m.' },
  { text: 'Measure one rate at a high substrate concentration and call it K_m', score: 0, why: 'A single high-substrate rate approaches V_max, not K_m.' },
];

function MmArt({ km }: { km: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const s = (i / 40) * 16;
    return `${i ? 'L' : 'M'}${20 + i * 6.5} ${90 - 0.7 * ((100 * s) / (km + s))}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="A saturating enzyme rate curve">
      <line x1="20" y1="90" x2="285" y2="90" stroke={INK} />
      <line x1="20" y1="20" x2="285" y2="20" stroke={SAGE} strokeDasharray="4 3" />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>rate against substrate for K_m = {km} mM; dashed: V_max (schematic)</text>
    </svg>
  );
}

const mCache = new Map<number, ReturnType<typeof mmRun>>();
const mm = (x: number) => {
  if (!mCache.has(x)) mCache.set(x, mmRun(x));
  return mCache.get(x) as ReturnType<typeof mmRun>;
};

export const EnzymeKinetics = makePractical({
  id: 'michaelis-menten-fit',
  recordTitle: 'Enzyme kinetics',
  conditionLabel: 'true K_m (mM)',
  conditions: [0.5, 1, 2, 4].map((x) => ({ value: x, label: `K_m = ${x} mM` })),
  summaryKey: 'km',
  predict: {
    question: 'An enzyme’s rate at 16 mM substrate is close to its maximum. What does a higher K_m do to the rate at 1 mM?',
    options: ['Lowers it', 'Raises it', 'Leaves it unchanged'],
    answer: 0,
    explain: 'A higher K_m means weaker apparent affinity: more substrate is needed for half speed, so low-substrate rates fall.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser measures an enzyme’s rate at {MM.subs.length} substrate concentrations, each with {MM.noise * 100} % random error from a seeded generator, then fits a Hanes–Woolf line.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the enzyme’s K_m?', why: 'K_m is the substrate concentration at half the maximum rate.', options: MM_WAY }),
    (ctx) => {
      const g = mm(ctx.cond);
      return {
        id: 'km',
        kind: 'tune',
        title: 'Fit the curve',
        instruction: `The rates are ${g.rates.map((v) => v.toFixed(1)).join(', ')} μmol/min. The fit gives K_m = ${g.km.toFixed(4)} mM and V_max = ${g.vmax.toFixed(2)}. Set the dial to K_m.`,
        why: 'Slope 1/V_max and intercept K_m/V_max come from the straight line.',
        min: 0,
        max: 6,
        step: 0.0001,
        start: 3,
        unit: 'mM',
        control: 'K_m',
        truth: g.km,
        tolerance: 0.0005,
        art: () => <MmArt km={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = mm(ctx.cond);
      return {
        id: 'v2',
        kind: 'read',
        title: 'Predict a rate',
        instruction: `With the true V_max = ${MM.vmax} μmol/min and K_m = ${ctx.cond} mM, what rate does the enzyme reach at 2 mM substrate? (Two decimals.)`,
        why: 'v = V_max[S]/(K_m + [S]).',
        art: <div className="pk-formula">{MM.vmax} × 2 / ({ctx.cond} + 2) = ?</div>,
        truth: g.v2,
        tolerance: 0.01,
        unit: 'μmol/min',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mm(ctx.cond);
    return {
      row: { km: g.km, vmax: g.vmax, v2: g.v2, yours: num(ctx, 'v2', g.v2) },
      headline: (
        <p style={{ margin: 0 }}>
          The fit gives <strong>K_m = {g.km.toFixed(3)} mM</strong> (true {ctx.cond}) and V_max = {g.vmax.toFixed(1)} (true {MM.vmax}).
        </p>
      ),
    };
  },
  columns: [
    { key: 'km', label: 'fitted K_m (mM)', digits: 3 },
    { key: 'vmax', label: 'fitted V_max', digits: 1 },
    { key: 'v2', label: 'true v at 2 mM', digits: 2 },
    { key: 'yours', label: 'your v at 2 mM', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'km', {
      xDomain: [0, 4.5],
      yDomain: [0, 5],
      xLabel: 'true K_m (mM) (dashed: perfect fit)',
      yLabel: 'fitted K_m (mM)',
      curve: [[0, 0], [4.5, 4.5]],
    }),
});

/* ================================================================== */
/* 3. Logistic growth                                                   */
/* ================================================================== */

export const LOG = { K: 1000, N0: 10, dt: 0.001 };

/**
 * Integrates dN/dt = rN(1 − N/K) from N₀ = 10 with K = 1000 by
 * fourth-order Runge–Kutta in steps of 0.001 years, until N passes K/2; the
 * crossing time is found by linear interpolation. The exact time is
 * ln((K − N₀)/N₀)/r.
 */
export function logisticRun(rate: number) {
  const f = (N: number) => rate * N * (1 - N / LOG.K);
  let N = LOG.N0;
  let t = 0;
  const h = LOG.dt;
  for (let k = 0; k < 1e7; k++) {
    const k1 = f(N);
    const k2 = f(N + (h * k1) / 2);
    const k3 = f(N + (h * k2) / 2);
    const k4 = f(N + h * k3);
    const N2 = N + (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    if (N2 >= LOG.K / 2) {
      const half = t + (h * (LOG.K / 2 - N)) / (N2 - N);
      const exact = Math.log((LOG.K - LOG.N0) / LOG.N0) / rate;
      return { half, exact, maxGrowth: (rate * LOG.K) / 4 };
    }
    N = N2;
    t += h;
  }
  return { half: NaN, exact: NaN, maxGrowth: NaN };
}

const LG_WAY = [
  { text: 'Step the logistic equation forward in small time steps until the population reaches K/2', score: 1, why: 'Runge–Kutta follows the changing growth rate closely.' },
  { text: 'Assume exponential growth all the way to K/2', score: 0, why: 'Crowding slows growth well before K/2, so that would be too fast.' },
];

function LgArt({ rate }: { rate: number }) {
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = (i / 40) * (12 / rate);
    const N = LOG.K / (1 + ((LOG.K - LOG.N0) / LOG.N0) * Math.exp(-rate * t));
    return `${i ? 'L' : 'M'}${20 + i * 6.5} ${90 - (70 * N) / LOG.K}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 420 }} aria-label="An S-shaped logistic growth curve">
      <line x1="20" y1="90" x2="285" y2="90" stroke={INK} />
      <line x1="20" y1="20" x2="285" y2="20" stroke={SAGE} strokeDasharray="4 3" />
      <path d={pts} fill="none" stroke={WINE} strokeWidth="1.6" />
      <text x="8" y="106" fontSize="8" fill={INK}>population against time for r = {rate} per year; dashed: K</text>
    </svg>
  );
}

const lCache = new Map<number, ReturnType<typeof logisticRun>>();
const lg = (x: number) => {
  if (!lCache.has(x)) lCache.set(x, logisticRun(x));
  return lCache.get(x) as ReturnType<typeof logisticRun>;
};

export const LogisticGrowth = makePractical({
  id: 'logistic-growth-rk4',
  recordTitle: 'Logistic growth',
  conditionLabel: 'growth rate r (per year)',
  conditions: [0.2, 0.5, 1, 2].map((x) => ({ value: x, label: `r = ${x}` })),
  summaryKey: 'half',
  predict: {
    question: 'If the growth rate r doubles, how does the time to reach half the carrying capacity change?',
    options: ['It halves', 'It doubles', 'It stays the same'],
    answer: 0,
    explain: 'The whole curve runs on the time scale 1/r, so the time to K/2 is ln((K − N₀)/N₀)/r.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates dN/dt = rN(1 − N/K) from {LOG.N0} individuals with K = {LOG.K} by Runge–Kutta, in steps of {LOG.dt} years.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find when the population reaches K/2?', why: 'Growth slows as the population fills its habitat.', options: LG_WAY }),
    (ctx) => {
      const g = lg(ctx.cond);
      return {
        id: 'half',
        kind: 'tune',
        title: 'Find the half-way time',
        instruction: `The population passes ${LOG.K / 2} at t = ${g.half.toFixed(4)} years. Set the dial to that time.`,
        why: `There growth is fastest, ${g.maxGrowth} individuals per year.`,
        min: 0,
        max: 30,
        step: 0.0001,
        start: 15,
        unit: 'years',
        control: 't',
        truth: g.half,
        tolerance: 0.0005,
        art: () => <LgArt rate={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = lg(ctx.cond);
      return {
        id: 'exact',
        kind: 'read',
        title: 'Compare with the formula',
        instruction: `The exact time is ln((K − N₀)/N₀)/r. With K = ${LOG.K}, N₀ = ${LOG.N0} and r = ${ctx.cond}, what is it? (Three decimals.)`,
        why: 'The logistic equation has the closed-form solution N = K/(1 + ((K − N₀)/N₀)e^(−rt)).',
        art: <div className="pk-formula">ln({LOG.K - LOG.N0}/{LOG.N0}) / {ctx.cond} = ?</div>,
        truth: g.exact,
        tolerance: 0.001,
        unit: 'years',
      };
    },
  ],
  outcome: (ctx) => {
    const g = lg(ctx.cond);
    return {
      row: { half: g.half, exact: g.exact, maxGrowth: g.maxGrowth, yours: num(ctx, 'exact', g.exact) },
      headline: (
        <p style={{ margin: 0 }}>
          With r = {ctx.cond} per year the population reaches K/2 after <strong>{g.half.toFixed(3)} years</strong>; the formula gives {g.exact.toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'half', label: 'RK4 time to K/2', digits: 4 },
    { key: 'exact', label: 'ln(99)/r', digits: 4 },
    { key: 'maxGrowth', label: 'peak growth (per year)', digits: 0 },
    { key: 'yours', label: 'your ln(99)/r', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'half', {
      xDomain: [0, 2.2],
      yDomain: [0, 25],
      xLabel: 'growth rate r per year (dashed: ln(99)/r)',
      yLabel: 'years to reach K/2',
      curve: Array.from({ length: 50 }, (_, i) => {
        const rr = 0.18 + i * 0.042;
        return [rr, Math.log(99) / rr] as [number, number];
      }),
    }),
});
