/**
 * Thermodynamics practicals. Each one runs the real computation in the
 * browser: a body heated through a ladder of reservoirs with the entropy
 * generated summed step by step; a Carnot cycle of an ideal gas integrated
 * numerically stroke by stroke; and a least-squares fit of ln P against 1/T
 * to vapour-pressure readings with seeded measurement noise. Randomness comes
 * from a seeded Park–Miller generator, so every run of a condition gives the
 * same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

const R = 8.314;

/* ================================================================== */
/* 1. Heating through a ladder of reservoirs                            */
/* ================================================================== */

export const LADDER_C = 1000;
export const LADDER_T0 = 300;
export const LADDER_T1 = 400;

/** Entropy generated (J/K) heating a body of heat capacity 1000 J/K from 300 K to 400 K through N equally spaced reservoirs. */
export function ladder(N: number) {
  const dT = (LADDER_T1 - LADDER_T0) / N;
  let body = 0;
  let reservoirs = 0;
  for (let k = 1; k <= N; k++) {
    const lo = LADDER_T0 + (k - 1) * dT;
    const hi = LADDER_T0 + k * dT;
    body += LADDER_C * Math.log(hi / lo);
    reservoirs -= (LADDER_C * dT) / hi;
  }
  const gen = body + reservoirs;
  return { body, reservoirs, gen, scaled: gen * N };
}

const LADDER_WAY = [
  { text: 'Add the body’s entropy gain C ln(T_k/T_(k−1)) and each reservoir’s loss CΔT/T_k over every step', score: 1, why: 'Entropy generated is the total change of body plus reservoirs.' },
  { text: 'Use only the body’s entropy change', score: 0.2, why: 'That is the same for every N; the reservoirs carry the difference.' },
];

function LadderArt({ n }: { n: number }) {
  const w = 260 / n;
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="A row of reservoirs at rising temperatures">
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={20 + k * w} y={50 - (30 * (k + 1)) / n} width={Math.max(1, w - 2)} height={(30 * (k + 1)) / n} fill={k % 2 ? SAGE : WINE} opacity="0.7" />
      ))}
      <line x1="20" y1="50" x2="280" y2="50" stroke={INK} strokeWidth="0.6" />
    </svg>
  );
}

export const ReservoirLadder = makePractical({
  id: 'reservoir-ladder',
  recordTitle: 'Heating through a ladder of reservoirs',
  conditionLabel: 'number of reservoirs N',
  conditions: [1, 2, 5, 20].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'gen',
  predict: {
    question: 'A body is heated from 300 K to 400 K by touching one reservoir at 400 K. If you use 20 reservoirs at rising temperatures instead, what happens to the entropy generated?',
    options: ['It stays the same', 'It falls to roughly a twentieth', 'It rises twentyfold'],
    answer: 1,
    explain: 'Each step crosses a temperature gap twenty times smaller, so the total generation falls roughly as 1/N: heating approaches reversibility.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser heats a body of heat capacity {LADDER_C} J/K from {LADDER_T0} K to {LADDER_T1} K by touching N reservoirs in turn, each 100/N kelvin hotter than the last, and adds up the entropy gained by the body and lost by each reservoir.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the entropy generated?', why: 'The second law is about the total entropy of everything involved.', options: LADDER_WAY }),
    (ctx) => {
      const l = ladder(ctx.cond);
      return {
        id: 'gen',
        kind: 'tune',
        title: 'Read the entropy generated',
        instruction: `The body gains ${l.body.toFixed(3)} J/K and the reservoirs lose ${(-l.reservoirs).toFixed(3)} J/K. Set the dial to the total generated, ${l.gen.toFixed(3)} J/K.`,
        why: 'S_gen is always positive and shrinks as the steps get smaller.',
        min: 0,
        max: 50,
        step: 0.001,
        start: 25,
        unit: 'J/K',
        control: 'Entropy generated',
        truth: l.gen,
        tolerance: 0.01,
        art: () => <LadderArt n={ctx.cond} />,
      };
    },
    (ctx) => {
      const l = ladder(ctx.cond);
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale by N',
        instruction: `Multiply the entropy generated, ${l.gen.toFixed(4)} J/K, by N = ${ctx.cond} (two decimals).`,
        why: 'If N × S_gen settles to a constant, the generation falls as 1/N.',
        art: <div className="pk-formula">{l.gen.toFixed(4)} × {ctx.cond} = ?</div>,
        truth: l.scaled,
        tolerance: 0.02,
        unit: 'J/K',
      };
    },
  ],
  outcome: (ctx) => {
    const l = ladder(ctx.cond);
    return {
      row: { gen: l.gen, body: l.body, scaled: l.scaled, yours: num(ctx, 'gen', l.gen) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} reservoir{ctx.cond === 1 ? '' : 's'} the heating generates <strong>{l.gen.toFixed(3)}</strong> J/K, while the body’s own gain stays {l.body.toFixed(3)} J/K.
        </p>
      ),
    };
  },
  columns: [
    { key: 'gen', label: 'S_gen (J/K)', digits: 3 },
    { key: 'body', label: 'body ΔS (J/K)', digits: 3 },
    { key: 'scaled', label: 'N × S_gen', digits: 2 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'gen', {
      xDomain: [0, 21],
      yDomain: [0, 50],
      xLabel: 'number of reservoirs N (dashed: 41.67/N)',
      yLabel: 'entropy generated (J/K)',
      curve: Array.from({ length: 40 }, (_, i) => {
        const n = 0.9 + i * 0.5;
        return [n, 41.667 / n] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Integrating a Carnot cycle                                        */
/* ================================================================== */

export const CYCLE_TC = 300;
export const CYCLE_VA = 0.01;
export const CYCLE_VB = 0.02;
export const CYCLE_STEPS = 2000;
const GAMMA = 5 / 3;

/** Trapezoid integral of P dV for one mole along P(V) from V1 to V2. */
function work(P: (V: number) => number, V1: number, V2: number, n = CYCLE_STEPS) {
  const h = (V2 - V1) / n;
  let s = 0.5 * (P(V1) + P(V2));
  for (let i = 1; i < n; i++) s += P(V1 + i * h);
  return s * h;
}

/** A monatomic Carnot cycle (1 mol) between T_h and 300 K, integrated numerically stroke by stroke. */
export function carnotCycle(Th: number) {
  const Va = CYCLE_VA;
  const Vb = CYCLE_VB;
  const k = 1 / (GAMMA - 1);
  const Vc = Vb * (Th / CYCLE_TC) ** k;
  const Vd = Va * (Th / CYCLE_TC) ** k;
  const iso = (T: number) => (V: number) => (R * T) / V;
  const adi = (T0: number, V0: number) => (V: number) => (R * T0 * V0 ** (GAMMA - 1)) / V ** GAMMA;
  const w1 = work(iso(Th), Va, Vb);
  const w2 = work(adi(Th, Vb), Vb, Vc);
  const w3 = work(iso(CYCLE_TC), Vc, Vd);
  const w4 = work(adi(CYCLE_TC, Vd), Vd, Va);
  const W = w1 + w2 + w3 + w4;
  const Qh = w1;
  return { W, Qh, Qc: -w3, e: W / Qh, carnot: 1 - CYCLE_TC / Th, Vc, Vd };
}

const CYCLE_WAY = [
  { text: 'Integrate P dV numerically along all four strokes, then divide the net work by the heat taken in on the hot isotherm', score: 1, why: 'On an isotherm ΔU = 0, so the heat in equals the work done there.' },
  { text: 'Divide the hot isotherm’s work by the cold one’s', score: 0.2, why: 'That ratio is T_h/T_c, not the efficiency.' },
];

function CycleArt({ c, Th }: { c: ReturnType<typeof carnotCycle>; Th: number }) {
  const xs = (V: number) => 20 + (260 * (V - 0.005)) / (Math.max(c.Vc, 0.06) - 0.005);
  const ys = (P: number) => 90 - (80 * P) / ((R * Th) / CYCLE_VA);
  const path = (P: (V: number) => number, V1: number, V2: number) =>
    Array.from({ length: 21 }, (_, i) => {
      const V = V1 + ((V2 - V1) * i) / 20;
      return `${xs(V).toFixed(1)},${ys(P(V)).toFixed(1)}`;
    }).join(' ');
  const g = 5 / 3;
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 400 }} aria-label="Carnot cycle on a pressure–volume diagram">
      <polyline fill="none" stroke={WINE} strokeWidth="1.4" points={path((V) => (R * Th) / V, CYCLE_VA, CYCLE_VB)} />
      <polyline fill="none" stroke={INK} strokeWidth="1" points={path((V) => (R * Th * CYCLE_VB ** (g - 1)) / V ** g, CYCLE_VB, c.Vc)} />
      <polyline fill="none" stroke={SAGE} strokeWidth="1.4" points={path((V) => (R * CYCLE_TC) / V, c.Vd, c.Vc)} />
      <polyline fill="none" stroke={INK} strokeWidth="1" points={path((V) => (R * Th * CYCLE_VA ** (g - 1)) / V ** g, CYCLE_VA, c.Vd)} />
    </svg>
  );
}

export const CarnotIntegration = makePractical({
  id: 'carnot-integration',
  recordTitle: 'Integrating a Carnot cycle',
  conditionLabel: 'hot reservoir T_h',
  conditions: [400, 500, 600, 800].map((t) => ({ value: t, label: `${t} K` })),
  summaryKey: 'e',
  predict: {
    question: 'One mole of monatomic gas runs a Carnot cycle between 600 K and 300 K. What efficiency will the numerical integration give?',
    options: ['About 0.33', 'About 0.5', 'About 0.67'],
    answer: 1,
    explain: 'The integration only confirms Carnot: e = 1 − T_c/T_h = 0.5, whatever the gas.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser takes one mole of monatomic ideal gas round a Carnot cycle, expanding isothermally at T_h from {CYCLE_VA} to {CYCLE_VB} m³, then adiabatically to {CYCLE_TC} K and back, and integrates P dV along each stroke with the trapezoid rule ({CYCLE_STEPS} steps per stroke).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the engine’s efficiency?', why: 'Efficiency is net work over heat in.', options: CYCLE_WAY }),
    (ctx) => {
      const c = carnotCycle(ctx.cond);
      return {
        id: 'e',
        kind: 'tune',
        title: 'Read the efficiency',
        instruction: `The net work is ${c.W.toFixed(2)} J and the heat in is ${c.Qh.toFixed(2)} J, an efficiency of ${c.e.toFixed(4)}. Set the dial to it.`,
        why: 'It should match 1 − T_c/T_h to the integration error.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.2,
        unit: '',
        control: 'Efficiency',
        truth: c.e,
        tolerance: 0.0005,
        art: () => <CycleArt c={c} Th={ctx.cond} />,
      };
    },
    (ctx) => {
      const c = carnotCycle(ctx.cond);
      return {
        id: 'qratio',
        kind: 'read',
        title: 'Compare the heats',
        instruction: `The cold isotherm rejects ${c.Qc.toFixed(2)} J. Enter Q_c/Q_h (four decimals) and compare it with T_c/T_h = ${(CYCLE_TC / ctx.cond).toFixed(4)}.`,
        why: 'For a reversible cycle Q_c/Q_h = T_c/T_h exactly.',
        art: <div className="pk-formula">{c.Qc.toFixed(2)} ÷ {c.Qh.toFixed(2)} = ?</div>,
        truth: c.Qc / c.Qh,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const c = carnotCycle(ctx.cond);
    return {
      row: { e: c.e, carnot: c.carnot, W: c.W, yours: num(ctx, 'e', c.e) },
      headline: (
        <p style={{ margin: 0 }}>
          Between {ctx.cond} K and {CYCLE_TC} K the integrated cycle does {c.W.toFixed(1)} J per cycle with efficiency <strong>{c.e.toFixed(4)}</strong>, against Carnot’s {c.carnot.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'e', label: 'efficiency', digits: 4 },
    { key: 'carnot', label: '1 − T_c/T_h', digits: 4 },
    { key: 'W', label: 'work per cycle (J)', digits: 1 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'e', {
      xDomain: [300, 850],
      yDomain: [0, 0.7],
      xLabel: 'T_h in kelvin (dashed: 1 − 300/T_h)',
      yLabel: 'efficiency',
      curve: Array.from({ length: 56 }, (_, i) => {
        const t = 300 + i * 10;
        return [t, 1 - 300 / t] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Latent heat from noisy vapour pressures                           */
/* ================================================================== */

export const VAP_L = 40700;
export const VAP_TEMPS = [300, 310, 320, 330, 340, 350, 360, 370];

/** Vapour pressures with multiplicative noise of relative size σ, fitted as ln P against 1/T. */
export function vapourFit(sigma: number) {
  const rand = parkMiller(900 + Math.round(1000 * sigma));
  const pts = VAP_TEMPS.map((T) => {
    const u1 = Math.max(rand(), 1e-12);
    const u2 = rand();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const P = 101325 * Math.exp(-(VAP_L / R) * (1 / T - 1 / 373.15)) * (1 + sigma * z);
    return { x: 1 / T, y: Math.log(P), P };
  });
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p.x, 0) / n;
  const my = pts.reduce((s, p) => s + p.y, 0) / n;
  const sxx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const sxy = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  const slope = sxy / sxx;
  const icpt = my - slope * mx;
  const rss = pts.reduce((s, p) => s + (p.y - icpt - slope * p.x) ** 2, 0);
  const seSlope = Math.sqrt(rss / (n - 2) / sxx);
  return { pts, slope, L: (-slope * R) / 1000, seL: (seSlope * R) / 1000 };
}

const VAP_WAY = [
  { text: 'Fit a straight line to ln P against 1/T and read L = −R × slope', score: 1, why: 'The integrated Clausius–Clapeyron equation is linear in those variables.' },
  { text: 'Fit a straight line to P against T', score: 0.2, why: 'P grows exponentially with T, so a line in P and T has no simple meaning.' },
];

function VapArt({ pts }: { pts: { x: number; y: number }[] }) {
  const xs = (x: number) => 20 + (260 * (x - 0.0027)) / (0.00334 - 0.0027);
  const ys = (y: number) => 90 - (80 * (y - 8)) / (12 - 8);
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 400 }} aria-label="ln P against 1/T with the fitted line">
      <line x1="20" y1="90" x2="280" y2="90" stroke={INK} strokeWidth="0.6" />
      {pts.map((p, i) => (
        <circle key={i} cx={xs(p.x)} cy={ys(p.y)} r="2.5" fill={WINE} />
      ))}
    </svg>
  );
}

export const VapourPressureFit = makePractical({
  id: 'vapour-pressure-fit',
  recordTitle: 'Latent heat from vapour pressures',
  conditionLabel: 'relative noise σ',
  conditions: [0, 0.01, 0.03, 0.05].map((s) => ({ value: s, label: `σ = ${s}` })),
  summaryKey: 'L',
  predict: {
    question: 'Vapour pressures from 300 K to 370 K carry 5 % random error. How close will the fitted latent heat be to the true 40.7 kJ/mol?',
    options: ['Within a few per cent', 'Off by a factor of two', 'Exact'],
    answer: 0,
    explain: 'The pressures span a factor of about 20, so 5 % scatter in ln P barely moves the slope.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser generates vapour pressures of water at eight temperatures from 300 K to 370 K from the Clausius–Clapeyron equation with L = {VAP_L / 1000} kJ/mol, multiplies each by (1 + σz) with z drawn from a seeded normal generator, and fits a least-squares line to ln P against 1/T.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the latent heat?', why: 'd ln P/d(1/T) = −L/R.', options: VAP_WAY }),
    (ctx) => {
      const f = vapourFit(ctx.cond);
      return {
        id: 'L',
        kind: 'tune',
        title: 'Read the fitted latent heat',
        instruction: `The fitted slope is ${f.slope.toFixed(2)} K, so L = ${f.L.toFixed(3)} kJ/mol. Set the dial to it.`,
        why: 'L = −R × slope.',
        min: 30,
        max: 50,
        step: 0.001,
        start: 35,
        unit: 'kJ/mol',
        control: 'Latent heat',
        truth: f.L,
        tolerance: 0.01,
        art: () => <VapArt pts={f.pts} />,
      };
    },
    (ctx) => {
      const f = vapourFit(ctx.cond);
      return {
        id: 'err',
        kind: 'read',
        title: 'Compare with the true value',
        instruction: `How far is the fit from 40.7 kJ/mol? Enter |L − 40.7| in kJ/mol (three decimals). The fit’s standard error is ${f.seL.toFixed(3)} kJ/mol.`,
        why: 'An error within about two standard errors is what noise alone explains.',
        art: <div className="pk-formula">|{f.L.toFixed(3)} − 40.7| = ?</div>,
        truth: Math.abs(f.L - 40.7),
        tolerance: 0.002,
        unit: 'kJ/mol',
      };
    },
  ],
  outcome: (ctx) => {
    const f = vapourFit(ctx.cond);
    return {
      row: { L: f.L, seL: f.seL, err: Math.abs(f.L - 40.7), yours: num(ctx, 'L', f.L) },
      headline: (
        <p style={{ margin: 0 }}>
          With σ = {ctx.cond} the fit gives L = <strong>{f.L.toFixed(3)}</strong> kJ/mol (± {f.seL.toFixed(3)}), against the true 40.7.
        </p>
      ),
    };
  },
  columns: [
    { key: 'L', label: 'fitted L (kJ/mol)', digits: 3 },
    { key: 'seL', label: 'standard error', digits: 3 },
    { key: 'err', label: '|L − 40.7|', digits: 3 },
    { key: 'yours', label: 'your reading', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'L', {
      xDomain: [0, 0.06],
      yDomain: [38, 43],
      xLabel: 'relative noise σ (dashed: the true 40.7 kJ/mol)',
      yLabel: 'fitted latent heat (kJ/mol)',
      curve: [[0, 40.7], [0.06, 40.7]],
    }),
});
