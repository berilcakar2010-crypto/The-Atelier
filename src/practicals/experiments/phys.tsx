/**
 * Classical Mechanics practicals: a pendulum to measure g, a spring to
 * measure k and its oscillation period, and a tilting ramp to measure the
 * coefficients of static and kinetic friction.
 */
import { rng, gauss, condChart, range, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import { Ruler, type RunCtx } from '../kit';
import { Balance } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

export const G_LAB = 9.81;

/* ================================================================== */
/* 1. Simple pendulum                                                  */
/* ================================================================== */

export const AMPS = [5, 20, 45];
/** Period with the leading finite-amplitude correction, T = 2π√(L/g)(1 + θ₀²/16). */
export const pendT = (L: number, ampDeg: number) => 2 * Math.PI * Math.sqrt(L / G_LAB) * (1 + ((ampDeg * Math.PI) / 180) ** 2 / 16);

function Pendulum({ L, angle }: { L: number; angle: number }) {
  const px = 170; // svg units per metre
  const th = (angle * Math.PI) / 180;
  const bx = 120 + L * px * Math.sin(th);
  const by = 20 + L * px * Math.cos(th);
  return (
    <svg viewBox="0 0 260 240" width="100%" style={{ maxWidth: 320 }} aria-label={`Pendulum of length ${L.toFixed(2)} m`}>
      <rect x="70" y="10" width="100" height="10" fill={CAMEL} stroke={INK} />
      <line x1="120" y1="20" x2={bx} y2={by} stroke={INK} strokeWidth="1.2" />
      <circle cx={bx} cy={by} r="8" fill={WINE} stroke={INK} />
      <line x1="120" y1="20" x2="120" y2="232" stroke={SAGE} strokeDasharray="3 3" strokeWidth="0.7" />
    </svg>
  );
}

export const PendulumG = makePractical({
  id: 'pendulum-g',
  recordTitle: 'Measuring g with a simple pendulum',
  conditionLabel: 'String length',
  conditions: [0.25, 0.5, 0.75, 1].map((L) => ({ value: L, label: `${L} m` })),
  summaryKey: 'g',
  predict: {
    question: 'If you make the string four times longer, what happens to the period?',
    options: ['It doubles', 'It becomes four times longer', 'It stays the same'],
    answer: 0,
    explain: 'T = 2π√(L/g), so T grows like √L: four times the length gives twice the period. A graph of T² against L is a straight line through the origin with slope 4π²/g.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Set the string length, release the bob from a small angle and time ten complete swings. Then T = t₁₀/10 and g = 4π²L/T². Plot T² against L: the slope is 4π²/g.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'len',
      kind: 'tune',
      title: 'Set the length',
      instruction: `Adjust the string so the length from the pivot to the centre of the bob is ${ctx.cond} m.`,
      why: 'L is measured to the centre of mass of the bob. Measuring to its top or bottom is a systematic error of a few centimetres, which matters most for short strings.',
      min: 0.1,
      max: 1.2,
      step: 0.005,
      start: 0.6,
      unit: 'm',
      control: 'Length',
      truth: ctx.cond,
      tolerance: 0.01,
      art: (v) => <Pendulum L={v} angle={0} />,
    }),
    () => ({
      id: 'amp',
      kind: 'choice',
      title: 'Release angle',
      instruction: 'From what angle will you release the bob?',
      why: 'The formula T = 2π√(L/g) assumes sin θ ≈ θ. At 20° the period is already about 0.8% longer; at 45° about 4%.',
      options: [
        { text: 'About 5°', score: 1, why: 'Small enough that the small-angle formula holds to better than 0.05%.' },
        { text: 'About 20°', score: 0.6, why: 'The period is about 0.8% longer than the formula predicts.' },
        { text: 'About 45°', score: 0.2, why: 'Now the period is about 4% too long: g comes out too small.' },
      ],
    }),
    (ctx) => {
      const L = num(ctx, 'len', ctx.cond);
      const amp = AMPS[num(ctx, 'amp', 0)] ?? 5;
      const T = pendT(L, amp) * (1 + 0.004 * gauss(rng(ctx.seed)));
      return {
        id: 't10',
        kind: 'timer',
        title: 'Time ten swings',
        instruction: 'Start the clock as the bob passes the centre, and stop it after ten complete swings (back to the centre moving the same way).',
        why: 'Timing ten swings divides your reaction-time error by ten. Starting at the centre, where the bob moves fastest, makes the moment easiest to judge.',
        target: 10 * T,
        tolerance: 0.15,
        speed: 1,
        max: 20 * T,
        unit: 's',
        startLabel: 'Start',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <Pendulum L={L} angle={amp * Math.sin((2 * Math.PI * v) / T)} />
            <div className="pk-readout">
              {v.toFixed(2)} s · swing {Math.floor(v / T)}
            </div>
          </div>
        ),
      };
    },
    (ctx) => {
      const t = num(ctx, 't10', 10);
      return {
        id: 'T',
        kind: 'read',
        title: 'Period',
        instruction: `Ten swings took ${t.toFixed(2)} s. What is the period T?`,
        why: 'One period is one complete back-and-forth swing.',
        art: <div className="pk-formula">T = {t.toFixed(2)} / 10 = ?</div>,
        truth: t / 10,
        tolerance: 0.005,
        unit: 's',
      };
    },
    (ctx) => {
      const L = num(ctx, 'len', ctx.cond);
      const T = num(ctx, 'T', 1);
      return {
        id: 'g',
        kind: 'read',
        title: 'Calculate g',
        instruction: `g = 4π²L/T² with L = ${L.toFixed(3)} m and T = ${T.toFixed(3)} s.`,
        why: 'Rearranging T = 2π√(L/g). Because T is squared, a 1% error in T becomes a 2% error in g.',
        art: <div className="pk-formula">g = 4π² × {L.toFixed(3)} / {T.toFixed(3)}² = ?</div>,
        truth: (4 * Math.PI ** 2 * L) / (T * T),
        tolerance: 0.05,
        unit: 'm/s²',
      };
    },
  ],
  outcome: (ctx) => {
    const g = num(ctx, 'g', 0);
    const T = num(ctx, 'T', 0);
    return {
      row: { g, T, T2: T * T },
      headline: (
        <p style={{ margin: 0 }}>
          You measured <strong>g = {g.toFixed(2)} m/s²</strong> (the accepted value here is {G_LAB} m/s²). Plot T² against L for every length: the slope should be 4π²/g ≈ 4.02 s²/m.
        </p>
      ),
    };
  },
  columns: [
    { key: 'g', label: 'g (m/s²)', digits: 2 },
    { key: 'T', label: 'T (s)', digits: 3 },
    { key: 'T2', label: 'T² (s²)', digits: 3 },
  ],
  chart: (runs) => condChart(runs, 'T2', { xDomain: [0, 1.1], yDomain: [0, 4.6], xLabel: 'L (m)', yLabel: 'T² (s²)', curve: [[0, 0], [1.1, (4 * Math.PI ** 2 * 1.1) / G_LAB]] }),
});

/* ================================================================== */
/* 2. Spring: Hooke's law and oscillation                              */
/* ================================================================== */

export const springK = (seed: number) => 25 * (1 + 0.02 * gauss(rng(seed + 7)));
export const springT = (mKg: number, k: number) => 2 * Math.PI * Math.sqrt(mKg / k);

function Spring({ ext, y = 0 }: { ext: number; y?: number }) {
  // ext in cm; 1 cm = 6 svg units
  const top = 18;
  const len = 60 + ext * 6 + y;
  const coils = 14;
  const pts = range(coils * 2 + 1).map((i) => `${120 + (i === 0 || i === coils * 2 ? 0 : i % 2 ? 14 : -14)},${top + (len * i) / (coils * 2)}`);
  return (
    <svg viewBox="0 0 260 240" width="100%" style={{ maxWidth: 320 }} aria-label={`Spring stretched ${ext.toFixed(1)} cm`}>
      <rect x="70" y="8" width="100" height="10" fill={CAMEL} stroke={INK} />
      <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth="1.4" />
      <rect x="104" y={top + len} width="32" height="22" fill={WINE} stroke={INK} />
      <line x1="136" y1={top + len} x2="176" y2={top + len} stroke={WINE} strokeWidth="1.2" />
      <Ruler x={176} y={top + 60 + 200 * 0.6} mm={200} px={0.6} />
      <text x="140" y="236" fontSize="8" fill={INK}>
        pointer vs ruler (cm)
      </text>
    </svg>
  );
}

export const SpringK = makePractical({
  id: 'spring-k',
  recordTitle: 'A spring: Hooke’s law and the period of oscillation',
  conditionLabel: 'Hanging mass',
  conditions: [100, 200, 300, 400].map((m) => ({ value: m, label: `${m} g` })),
  summaryKey: 'k',
  predict: {
    question: 'If you double the hanging mass, what happens to the period of oscillation?',
    options: ['It grows by about 41% (×√2)', 'It doubles', 'It stays the same'],
    answer: 0,
    explain: 'T = 2π√(m/k): doubling m multiplies T by √2 ≈ 1.41. The stiffness k stays the same if Hooke’s law holds.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Weigh a mass, hang it on the spring and read the extension x on the ruler. Hooke’s law F = kx gives k = mg/x. Then pull it down a little, release it and time ten oscillations: theory says T = 2π√(m/k).
    </p>
  ),
  steps: [
    (ctx) => {
      const g = ctx.cond + 0.4 * gauss(rng(ctx.seed + 1));
      return {
        id: 'm',
        kind: 'read',
        title: 'Weigh the mass',
        instruction: 'Read the balance (to 0.1 g).',
        why: 'Slotted masses are not exactly their stamped value; weighing removes that error.',
        art: <Balance grams={g} item={<rect x="-14" y="-20" width="28" height="20" fill={WINE} stroke={INK} />} />,
        truth: g,
        tolerance: 0.15,
        unit: 'g',
      };
    },
    (ctx) => {
      const m = num(ctx, 'm', ctx.cond) / 1000;
      const x = ((m * G_LAB) / springK(ctx.seed)) * 100;
      return {
        id: 'x',
        kind: 'read',
        title: 'Read the extension',
        instruction: 'The pointer was at 0 cm with no mass. Read where it sits now, at eye level.',
        why: 'Reading from above or below the pointer (parallax) shifts the reading. Hooke’s law only holds while the spring is not overstretched.',
        art: <Spring ext={x} />,
        truth: x,
        tolerance: 0.1,
        unit: 'cm',
      };
    },
    (ctx) => {
      const m = num(ctx, 'm', ctx.cond) / 1000;
      const x = num(ctx, 'x', 4) / 100;
      return {
        id: 'k',
        kind: 'read',
        title: 'Spring constant',
        instruction: `k = mg/x with m = ${(m * 1000).toFixed(1)} g and x = ${(x * 100).toFixed(1)} cm. Work in kg and m.`,
        why: 'At equilibrium the spring force kx balances the weight mg.',
        art: <div className="pk-formula">k = {m.toFixed(4)} × 9.81 / {x.toFixed(4)} = ?</div>,
        truth: (m * G_LAB) / x,
        tolerance: 0.3,
        unit: 'N/m',
      };
    },
    (ctx) => {
      const m = num(ctx, 'm', ctx.cond) / 1000;
      const T = springT(m, springK(ctx.seed)) * (1 + 0.004 * gauss(rng(ctx.seed + 3)));
      const x = ((m * G_LAB) / springK(ctx.seed)) * 100;
      return {
        id: 't10',
        kind: 'timer',
        title: 'Time ten oscillations',
        instruction: 'Pull the mass down 1 cm, let go, and time ten complete oscillations.',
        why: 'The period does not depend on how far you pull it (for small pulls), only on m and k.',
        target: 10 * T,
        tolerance: 0.12,
        speed: 1,
        max: 20 * T,
        unit: 's',
        startLabel: 'Release',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <Spring ext={x} y={6 * Math.cos((2 * Math.PI * v) / T)} />
            <div className="pk-readout">{v.toFixed(2)} s</div>
          </div>
        ),
      };
    },
    (ctx) => {
      const t = num(ctx, 't10', 4);
      return {
        id: 'T',
        kind: 'read',
        title: 'Period',
        instruction: `Ten oscillations took ${t.toFixed(2)} s. Period?`,
        why: 'Compare with 2π√(m/k) using your own k.',
        art: <div className="pk-formula">T = {t.toFixed(2)} / 10 = ?</div>,
        truth: t / 10,
        tolerance: 0.005,
        unit: 's',
      };
    },
  ],
  outcome: (ctx) => {
    const k = num(ctx, 'k', 0);
    const T = num(ctx, 'T', 0);
    const m = num(ctx, 'm', ctx.cond) / 1000;
    const theory = k > 0 ? springT(m, k) : 0;
    return {
      row: { k, T, theory, T2: T * T },
      headline: (
        <p style={{ margin: 0 }}>
          You found <strong>k = {k.toFixed(1)} N/m</strong> and T = {T.toFixed(3)} s; your k predicts T = {theory.toFixed(3)} s. Plot T² against m: the slope is 4π²/k.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k', label: 'k (N/m)', digits: 1 },
    { key: 'T', label: 'T measured (s)', digits: 3 },
    { key: 'theory', label: 'T = 2π√(m/k) (s)', digits: 3 },
  ],
  chart: (runs) => condChart(runs, 'T2', { xDomain: [0, 450], yDomain: [0, 0.7], xLabel: 'm (g)', yLabel: 'T² (s²)', curve: [[0, 0], [450, (4 * Math.PI ** 2 * 0.45) / 25]] }),
});

/* ================================================================== */
/* 3. Friction on a tilting ramp                                       */
/* ================================================================== */

export const SURFACES = [
  { label: 'Wood on wood', mus: 0.45, muk: 0.3 },
  { label: 'Rubber on wood', mus: 0.8, muk: 0.6 },
  { label: 'Felt on wood', mus: 0.3, muk: 0.22 },
  { label: 'PTFE on steel', mus: 0.12, muk: 0.08 },
];
/** Acceleration down a slope of θ degrees with kinetic friction μk. */
export const slideAccel = (deg: number, muk: number) => G_LAB * (Math.sin((deg * Math.PI) / 180) - muk * Math.cos((deg * Math.PI) / 180));

function TiltRamp({ deg, slip, s = 0 }: { deg: number; slip: boolean; s?: number }) {
  const th = (deg * Math.PI) / 180;
  const L = 240;
  const x0 = 30;
  const y0 = 200;
  const tx = x0 + L * Math.cos(th);
  const ty = y0 - L * Math.sin(th);
  const pos = Math.max(0, 0.85 - (slip ? 0.15 + s : 0));
  const bx = x0 + pos * L * Math.cos(th);
  const by = y0 - pos * L * Math.sin(th);
  return (
    <svg viewBox="0 0 300 220" width="100%" style={{ maxWidth: 360 }} aria-label={`Ramp at ${deg.toFixed(1)} degrees`}>
      <path d={`M${x0} ${y0} L${tx} ${ty} L${tx} ${y0} Z`} fill={PAPER} stroke={INK} strokeWidth="1.2" />
      <line x1={x0} y1={y0} x2={tx} y2={ty} stroke={CAMEL} strokeWidth="4" />
      <g transform={`translate(${bx} ${by}) rotate(${-deg})`}>
        <rect x="-16" y="-18" width="32" height="18" fill={slip ? WINE : SAGE} stroke={INK} />
      </g>
      <path d={`M${x0 + 50} ${y0} A50 50 0 0 0 ${x0 + 50 * Math.cos(th)} ${y0 - 50 * Math.sin(th)}`} fill="none" stroke={INK} strokeWidth="0.8" />
      <text x={x0 + 56} y={y0 - 6} fontSize="10" fill={INK}>
        {deg.toFixed(1)}°
      </text>
      {slip && (
        <text x="150" y="214" fontSize="10" fill={WINE} textAnchor="middle" fontStyle="italic">
          it slips!
        </text>
      )}
    </svg>
  );
}

const slipAngle = (ctx: RunCtx) => (Math.atan(SURFACES[ctx.cond].mus) * 180) / Math.PI + 0.6 * gauss(rng(ctx.seed));

export const FrictionRamp = makePractical({
  id: 'friction-ramp',
  recordTitle: 'Static and kinetic friction on a tilting ramp',
  conditionLabel: 'Surfaces',
  conditions: SURFACES.map((s, i) => ({ value: i, label: s.label })),
  summaryKey: 'mus',
  predict: {
    question: 'Once the block starts to slide at the slipping angle, what does it do?',
    options: ['It speeds up down the slope', 'It slides at a steady speed', 'It stops again at once'],
    answer: 0,
    explain: 'Kinetic friction is smaller than the maximum static friction (μk < μs), so at the slipping angle the pull down the slope exceeds the kinetic friction and the block accelerates.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Raise the ramp slowly until the block just slips: then tan θ = μₛ. Leave the ramp at that angle and time the block over 1 m: from a = g(sin θ − μₖ cos θ) and s = ½at², find μₖ.
    </p>
  ),
  steps: [
    () => ({
      id: 'method',
      kind: 'choice',
      title: 'How will you raise the ramp?',
      instruction: 'Choose your technique.',
      why: 'Static friction holds up to its maximum; vibration or a push starts sliding early and makes μₛ look smaller.',
      options: [
        { text: 'Slowly and smoothly', score: 1, why: 'The block slips at the true maximum of static friction.' },
        { text: 'Quickly, in jerks', score: 0.4, why: 'Jolts start the block early, so θ (and μₛ) come out low and scattered.' },
        { text: 'Give the block a nudge at each angle', score: 0.2, why: 'A nudge starts it sliding: you are now measuring nearer μₖ.' },
      ],
    }),
    (ctx) => {
      const early = [0, 2.5, 4][num(ctx, 'method', 0)] ?? 0;
      const truth = Math.max(1, slipAngle(ctx) - early);
      return {
        id: 'tilt',
        kind: 'tune',
        title: 'Raise the ramp',
        instruction: 'Raise the ramp until the block just begins to slip, and stop there.',
        why: 'At the slipping angle, mg sin θ equals the maximum static friction μₛ mg cos θ, so μₛ = tan θ.',
        min: 0,
        max: 45,
        step: 0.1,
        start: 0,
        unit: '°',
        control: 'Angle',
        truth,
        tolerance: 0.8,
        art: (v) => <TiltRamp deg={v} slip={v >= truth} />,
      };
    },
    (ctx) => {
      const th = num(ctx, 'tilt', 20);
      return {
        id: 'mus',
        kind: 'read',
        title: 'Coefficient of static friction',
        instruction: `μₛ = tan θ with θ = ${th.toFixed(1)}°.`,
        why: 'The mass cancels: μₛ is a property of the two surfaces.',
        art: <div className="pk-formula">μₛ = tan {th.toFixed(1)}° = ?</div>,
        truth: Math.tan((th * Math.PI) / 180),
        tolerance: 0.01,
        unit: '',
      };
    },
    (ctx) => {
      const th = num(ctx, 'tilt', 20);
      const a = Math.max(0.05, slideAccel(th, SURFACES[ctx.cond].muk * (1 + 0.03 * gauss(rng(ctx.seed + 5)))));
      const T = Math.sqrt(2 / a);
      return {
        id: 't',
        kind: 'timer',
        title: 'Time the slide',
        instruction: 'Start the clock as the block starts to move and stop it as it passes the 1 m mark.',
        why: 'Constant acceleration from rest: 1 m = ½at², so a = 2/t².',
        target: T,
        tolerance: Math.max(0.08, 0.05 * T),
        speed: 1,
        max: 3 * T,
        unit: 's',
        startLabel: 'Go',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <TiltRamp deg={th} slip s={Math.min(0.7, (0.5 * a * v * v) / 1.43)} />
            <div className="pk-readout">{v.toFixed(2)} s</div>
          </div>
        ),
      };
    },
    (ctx) => {
      const th = num(ctx, 'tilt', 20);
      const t = num(ctx, 't', 1);
      const r = (th * Math.PI) / 180;
      return {
        id: 'muk',
        kind: 'read',
        title: 'Coefficient of kinetic friction',
        instruction: `μₖ = tan θ − a/(g cos θ), with a = 2/t² and t = ${t.toFixed(2)} s.`,
        why: 'Newton’s second law along the slope: ma = mg sin θ − μₖ mg cos θ.',
        art: <div className="pk-formula">μₖ = tan {th.toFixed(1)}° − (2/{t.toFixed(2)}²)/(9.81 cos {th.toFixed(1)}°) = ?</div>,
        truth: Math.tan(r) - 2 / (t * t) / (G_LAB * Math.cos(r)),
        tolerance: 0.01,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const mus = num(ctx, 'mus', 0);
    const muk = num(ctx, 'muk', 0);
    return {
      row: { mus, muk },
      headline: (
        <p style={{ margin: 0 }}>
          {SURFACES[ctx.cond].label}: <strong>μₛ = {mus.toFixed(2)}</strong>, <strong>μₖ = {muk.toFixed(2)}</strong>. Is μₖ smaller than μₛ, as expected?
        </p>
      ),
    };
  },
  columns: [
    { key: 'mus', label: 'μₛ', digits: 2 },
    { key: 'muk', label: 'μₖ', digits: 2 },
  ],
  chart: (runs) => condChart(runs, 'mus', { xDomain: [-0.5, 3.5], yDomain: [0, 1], xLabel: 'surface (0 wood, 1 rubber, 2 felt, 3 PTFE)', yLabel: 'μₛ' }),
});
