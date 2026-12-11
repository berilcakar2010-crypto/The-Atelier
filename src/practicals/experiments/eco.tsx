/**
 * Ecology practicals. Each one runs the real computation in the browser:
 * two thousand mark-recapture studies to show how the precision of a
 * population estimate depends on how many animals were marked; a
 * Lotka-Volterra predator-prey system integrated by RK4 to measure the
 * period of its cycle against the small-oscillation prediction; and a
 * simulated landscape sampled by nested quadrats, to show that the
 * species-area exponent measures how clumped a community is.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws (Box–Muller, one value per call, two uniforms consumed). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. How many animals a mark-recapture estimate needs                 */
/* ================================================================== */

export const MR = { pop: 500, recap: 50, trials: 2000, seed: 3137 };

/**
 * `MR.trials` mark-recapture studies with `marked` animals marked and
 * `MR.recap` recaptured without replacement from a population of
 * `MR.pop`. Reports the Chapman estimator's mean and spread, and how
 * often the plain Lincoln-Petersen estimator fails outright.
 */
export function markRecapture(marked: number) {
  const rnd = parkMiller(MR.seed + marked);
  const est: number[] = [];
  let zeros = 0;
  let firstK = 0;
  for (let t = 0; t < MR.trials; t++) {
    // partial Fisher–Yates: draw MR.recap distinct individuals, the first `marked` of which carry marks
    const idx = new Array<number>(MR.pop);
    for (let i = 0; i < MR.pop; i++) idx[i] = i;
    let k = 0;
    for (let d = 0; d < MR.recap; d++) {
      const j = d + Math.floor(rnd() * (MR.pop - d));
      const tmp = idx[d];
      idx[d] = idx[j];
      idx[j] = tmp;
      if (idx[d] < marked) k++;
    }
    if (k === 0) zeros++;
    if (t === 0) firstK = k;
    est.push(((marked + 1) * (MR.recap + 1)) / (k + 1) - 1);
  }
  const mean = est.reduce((a, b) => a + b, 0) / est.length;
  const sd = Math.sqrt(est.reduce((a, b) => a + (b - mean) ** 2, 0) / (est.length - 1));
  const errs = est.map((e) => (Math.abs(e - MR.pop) / MR.pop) * 100).sort((a, b) => a - b);
  const mid = errs.length / 2;
  const medErrPct = (errs[mid - 1] + errs[mid]) / 2;
  return {
    marked,
    mean,
    sd,
    medErrPct,
    cv: (sd / mean) * 100,
    biasPct: ((mean - MR.pop) / MR.pop) * 100,
    zeroPct: (zeros / MR.trials) * 100,
    expectedK: (marked * MR.recap) / MR.pop,
    firstK,
  };
}

const MR_WAY = [
  { text: 'Repeat the whole study thousands of times and report the spread of the estimates', score: 1, why: 'The precision of an estimator is a property of its sampling distribution, which only repetition reveals.' },
  { text: 'Do the study once and report the estimate to three significant figures', score: 0, why: 'A single estimate carries no information about its own precision, and at small recapture numbers it can be wildly wrong.' },
];

function MrArt({ g }: { g: ReturnType<typeof markRecapture> }) {
  const w = Math.max(g.medErrPct, 1);
  const sx = (v: number) => 20 + ((v - 200) * 270) / 800;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Spread of the population estimate">
      <line x1="20" y1="80" x2="292" y2="80" stroke={INK} />
      <line x1={sx(MR.pop).toFixed(1)} y1="20" x2={sx(MR.pop).toFixed(1)} y2="80" stroke={SAGE} strokeDasharray="2 2" />
      <rect x={sx(g.mean - g.sd).toFixed(1)} y="40" width={Math.max(((2 * g.sd) * 270) / 800, 1).toFixed(1)} height="18" fill={WINE} opacity="0.35" />
      <line x1={sx(g.mean).toFixed(1)} y1="36" x2={sx(g.mean).toFixed(1)} y2="62" stroke={WINE} strokeWidth="1.4" />
      <text x="20" y="94" fontSize="7" fill={INK}>estimated population (true value marked) →</text>
      <text x="20" y="104" fontSize="7" fill={INK}>{g.marked} marked, one standard deviation shown, median error {w.toFixed(1)} %</text>
    </svg>
  );
}

const mrCache = new Map<number, ReturnType<typeof markRecapture>>();
const mrr = (x: number) => {
  if (!mrCache.has(x)) mrCache.set(x, markRecapture(x));
  return mrCache.get(x) as ReturnType<typeof markRecapture>;
};

export const MarkRecapture = makePractical({
  id: 'mark-recapture-precision',
  recordTitle: 'How many animals a count needs',
  conditionLabel: 'animals marked',
  conditions: [10, 25, 50, 100].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'medErrPct',
  predict: {
    question: 'A population of 500 is estimated by marking some animals and recapturing 50. How should the precision of the estimate depend on how many were marked?',
    options: ['It should improve as the expected number of recaptured marks rises, and be hopeless when that number is near one', 'It should not depend on the number marked, since the ratio is what matters', 'It should get worse as more animals are marked'],
    answer: 0,
    explain: 'The estimate is driven by k, the number of marked animals recaptured. When k averages 1, a difference of one animal halves or doubles the estimate; when it averages 10, the same absolute error moves it by a tenth. Precision follows roughly 1/√k.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs {MR.trials} mark-recapture studies on a population of {MR.pop}, marking this many animals and recapturing {MR.recap} without replacement each time, then reports the Chapman estimator’s mean and spread.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the precision of a mark-recapture estimate?', why: 'Precision is a property of the sampling distribution.', options: MR_WAY }),
    (ctx) => {
      const g = mrr(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Record the typical error',
        instruction: `With ${g.marked} marked, the median estimate across the ${MR.trials} studies is off by ${g.medErrPct.toFixed(2)} % of the true population. Set the dial to that figure.`,
        why: 'The median absolute error is the honest summary here, because the estimator’s distribution has a long right tail that a standard deviation misrepresents.',
        min: 0,
        max: 80,
        step: 0.01,
        start: 60,
        unit: '%',
        control: 'median absolute error',
        truth: g.medErrPct,
        tolerance: 0.3,
        art: () => <MrArt g={g} />,
      };
    },
    (ctx) => {
      const g = mrr(ctx.cond);
      return {
        id: 'ek',
        kind: 'read',
        title: 'Work out the expected recaptures',
        instruction: `With ${g.marked} of ${MR.pop} marked and ${MR.recap} recaptured, how many marked animals are expected in the recapture sample?`,
        why: 'This single number predicts the precision better than any other quantity in the design.',
        art: <div className="pk-formula">E[k] = marked × recaptured / N</div>,
        truth: g.expectedK,
        tolerance: 0.05,
        unit: 'animals',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mrr(ctx.cond);
    return {
      row: { marked: g.marked, medErrPct: g.medErrPct, cv: g.cv, biasPct: g.biasPct, zeroPct: g.zeroPct, expectedK: g.expectedK, yours: num(ctx, 'err', g.medErrPct) },
      headline: (
        <p style={{ margin: 0 }}>
          With {g.marked} marked, the median estimate is off by <strong>{g.medErrPct.toFixed(1)} %</strong> with a bias of {g.biasPct.toFixed(1)} %, and the plain Lincoln–Petersen estimator fails outright in {g.zeroPct.toFixed(1)} % of studies.
        </p>
      ),
    };
  },
  columns: [
    { key: 'marked', label: 'animals marked', digits: 0 },
    { key: 'expectedK', label: 'expected recaptured marks', digits: 1 },
    { key: 'medErrPct', label: 'median absolute error (%)', digits: 2 },
    { key: 'cv', label: 'coefficient of variation (%)', digits: 2 },
    { key: 'biasPct', label: 'bias of the estimate (%)', digits: 2 },
    { key: 'zeroPct', label: 'studies with no recaptured mark (%)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'medErrPct', {
      xDomain: [0, 100],
      yDomain: [0, 60],
      xLabel: 'animals marked',
      yLabel: 'median absolute error (%)',
    }),
});

/* ================================================================== */
/* 2. The period of a predator-prey cycle                              */
/* ================================================================== */

export const PP = { a: 0.1, c: 0.01, m: 0.2, dt: 0.002, tEnd: 600, bump: 1.05 };

/** The Lotka–Volterra derivatives at (N, P) for a prey growth rate r. */
export const ppDeriv = (n: number, p: number, rate: number) => [rate * n - PP.a * n * p, PP.c * PP.a * n * p - PP.m * p];

/**
 * Integrates the predator–prey system by RK4 from a 5 % displacement of
 * the prey equilibrium, and measures the cycle period from successive
 * upward crossings of that equilibrium.
 */
export function cycleRun(rate: number) {
  const nStar = PP.m / (PP.c * PP.a);
  const pStar = rate / PP.a;
  let n = nStar * PP.bump;
  let p = pStar;
  const steps = Math.round(PP.tEnd / PP.dt);
  const crossings: number[] = [];
  const trace: [number, number][] = [];
  let prev = n;
  for (let i = 1; i <= steps; i++) {
    const t = i * PP.dt;
    const k1 = ppDeriv(n, p, rate);
    const k2 = ppDeriv(n + (PP.dt / 2) * k1[0], p + (PP.dt / 2) * k1[1], rate);
    const k3 = ppDeriv(n + (PP.dt / 2) * k2[0], p + (PP.dt / 2) * k2[1], rate);
    const k4 = ppDeriv(n + PP.dt * k3[0], p + PP.dt * k3[1], rate);
    n += (PP.dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    p += (PP.dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if (prev < nStar && n >= nStar) {
      const frac = (nStar - prev) / (n - prev);
      crossings.push(t - PP.dt + frac * PP.dt);
    }
    prev = n;
    if (i % 200 === 0 && trace.length < 400) trace.push([t, n]);
  }
  const gaps: number[] = [];
  for (let i = 1; i < crossings.length; i++) gaps.push(crossings[i] - crossings[i - 1]);
  const period = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0;
  const theory = (2 * Math.PI) / Math.sqrt(rate * PP.m);
  return { rate, period, theory, cycles: gaps.length, nStar, pStar, ratio: period / theory, trace };
}

const PP_WAY = [
  { text: 'Start just off the equilibrium and time successive upward crossings of it', score: 1, why: 'A period is the time between repeats of the same state, and a small displacement keeps the oscillation in the regime the theory describes.' },
  { text: 'Start far from equilibrium and time the first peak', score: 0, why: 'A large orbit has a longer period than the small-oscillation formula gives, and a single peak is not a period at all.' },
];

function PpArt({ g }: { g: ReturnType<typeof cycleRun> }) {
  const tMax = g.trace.length ? g.trace[g.trace.length - 1][0] : 1;
  const sx = (t: number) => 20 + (t * 270) / tMax;
  const sy = (n: number) => 95 - ((n / g.nStar - 0.9) * 78) / 0.25;
  const d = g.trace.map((pt, i) => `${i ? 'L' : 'M'}${sx(pt[0]).toFixed(1)} ${Math.max(14, Math.min(100, sy(pt[1]))).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Prey abundance oscillating about its equilibrium">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1={sy(g.nStar).toFixed(1)} x2="292" y2={sy(g.nStar).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.1" />
      <text x="20" y="106" fontSize="7" fill={INK}>time →</text>
      <text x="140" y="106" fontSize="7" fill={INK}>prey about N* = {g.nStar.toFixed(0)}, r = {g.rate}</text>
    </svg>
  );
}

const ppCache = new Map<number, ReturnType<typeof cycleRun>>();
const ppr = (x: number) => {
  if (!ppCache.has(x)) ppCache.set(x, cycleRun(x));
  return ppCache.get(x) as ReturnType<typeof cycleRun>;
};

export const PredatorPreyPeriod = makePractical({
  id: 'predator-prey-cycle-period',
  recordTitle: 'How long a cycle takes',
  conditionLabel: 'prey growth rate',
  conditions: [0.25, 0.5, 1, 2].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'period',
  predict: {
    question: 'A predator and its prey cycle around their equilibrium. How should the period depend on the prey’s intrinsic growth rate?',
    options: ['It should fall as the inverse square root of the product of the two species’ rates', 'It should be independent of both rates', 'It should rise in proportion to the prey’s rate'],
    answer: 0,
    explain: 'Linearising the Lotka–Volterra system about its equilibrium gives a pair of equations whose solutions oscillate at an angular frequency of √(rm), so the period is 2π/√(rm) — faster prey means faster cycles, but only as a square root.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the Lotka–Volterra system by RK4 at {PP.dt} time-unit steps for {PP.tEnd} units, starting {((PP.bump - 1) * 100).toFixed(0)} % above the prey equilibrium, and times successive upward crossings of that equilibrium.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the period of the cycle?', why: 'A period is a repeat time, measured in a regime the theory describes.', options: PP_WAY }),
    (ctx) => {
      const g = ppr(ctx.cond);
      return {
        id: 'per',
        kind: 'tune',
        title: 'Measure the period',
        instruction: `At r = ${g.rate}, the integration gives ${g.cycles} complete cycles with a mean period of ${g.period.toFixed(3)} time units. Set the dial to that period.`,
        why: 'The period is the one property of these cycles that a field series can be compared against directly.',
        min: 0,
        max: 40,
        step: 0.001,
        start: 20,
        unit: 'time units',
        control: 'cycle period',
        truth: g.period,
        tolerance: 0.05,
        art: () => <PpArt g={g} />,
      };
    },
    (ctx) => {
      const g = ppr(ctx.cond);
      return {
        id: 'thy',
        kind: 'read',
        title: 'Compare with the prediction',
        instruction: `The small-oscillation period is 2π/√(rm), with r = ${g.rate} and a predator death rate of ${PP.m}. What does that give, in time units? (Three decimals.)`,
        why: 'A simulation agreeing with a linearisation tells you the oscillation is still small; a disagreement tells you it is not.',
        art: <div className="pk-formula">T = 2π / √(r m)</div>,
        truth: g.theory,
        tolerance: 0.05,
        unit: 'time units',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ppr(ctx.cond);
    return {
      row: { rate: g.rate, period: g.period, theory: g.theory, ratio: g.ratio, cycles: g.cycles, yours: num(ctx, 'per', g.period) },
      headline: (
        <p style={{ margin: 0 }}>
          At r = {g.rate} the cycle takes <strong>{g.period.toFixed(2)} time units</strong> against 2π/√(rm) = {g.theory.toFixed(2)}, a ratio of {g.ratio.toFixed(4)} — the small-oscillation formula holding to a fraction of a per cent.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rate', label: 'prey growth rate', digits: 2 },
    { key: 'period', label: 'measured period', digits: 3 },
    { key: 'theory', label: '2π/√(rm)', digits: 3 },
    { key: 'ratio', label: 'ratio of the two', digits: 4 },
    { key: 'cycles', label: 'cycles timed', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'period', {
      xDomain: [0, 2],
      yDomain: [0, 30],
      xLabel: 'prey growth rate',
      yLabel: 'cycle period (time units)',
    }),
});

/* ================================================================== */
/* 3. What a species-area exponent is actually measuring               */
/* ================================================================== */

export const SA = { species: 60, perSpecies: 200, seed: 8821, areas: [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1] };

/**
 * Builds a landscape of `SA.species` species, each clumped around one
 * centre with a Gaussian spread of `spread`, samples nested central
 * quadrats of the stated areas, and fits log S against log A.
 */
export function speciesArea(spread: number) {
  const rnd = parkMiller(SA.seed + Math.round(spread * 1000));
  const g = gauss(rnd);
  const wrap = (v: number) => v - Math.floor(v);
  const pts: { x: number; y: number; s: number }[] = [];
  for (let s = 0; s < SA.species; s++) {
    const cx = rnd();
    const cy = rnd();
    for (let i = 0; i < SA.perSpecies; i++) {
      pts.push({ x: wrap(cx + g() * spread), y: wrap(cy + g() * spread), s });
    }
  }
  const counts = SA.areas.map((a) => {
    const half = Math.sqrt(a) / 2;
    const seen = new Set<number>();
    let n = 0;
    for (const p of pts) {
      if (Math.abs(p.x - 0.5) <= half && Math.abs(p.y - 0.5) <= half) {
        seen.add(p.s);
        n++;
      }
    }
    return { a, s: seen.size, n };
  });
  const use = counts.filter((c) => c.s > 0);
  const mx = use.reduce((t, c) => t + Math.log(c.a), 0) / use.length;
  const my = use.reduce((t, c) => t + Math.log(c.s), 0) / use.length;
  let sxy = 0;
  let sxx = 0;
  for (const c of use) {
    sxy += (Math.log(c.a) - mx) * (Math.log(c.s) - my);
    sxx += (Math.log(c.a) - mx) ** 2;
  }
  const z = sxy / sxx;
  return { spread, z, c: Math.exp(my - z * mx), counts, total: counts[counts.length - 1].s };
}

const SA_WAY = [
  { text: 'Sample nested quadrats of increasing area and fit log S against log A', score: 1, why: 'The species–area relationship is a power law, so its exponent is the slope on logarithmic axes.' },
  { text: 'Compare two quadrats of different size and take the ratio of their species counts', score: 0, why: 'Two points fix a line but give no way to see whether the relationship is a power law at all.' },
];

function SaArt({ g }: { g: ReturnType<typeof speciesArea> }) {
  const sx = (a: number) => 20 + ((Math.log(a) + 4.7) * 270) / 4.7;
  const sy = (s: number) => 95 - (Math.log(Math.max(s, 1)) * 78) / Math.log(SA.species);
  const d = g.counts.map((c, i) => `${i ? 'L' : 'M'}${sx(c.a).toFixed(1)} ${sy(c.s).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Species against area on logarithmic axes">
      <line x1="20" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1="20" y1="95" x2="20" y2="14" stroke={INK} />
      <line x1="20" y1={sy(SA.species).toFixed(1)} x2="292" y2={sy(SA.species).toFixed(1)} stroke={SAGE} strokeDasharray="2 2" />
      <path d={d} fill="none" stroke={WINE} strokeWidth="1.2" />
      <text x="20" y="106" fontSize="7" fill={INK}>log area →</text>
      <text x="150" y="106" fontSize="7" fill={INK}>spread {g.spread}, fitted z = {g.z.toFixed(3)}</text>
    </svg>
  );
}

const saCache = new Map<number, ReturnType<typeof speciesArea>>();
const sar = (x: number) => {
  if (!saCache.has(x)) saCache.set(x, speciesArea(x));
  return saCache.get(x) as ReturnType<typeof speciesArea>;
};

export const SpeciesAreaFit = makePractical({
  id: 'species-area-aggregation',
  recordTitle: 'What a species–area exponent measures',
  conditionLabel: 'clumping (spread of each species)',
  conditions: [0.02, 0.05, 0.15, 0.4].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'z',
  predict: {
    question: 'The same number of species is spread over a landscape, tightly clumped in one case and almost randomly in another. How should the fitted species–area exponent differ?',
    options: ['Higher when species are clumped, because a small quadrat misses most of them', 'Identical, since the number of species is the same', 'Lower when species are clumped, because clumps are easy to find'],
    answer: 0,
    explain: 'A small quadrat in a clumped landscape contains a few species at high density; enlarging it brings in whole new clumps. When individuals are spread almost at random, even a small quadrat samples most species, so the curve rises slowly and z is low.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser places {SA.species} species of {SA.perSpecies} individuals each on a unit landscape, clumping every species around one centre with this Gaussian spread, then counts species in nested central quadrats of {SA.areas.length} areas and fits log S against log A.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the species–area exponent?', why: 'A power law has a constant slope on logarithmic axes.', options: SA_WAY }),
    (ctx) => {
      const g = sar(ctx.cond);
      return {
        id: 'z',
        kind: 'tune',
        title: 'Fit the exponent',
        instruction: `With a spread of ${g.spread}, the nested quadrats give a fitted exponent of ${g.z.toFixed(4)}. Set the dial to that value.`,
        why: 'This is the exponent that habitat-loss estimates are run through, so what it depends on matters.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'species–area exponent z',
        truth: g.z,
        tolerance: 0.005,
        art: () => <SaArt g={g} />,
      };
    },
    (ctx) => {
      const g = sar(ctx.cond);
      return {
        id: 'loss',
        kind: 'read',
        title: 'Apply it to a habitat loss',
        instruction: `Using this fitted exponent, what percentage of species would be expected to remain after 90 % of the landscape is destroyed? (Two decimals.)`,
        why: 'The exponent is not a constant of nature, so an estimate of extinction inherits whatever the exponent was measuring.',
        art: <div className="pk-formula">S/S₀ = 0.1^z</div>,
        truth: 100 * Math.pow(0.1, g.z),
        tolerance: 0.5,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = sar(ctx.cond);
    return {
      row: { spread: g.spread, z: g.z, total: g.total, left: 100 * Math.pow(0.1, g.z), yours: num(ctx, 'z', g.z) },
      headline: (
        <p style={{ margin: 0 }}>
          At a spread of {g.spread} the fitted exponent is <strong>{g.z.toFixed(3)}</strong>, which implies {(100 * Math.pow(0.1, g.z)).toFixed(1)} % of species surviving a 90 % habitat loss — from a landscape whose {SA.species} species never changed.
        </p>
      ),
    };
  },
  columns: [
    { key: 'spread', label: 'spread of each species', digits: 2 },
    { key: 'z', label: 'fitted exponent z', digits: 4 },
    { key: 'left', label: 'species left after 90 % loss (%)', digits: 2 },
    { key: 'total', label: 'species in the whole landscape', digits: 0 },
  ],
  chart: (runs) =>
    condChart(runs, 'z', {
      xDomain: [0, 0.4],
      yDomain: [0, 1],
      xLabel: 'spread of each species',
      yLabel: 'fitted species–area exponent',
    }),
});
