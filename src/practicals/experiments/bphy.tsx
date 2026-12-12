/**
 * Biophysics practicals. Each one runs the real computation in the
 * browser: the exact Gouy–Chapman double-layer profile compared point by
 * point with its Debye–Hückel linearisation over six Debye lengths, to
 * show where linearising stops being a convenience; worm-like-chain
 * force–extension data fitted with the freely-jointed-chain model by
 * golden-section search, to measure the persistence length that the
 * wrong model reports; and a two-state motor's velocity, randomness and
 * backward-stepping fraction under load, to show that three quarters of
 * the stall force costs almost no speed and the last quarter costs all
 * of it.
 *
 * Every number uses one thermal energy, kB·T at 298.15 K, expressed as
 * 4.116404993500001 pN·nm and as 25.69257912108585 mV for kT/e.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

const KB = 1.380649e-23;
const QE = 1.602176634e-19;
const T25 = 298.15;
/** Thermal energy at 298.15 K in pN·nm. */
export const KT_PN = KB * T25 * 1e21;
/** Thermal voltage at 298.15 K in millivolts. */
export const KT_MV = ((KB * T25) / QE) * 1000;

/* ================================================================== */
/* 1. Where the Debye–Hückel linearisation stops being honest          */
/* ================================================================== */

export const GC = { points: 601, span: 6.0 };

/** Exact Gouy–Chapman potential in mV at a scaled distance kx from a surface at p0 mV. */
export const gcExact = (p0: number, kx: number) => {
  const g = Math.tanh(p0 / (4 * KT_MV));
  return 2 * KT_MV * Math.log((1 + g * Math.exp(-kx)) / (1 - g * Math.exp(-kx)));
};
/** Debye–Hückel linearised potential in mV at a scaled distance kx. */
export const gcLinear = (p0: number, kx: number) => p0 * Math.exp(-kx);

/**
 * Compares the exact planar double-layer profile with its linearisation
 * over six Debye lengths, reporting the largest relative error and the
 * factor by which the Grahame relation's surface charge exceeds the
 * linear estimate.
 */
export function gcRun(p0: number) {
  let maxrel = 0;
  for (let k = 0; k < GC.points; k += 1) {
    const kx = (GC.span * k) / (GC.points - 1);
    const e = gcExact(p0, kx);
    const l = gcLinear(p0, kx);
    const rel = Math.abs(l - e) / Math.max(Math.abs(e), 1e-9);
    if (rel > maxrel) maxrel = rel;
  }
  const u = p0 / (2 * KT_MV);
  return {
    p0,
    maxrel: 100 * maxrel,
    sigma: Math.sinh(u) / u,
    exact1: gcExact(p0, 1.0),
    linear1: gcLinear(p0, 1.0),
    scaled: p0 / KT_MV,
  };
}

const GC_WAY = [
  { text: 'Evaluate both expressions on a fine grid over six Debye lengths and report the largest relative difference', score: 1, why: 'The failure of a linearisation is a worst-case statement, so the whole profile has to be scanned rather than one convenient point.' },
  { text: 'Compare the two potentials at the surface only', score: 0, why: 'At the surface the two agree by construction, since the linearisation is anchored to the surface potential.' },
  { text: 'Compare the far-field decay lengths', score: 0, why: 'Both decay exponentially with the Debye length far from the surface, so the far field cannot distinguish them.' },
];

function GcArt({ g }: { g: ReturnType<typeof gcRun> }) {
  const px = (kx: number) => 20 + (kx / GC.span) * 265;
  const py = (v: number) => 62 - (v / Math.max(g.p0, 1)) * 48;
  const path = (f: (kx: number) => number) => {
    let d = '';
    for (let k = 0; k <= 60; k += 1) {
      const kx = (GC.span * k) / 60;
      d += `${k === 0 ? 'M' : 'L'}${px(kx).toFixed(1)},${py(f(kx)).toFixed(1)} `;
    }
    return d.trim();
  };
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Exact and linearised double-layer potential profiles">
      <line x1="20" y1="62" x2="285" y2="62" stroke={INK} strokeWidth="0.6" />
      <path d={path((kx) => gcLinear(g.p0, kx))} fill="none" stroke={WINE} strokeWidth="1.1" />
      <path d={path((kx) => gcExact(g.p0, kx))} fill="none" stroke={SAGE} strokeWidth="1.1" />
      <text x="150" y="20" fontSize="7" fill={WINE}>linearised</text>
      <text x="150" y="30" fontSize="7" fill={SAGE}>exact</text>
      <text x="20" y="74" fontSize="7" fill={INK}>surface {g.p0.toFixed(0)} mV = {g.scaled.toFixed(2)} thermal voltages; worst error {g.maxrel.toFixed(2)} %</text>
    </svg>
  );
}

const gcCache = new Map<number, ReturnType<typeof gcRun>>();
const gcr = (x: number) => {
  if (!gcCache.has(x)) gcCache.set(x, gcRun(x));
  return gcCache.get(x) as ReturnType<typeof gcRun>;
};

export const DoubleLayerLinearisation = makePractical({
  id: 'gouy-chapman-linearisation',
  recordTitle: 'Where linearising Poisson–Boltzmann stops being honest',
  conditionLabel: 'surface potential (mV)',
  conditions: [10, 25, 50, 100].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'maxrel',
  predict: {
    question: 'The Debye–Hückel exponential is compared with the exact Gouy–Chapman profile over six Debye lengths. As the surface potential rises from 10 mV to 100 mV, what happens to the largest relative error of the linearisation?',
    options: [
      'It rises from well under one per cent to about thirty per cent, and the linearisation always overestimates the potential',
      'It stays small, because the two expressions agree whenever the decay is exponential',
      'It rises but stays under five per cent, since the linearisation is accurate up to several thermal voltages',
      'It rises and then falls, because the nonlinear profile crosses the linear one',
    ],
    answer: 0,
    explain: 'The linearisation replaces sinh(eψ/kT) by its argument, which is accurate only while eψ/kT is small. At 100 mV the surface potential is 3.9 thermal voltages, so the true ion cloud is far denser near the surface than the linear response allows and screens harder. The error is therefore one-sided — the linearised potential is too high at every distance — and it cannot be averaged away.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser evaluates both the exact Gouy–Chapman solution and its Debye–Hückel linearisation at {GC.points} points over {GC.span.toFixed(0)} Debye lengths, with the thermal voltage kT/e taken as {KT_MV.toFixed(3)} mV at 298.15 K. Changing the condition changes the surface potential and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish where the linearisation fails?', why: 'The two expressions agree at the surface and in the far field, so neither of those places can test the approximation.', options: GC_WAY }),
    (ctx) => {
      const g = gcr(ctx.cond);
      return {
        id: 'maxrel',
        kind: 'tune',
        title: 'Record the worst relative error',
        instruction: `At a surface potential of ${g.p0} mV, the largest relative error of the linearisation over the profile is ${g.maxrel.toFixed(4)} %. Set the dial to that value.`,
        why: 'This is the number that decides whether a linearised double layer may be used for anything quantitative.',
        min: 0,
        max: 40,
        step: 0.0001,
        start: 12,
        unit: '%',
        control: 'largest relative error',
        truth: g.maxrel,
        tolerance: 0.01,
        art: () => <GcArt g={g} />,
      };
    },
    (ctx) => {
      const g = gcr(ctx.cond);
      return {
        id: 'sigma',
        kind: 'read',
        title: 'Read off the surface charge ratio',
        instruction: 'By what factor does the Grahame relation’s surface charge density exceed the linear estimate at this surface potential? (Four decimals.)',
        why: 'The charge needed for a given potential grows as a hyperbolic sine, so inferring a surface charge from a measured potential by the linear relation is wrong by this factor.',
        art: <div className="pk-formula">σ ∝ sinh(eψ₀/2kT) against the linear eψ₀/2kT</div>,
        truth: g.sigma,
        tolerance: 0.002,
        unit: '×',
      };
    },
  ],
  outcome: (ctx) => {
    const g = gcr(ctx.cond);
    return {
      row: { p0: g.p0, scaled: g.scaled, maxrel: g.maxrel, sigma: g.sigma, exact1: g.exact1, linear1: g.linear1, yours: num(ctx, 'maxrel', g.maxrel) },
      headline: (
        <p style={{ margin: 0 }}>
          A {g.p0} mV surface is {g.scaled.toFixed(2)} thermal voltages, and the linearisation is wrong by at worst <strong>{g.maxrel.toFixed(2)} %</strong>. One Debye length out the exact potential is {g.exact1.toFixed(3)} mV against the linearised {g.linear1.toFixed(3)} mV, and the surface charge required exceeds the linear estimate by a factor of {g.sigma.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'p0', label: 'surface potential (mV)', digits: 0 },
    { key: 'scaled', label: 'in thermal voltages', digits: 2 },
    { key: 'maxrel', label: 'worst relative error (%)', digits: 4 },
    { key: 'sigma', label: 'surface charge ratio', digits: 4 },
    { key: 'exact1', label: 'exact at one Debye length (mV)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'maxrel', {
      xDomain: [0, 100],
      yDomain: [0, 32],
      xLabel: 'surface potential (mV)',
      yLabel: 'worst relative error (%)',
    }),
});

/* ================================================================== */
/* 2. What the wrong chain model does to a persistence length          */
/* ================================================================== */

export const CHAIN = { lp: 50, contour: 1000, points: 12, low: 0.2, lo: 5.0, hi: 500.0, iters: 200 };

/** Marko–Siggia worm-like chain force in pN at extension z nm, for persistence length lp. */
export const wlcForce = (z: number, lp = CHAIN.lp) => {
  const x = z / CHAIN.contour;
  return (KT_PN / lp) * (0.25 / Math.pow(1 - x, 2) - 0.25 + x);
};
/** Freely-jointed chain extension in nm at force f pN for a Kuhn length b nm. */
export const fjcExtension = (f: number, b: number) => {
  const u = (f * b) / KT_PN;
  return CHAIN.contour * (1 / Math.tanh(u) - 1 / u);
};

const PHI = (Math.sqrt(5) - 1) / 2;
/** Golden-section minimisation with a fixed iteration count, so the result is portable. */
export const goldenMin = (f: (x: number) => number, lo: number, hi: number, iters = CHAIN.iters) => {
  let a = lo;
  let b = hi;
  let c = b - PHI * (b - a);
  let d = a + PHI * (b - a);
  for (let i = 0; i < iters; i += 1) {
    if (f(c) < f(d)) b = d;
    else a = c;
    c = b - PHI * (b - a);
    d = a + PHI * (b - a);
  }
  return 0.5 * (a + b);
};

/**
 * Generates worm-like-chain force–extension data up to a relative
 * extension of xmax, fits it with the freely-jointed-chain model, and
 * reports the Kuhn length, the implied persistence length and its bias.
 */
export function chainRun(xmaxPercent: number) {
  const xmax = xmaxPercent / 100;
  const zs: number[] = [];
  for (let k = 0; k < CHAIN.points; k += 1) {
    zs.push(CHAIN.low * CHAIN.contour + ((xmax * CHAIN.contour - CHAIN.low * CHAIN.contour) * k) / (CHAIN.points - 1));
  }
  const fs = zs.map((z) => wlcForce(z));
  const sse = (b: number) => {
    let s = 0;
    for (let i = 0; i < zs.length; i += 1) {
      const e = fjcExtension(fs[i], b) - zs[i];
      s += e * e;
    }
    return s;
  };
  const b = goldenMin(sse, CHAIN.lo, CHAIN.hi);
  return {
    xmax: xmaxPercent,
    fmax: fs[fs.length - 1],
    kuhn: b,
    lp: b / 2,
    bias: (100 * (b / 2 - CHAIN.lp)) / CHAIN.lp,
  };
}

const CHAIN_WAY = [
  { text: 'Generate noiseless worm-like-chain data, fit it with the freely-jointed chain, and report the bias in the recovered persistence length', score: 1, why: 'With no noise, every difference between the fitted and true parameter is the model error and nothing else.' },
  { text: 'Add realistic noise to the data before fitting, so the test is more lifelike', score: 0, why: 'Noise only widens the confidence interval; the systematic bias of the wrong model is what is being measured, and noise obscures it.' },
  { text: 'Fit both models and compare their residual sums of squares', score: 0, why: 'A badly biased fit can still have small residuals over a restricted range, which is exactly why this comparison misleads.' },
];

function ChainArt({ c }: { c: ReturnType<typeof chainRun> }) {
  const w = Math.min(Math.abs(c.bias), 40);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Bias in the persistence length recovered by the freely-jointed-chain fit">
      <line x1="150" y1="14" x2="150" y2="58" stroke={INK} strokeWidth="0.6" />
      <rect x={(150 - (w / 40) * 128).toFixed(1)} y="26" width={((w / 40) * 128).toFixed(1)} height="16" fill={WINE} />
      <text x="20" y="22" fontSize="7" fill={INK}>true Lp {CHAIN.lp} nm</text>
      <text x="155" y="38" fontSize="7" fill={INK}>fitted Lp {c.lp.toFixed(3)} nm</text>
      <text x="20" y="54" fontSize="7" fill="#F2EBDD">{c.bias.toFixed(2)} %</text>
      <text x="20" y="72" fontSize="7" fill={INK}>data to {c.xmax.toFixed(0)} % of contour, top force {c.fmax.toFixed(3)} pN</text>
    </svg>
  );
}

const chainCache = new Map<number, ReturnType<typeof chainRun>>();
const chainr = (x: number) => {
  if (!chainCache.has(x)) chainCache.set(x, chainRun(x));
  return chainCache.get(x) as ReturnType<typeof chainRun>;
};

export const ChainModelBias = makePractical({
  id: 'wlc-fjc-persistence-bias',
  recordTitle: 'The persistence length the wrong chain model reports',
  conditionLabel: 'highest extension fitted (% of contour)',
  conditions: [50, 70, 85, 95].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'bias',
  predict: {
    question: 'Noiseless worm-like-chain data of true persistence length 50 nm are fitted with the freely-jointed-chain model. As the fitted range is extended from 50 % to 95 % of the contour length, what happens to the recovered persistence length?',
    options: [
      'It is biased low throughout, by about a fifth at the narrow range and about a third at the wide one, and the bias saturates rather than improving',
      'It converges to the true 50 nm as more high-force data are included',
      'It is biased high, because the freely-jointed chain is stiffer than the worm-like chain',
      'It is unbiased, since both models describe the same entropic elasticity',
    ],
    answer: 0,
    explain: 'The two models differ in how the force diverges near full extension: as the inverse square of the remaining extension for the worm-like chain and only as the inverse first power for the freely-jointed chain. The Langevin model cannot produce the steep rise, so the fit compensates by making the chain stiffer at low extension than it should be, which comes out as a Kuhn length — and hence a persistence length — that is too small. Adding more high-force data makes the mismatch worse, not better, so the bias saturates near a third.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser generates {CHAIN.points} noiseless force–extension points from the Marko–Siggia formula with a persistence length of {CHAIN.lp} nm and a contour length of {CHAIN.contour} nm, then fits them with the freely-jointed chain by golden-section search over {CHAIN.iters} iterations. Changing the condition changes the top of the fitted extension range and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure what the wrong chain model costs?', why: 'A systematic bias is only visible once the noise that hides it has been removed.', options: CHAIN_WAY }),
    (ctx) => {
      const c = chainr(ctx.cond);
      return {
        id: 'lp',
        kind: 'tune',
        title: 'Record the fitted persistence length',
        instruction: `Fitting up to ${c.xmax} % of the contour length, the freely-jointed chain reports a persistence length of ${c.lp.toFixed(4)} nm against a true ${CHAIN.lp} nm. Set the dial to the fitted value.`,
        why: 'This is the number that would be published, and it is wrong by the model rather than by the data.',
        min: 25,
        max: 55,
        step: 0.0001,
        start: 48,
        unit: 'nm',
        control: 'fitted persistence length',
        truth: c.lp,
        tolerance: 0.01,
        art: () => <ChainArt c={c} />,
      };
    },
    (ctx) => {
      const c = chainr(ctx.cond);
      return {
        id: 'fmax',
        kind: 'read',
        title: 'Read off the top force',
        instruction: 'What is the worm-like-chain force at the highest extension in this fitted range, in piconewtons? (Four decimals.)',
        why: 'The top force says which experimental regime the fit is in: a tenth of a piconewton at 50 % extension and over eight piconewtons at 95 %.',
        art: <div className="pk-formula">F = (kT/Lp)[1/4(1−x/L)² − 1/4 + x/L]</div>,
        truth: c.fmax,
        tolerance: 0.002,
        unit: 'pN',
      };
    },
  ],
  outcome: (ctx) => {
    const c = chainr(ctx.cond);
    return {
      row: { xmax: c.xmax, fmax: c.fmax, kuhn: c.kuhn, lp: c.lp, bias: c.bias, yours: num(ctx, 'lp', c.lp) },
      headline: (
        <p style={{ margin: 0 }}>
          Fitting worm-like-chain data up to {c.xmax} % of the contour length with a freely-jointed chain returns a Kuhn length of {c.kuhn.toFixed(3)} nm, so a persistence length of {c.lp.toFixed(3)} nm against the true {CHAIN.lp} nm — a bias of <strong>{c.bias.toFixed(2)} %</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'xmax', label: 'highest extension (% of contour)', digits: 0 },
    { key: 'fmax', label: 'top force (pN)', digits: 4 },
    { key: 'kuhn', label: 'fitted Kuhn length (nm)', digits: 3 },
    { key: 'lp', label: 'implied persistence length (nm)', digits: 3 },
    { key: 'bias', label: 'bias (%)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'bias', {
      xDomain: [40, 100],
      yDomain: [-35, 0],
      xLabel: 'highest extension fitted (% of contour)',
      yLabel: 'bias in persistence length (%)',
    }),
});

/* ================================================================== */
/* 3. A motor that barely notices a load until it stops                */
/* ================================================================== */

export const MOTOR = { step: 8.0, forward: 100.0, backward: 1.0 };

/** Stall force in pN of the two-state stepper. */
export const STALL = (KT_PN / MOTOR.step) * Math.log(MOTOR.forward / MOTOR.backward);

/**
 * Velocity, randomness parameter and backward-step fraction of a
 * two-state stepper whose backward rate carries the whole load
 * dependence.
 */
export function motorRun(f: number) {
  const km = MOTOR.backward * Math.exp((f * MOTOR.step) / KT_PN);
  const v = MOTOR.step * (MOTOR.forward - km);
  return {
    load: f,
    km,
    v,
    rand: (MOTOR.forward + km) / (MOTOR.forward - km),
    back: (100 * km) / (MOTOR.forward + km),
    fraction: (100 * f) / STALL,
  };
}

const MOTOR_WAY = [
  { text: 'Compute the velocity, the randomness parameter and the backward-step fraction at each load from the same two rate constants', score: 1, why: 'All three follow from k₊ and k₋, so computing them together is what exposes that the velocity loss and the erratic stepping have one cause.' },
  { text: 'Measure the velocity alone and infer the rest', score: 0, why: 'Velocity near stall is a small difference between two large rates, so it cannot distinguish a slow motor from a motor stepping both ways.' },
  { text: 'Assume the load acts equally on the forward and backward rates', score: 0, why: 'That is a different model with a different stall force, and distinguishing the two is precisely what a force clamp is built for.' },
];

function MotorArt({ m }: { m: ReturnType<typeof motorRun> }) {
  const bar = (v: number, max: number) => (v / max) * 230;
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 440 }} aria-label="Velocity and backward-step fraction under load">
      <line x1="50" y1="62" x2="285" y2="62" stroke={INK} strokeWidth="0.6" />
      <rect x="50" y="16" width={Math.max(bar(m.v, 800), 0).toFixed(1)} height="14" fill={SAGE} />
      <rect x="50" y="36" width={bar(m.back, 50).toFixed(1)} height="14" fill={WINE} />
      <text x="4" y="26" fontSize="7" fill={INK}>velocity</text>
      <text x="4" y="46" fontSize="7" fill={INK}>backward</text>
      <text x="54" y="26" fontSize="7" fill="#292723">{m.v.toFixed(1)} nm/s</text>
      <text x="54" y="46" fontSize="7" fill="#F2EBDD">{m.back.toFixed(2)} %</text>
      <text x="50" y="74" fontSize="7" fill={INK}>load {m.load.toFixed(1)} pN = {m.fraction.toFixed(1)} % of the {STALL.toFixed(3)} pN stall force</text>
    </svg>
  );
}

const motorCache = new Map<number, ReturnType<typeof motorRun>>();
const motorr = (x: number) => {
  if (!motorCache.has(x)) motorCache.set(x, motorRun(x));
  return motorCache.get(x) as ReturnType<typeof motorRun>;
};

export const MotorLoadVelocity = motorPractical();

function motorPractical() {
  return makePractical({
    id: 'motor-load-velocity',
    recordTitle: 'Three quarters of the stall force for six per cent of the speed',
    conditionLabel: 'load (pN)',
    conditions: [0, 1, 2, 2.3].map((x) => ({ value: x, label: `${x}` })),
    summaryKey: 'v',
    predict: {
      question: 'A two-state stepper has a forward rate of 100 s⁻¹, an unloaded backward rate of 1 s⁻¹ and an 8 nm step, giving a stall force of about 2.37 pN. As the load rises from 0 to 2.3 pN, how does the velocity fall?',
      options: [
        'Barely at all up to 1 pN, then steeply: 6 % lost at 1 pN, nearly half at 2 pN and almost all at 2.3 pN',
        'Linearly with load, reaching zero at the stall force',
        'Steeply at first and then levelling off as the motor approaches stall',
        'Not at all until the stall force is reached, at which point it drops to zero',
      ],
      answer: 0,
      explain: 'The load enters only through an exponential factor on the backward rate, and that factor is near one until the work per step, Fd, becomes comparable to kBT. At 1 pN the work is 1.94 kBT and the backward rate has risen from 1 to 7 s⁻¹ against a forward rate of 100, which costs 6 % of the speed. At 2 pN the work is 3.89 kBT, the backward rate is 48.8 s⁻¹, and half the speed is gone. The same exponential drives the randomness parameter from 1.02 to nearly 15 over the same range.',
    },
    intro: (
      <p style={{ margin: 0 }}>
        Your browser evaluates the two-state stepping model with a forward rate of {MOTOR.forward} s⁻¹, an unloaded backward rate of {MOTOR.backward} s⁻¹ and a {MOTOR.step} nm step, taking kT as {KT_PN.toFixed(4)} pN·nm at 298.15 K, which puts the stall force at {STALL.toFixed(4)} pN. Changing the condition changes the load and nothing else.
      </p>
    ),
    steps: [
      () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you characterise what the load does to this motor?', why: 'Velocity near stall is a small difference between two large numbers, so it needs the rates behind it.', options: MOTOR_WAY }),
      (ctx) => {
        const m = motorr(ctx.cond);
        return {
          id: 'v',
          kind: 'tune',
          title: 'Record the velocity',
          instruction: `Under a load of ${m.load} pN the model gives a velocity of ${m.v.toFixed(4)} nm/s. Set the dial to that value.`,
          why: 'The load–velocity curve is the single most informative measurement on a molecular motor.',
          min: 0,
          max: 800,
          step: 0.001,
          start: 600,
          unit: 'nm/s',
          control: 'velocity',
          truth: m.v,
          tolerance: 0.2,
          art: () => <MotorArt m={m} />,
        };
      },
      (ctx) => {
        const m = motorr(ctx.cond);
        return {
          id: 'rand',
          kind: 'read',
          title: 'Read off the randomness parameter',
          instruction: 'What is the randomness parameter (k₊ + k₋)/(k₊ − k₋) at this load? (Four decimals.)',
          why: 'A randomness parameter above one says the motor is stepping backward as well as forward, which is why stepping becomes erratic before it stops.',
          art: <div className="pk-formula">r = (k₊ + k₋)/(k₊ − k₋), with k₋ = k₋⁰·exp(Fd/kT)</div>,
          truth: m.rand,
          tolerance: 0.01,
          unit: '',
        };
      },
    ],
    outcome: (ctx) => {
      const m = motorr(ctx.cond);
      return {
        row: { load: m.load, fraction: m.fraction, v: m.v, km: m.km, rand: m.rand, back: m.back, yours: num(ctx, 'v', m.v) },
        headline: (
          <p style={{ margin: 0 }}>
            At {m.load} pN, which is {m.fraction.toFixed(1)} % of the stall force, the backward rate has risen to {m.km.toFixed(3)} s⁻¹, the velocity is <strong>{m.v.toFixed(2)} nm/s</strong>, {m.back.toFixed(2)} % of steps are backward and the randomness parameter is {m.rand.toFixed(3)}.
          </p>
        ),
      };
    },
    columns: [
      { key: 'load', label: 'load (pN)', digits: 2 },
      { key: 'fraction', label: 'per cent of stall force', digits: 1 },
      { key: 'v', label: 'velocity (nm/s)', digits: 3 },
      { key: 'km', label: 'backward rate (1/s)', digits: 3 },
      { key: 'rand', label: 'randomness parameter', digits: 4 },
    ],
    chart: (runs) =>
      condChart(runs, 'v', {
        xDomain: [0, 2.4],
        yDomain: [0, 800],
        xLabel: 'load (pN)',
        yLabel: 'velocity (nm/s)',
      }),
  });
}
