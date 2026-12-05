/**
 * Synthetic Biology practicals. Each one runs the real computation in the
 * browser: a symmetric toggle switch integrated from many starting points
 * to find where bistability begins; a bursting gene simulated cell by
 * cell to test the Fano law; and a linear enzyme chain whose flux control
 * coefficients are measured by finite difference and checked against the
 * summation theorem.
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
/* 1. Where the switch becomes a switch                                 */
/* ================================================================== */

export const TG = { n: 2, grid: 21, dt: 0.005, steps: 40000, span: 6 };

/**
 * One trajectory of the symmetric toggle du/dt = a/(1+v^n) - u,
 * dv/dt = a/(1+u^n) - v, by forward Euler from (u0, v0). Returns the
 * final state.
 */
export function toggleRun(a: number, u0: number, v0: number) {
  let u = u0;
  let v = v0;
  for (let i = 0; i < TG.steps; i++) {
    const du = a / (1 + v ** TG.n) - u;
    const dv = a / (1 + u ** TG.n) - v;
    u += TG.dt * du;
    v += TG.dt * dv;
  }
  return { u, v };
}

/**
 * The whole grid of starting points is integrated at one value of alpha.
 * The run reports the fraction settling into the u-high state, the two
 * attractors found, and the separation between them.
 */
export function toggleScan(a: number) {
  const pts: { u0: number; v0: number; u: number; v: number }[] = [];
  let high = 0;
  let lowU = Infinity;
  let highU = -Infinity;
  for (let i = 0; i < TG.grid; i++) {
    for (let j = 0; j < TG.grid; j++) {
      const u0 = (TG.span * i) / (TG.grid - 1);
      const v0 = (TG.span * j) / (TG.grid - 1);
      if (Math.abs(u0 - v0) < 1e-12) continue; // the diagonal is the separatrix itself
      const e = toggleRun(a, u0, v0);
      pts.push({ u0, v0, u: e.u, v: e.v });
      if (e.u > e.v) high += 1;
      lowU = Math.min(lowU, e.u);
      highU = Math.max(highU, e.u);
    }
  }
  // the symmetric fixed point, from u(1+u^n) = a, by bisection
  let lo = 0;
  let hi = Math.max(a, 1) + 1;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (m * (1 + m ** TG.n) < a) lo = m;
    else hi = m;
  }
  const sym = (lo + hi) / 2;
  return {
    a,
    pts,
    fracHigh: (100 * high) / pts.length,
    lowU,
    highU,
    gap: highU - lowU,
    sym,
    bistable: highU - lowU > 1e-3,
  };
}

const TG_WAY = [
  { text: 'Integrate from many starting points and see whether they reach more than one end state', score: 1, why: 'Bistability is a property of the basins, so it only shows when the basins are sampled.' },
  { text: 'Integrate once from the symmetric point', score: 0, why: 'That point is a steady state at every alpha; it says nothing about how many others there are.' },
];

function TgArt({ g }: { g: ReturnType<typeof toggleScan> }) {
  const sc = (x: number) => 20 + (x * 260) / TG.span;
  const sy = (y: number) => 100 - (y * 80) / TG.span;
  return (
    <svg viewBox="0 0 300 115" width="100%" style={{ maxWidth: 440 }} aria-label="Where each starting point ends up">
      <line x1="20" y1="100" x2="290" y2="100" stroke={INK} />
      <line x1="20" y1="100" x2="20" y2="16" stroke={INK} />
      {g.pts.filter((_, i) => i % 3 === 0).map((p, i) => (
        <circle key={i} cx={sc(p.u0).toFixed(1)} cy={sy(p.v0).toFixed(1)} r="1.6" fill={p.u > p.v ? WINE : SAGE} opacity="0.8" />
      ))}
      <text x="20" y="112" fontSize="7" fill={INK}>starting u →</text>
      <text x="150" y="112" fontSize="7" fill={INK}>colour: which repressor won. α = {g.a}</text>
    </svg>
  );
}

const tgCache = new Map<number, ReturnType<typeof toggleScan>>();
const tgr = (x: number) => {
  if (!tgCache.has(x)) tgCache.set(x, toggleScan(x));
  return tgCache.get(x) as ReturnType<typeof toggleScan>;
};

export const ToggleBistability = makePractical({
  id: 'toggle-switch-bistability',
  recordTitle: 'Where the switch becomes a switch',
  conditionLabel: 'α',
  conditions: [1.5, 2.5, 5, 30].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'gap',
  predict: {
    question: 'The symmetric toggle has a steady state with u = v at every α. What has to happen for the circuit to become a switch?',
    options: ['That symmetric state must go unstable, leaving two asymmetric ones', 'The symmetric state must move to a higher value', 'The two genes must stop repressing each other'],
    answer: 0,
    explain: 'Bistability appears when the symmetric fixed point loses stability and a pair of stable asymmetric states takes over.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the symmetric toggle du/dt = α/(1+v²) − u and dv/dt = α/(1+u²) − v from a {TG.grid}×{TG.grid} grid of starting points, and records where each one ends up.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the test', instruction: 'How will you find out whether this circuit is bistable?', why: 'One trajectory cannot count attractors.', options: TG_WAY }),
    (ctx) => {
      const g = tgr(ctx.cond);
      return {
        id: 'gap',
        kind: 'tune',
        title: 'Measure the separation',
        instruction: `At α = ${g.a}, the starting grid settles into end states whose u values span ${g.gap.toFixed(4)}. Set the dial to that separation.`,
        why: 'A separation of zero means one attractor; a large one means two well-separated states.',
        min: 0,
        max: 32,
        step: 0.0001,
        start: 16,
        unit: '',
        control: 'separation in u',
        truth: g.gap,
        tolerance: 0.01,
        art: () => <TgArt g={g} />,
      };
    },
    (ctx) => {
      const g = tgr(ctx.cond);
      return {
        id: 'sym',
        kind: 'read',
        title: 'Locate the symmetric point',
        instruction: 'The symmetric steady state satisfies u(1 + u²) = α. Where is it at this α? (Four decimals.)',
        why: 'Above α = 2 this point is the separatrix rather than the resting state.',
        art: <div className="pk-formula">u + u³ = α</div>,
        truth: g.sym,
        tolerance: 0.002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = tgr(ctx.cond);
    return {
      row: { a: g.a, gap: g.gap, sym: g.sym, fracHigh: g.fracHigh, yours: num(ctx, 'sym', g.sym) },
      headline: (
        <p style={{ margin: 0 }}>
          At α = {g.a} the grid settles into states spanning <strong>{g.gap.toFixed(3)}</strong> in u, with the symmetric point at {g.sym.toFixed(3)}
          {g.bistable ? `, and ${g.fracHigh.toFixed(0)} % of starting points let the first repressor win.` : ' — a single attractor, so this is not yet a switch.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'a', label: 'α', digits: 1 },
    { key: 'gap', label: 'span of end states in u', digits: 4 },
    { key: 'sym', label: 'symmetric point', digits: 4 },
    { key: 'fracHigh', label: 'first repressor wins (%)', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'gap', {
      xDomain: [0, 32],
      yDomain: [0, 32],
      xLabel: 'α',
      yLabel: 'separation of the end states in u',
    }),
});

/* ================================================================== */
/* 2. Counting a bursting protein                                       */
/* ================================================================== */

export const BU = { cells: 4000, seed: 9311, arrivals: 5 };

/**
 * One cell's protein count: the sum of BU.arrivals geometrically
 * distributed bursts of mean size b. That sum is negative binomial with
 * mean a*b and variance a*b*(1+b), so the Fano factor is 1 + b exactly —
 * which is the stationary distribution of a bursting protein under
 * first-order loss, for an integer burst number.
 */
function cellCount(b: number, rnd: () => number) {
  let total = 0;
  const q = b / (1 + b);
  for (let i = 0; i < BU.arrivals; i++) {
    // geometric with mean b, on {0, 1, 2, ...}
    total += Math.floor(Math.log(Math.max(rnd(), 1e-12)) / Math.log(q));
  }
  return total;
}

/** A population of cells at one burst size, with its mean, variance and Fano factor. */
export function burstPopulation(b: number) {
  const rnd = parkMiller(BU.seed + Math.round(b));
  const counts: number[] = [];
  for (let i = 0; i < BU.cells; i++) counts.push(cellCount(b, rnd));
  const mean = counts.reduce((s, x) => s + x, 0) / BU.cells;
  let ss = 0;
  for (const c of counts) ss += (c - mean) ** 2;
  const variance = ss / (BU.cells - 1);
  const sorted = [...counts].sort((x, y) => x - y);
  return {
    b,
    mean,
    variance,
    fano: variance / mean,
    cv: (100 * Math.sqrt(variance)) / mean,
    fanoTheory: 1 + b,
    meanTheory: BU.arrivals * b,
    median: sorted[Math.floor(BU.cells / 2)],
    max: sorted[BU.cells - 1],
    zero: (100 * counts.filter((c) => c === 0).length) / BU.cells,
    counts: counts.slice(0, 400),
  };
}

const BU_WAY = [
  { text: 'Measure the variance as well as the mean, and report their ratio', score: 1, why: 'The mean alone cannot distinguish a steady trickle from rare large bursts.' },
  { text: 'Measure the mean across the population', score: 0, why: 'Two populations with the same mean can differ twentyfold in their spread.' },
];

function BuArt({ g }: { g: ReturnType<typeof burstPopulation> }) {
  const hi = Math.max(...g.counts, 1);
  const bins = new Array<number>(24).fill(0);
  for (const c of g.counts) bins[Math.min(23, Math.floor((24 * c) / (hi + 1)))] += 1;
  const top = Math.max(...bins, 1);
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 420 }} aria-label="Distribution of protein counts across cells">
      <line x1="16" y1="80" x2="290" y2="80" stroke={INK} />
      {bins.map((n, i) => (
        <rect key={i} x={18 + i * 11.3} y={(80 - (62 * n) / top).toFixed(1)} width="9.5" height={((62 * n) / top).toFixed(1)} fill={SAGE} opacity="0.85" />
      ))}
      <line x1={(18 + (24 * 11.3 * g.mean) / (hi + 1)).toFixed(1)} y1="18" x2={(18 + (24 * 11.3 * g.mean) / (hi + 1)).toFixed(1)} y2="80" stroke={WINE} strokeDasharray="3 2" />
      <text x="16" y="94" fontSize="7" fill={INK}>protein copies across the first 400 cells; the dashed line is the mean</text>
    </svg>
  );
}

const buCache = new Map<number, ReturnType<typeof burstPopulation>>();
const bur = (x: number) => {
  if (!buCache.has(x)) buCache.set(x, burstPopulation(x));
  return buCache.get(x) as ReturnType<typeof burstPopulation>;
};

export const BurstNoise = makePractical({
  id: 'burst-noise-fano',
  recordTitle: 'Counting a bursting protein',
  conditionLabel: 'burst size',
  conditions: [5, 20, 50, 100].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'fano',
  predict: {
    question: 'Two populations have the same mean protein level, but one makes it in bursts of 100 and the other in bursts of 5. What differs?',
    options: ['The spread: the bursty one has a variance about twenty times larger', 'Nothing measurable', 'The bursty one has a higher mean'],
    answer: 0,
    explain: 'The Fano factor is 1 + b, so the burst size sets the variance at a fixed mean.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds {BU.cells.toLocaleString('en-GB')} cells. Each receives {BU.arrivals} bursts, and each burst delivers a geometrically distributed number of proteins with the mean size you choose, so the count is negative binomial.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose what to measure', instruction: 'How will you detect bursting from a snapshot of a population?', why: 'A snapshot has no time axis, so the information must come from the spread.', options: BU_WAY }),
    (ctx) => {
      const g = bur(ctx.cond);
      return {
        id: 'fano',
        kind: 'tune',
        title: 'Measure the Fano factor',
        instruction: `With a mean burst size of ${g.b}, the ${BU.cells.toLocaleString('en-GB')} cells give a variance-to-mean ratio of ${g.fano.toFixed(3)}. Set the dial to it.`,
        why: 'The Fano factor of a Poisson process is one; anything above it is burstiness.',
        min: 0,
        max: 140,
        step: 0.001,
        start: 1,
        unit: '',
        control: 'variance ÷ mean',
        truth: g.fano,
        tolerance: 0.5,
        art: () => <BuArt g={g} />,
      };
    },
    (ctx) => {
      const g = bur(ctx.cond);
      return {
        id: 'cv',
        kind: 'read',
        title: 'Read the relative noise',
        instruction: 'What is the coefficient of variation of this population, as a percentage? (Two decimals.)',
        why: 'The CV is what a design has to live with, and it grows as the square root of the burst size.',
        art: <div className="pk-formula">CV = σ / ⟨p⟩</div>,
        truth: g.cv,
        tolerance: 0.5,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = bur(ctx.cond);
    return {
      row: { b: g.b, mean: g.mean, fano: g.fano, fanoTheory: g.fanoTheory, cv: g.cv, yours: num(ctx, 'cv', g.cv) },
      headline: (
        <p style={{ margin: 0 }}>
          Bursts of mean size {g.b} give a mean of <strong>{g.mean.toFixed(1)}</strong> copies with a Fano factor of {g.fano.toFixed(2)} against the {g.fanoTheory} the law predicts, and a coefficient of variation of {g.cv.toFixed(1)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'b', label: 'burst size', digits: 0 },
    { key: 'mean', label: 'mean copies', digits: 1 },
    { key: 'fano', label: 'Fano factor', digits: 2 },
    { key: 'fanoTheory', label: 'predicted (1 + b)', digits: 0 },
    { key: 'cv', label: 'CV (%)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'fano', {
      xDomain: [0, 110],
      yDomain: [0, 120],
      xLabel: 'mean burst size',
      yLabel: 'variance ÷ mean',
      curve: Array.from({ length: 23 }, (_, i) => [5 * i, 1 + 5 * i] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Who controls the flux                                             */
/* ================================================================== */

export const FC = { seed: 4409, spread: 0.9, x0: 10, xn: 1 };

/**
 * A linear chain of reversible first-order steps with equilibrium
 * constant one. Each step contributes a resistance 1/(e_i k_i), and the
 * steady-state flux is the driving difference over the total resistance.
 */
export function chainFlux(res: number[]) {
  let total = 0;
  for (const r of res) total += r;
  return (FC.x0 - FC.xn) / total;
}

/**
 * A chain of n enzymes with log-normally scattered activities. Control
 * coefficients are measured by raising each enzyme 1 % and reading the
 * fractional change in flux, then compared with each step's share of the
 * total resistance.
 */
export function controlRun(n: number) {
  const rnd = parkMiller(FC.seed + n);
  const z = gauss(rnd);
  const act: number[] = [];
  for (let i = 0; i < n; i++) act.push(Math.exp(FC.spread * z()));
  const res = act.map((a) => 1 / a);
  const j0 = chainFlux(res);
  const measured: number[] = [];
  for (let i = 0; i < n; i++) {
    const bumped = res.slice();
    bumped[i] = 1 / (act[i] * 1.01);
    measured.push((chainFlux(bumped) / j0 - 1) / 0.01);
  }
  const totalRes = res.reduce((s, x) => s + x, 0);
  const predicted = res.map((x) => x / totalRes);
  const sum = measured.reduce((s, x) => s + x, 0);
  let worst = 0;
  for (let i = 0; i < n; i++) worst = Math.max(worst, Math.abs(measured[i] - predicted[i]));
  return {
    n,
    act,
    flux: j0,
    measured,
    predicted,
    sum,
    maxControl: Math.max(...measured),
    maxPredicted: Math.max(...predicted),
    worst,
  };
}

const FC_WAY = [
  { text: 'Raise each enzyme a little in turn and read the fractional change in flux', score: 1, why: 'That is the definition of a control coefficient, and it needs no assumption about which step is limiting.' },
  { text: 'Find the enzyme with the lowest activity and call it rate-limiting', score: 0, why: 'Control is shared; the lowest activity need not hold most of it, and never holds all of it.' },
];

function FcArt({ g }: { g: ReturnType<typeof controlRun> }) {
  const w = 270 / g.n;
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 420 }} aria-label="Flux control coefficient of each enzyme">
      <line x1="16" y1="80" x2="290" y2="80" stroke={INK} />
      {g.measured.map((c, i) => (
        <rect key={i} x={(18 + i * w).toFixed(1)} y={(80 - 62 * c).toFixed(1)} width={(w * 0.8).toFixed(1)} height={(62 * c).toFixed(1)} fill={c === g.maxControl ? WINE : SAGE} opacity="0.85" />
      ))}
      <text x="16" y="94" fontSize="7" fill={INK}>control coefficient of each of the {g.n} enzymes; they sum to {g.sum.toFixed(3)}</text>
    </svg>
  );
}

const fcCache = new Map<number, ReturnType<typeof controlRun>>();
const fcr = (x: number) => {
  if (!fcCache.has(x)) fcCache.set(x, controlRun(x));
  return fcCache.get(x) as ReturnType<typeof controlRun>;
};

export const FluxControl = makePractical({
  id: 'flux-control-summation',
  recordTitle: 'Who controls the flux',
  conditionLabel: 'enzymes in the chain',
  conditions: [3, 5, 8, 12].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'maxControl',
  predict: {
    question: 'You raise one enzyme in a chain of twelve by 1 % and the flux rises. What will the twelve control coefficients sum to?',
    options: ['One, however the activities are distributed', 'Twelve, one per enzyme', 'Whatever the slowest enzyme’s coefficient is'],
    answer: 0,
    explain: 'The summation theorem: the fractional gains from raising every enzyme together must equal the fractional gain in flux, which is one.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds a chain of reversible first-order steps with log-normally scattered activities, raises each enzyme by 1 % in turn, and reads the fractional change in the steady-state flux.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the measurement', instruction: 'How will you find out which enzyme controls the flux?', why: 'Control is defined by a perturbation, not by an activity.', options: FC_WAY }),
    (ctx) => {
      const g = fcr(ctx.cond);
      return {
        id: 'maxControl',
        kind: 'tune',
        title: 'Find the largest share',
        instruction: `Across ${g.n} enzymes, the largest measured control coefficient is ${g.maxControl.toFixed(4)}. Set the dial to it.`,
        why: 'This is the most any single overexpression can buy, as a fraction of the flux.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 1,
        unit: '',
        control: 'largest control coefficient',
        truth: g.maxControl,
        tolerance: 0.01,
        art: () => <FcArt g={g} />,
      };
    },
    (ctx) => {
      const g = fcr(ctx.cond);
      return {
        id: 'sum',
        kind: 'read',
        title: 'Add them up',
        instruction: 'What do all the measured control coefficients sum to? (Three decimals.)',
        why: 'The summation theorem predicts exactly one; a 1 % step lands a little under it, which is the finite difference and not the biology.',
        art: <div className="pk-formula">Σ C_i = ?</div>,
        truth: g.sum,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = fcr(ctx.cond);
    return {
      row: { n: g.n, maxControl: g.maxControl, sum: g.sum, worst: g.worst, yours: num(ctx, 'sum', g.sum) },
      headline: (
        <p style={{ margin: 0 }}>
          In a chain of {g.n}, the most controlling enzyme holds <strong>{(100 * g.maxControl).toFixed(1)} %</strong> of the control, and the coefficients sum to {g.sum.toFixed(3)} — within {g.worst.toExponential(1)} of each step&rsquo;s share of the total resistance.
        </p>
      ),
    };
  },
  columns: [
    { key: 'n', label: 'enzymes', digits: 0 },
    { key: 'maxControl', label: 'largest coefficient', digits: 4 },
    { key: 'sum', label: 'sum of coefficients', digits: 4 },
    { key: 'worst', label: 'worst gap from the resistance law', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'maxControl', {
      xDomain: [0, 14],
      yDomain: [0, 1],
      xLabel: 'enzymes in the chain',
      yLabel: 'largest flux control coefficient',
    }),
});
