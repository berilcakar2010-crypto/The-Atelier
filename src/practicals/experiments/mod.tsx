/**
 * Mathematical Modeling practicals. Each one runs the real model in the
 * browser: the logistic map iterated in double precision, with its period
 * and Lyapunov exponent measured; 2000 seeded symmetric random walks; and
 * 4000 seeded linear birth–death processes followed to extinction or to 100
 * individuals. Randomness comes from seeded Park–Miller generators, so every
 * run of a condition gives the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Orbits of the logistic map                                       */
/* ================================================================== */

export const MAP_TRANSIENT = 1000;
export const MAP_SAMPLE = 64;
export const MAP_LYAP = 4000;

/** Period (distinct values among 64, to 6 decimals, after 1000 transient steps), sampled orbit and Lyapunov exponent of x → rx(1 − x) from 0.2. */
export function logisticOrbit(r: number) {
  let x = 0.2;
  for (let i = 0; i < MAP_TRANSIENT; i++) x = r * x * (1 - x);
  const sample: number[] = [];
  for (let i = 0; i < MAP_SAMPLE; i++) {
    x = r * x * (1 - x);
    sample.push(x);
  }
  const distinct = new Set(sample.map((v) => v.toFixed(6))).size;
  let sum = 0;
  for (let i = 0; i < MAP_LYAP; i++) {
    sum += Math.log(Math.abs(r * (1 - 2 * x)));
    x = r * x * (1 - x);
  }
  return { period: distinct, sample, lyapSum: sum, lyap: sum / MAP_LYAP };
}

const mapCache = new Map<number, ReturnType<typeof logisticOrbit>>();
const orbit = (r: number) => {
  if (!mapCache.has(r)) mapCache.set(r, logisticOrbit(r));
  return mapCache.get(r) as ReturnType<typeof logisticOrbit>;
};

const MAP_WAY = [
  { text: 'Discard a long transient, then count the distinct values the orbit visits and average ln|f′(x)| along it', score: 1, why: 'Long-run behaviour shows only after the transient dies away.' },
  { text: 'Look at the first ten iterates from x₀ = 0.2', score: 0.2, why: 'Early iterates are still transient.' },
];

function OrbitDots({ xs }: { xs: number[] }) {
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="The last 64 values of the orbit">
      <line x1="10" y1="60" x2="290" y2="60" stroke={INK} strokeWidth="0.6" />
      {xs.map((v, i) => <circle key={i} cx={10 + (280 * i) / (xs.length - 1)} cy={60 - 55 * v} r="1.8" fill={WINE} />)}
    </svg>
  );
}

export const LogisticMapOrbits = makePractical({
  id: 'logistic-map-orbits',
  recordTitle: 'Period doubling and chaos in the logistic map',
  conditionLabel: 'growth parameter r',
  conditions: [2.8, 3.2, 3.5, 3.9].map((r) => ({ value: r, label: `r = ${r}` })),
  summaryKey: 'lyap',
  predict: {
    question: 'The map x → rx(1 − x) settles to a single value at r = 2.8. What does it do at r = 3.9?',
    options: ['Settles to a single value too', 'Cycles between exactly two values', 'Never settles: it wanders chaotically'],
    answer: 2,
    explain: 'Past r ≈ 3.57 the period-doubling cascade ends in chaos, with a positive Lyapunov exponent.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser iterates x → rx(1 − x) from 0.2, discards {MAP_TRANSIENT} transient steps, counts the distinct values (to six decimals) among the next {MAP_SAMPLE}, and averages ln|r(1 − 2x)| over {MAP_LYAP} further steps to estimate the Lyapunov exponent.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you describe the long-run behaviour?', why: 'Period and Lyapunov exponent separate cycles from chaos.', options: MAP_WAY }),
    (ctx) => {
      const o = orbit(ctx.cond);
      return {
        id: 'period',
        kind: 'tune',
        title: 'Count the values visited',
        instruction: `After the transient the orbit visits ${o.period} distinct value${o.period === 1 ? '' : 's'} among ${MAP_SAMPLE} steps. Set the dial to that count.`,
        why: '1, 2 and 4 values mean a fixed point and cycles; dozens mean no short cycle.',
        min: 1,
        max: 64,
        step: 1,
        start: 10,
        unit: '',
        control: 'Distinct values',
        truth: o.period,
        tolerance: 0.4,
        art: () => <OrbitDots xs={o.sample} />,
      };
    },
    (ctx) => {
      const o = orbit(ctx.cond);
      return {
        id: 'lyap',
        kind: 'read',
        title: 'Estimate the Lyapunov exponent',
        instruction: `The sum of ln|r(1 − 2x)| over ${MAP_LYAP} steps is ${o.lyapSum.toFixed(1)}. Divide by ${MAP_LYAP} (three decimals).`,
        why: 'A negative exponent means nearby orbits converge; a positive one means they separate: chaos.',
        art: <div className="pk-formula">{o.lyapSum.toFixed(1)} ÷ {MAP_LYAP} = ?</div>,
        truth: o.lyapSum / MAP_LYAP,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const o = orbit(ctx.cond);
    return {
      row: { period: o.period, lyap: o.lyap, yours: num(ctx, 'period', o.period) },
      headline: (
        <p style={{ margin: 0 }}>
          At r = {ctx.cond} the orbit visits <strong>{o.period}</strong> distinct value{o.period === 1 ? '' : 's'} and its Lyapunov exponent is {o.lyap.toFixed(3)}: {o.lyap > 0 ? 'chaos' : 'a stable cycle'}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'period', label: 'distinct values', digits: 0 },
    { key: 'lyap', label: 'Lyapunov exponent', digits: 3 },
    { key: 'yours', label: 'your count', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'lyap', {
      xDomain: [2.7, 4],
      yDomain: [-1.2, 0.8],
      xLabel: 'r (dashed: exponent on a fine grid of r)',
      yLabel: 'Lyapunov exponent',
      curve: Array.from({ length: 131 }, (_, i) => {
        const r = 2.7 + i * 0.01;
        return [r, Math.max(-1.2, logisticOrbit(r).lyap)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. How far a random walk spreads                                    */
/* ================================================================== */

export const WALKS = 2000;

/** RMS and mean absolute final position of 2000 seeded symmetric walks of n steps. */
export function walkSpread(n: number) {
  const rnd = parkMiller(500 + n);
  let sq = 0;
  let abs = 0;
  for (let w = 0; w < WALKS; w++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += rnd() < 0.5 ? 1 : -1;
    sq += s * s;
    abs += Math.abs(s);
  }
  return { rms: Math.sqrt(sq / WALKS), meanAbs: abs / WALKS };
}

const walkCache = new Map<number, ReturnType<typeof walkSpread>>();
const spread = (n: number) => {
  if (!walkCache.has(n)) walkCache.set(n, walkSpread(n));
  return walkCache.get(n) as ReturnType<typeof walkSpread>;
};

const WALK_WAY = [
  { text: 'Simulate many walks of each length and take the root-mean-square of their final positions', score: 1, why: 'The RMS estimates √E[S²], which theory predicts.' },
  { text: 'Simulate one walk and read off where it ends', score: 0.2, why: 'One walk is one random sample.' },
];

export const RandomWalkSpread = makePractical({
  id: 'random-walk-spread',
  recordTitle: 'The square-root law of a random walk',
  conditionLabel: 'number of steps n',
  conditions: [16, 64, 256, 1024].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'rms',
  predict: {
    question: 'A walker takes 1024 random steps of ±1. Typically, how far from the start do they end?',
    options: ['About 1024 steps', 'About 32 steps', 'About 512 steps'],
    answer: 1,
    explain: 'Independent steps cancel; the root-mean-square distance is √1024 = 32.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser simulates {WALKS} seeded walks of n steps of ±1 each and measures the root-mean-square and the mean absolute final distance.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure how far the walk spreads?', why: 'Spread is a property of many walks, not one.', options: WALK_WAY }),
    (ctx) => {
      const s = spread(ctx.cond);
      return {
        id: 'rms',
        kind: 'tune',
        title: 'Read the RMS distance',
        instruction: `The root-mean-square final distance over ${WALKS} walks is ${s.rms.toFixed(2)}. Set the dial to it.`,
        why: 'Theory: √n.',
        min: 0,
        max: 40,
        step: 0.01,
        start: 5,
        unit: '',
        control: 'RMS distance',
        truth: s.rms,
        tolerance: 0.02,
        art: (v: number) => (
          <svg viewBox="0 0 300 40" width="100%" style={{ maxWidth: 400 }} aria-label="Distance on a line">
            <line x1="10" y1="20" x2="290" y2="20" stroke={INK} strokeWidth="0.6" />
            <circle cx={150} cy={20} r="3" fill={SAGE} />
            <circle cx={150 + 3.5 * v} cy={20} r="3" fill={WINE} />
            <circle cx={150 - 3.5 * v} cy={20} r="3" fill={WINE} />
          </svg>
        ),
      };
    },
    (ctx) => {
      const s = spread(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with √n',
        instruction: `√${ctx.cond} = ${Math.sqrt(ctx.cond)}. What is RMS ÷ √n (three decimals)?`,
        why: 'A ratio near 1 at every n confirms the square-root law.',
        art: <div className="pk-formula">{s.rms.toFixed(3)} ÷ {Math.sqrt(ctx.cond)} = ?</div>,
        truth: s.rms / Math.sqrt(ctx.cond),
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = spread(ctx.cond);
    return {
      row: { rms: s.rms, sqrt: Math.sqrt(ctx.cond), ratio: s.rms / Math.sqrt(ctx.cond), meanAbs: s.meanAbs, yours: num(ctx, 'rms', s.rms) },
      headline: (
        <p style={{ margin: 0 }}>
          After {ctx.cond} steps the walks end a root-mean-square <strong>{s.rms.toFixed(2)}</strong> from the start, against √n = {Math.sqrt(ctx.cond)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rms', label: 'RMS distance', digits: 2 },
    { key: 'sqrt', label: '√n', digits: 0 },
    { key: 'ratio', label: 'ratio', digits: 3 },
    { key: 'meanAbs', label: 'mean |S|', digits: 2 },
    { key: 'yours', label: 'your reading', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'rms', {
      xDomain: [0, 1100],
      yDomain: [0, 36],
      xLabel: 'number of steps n (dashed: √n)',
      yLabel: 'RMS distance',
      curve: Array.from({ length: 111 }, (_, i) => [10 * i, Math.sqrt(10 * i)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Extinction in a birth–death process                              */
/* ================================================================== */

export const BD_RUNS = 4000;
export const BD_CAP = 100;

/** Fraction of 4000 seeded birth–death processes (λ = 1, death rate μ, one founder) that die out before reaching 100. */
export function birthDeath(mu: number) {
  const rnd = parkMiller(9000 + Math.round(mu * 100));
  const pBirth = 1 / (1 + mu);
  let extinct = 0;
  for (let k = 0; k < BD_RUNS; k++) {
    let n = 1;
    while (n > 0 && n < BD_CAP) n += rnd() < pBirth ? 1 : -1;
    if (n === 0) extinct++;
  }
  return { extinct, frac: extinct / BD_RUNS };
}

const bdCache = new Map<number, ReturnType<typeof birthDeath>>();
const bd = (mu: number) => {
  if (!bdCache.has(mu)) bdCache.set(mu, birthDeath(mu));
  return bdCache.get(mu) as ReturnType<typeof birthDeath>;
};

const BD_WAY = [
  { text: 'Run thousands of populations from one founder and record the fraction that die out', score: 1, why: 'Extinction is a probability, estimated by a frequency.' },
  { text: 'Solve the deterministic equation m′ = (λ − μ)m', score: 0.2, why: 'The mean grows whenever λ > μ; it never shows extinction.' },
];

export const BirthDeathExtinction = makePractical({
  id: 'birth-death-extinction',
  recordTitle: 'Extinction of a growing population',
  conditionLabel: 'death rate μ (birth rate 1)',
  conditions: [0.2, 0.4, 0.6, 0.8].map((mu) => ({ value: mu, label: `μ = ${mu}` })),
  summaryKey: 'frac',
  predict: {
    question: 'Each individual gives birth at rate 1 and dies at rate 0.8, so the average population grows. Starting from one individual, how often does the population die out?',
    options: ['Almost never: the average grows', 'About 80 % of the time', 'About 20 % of the time'],
    answer: 1,
    explain: 'Extinction from one founder has probability μ/λ = 0.8, even though the mean grows.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser follows {BD_RUNS} seeded populations from one individual. At each event a birth happens with probability 1/(1 + μ), otherwise a death, until the population dies out or reaches {BD_CAP}.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the chance of extinction?', why: 'The deterministic mean hides extinction.', options: BD_WAY }),
    (ctx) => {
      const s = bd(ctx.cond);
      return {
        id: 'frac',
        kind: 'tune',
        title: 'Read the extinct fraction',
        instruction: `${s.extinct} of ${BD_RUNS} populations died out. Set the dial to that fraction (three decimals).`,
        why: 'Theory: μ/λ.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Fraction extinct',
        truth: s.frac,
        tolerance: 0.002,
        art: (v: number) => (
          <svg viewBox="0 0 300 40" width="100%" style={{ maxWidth: 400 }} aria-label="Fraction extinct">
            <rect x="10" y="12" width="280" height="14" fill={SAGE} opacity="0.3" />
            <rect x="10" y="12" width={280 * v} height="14" fill={WINE} opacity="0.7" />
          </svg>
        ),
      };
    },
    (ctx) => {
      const s = bd(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with theory',
        instruction: `Theory gives μ/λ = ${ctx.cond}. What is the simulated fraction minus ${ctx.cond} (three decimals)?`,
        why: 'With 4000 runs the difference should be within about two standard errors, roughly 0.015.',
        art: <div className="pk-formula">{s.frac.toFixed(4)} − {ctx.cond} = ?</div>,
        truth: s.frac - ctx.cond,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = bd(ctx.cond);
    return {
      row: { frac: s.frac, theory: ctx.cond, gap: s.frac - ctx.cond, yours: num(ctx, 'frac', s.frac) },
      headline: (
        <p style={{ margin: 0 }}>
          With death rate {ctx.cond}, <strong>{(100 * s.frac).toFixed(1)} %</strong> of the populations died out, against μ/λ = {(100 * ctx.cond).toFixed(0)} %, though the average grows at rate {(1 - ctx.cond).toFixed(1)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'frac', label: 'fraction extinct', digits: 3 },
    { key: 'theory', label: 'μ/λ', digits: 2 },
    { key: 'gap', label: 'difference', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'frac', {
      xDomain: [0, 1],
      yDomain: [0, 1],
      xLabel: 'death rate μ (dashed: μ/λ)',
      yLabel: 'fraction extinct',
      curve: [[0, 0], [1, 1]],
    }),
});
