/**
 * Differential Equations practicals. Each one integrates a real ODE in the
 * browser with RK4: the Lotka–Volterra predator–prey cycle, a forced damped
 * oscillator swept through resonance, and the SIR epidemic model's final
 * size. Nothing is faked; only the condition, the seed and the learner's
 * choices change between runs.
 */
import { rng, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

type Vec = number[];
/** One classical Runge–Kutta step for y′ = f(t, y). */
export function rk4(f: (t: number, y: Vec) => Vec, t: number, y: Vec, h: number): Vec {
  const k1 = f(t, y);
  const k2 = f(t + h / 2, y.map((v, i) => v + (h / 2) * k1[i]));
  const k3 = f(t + h / 2, y.map((v, i) => v + (h / 2) * k2[i]));
  const k4 = f(t + h, y.map((v, i) => v + h * k3[i]));
  return y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/* ================================================================== */
/* 1. Lotka–Volterra: the period grows with the amplitude               */
/* ================================================================== */

export const LV_H = 0.002;

/** Seeded prey growth a and predator death c, each in [0.8, 1.2]. */
export function lvSetup(seed: number) {
  const g = rng(seed);
  return { a: 0.8 + 0.4 * g(), c: 0.8 + 0.4 * g() };
}
/** Small-oscillation period from the linearisation at (c, a): eigenvalues ±i√(ac). */
export const lvLinear = (a: number, c: number) => (2 * Math.PI) / Math.sqrt(a * c);
/**
 * x′ = ax − xy, y′ = −cy + xy from (c(1 + A), a), where prey is at its
 * maximum. Integrates with RK4; the period is the first time y returns to a from below
 * with x > c (one full cycle). Returns it and a thinned record up to 1.3 periods.
 */
export function lvRun(A: number, a: number, c: number) {
  const f = (_t: number, [x, y]: Vec) => [a * x - x * y, -c * y + x * y];
  let s: Vec = [c * (1 + A), a];
  let t = 0;
  const rec: [number, number, number][] = [[0, s[0], s[1]]];
  let T = NaN;
  for (let i = 0; i < 200000; i++) {
    const n = rk4(f, t, s, LV_H);
    if (Number.isNaN(T) && t > 0.5 && s[1] < a && n[1] >= a && n[0] > c) T = t + (LV_H * (a - s[1])) / (n[1] - s[1]);
    s = n;
    t += LV_H;
    if (i % 25 === 0) rec.push([t, s[0], s[1]]);
    if (!Number.isNaN(T) && t > 1.3 * T) break;
  }
  return { T, rec };
}

const LV_METHOD = [
  { text: 'RK4 with a small step', score: 1, why: 'Accurate enough that the orbit closes on itself, as the conserved quantity says it must.' },
  { text: 'Euler’s method with the same step', score: 0.3, why: 'Euler spirals outwards on a centre: the cycles never close and the “period” drifts.' },
];

function Cycle({ rec, tMax, cursor }: { rec: [number, number, number][]; tMax: number; cursor: number }) {
  const top = Math.max(...rec.map((r) => Math.max(r[1], r[2])));
  const X = (t: number) => 30 + (t / tMax) * 230;
  const Y = (v: number) => 140 - (v / top) * 120;
  const line = (k: 1 | 2) => rec.filter((r) => r[0] <= tMax).map((r, i) => `${i ? 'L' : 'M'}${X(r[0])} ${Y(r[k])}`).join(' ');
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 400 }} aria-label="Prey and predator populations against time">
      <line x1="30" y1="140" x2="260" y2="140" stroke={INK} />
      <line x1="30" y1="15" x2="30" y2="140" stroke={INK} />
      <path d={line(1)} fill="none" stroke={WINE} strokeWidth="1.4" />
      <path d={line(2)} fill="none" stroke={SAGE} strokeWidth="1.4" />
      {Array.from({ length: Math.floor(tMax / 2) + 1 }, (_, i) => 2 * i).map((t) => (
        <text key={t} x={X(t)} y="152" fontSize="7" textAnchor="middle" fill={INK}>{t}</text>
      ))}
      <line x1={X(cursor)} y1="15" x2={X(cursor)} y2="140" stroke={CAMEL} strokeWidth="2" strokeDasharray="3 2" />
      <text x="255" y="25" fontSize="8" textAnchor="end" fill={WINE}>prey</text>
      <text x="255" y="36" fontSize="8" textAnchor="end" fill={SAGE}>predators</text>
      <text x="145" y="165" fontSize="8" textAnchor="middle" fill={INK}>time</text>
    </svg>
  );
}

export const LotkaVolterra = makePractical({
  id: 'lotka-volterra',
  recordTitle: 'Predator–prey period against the size of the swing',
  conditionLabel: 'Prey swing A',
  conditions: [0.05, 0.25, 0.5, 1, 2].map((A) => ({ value: A, label: `+${Math.round(A * 100)}%` })),
  summaryKey: 'ratio',
  predict: {
    question: 'The populations start further from equilibrium (prey 200% above it instead of 5%). What happens to the period of the cycle?',
    options: ['It stays at 2π/√(ac)', 'It gets longer', 'It gets shorter'],
    answer: 1,
    explain: 'Linearisation only describes small swings. Large cycles spend a long time with few prey or few predators, so the period grows.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Prey x and predators y follow x′ = ax − xy, y′ = −cy + xy, with a and c set by a seeded generator. Linearising at the equilibrium (c, a) gives eigenvalues ±i√(ac), so small cycles take 2π/√(ac). Your browser integrates the full nonlinear system with RK4 from prey A above equilibrium. Measure one cycle, then compare it with the linear prediction.
    </p>
  ),
  steps: [
    () => ({ id: 'method', kind: 'choice', title: 'Choose the integrator', instruction: 'How will you step the equations forward?', why: 'Closed orbits are a stern test of a numerical method.', options: LV_METHOD }),
    (ctx) => {
      const { a, c } = lvSetup(ctx.seed);
      const { T, rec } = lvRun(ctx.cond, a, c);
      const tMax = Math.ceil((T * 1.25) / 2) * 2;
      return {
        id: 'T',
        kind: 'tune',
        title: 'Measure one cycle',
        instruction: 'The run starts with prey at a peak. Move the dashed line to the next prey peak: that time is the period.',
        why: 'A closed orbit repeats exactly, so peak to peak is one period.',
        min: 0,
        max: tMax,
        step: 0.01,
        start: tMax / 2,
        unit: '',
        control: 'Period',
        truth: T,
        tolerance: 0.1,
        art: (v) => <Cycle rec={rec} tMax={tMax} cursor={v} />,
      };
    },
    (ctx) => {
      const { a, c } = lvSetup(ctx.seed);
      return {
        id: 'Tlin',
        kind: 'read',
        title: 'The linear prediction',
        instruction: `Here a = ${a.toFixed(3)} and c = ${c.toFixed(3)}. The Jacobian at (c, a) is [[0, −c], [a, 0]], with eigenvalues ±i√(ac). Give the period 2π/√(ac).`,
        why: 'Imaginary eigenvalues ±iω mean a rotation with period 2π/ω.',
        art: <div className="pk-formula">2π / √({a.toFixed(3)} × {c.toFixed(3)}) = ?</div>,
        truth: lvLinear(a, c),
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const { a, c } = lvSetup(ctx.seed);
    const { T } = lvRun(ctx.cond, a, c);
    const t = num(ctx, 'T', T);
    const Tlin = lvLinear(a, c);
    return {
      row: { T: t, ratio: t / Tlin },
      headline: (
        <p style={{ margin: 0 }}>
          Starting {Math.round(ctx.cond * 100)}% above equilibrium the cycle took <strong>{T.toFixed(2)}</strong>, against 2π/√(ac) = {Tlin.toFixed(2)} from the linearisation: a ratio of {(T / Tlin).toFixed(3)}. Small swings match the eigenvalues; large ones are slower.
        </p>
      ),
    };
  },
  columns: [
    { key: 'T', label: 'period', digits: 2 },
    { key: 'ratio', label: 'T / linear T', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [0, 2.2],
      yDomain: [0.9, 1.6],
      xLabel: 'prey swing A',
      yLabel: 'period / (2π/√(ac))',
      curve: [[0, 1], [2.2, 1]],
    }),
});

/* ================================================================== */
/* 2. Resonance in a forced damped oscillator                           */
/* ================================================================== */

/** Peak frequency √(1 − 2ζ²) and the steady-state amplitude for x″ + 2ζx′ + x = cos Ωt. */
export const resPeak = (z: number) => Math.sqrt(1 - 2 * z * z);
export const resAmpTheory = (z: number, W: number) => 1 / Math.sqrt((1 - W * W) ** 2 + (2 * z * W) ** 2);
export const resAmpMax = (z: number) => 1 / (2 * z * Math.sqrt(1 - z * z));

/** Seeded initial position and velocity in [−1, 1]. */
export function resStart(seed: number) {
  const g = rng(seed);
  return { x0: 2 * g() - 1, v0: 2 * g() - 1 };
}
/**
 * Integrates x″ + 2ζx′ + x = cos Ωt with RK4 (h = period/60, at most 0.05).
 * With settle = true it waits 8/ζ time units for the transient (which decays
 * like e^(−ζt)) before measuring; otherwise it measures from t = 0. Returns
 * the largest |x| over the next two forcing periods.
 */
export function resSim(z: number, W: number, x0: number, v0: number, settle = true) {
  const f = (t: number, [x, v]: Vec) => [v, Math.cos(W * t) - 2 * z * v - x];
  const P = (2 * Math.PI) / W;
  const h = Math.min(0.05, P / 60);
  const t1 = settle ? 8 / z : 0;
  let s: Vec = [x0, v0];
  let t = 0;
  let amp = 0;
  const n = Math.ceil((t1 + 2 * P) / h);
  for (let i = 0; i < n; i++) {
    s = rk4(f, t, s, h);
    t += h;
    if (t >= t1) amp = Math.max(amp, Math.abs(s[0]));
  }
  return amp;
}
const W_MIN = 0.5;
const W_MAX = 1.5;
const curveCache = new Map<string, [number, number][]>();
/** Simulated amplitude at 51 forcing frequencies (cached per run). */
export function resCurve(z: number, seed: number) {
  const key = `${z}:${seed}`;
  const hit = curveCache.get(key);
  if (hit) return hit;
  const { x0, v0 } = resStart(seed);
  const c = Array.from({ length: 51 }, (_, i) => W_MIN + (i / 50) * (W_MAX - W_MIN)).map((W) => [W, resSim(z, W, x0, v0)] as [number, number]);
  curveCache.set(key, c);
  return c;
}

const RES_WAY = [
  { text: 'Let the start-up motion die away, then measure', score: 1, why: 'The free oscillation decays like e^(−ζt); only the steady state answers to the forcing.' },
  { text: 'Measure the largest swing from t = 0', score: 0.3, why: 'Early swings mix in the free oscillation and depend on how the system started.' },
];

function Response({ curve, W, amp, z }: { curve: [number, number][]; W: number; amp: number; z: number }) {
  const top = Math.max(...curve.map((c) => c[1])) * 1.15;
  const X = (w: number) => 30 + ((w - W_MIN) / (W_MAX - W_MIN)) * 230;
  const Y = (a: number) => 140 - (a / top) * 120;
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 400 }} aria-label="Steady-state amplitude against forcing frequency">
      <line x1="30" y1="140" x2="260" y2="140" stroke={INK} />
      <line x1="30" y1="15" x2="30" y2="140" stroke={INK} />
      {[0.5, 0.75, 1, 1.25, 1.5].map((w) => (
        <text key={w} x={X(w)} y="152" fontSize="7" textAnchor="middle" fill={INK}>{w}</text>
      ))}
      <path d={curve.map(([w, a], i) => `${i ? 'L' : 'M'}${X(w)} ${Y(a)}`).join(' ')} fill="none" stroke={SAGE} strokeWidth="1.2" />
      <line x1={X(W)} y1="15" x2={X(W)} y2="140" stroke={CAMEL} strokeWidth="2" strokeDasharray="3 2" />
      <circle cx={X(W)} cy={Y(amp)} r="4" fill={WINE} />
      <text x="255" y="25" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`amplitude ${amp.toFixed(3)}`}</text>
      <text x="255" y="37" fontSize="8" textAnchor="end" fill={INK}>{`ζ = ${z}`}</text>
      <text x="145" y="165" fontSize="8" textAnchor="middle" fill={INK}>forcing frequency Ω (natural ω = 1)</text>
    </svg>
  );
}

export const Resonance = makePractical({
  id: 'resonance',
  recordTitle: 'Peak amplitude against damping',
  conditionLabel: 'Damping ratio ζ',
  conditions: [0.05, 0.1, 0.2, 0.35].map((z) => ({ value: z, label: `ζ = ${z}` })),
  summaryKey: 'amp',
  predict: {
    question: 'You halve the damping of a lightly damped oscillator. What happens to its largest steady swing when driven at resonance?',
    options: ['It stays the same', 'It roughly doubles', 'It roughly quadruples'],
    answer: 1,
    explain: 'At resonance the amplitude is 1/(2ζ√(1 − ζ²)) ≈ 1/(2ζ): half the damping, twice the swing.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A mass on a spring (natural frequency 1) with damping ratio ζ is pushed by a force cos Ωt: x″ + 2ζx′ + x = cos Ωt. Your browser integrates it with RK4 from a seeded start, waits for the start-up motion to fade and measures the steady swing. Sweep the forcing frequency to find the peak, then compare it with undetermined coefficients.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'How will you measure the swing?', instruction: 'When will you read the amplitude?', why: 'The general solution is the free motion plus the forced response.', options: RES_WAY }),
    (ctx) => {
      const curve = resCurve(ctx.cond, ctx.seed);
      const { x0, v0 } = resStart(ctx.seed);
      const settle = num(ctx, 'way', 0) !== 1;
      return {
        id: 'W',
        kind: 'tune',
        title: 'Find the resonance',
        instruction: 'Turn the forcing frequency and watch the measured amplitude. Stop at the largest.',
        why: 'With damping the peak sits a little below the natural frequency.',
        min: W_MIN,
        max: W_MAX,
        step: 0.005,
        start: 0.6,
        unit: '',
        control: 'Forcing frequency Ω',
        truth: resPeak(ctx.cond),
        tolerance: 0.02 + 0.1 * ctx.cond,
        art: (v) => <Response curve={curve} W={v} amp={resSim(ctx.cond, v, x0, v0, settle)} z={ctx.cond} />,
      };
    },
    (ctx) => ({
      id: 'ampTh',
      kind: 'read',
      title: 'The predicted peak',
      instruction: `Trying x = M cos Ωt + N sin Ωt gives amplitude 1/√((1 − Ω²)² + (2ζΩ)²), largest at Ω = √(1 − 2ζ²), where it equals 1/(2ζ√(1 − ζ²)). Give it for ζ = ${ctx.cond}.`,
      why: 'The particular solution is the steady state the simulation settles into.',
      art: <div className="pk-formula">1 / (2 × {ctx.cond} × √(1 − {ctx.cond}²)) = ?</div>,
      truth: resAmpMax(ctx.cond),
      tolerance: 0.01 * resAmpMax(ctx.cond),
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const { x0, v0 } = resStart(ctx.seed);
    const W = num(ctx, 'W', resPeak(ctx.cond));
    const amp = resSim(ctx.cond, W, x0, v0);
    return {
      row: { W, amp },
      headline: (
        <p style={{ margin: 0 }}>
          At Ω = {W.toFixed(3)} the simulated steady swing was <strong>{amp.toFixed(3)}</strong>; the formula gives {resAmpTheory(ctx.cond, W).toFixed(3)} there and a peak of {resAmpMax(ctx.cond).toFixed(3)} at Ω = {resPeak(ctx.cond).toFixed(3)}. Less damping means a taller, narrower peak.
        </p>
      ),
    };
  },
  columns: [
    { key: 'W', label: 'Ω chosen', digits: 3 },
    { key: 'amp', label: 'amplitude', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'amp', {
      xDomain: [0, 0.4],
      yDomain: [0, 11],
      xLabel: 'damping ratio ζ',
      yLabel: 'amplitude at your Ω',
      curve: Array.from({ length: 30 }, (_, i) => 0.045 + i * 0.012).map((z) => [z, resAmpMax(z)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. SIR: the final size of an epidemic                                */
/* ================================================================== */

/** Seeded recovery rate γ ∈ [0.1, 0.25] per day and initial infected share I₀ ∈ [10⁻⁴, 10⁻³]. */
export function sirSetup(seed: number) {
  const g = rng(seed);
  return { gamma: 0.1 + 0.15 * g(), I0: 1e-4 + 9e-4 * g() };
}
/** Integrates S′ = −βSI, I′ = βSI − γI, R′ = γI (β = R₀γ) with RK4, h = 0.1 day, until I < 10⁻⁸. Returns R at the end and a thinned record. */
export function sirRun(R0: number, gamma: number, I0: number) {
  const beta = R0 * gamma;
  const f = (_t: number, [S, I]: Vec) => [-beta * S * I, beta * S * I - gamma * I, gamma * I];
  let s: Vec = [1 - I0, I0, 0];
  let t = 0;
  const rec: [number, number, number, number][] = [[0, s[0], s[1], s[2]]];
  const h = 0.1;
  for (let i = 0; i < 200000; i++) {
    s = rk4(f, t, s, h);
    t += h;
    if (i % 20 === 0) rec.push([t, s[0], s[1], s[2]]);
    if (s[1] < 1e-8 && t > 10) break;
  }
  return { Rinf: s[2] + s[1], Send: s[0], t, rec };
}
/** Solves z = 1 − e^(−R₀z) by fixed-point iteration from z = 1 (the final-size equation, for a tiny initial outbreak). */
export function finalSize(R0: number) {
  let z = 1;
  for (let i = 0; i < 2000; i++) z = 1 - Math.exp(-R0 * z);
  return z;
}

const SIR_READ = [
  { text: 'R at the end: everyone who was ever infected', score: 1, why: 'The final size counts everyone infected over the whole outbreak.' },
  { text: 'The peak of I', score: 0.3, why: 'The peak is how many are infected at once, which is always much smaller than the total.' },
];

function Curves({ rec, cursor }: { rec: [number, number, number, number][]; cursor: number }) {
  const tEnd = rec[rec.length - 1][0];
  const X = (t: number) => 30 + (t / tEnd) * 230;
  const Y = (v: number) => 140 - v * 120;
  const line = (k: 1 | 2 | 3) => rec.map((r, i) => `${i ? 'L' : 'M'}${X(r[0])} ${Y(r[k])}`).join(' ');
  return (
    <svg viewBox="0 0 280 170" width="100%" style={{ maxWidth: 400 }} aria-label="Susceptible, infected and recovered shares against time">
      <line x1="30" y1="140" x2="260" y2="140" stroke={INK} />
      <line x1="30" y1="20" x2="30" y2="140" stroke={INK} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <text key={v} x="26" y={Y(v) + 3} fontSize="7" textAnchor="end" fill={INK}>{v}</text>
      ))}
      <path d={line(1)} fill="none" stroke={SAGE} strokeWidth="1.3" />
      <path d={line(2)} fill="none" stroke={WINE} strokeWidth="1.3" />
      <path d={line(3)} fill="none" stroke={CAMEL} strokeWidth="1.6" />
      <line x1="30" y1={Y(cursor)} x2="260" y2={Y(cursor)} stroke={WINE} strokeDasharray="3 2" />
      <text x="255" y="160" fontSize="7.5" textAnchor="end" fill={INK}>{`${Math.round(tEnd)} days`}</text>
      <text x="60" y="160" fontSize="7.5" fill={SAGE}>S</text>
      <text x="75" y="160" fontSize="7.5" fill={WINE}>I</text>
      <text x="88" y="160" fontSize="7.5" fill={CAMEL}>R</text>
    </svg>
  );
}

export const SirFinalSize = makePractical({
  id: 'sir-final-size',
  recordTitle: 'Final size of an epidemic against R₀',
  conditionLabel: 'Basic reproduction number R₀',
  conditions: [1.5, 2, 3, 5].map((r) => ({ value: r, label: `R₀ = ${r}` })),
  summaryKey: 'z',
  predict: {
    question: 'In the SIR model with R₀ = 2 and no interventions, what share of the population is eventually infected?',
    options: ['About 50%', 'About 80%', 'Everyone'],
    answer: 1,
    explain: 'The final size solves z = 1 − e^(−R₀z); for R₀ = 2 that is z ≈ 0.797. The outbreak stops before everyone is infected because infectious people run out of susceptible contacts.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      The SIR model splits a population into susceptible, infected and recovered shares: S′ = −βSI, I′ = βSI − γI, R′ = γI, with R₀ = β/γ. Your browser integrates it with RK4 from a small seeded outbreak until the infection dies out. Read how many were infected in total, and compare with the final-size equation. This is a textbook model for learning ODEs, not a forecast or health advice.
    </p>
  ),
  steps: [
    () => ({ id: 'measure', kind: 'choice', title: 'What is the final size?', instruction: 'Which quantity will you read?', why: 'Peak and total answer different questions.', options: SIR_READ }),
    (ctx) => {
      const { gamma, I0 } = sirSetup(ctx.seed);
      const run = sirRun(ctx.cond, gamma, I0);
      return {
        id: 'z',
        kind: 'tune',
        title: 'Read the final size',
        instruction: 'Move the dashed line to where the recovered curve R levels off at the end.',
        why: 'When I has died out, R holds everyone who was ever infected.',
        min: 0,
        max: 1,
        step: 0.001,
        start: 0.5,
        unit: '',
        control: 'Share ever infected',
        truth: run.Rinf,
        tolerance: 0.01,
        art: (v) => <Curves rec={run.rec} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'zTh',
      kind: 'read',
      title: 'The final-size equation',
      instruction: `Dividing S′ by R′ gives dS/dR = −R₀S, so S = e^(−R₀R) for a tiny outbreak. At the end S = 1 − z, so z = 1 − e^(−R₀z). Solve it for R₀ = ${ctx.cond} (start at z = 1 and repeat z ← 1 − e^(−R₀z)).`,
      why: 'A conserved relation between S and R gives the end state without solving for time.',
      art: <div className="pk-formula">z = 1 − e^(−{ctx.cond} z)</div>,
      truth: finalSize(ctx.cond),
      tolerance: 0.005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const { gamma, I0 } = sirSetup(ctx.seed);
    const run = sirRun(ctx.cond, gamma, I0);
    const z = num(ctx, 'z', run.Rinf);
    const zTh = num(ctx, 'zTh', finalSize(ctx.cond));
    return {
      row: { z, zTh },
      headline: (
        <p style={{ margin: 0 }}>
          With R₀ = {ctx.cond} (γ = {gamma.toFixed(3)} per day, outbreak starting at {(I0 * 100).toFixed(3)}%) the simulation ended after {Math.round(run.t)} days with <strong>{(run.Rinf * 100).toFixed(1)}%</strong> ever infected; the final-size equation gives {(finalSize(ctx.cond) * 100).toFixed(1)}%. {(run.Send * 100).toFixed(1)}% were never infected.
        </p>
      ),
    };
  },
  columns: [
    { key: 'z', label: 'final size', digits: 3 },
    { key: 'zTh', label: 'equation', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'z', {
      xDomain: [1, 5.5],
      yDomain: [0, 1],
      xLabel: 'R₀',
      yLabel: 'share ever infected',
      curve: Array.from({ length: 30 }, (_, i) => 1.02 + i * 0.155).map((r) => [r, finalSize(r)] as [number, number]),
    }),
});
