/**
 * Biochemistry practicals. Each one runs the real computation in the
 * browser: two thousand simulated kinetic experiments per substrate
 * range, fitted by two different linearisations, to show that no
 * estimator rescues a range that never approaches saturation; the ATP
 * yield per glucose recomputed from the proton stoichiometry, to show
 * that the famous number is a quotient of assumptions; and the flux
 * control coefficients of a three-step pathway solved to steady state by
 * Newton iteration at four enzyme levels, to show that control is shared
 * and moves.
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

/** Unweighted least-squares slope and intercept. */
const linfit = (xs: number[], ys: number[]) => {
  const n = xs.length;
  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  for (let i = 0; i < n; i += 1) {
    sx += xs[i];
    sy += ys[i];
    sxx += xs[i] * xs[i];
    sxy += xs[i] * ys[i];
  }
  const d = n * sxx - sx * sx;
  const m = (n * sxy - sx * sy) / d;
  return { m, b: (sy - m * sx) / n };
};

const median = (v: number[]) => {
  const w = [...v].sort((a, b) => a - b);
  const n = w.length;
  return n % 2 ? w[(n - 1) / 2] : 0.5 * (w[n / 2 - 1] + w[n / 2]);
};

/* ================================================================== */
/* 1. Which linearisation survives a narrow substrate range            */
/* ================================================================== */

export const KIN = { km: 50, vmax: 100, ki: 25, inhibitor: 25, sigma: 2.0, reps: 2000, points: 8, seed: 7723 };

/** Apparent Michaelis constant with the competitive inhibitor present. */
export const KM_APP = KIN.km * (1 + KIN.inhibitor / KIN.ki);

/**
 * Simulates `reps` kinetic experiments over eight substrate points up to
 * `smax`, fits each one by the Lineweaver–Burk and Hanes–Woolf
 * linearisations, and reports the median absolute percentage error in
 * Vmax from each, with the percentage of fits that overestimate Vmax by
 * more than half again.
 */
export function kinRun(smax: number) {
  const rnd = parkMiller(KIN.seed);
  const g = gauss(rnd);
  const S: number[] = [];
  for (let k = 1; k <= KIN.points; k += 1) S.push((smax * k) / KIN.points);
  const lb: number[] = [];
  const hw: number[] = [];
  let overLb = 0;
  let overHw = 0;
  for (let rep = 0; rep < KIN.reps; rep += 1) {
    const vs = S.map((s) => Math.max((KIN.vmax * s) / (KM_APP + s) + KIN.sigma * g(), 1e-3));
    const f1 = linfit(S.map((s) => 1 / s), vs.map((v) => 1 / v));
    const vlb = f1.b > 1e-9 ? 1 / f1.b : 1e4;
    const f2 = linfit(S, S.map((s, i) => s / vs[i]));
    const vhw = f2.m > 1e-9 ? 1 / f2.m : 1e4;
    lb.push((Math.abs(vlb - KIN.vmax) / KIN.vmax) * 100);
    hw.push((Math.abs(vhw - KIN.vmax) / KIN.vmax) * 100);
    if (vlb > 1.5 * KIN.vmax) overLb += 1;
    if (vhw > 1.5 * KIN.vmax) overHw += 1;
  }
  return {
    smax,
    ratio: smax / KM_APP,
    lb: median(lb),
    hw: median(hw),
    overLb: (100 * overLb) / KIN.reps,
    overHw: (100 * overHw) / KIN.reps,
    topFraction: (100 * smax) / (KM_APP + smax),
  };
}

const KIN_WAY = [
  { text: 'Simulate the whole experiment two thousand times at each range and report the median absolute error of each linearisation, with the fraction that overestimate badly', score: 1, why: 'A single simulated dataset tells you nothing about an estimator; the distribution of its errors is the measurement.' },
  { text: 'Fit one simulated dataset per range and compare the two fitted Vmax values', score: 0, why: 'One draw of the noise can favour either method by chance, which is exactly the mistake this experiment is about.' },
  { text: 'Report the mean rather than the median percentage error', score: 0, why: 'A double-reciprocal fit occasionally returns an absurd Vmax, and the mean is then dominated by a handful of draws.' },
];

function KinArt({ k }: { k: ReturnType<typeof kinRun> }) {
  const bx = (v: number) => 20 + (Math.min(v, 60) / 60) * 260;
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Median percentage error in Vmax from the two linearisations">
      <line x1="20" y1="60" x2="285" y2="60" stroke={INK} strokeWidth="0.6" />
      <rect x="20" y="18" width={(bx(k.lb) - 20).toFixed(1)} height="14" fill={WINE} />
      <rect x="20" y="38" width={(bx(k.hw) - 20).toFixed(1)} height="14" fill={SAGE} />
      <text x="24" y="28" fontSize="7" fill="#F2EBDD">Lineweaver–Burk {k.lb.toFixed(2)} %</text>
      <text x="24" y="48" fontSize="7" fill="#F2EBDD">Hanes–Woolf {k.hw.toFixed(2)} %</text>
      <text x="20" y="72" fontSize="7" fill={INK}>top substrate point reaches {k.topFraction.toFixed(1)} % of Vmax</text>
    </svg>
  );
}

const kinCache = new Map<number, ReturnType<typeof kinRun>>();
const kinr = (x: number) => {
  if (!kinCache.has(x)) kinCache.set(x, kinRun(x));
  return kinCache.get(x) as ReturnType<typeof kinRun>;
};

export const InhibitionMisdiagnosis = makePractical({
  id: 'inhibition-mode-misdiagnosis',
  recordTitle: 'What a narrow substrate range does to Vmax',
  conditionLabel: 'highest substrate point (µM)',
  conditions: [50, 100, 300, 1000].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'lb',
  predict: {
    question: 'An enzyme with an apparent Km of 100 µM is assayed over eight substrate points, and Vmax is recovered by a double-reciprocal fit. As the highest substrate point rises from 50 µM to 1000 µM, what happens to the error in Vmax?',
    options: [
      'It falls by more than an order of magnitude, and at the narrowest range two fits in five overestimate Vmax by more than half again',
      'It stays roughly constant, because the double-reciprocal plot is linear at every range',
      'It rises, because more substrate means more scatter in the reciprocal',
      'It falls slightly, since the fit is already reliable at the narrowest range',
    ],
    answer: 0,
    explain: 'Vmax is the asymptote of a hyperbola, so data that never approach it constrain it only by extrapolation. At a range topping out at half the apparent Km the highest point reaches a third of Vmax, and the extrapolation is long enough that noise moves the intercept enormously. The double-reciprocal transformation makes it worse by compressing the precise high-substrate points into a cluster near the origin and stretching the imprecise ones across the plot, so an unweighted fit is governed by the data you trust least.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser simulates {KIN.reps} kinetic experiments at each condition, on an enzyme of Km {KIN.km} µM with a competitive inhibitor that raises the apparent Km to {KM_APP.toFixed(0)} µM, with absolute noise of {KIN.sigma.toFixed(1)} rate units on every point. Changing the condition changes the top of the substrate range and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish what the substrate range does to the fitted Vmax?', why: 'A single dataset cannot distinguish an unlucky draw from a biased estimator.', options: KIN_WAY }),
    (ctx) => {
      const k = kinr(ctx.cond);
      return {
        id: 'lb',
        kind: 'tune',
        title: 'Record the double-reciprocal error',
        instruction: `Over ${KIN.reps} simulated experiments topping out at ${k.smax} µM, the Lineweaver–Burk fit's median absolute error in Vmax is ${k.lb.toFixed(3)} %. Set the dial to that value.`,
        why: 'This is the error of the method generations of enzymologists were taught, measured rather than assumed.',
        min: 0,
        max: 70,
        step: 0.001,
        start: 20,
        unit: '%',
        control: 'median absolute error in Vmax',
        truth: k.lb,
        tolerance: 0.05,
        art: () => <KinArt k={k} />,
      };
    },
    (ctx) => {
      const k = kinr(ctx.cond);
      return {
        id: 'hw',
        kind: 'read',
        title: 'Read off the Hanes–Woolf error',
        instruction: 'What is the median absolute percentage error in Vmax from the Hanes–Woolf fit at this range? (Three decimals.)',
        why: 'The comparison is the point: a better-conditioned linearisation helps, and it does not rescue a range that never saturates.',
        art: <div className="pk-formula">Hanes–Woolf: [S]/v against [S], slope = 1/Vmax</div>,
        truth: k.hw,
        tolerance: 0.05,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const k = kinr(ctx.cond);
    return {
      row: { smax: k.smax, ratio: k.ratio, lb: k.lb, hw: k.hw, overLb: k.overLb, yours: num(ctx, 'lb', k.lb) },
      headline: (
        <p style={{ margin: 0 }}>
          Topping out at {k.smax} µM, which is {k.ratio.toFixed(2)} times the apparent Km, the double-reciprocal fit errs by a median <strong>{k.lb.toFixed(2)} %</strong> in Vmax and Hanes–Woolf by {k.hw.toFixed(2)} %, with {k.overLb.toFixed(2)} % of double-reciprocal fits overestimating Vmax by more than half again.
        </p>
      ),
    };
  },
  columns: [
    { key: 'smax', label: 'highest substrate (µM)', digits: 0 },
    { key: 'ratio', label: 'multiples of apparent Km', digits: 2 },
    { key: 'lb', label: 'Lineweaver–Burk error (%)', digits: 3 },
    { key: 'hw', label: 'Hanes–Woolf error (%)', digits: 3 },
    { key: 'overLb', label: 'LB fits over 1.5 × Vmax (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'lb', {
      xDomain: [0, 1000],
      yDomain: [0, 60],
      xLabel: 'highest substrate point (µM)',
      yLabel: 'median error in Vmax (%)',
    }),
});

/* ================================================================== */
/* 2. Where the ATP yield per glucose actually comes from              */
/* ================================================================== */

export const YIELD = { nadh: 10, fadh2: 2, hPerNadh: 10, hPerFadh2: 6, substrateLevel: 4, glucoseKj: 2870, atpKj: 50 };

/** Protons pumped per glucose from the per-complex stoichiometry. */
export const PROTONS = YIELD.nadh * YIELD.hPerNadh + YIELD.fadh2 * YIELD.hPerFadh2;

/**
 * Recomputes the ATP yield per glucose for an assumed number of protons
 * consumed per ATP, and the fraction of glucose's energy that yield
 * would represent at a cellular ATP cost of 50 kJ/mol.
 */
export function yieldRun(hPerAtp: number) {
  const synthase = PROTONS / hPerAtp;
  const total = synthase + YIELD.substrateLevel;
  return {
    hPerAtp,
    synthase,
    total,
    capture: (total * YIELD.atpKj * 100) / YIELD.glucoseKj,
    perNadh: YIELD.hPerNadh / hPerAtp,
  };
}

const YIELD_WAY = [
  { text: 'Compute the yield from the pumping and consumption stoichiometries at each assumed ratio, and report the capture fraction alongside it', score: 1, why: 'The yield is a quotient of two stoichiometries, so varying the denominator is the only way to see what the famous number rests on.' },
  { text: 'Take the textbook yield of 38 ATP per glucose and work backwards to the implied ratio', score: 0, why: 'That assumes the conclusion; the point is that 38 embeds a stoichiometry that was later remeasured.' },
];

function YieldArt({ y }: { y: ReturnType<typeof yieldRun> }) {
  const w = (y.total / 50) * 260;
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 440 }} aria-label="ATP per glucose at the assumed proton stoichiometry">
      <line x1="20" y1="52" x2="285" y2="52" stroke={INK} strokeWidth="0.6" />
      <rect x="20" y="20" width={Math.max(w, 1).toFixed(1)} height="18" fill={WINE} />
      <line x1={(20 + (38 / 50) * 260).toFixed(1)} y1="14" x2={(20 + (38 / 50) * 260).toFixed(1)} y2="44" stroke={SAGE} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="24" y="33" fontSize="7" fill="#F2EBDD">{y.total.toFixed(2)} ATP per glucose</text>
      <text x="20" y="64" fontSize="7" fill={INK}>{y.hPerAtp.toFixed(2)} H⁺ per ATP; dashed line marks the old figure of 38</text>
    </svg>
  );
}

const yieldCache = new Map<number, ReturnType<typeof yieldRun>>();
const yieldr = (x: number) => {
  if (!yieldCache.has(x)) yieldCache.set(x, yieldRun(x));
  return yieldCache.get(x) as ReturnType<typeof yieldRun>;
};

export const AtpYieldStoichiometry = makePractical({
  id: 'atp-yield-proton-stoichiometry',
  recordTitle: 'What the ATP yield per glucose rests on',
  conditionLabel: 'protons consumed per ATP',
  conditions: [2.7, 3, 3.33, 4].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'total',
  predict: {
    question: 'With 112 protons pumped per glucose and four ATP from substrate-level phosphorylation, what happens to the calculated yield as the assumed protons-per-ATP ratio rises from 2.7 to 4?',
    options: [
      'It falls from about 45 to 32 ATP per glucose, so the familiar figure is a consequence of the assumed ratio rather than a measurement',
      'It is unchanged, because the yield per NADH is fixed at 3 ATP',
      'It rises, because more protons per ATP means more protons are used productively',
      'It falls slightly, from 38 to 36, which is why both figures are quoted',
    ],
    answer: 0,
    explain: 'The synthase makes 112/h ATP, so the yield is inversely proportional to the assumed ratio: 41.5 at 2.7, 28 at 4, plus four either way. The textbook figure of 38 embedded integer yields of 3 ATP per NADH and 2 per FADH2, which implies a ratio near 3.3 and charges nothing for importing phosphate or exchanging ATP for ADP across the membrane. Charging those costs brings the effective ratio to about 4 and the total to 30–32. Nobody has ever measured the ATP yield per glucose directly; what is measured is the proton current and the ATP flux.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser recomputes the yield from the stoichiometry: {YIELD.nadh} NADH at {YIELD.hPerNadh} H⁺ each and {YIELD.fadh2} FADH₂ at {YIELD.hPerFadh2} each give {PROTONS} protons per glucose, with {YIELD.substrateLevel} ATP from substrate-level phosphorylation. Changing the condition changes only how many protons the synthase spends per ATP.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish what the ATP yield per glucose depends on?', why: 'Working backwards from the textbook figure assumes exactly what is in question.', options: YIELD_WAY }),
    (ctx) => {
      const y = yieldr(ctx.cond);
      return {
        id: 'total',
        kind: 'tune',
        title: 'Record the total yield',
        instruction: `At ${y.hPerAtp.toFixed(2)} protons per ATP the synthase makes ${y.synthase.toFixed(3)} ATP, for a total of ${y.total.toFixed(3)} per glucose. Set the dial to that total.`,
        why: 'This is the number textbooks quote as a fact about glucose, and it is a quotient of two stoichiometries.',
        min: 20,
        max: 50,
        step: 0.001,
        start: 38,
        unit: 'ATP',
        control: 'total ATP per glucose',
        truth: y.total,
        tolerance: 0.02,
        art: () => <YieldArt y={y} />,
      };
    },
    (ctx) => {
      const y = yieldr(ctx.cond);
      return {
        id: 'capture',
        kind: 'read',
        title: 'Read off the implied capture fraction',
        instruction: 'At a cellular ATP cost of 50 kJ/mol and 2870 kJ/mol per glucose, what percentage of the glucose’s energy would that yield represent? (Two decimals.)',
        why: 'The capture fraction is the sanity check: a stoichiometry that implies an implausibly high capture is telling you the stoichiometry is wrong.',
        art: <div className="pk-formula">capture = n_ATP × 50 / 2870</div>,
        truth: y.capture,
        tolerance: 0.05,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const y = yieldr(ctx.cond);
    return {
      row: { hPerAtp: y.hPerAtp, synthase: y.synthase, total: y.total, perNadh: y.perNadh, capture: y.capture, yours: num(ctx, 'total', y.total) },
      headline: (
        <p style={{ margin: 0 }}>
          At {y.hPerAtp.toFixed(2)} H⁺ per ATP the yield is <strong>{y.total.toFixed(2)} ATP per glucose</strong>, which is {y.perNadh.toFixed(2)} ATP per NADH and a capture of {y.capture.toFixed(1)} % of glucose’s 2870 kJ/mol at 50 kJ/mol per ATP.
        </p>
      ),
    };
  },
  columns: [
    { key: 'hPerAtp', label: 'H⁺ per ATP', digits: 2 },
    { key: 'synthase', label: 'ATP from the synthase', digits: 3 },
    { key: 'total', label: 'total ATP per glucose', digits: 3 },
    { key: 'perNadh', label: 'implied ATP per NADH', digits: 3 },
    { key: 'capture', label: 'implied capture (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'total', {
      xDomain: [2.5, 4.2],
      yDomain: [25, 48],
      xLabel: 'protons consumed per ATP',
      yLabel: 'total ATP per glucose',
    }),
});

/* ================================================================== */
/* 3. Where control over a pathway's flux actually sits                */
/* ================================================================== */

export const PATH = {
  vm: [120, 90, 150],
  km: [2, 2, 2],
  kp: [5, 5, 5],
  keq: [8, 8, 8],
  sIn: 10,
  pOut: 0.05,
  delta: 1e-4,
};

/** Reversible Michaelis–Menten rate of step i at enzyme level e. */
const stepRate = (i: number, e: number, sin: number, sout: number) =>
  (e * PATH.vm[i] * (sin - sout / PATH.keq[i])) / (PATH.km[i] * (1 + sin / PATH.km[i] + sout / PATH.kp[i]));

const residual = (e: number[], x: number[]) => {
  const x1 = Math.abs(x[0]);
  const x2 = Math.abs(x[1]);
  const v1 = stepRate(0, e[0], PATH.sIn, x1);
  const v2 = stepRate(1, e[1], x1, x2);
  const v3 = stepRate(2, e[2], x2, PATH.pOut);
  return [v1 - v2, v2 - v3];
};

/** Steady state of the three-step pathway by Newton iteration with a finite-difference Jacobian. */
export function steadyState(e: number[]) {
  let x = [3, 1];
  for (let it = 0; it < 200; it += 1) {
    const f = residual(e, x);
    if (Math.max(Math.abs(f[0]), Math.abs(f[1])) < 1e-12) break;
    const h = 1e-7;
    const j = [
      [0, 0],
      [0, 0],
    ];
    for (let c = 0; c < 2; c += 1) {
      const xp = [...x];
      xp[c] += h;
      const fp = residual(e, xp);
      for (let rr = 0; rr < 2; rr += 1) j[rr][c] = (fp[rr] - f[rr]) / h;
    }
    const det = j[0][0] * j[1][1] - j[0][1] * j[1][0];
    const d0 = (-f[0] * j[1][1] + f[1] * j[0][1]) / det;
    const d1 = (-f[1] * j[0][0] + f[0] * j[1][0]) / det;
    x = [Math.abs(x[0] + d0), Math.abs(x[1] + d1)];
  }
  const x1 = Math.abs(x[0]);
  const x2 = Math.abs(x[1]);
  return { x1, x2, flux: stepRate(0, e[0], PATH.sIn, x1) };
}

/** Flux and the three flux control coefficients at a first-enzyme level of e1. */
export function pathRun(e1: number) {
  const e = [e1, 1, 1];
  const base = steadyState(e);
  const cs: number[] = [];
  for (let i = 0; i < 3; i += 1) {
    const up = [...e];
    up[i] = e[i] * (1 + PATH.delta);
    const dn = [...e];
    dn[i] = e[i] * (1 - PATH.delta);
    const ju = steadyState(up).flux;
    const jd = steadyState(dn).flux;
    cs.push((Math.log(ju) - Math.log(jd)) / (Math.log(1 + PATH.delta) - Math.log(1 - PATH.delta)));
  }
  return { e1, flux: base.flux, x1: base.x1, x2: base.x2, c1: cs[0], c2: cs[1], c3: cs[2], sum: cs[0] + cs[1] + cs[2] };
}

const PATH_WAY = [
  { text: 'Solve the pathway to steady state at each enzyme level and get each control coefficient by a central difference in the logarithm of the enzyme', score: 1, why: 'A flux control coefficient is a logarithmic derivative of the steady-state flux, so it has to be measured on the solved system.' },
  { text: 'Identify the step with the smallest Vmax and call it rate-limiting', score: 0, why: 'The smallest Vmax here is the second step, and its control coefficient runs from 0.03 to 0.90 depending on conditions.' },
  { text: 'Assume the first step holds all the control, since it is the entry point', score: 0, why: 'Its coefficient falls from 0.96 to 0.04 across these conditions, which is what the experiment measures.' },
];

function PathArt({ p }: { p: ReturnType<typeof pathRun> }) {
  const bar = (c: number, y: number, col: string, label: string) => (
    <>
      <rect x="20" y={y} width={Math.max(c * 250, 0.5).toFixed(1)} height="12" fill={col} />
      <text x="24" y={y + 9} fontSize="6.5" fill="#F2EBDD">{label} {c.toFixed(4)}</text>
    </>
  );
  return (
    <svg viewBox="0 0 300 76" width="100%" style={{ maxWidth: 440 }} aria-label="The three flux control coefficients at this enzyme level">
      {bar(p.c1, 10, WINE, 'step 1')}
      {bar(p.c2, 26, SAGE, 'step 2')}
      {bar(p.c3, 42, INK, 'step 3')}
      <text x="20" y="68" fontSize="7" fill={INK}>sum = {p.sum.toFixed(6)}; flux = {p.flux.toFixed(4)}</text>
    </svg>
  );
}

const pathCache = new Map<number, ReturnType<typeof pathRun>>();
const pathr = (x: number) => {
  if (!pathCache.has(x)) pathCache.set(x, pathRun(x));
  return pathCache.get(x) as ReturnType<typeof pathRun>;
};

export const PathwayFluxControl = makePractical({
  id: 'pathway-flux-control-scan',
  recordTitle: 'Where control over a pathway’s flux sits',
  conditionLabel: 'first enzyme level (relative)',
  conditions: [0.2, 0.5, 1, 4].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'c1',
  predict: {
    question: 'A three-step pathway is solved to steady state while the first enzyme is raised twentyfold. What happens to its flux control coefficient and to the sum of all three?',
    options: [
      'Its own coefficient falls from about 0.96 to 0.04 as control passes downstream, while the three always sum to one',
      'Its coefficient stays near one, since it is the entry step and therefore rate-limiting',
      'Its coefficient rises, because a larger enzyme has more influence on the flux',
      'The sum rises above one as the pathway is pushed harder',
    ],
    answer: 0,
    explain: 'The summation theorem is exact at steady state: scaling every enzyme by the same factor scales the flux by that factor, which forces the coefficients to sum to one whatever the individual kinetics. So control is shared and can only be redistributed, never created. It moves towards whichever step is least able to respond to more substrate, which is why raising the first enzyme hands control to the second and third: the first step’s product accumulates, the downstream enzymes approach saturation, and the flux stops responding to the first enzyme at all.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser solves a three-step reversible Michaelis–Menten pathway to steady state by Newton iteration, with the input clamped at {PATH.sIn} and the output at {PATH.pOut}, then gets each flux control coefficient from a central difference in the logarithm of the enzyme. Changing the condition changes the first enzyme’s level and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish where control over the flux sits?', why: 'Both shortcuts name a step in advance, which is the habit the measurement is meant to break.', options: PATH_WAY }),
    (ctx) => {
      const p = pathr(ctx.cond);
      return {
        id: 'c1',
        kind: 'tune',
        title: 'Record the first step’s control coefficient',
        instruction: `At a first-enzyme level of ${p.e1} the first step's flux control coefficient is ${p.c1.toFixed(4)}. Set the dial to that value.`,
        why: 'This is the quantity that decides whether raising this enzyme would raise the flux.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'flux control coefficient of step 1',
        truth: p.c1,
        tolerance: 0.004,
        art: () => <PathArt p={p} />,
      };
    },
    (ctx) => {
      const p = pathr(ctx.cond);
      return {
        id: 'flux',
        kind: 'read',
        title: 'Read off the steady-state flux',
        instruction: 'What is the steady-state flux through the pathway at this enzyme level? (Four decimals.)',
        why: 'Comparing the flux change with the enzyme change is what shows how little a twentyfold overexpression buys.',
        art: <div className="pk-formula">v_i = e_i V_i (s_in − s_out/K_eq) / (K_m (1 + s_in/K_m + s_out/K_p))</div>,
        truth: p.flux,
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const p = pathr(ctx.cond);
    return {
      row: { e1: p.e1, flux: p.flux, c1: p.c1, c2: p.c2, c3: p.c3, sum: p.sum, x1: p.x1, yours: num(ctx, 'c1', p.c1) },
      headline: (
        <p style={{ margin: 0 }}>
          At a first-enzyme level of {p.e1} the coefficients are <strong>{p.c1.toFixed(4)}</strong>, {p.c2.toFixed(4)} and {p.c3.toFixed(4)}, summing to {p.sum.toFixed(6)}, with a flux of {p.flux.toFixed(4)} and the first intermediate at {p.x1.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'e1', label: 'first enzyme level', digits: 2 },
    { key: 'flux', label: 'steady-state flux', digits: 4 },
    { key: 'c1', label: 'C of step 1', digits: 4 },
    { key: 'c2', label: 'C of step 2', digits: 4 },
    { key: 'c3', label: 'C of step 3', digits: 4 },
    { key: 'sum', label: 'sum of coefficients', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'c1', {
      xDomain: [0, 4.2],
      yDomain: [0, 1],
      xLabel: 'first enzyme level (relative)',
      yLabel: 'flux control coefficient of step 1',
    }),
});
