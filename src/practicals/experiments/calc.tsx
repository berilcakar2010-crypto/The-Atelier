/**
 * Calculus practicals: Newton's law of cooling, the open-box optimisation,
 * Euler's method by hand, tuning a Taylor polynomial and a ball rolling
 * down a ramp (position, velocity, acceleration).
 */
import { Plot, pathFrom } from '../../components/Plot';
import { Thermometer, HRuler, rng, gauss, condChart, range, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Newton's law of cooling                                          */
/* ================================================================== */

export const ROOM = 22;
export const CUPS = [
  { label: 'Open mug', k: 0.07 },
  { label: 'Mug with a lid', k: 0.045 },
  { label: 'Vacuum flask', k: 0.012 },
];
/** T(t) = Tr + (T0 − Tr)e^(−kt). */
export const cool = (T0: number, k: number, t: number) => ROOM + (T0 - ROOM) * Math.exp(-k * t);

function cupState(ctx: RunCtx) {
  const r = rng(ctx.seed);
  const vol = num(ctx, 'pour', 200);
  const k = CUPS[ctx.cond].k * Math.cbrt(200 / Math.max(50, vol));
  const T0 = 86 + 2 * gauss(r);
  return { k, T0 };
}

export const NewtonCooling = makePractical({
  id: 'newton-cooling',
  recordTitle: 'Newton’s law of cooling: measuring the cooling constant k',
  conditionLabel: 'Container',
  conditions: CUPS.map((c, i) => ({ value: i, label: c.label })),
  summaryKey: 'k',
  predict: {
    question: 'In which container will the tea cool fastest at first?',
    options: ['Open mug', 'Mug with a lid', 'Vacuum flask'],
    answer: 0,
    explain: 'dT/dt = −k(T − Tr): the rate is proportional to the temperature difference, and k is largest when heat escapes easily (open surface, thin walls).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Newton’s law of cooling says dT/dt = −k(T − T<sub>room</sub>), so T = T<sub>room</sub> + (T₀ − T<sub>room</sub>)e<sup>−kt</sup>. Read the thermometer at the start and after 10 minutes, then solve for k. Room temperature is {ROOM} °C.
    </p>
  ),
  steps: [
    () => ({
      id: 'pour',
      kind: 'pour',
      vessel: 'beaker',
      title: 'Pour the hot water',
      instruction: 'Pour 200 mL of freshly boiled water into the container.',
      why: 'A larger volume holds more heat for the same surface, so it cools more slowly. Volume is a controlled variable.',
      max: 300,
      target: 200,
      tolerance: 12,
      unit: 'mL',
      rate: 70,
      liquid: 'rgba(196,164,124,0.3)',
      label: 'hot water',
    }),
    (ctx) => {
      const { T0 } = cupState(ctx);
      return {
        id: 'T0',
        kind: 'read',
        title: 'Starting temperature',
        instruction: 'Stir gently and read the thermometer (to 0.5 °C).',
        why: 'Estimate between the 2 °C marks. Read at eye level to avoid parallax.',
        art: <Thermometer c={T0} />,
        truth: T0,
        tolerance: 0.6,
        unit: '°C',
      };
    },
    () => ({
      id: 'wait',
      kind: 'timer',
      title: 'Wait 10 minutes',
      instruction: 'Time-lapse: stop the clock at 10 minutes.',
      why: 'The time enters the exponent, so a timing error changes k directly.',
      target: 10,
      tolerance: 0.4,
      speed: 1.2,
      max: 20,
      unit: 'minutes',
      startLabel: 'Start',
    }),
    (ctx) => {
      const { T0, k } = cupState(ctx);
      const T = cool(T0, k, num(ctx, 'wait', 10));
      return {
        id: 'T10',
        kind: 'read',
        title: 'Temperature now',
        instruction: 'Stir and read the thermometer again.',
        why: 'Stirring removes hot and cold layers so the thermometer reads the average temperature.',
        art: <Thermometer c={T} />,
        truth: T,
        tolerance: 0.6,
        unit: '°C',
      };
    },
    (ctx) => {
      const a = num(ctx, 'T0', 86);
      const b = num(ctx, 'T10', 60);
      const t = num(ctx, 'wait', 10);
      const k = -Math.log((b - ROOM) / (a - ROOM)) / t;
      return {
        id: 'k',
        kind: 'read',
        title: 'Solve for k',
        instruction: `Using your readings: T₀ = ${a} °C, T = ${b} °C after ${t.toFixed(2)} min, room ${ROOM} °C. Find k (per minute, 4 decimal places).`,
        why: 'Rearranging: (T − Tr)/(T₀ − Tr) = e^(−kt), so k = −ln[(T − Tr)/(T₀ − Tr)] / t. Taking logs turns the exponential model into a straight line.',
        art: <div className="pk-formula">k = −ln[({b} − {ROOM}) / ({a} − {ROOM})] ÷ {t.toFixed(2)}</div>,
        truth: k,
        tolerance: 0.0015,
        unit: 'min⁻¹',
      };
    },
  ],
  outcome: (ctx) => {
    const k = num(ctx, 'k', 0.05);
    const a = num(ctx, 'T0', 86);
    return {
      row: { k, T0: a, T10: num(ctx, 'T10', 60), T30: cool(a, k, 30) },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: <strong>k ≈ {k.toFixed(4)} min⁻¹</strong>. Your model predicts {cool(a, k, 30).toFixed(1)} °C after 30 minutes and a half-life of the temperature difference of {(Math.log(2) / k).toFixed(0)} minutes.
        </p>
      ),
    };
  },
  columns: [
    { key: 'k', label: 'k (min⁻¹)', digits: 4 },
    { key: 'T0', label: 'T₀ (°C)', digits: 1 },
    { key: 'T10', label: 'T after 10 min (°C)', digits: 1 },
    { key: 'T30', label: 'Predicted T at 30 min', digits: 1 },
  ],
  chart: (runs: RunRecord[]) => (
    <Plot xDomain={[0, 60]} yDomain={[20, 95]} width={560} height={280} xLabel="time (min)" yLabel="temperature (°C)" ariaLabel="Cooling curves from your measured k">
      {(s) => (
        <g>
          {runs.slice(-6).map((r, i) => (
            <path key={i} d={pathFrom(range(61).map((t) => [t, cool(Number(r.row.T0), Number(r.row.k), t)] as [number, number]), s)} fill="none" stroke={[WINE, SAGE, CAMEL][r.cond]} strokeWidth="1.8" />
          ))}
          {runs.slice(-6).map((r, i) => (
            <circle key={`p${i}`} cx={s.x(10)} cy={s.y(Number(r.row.T10))} r="4" fill={[WINE, SAGE, CAMEL][r.cond]} stroke={INK} />
          ))}
          <line x1={s.x(0)} x2={s.x(60)} y1={s.y(ROOM)} y2={s.y(ROOM)} stroke={INK} strokeDasharray="4 4" opacity="0.5" />
        </g>
      )}
    </Plot>
  ),
});

/* ================================================================== */
/* 2. Open-box optimisation                                            */
/* ================================================================== */

export const SHEET = 20;
export const boxVol = (x: number) => x * (SHEET - 2 * x) ** 2;
export const X_BEST = SHEET / 6;

export const OpenBox = makePractical({
  id: 'open-box',
  recordTitle: 'The open box: maximising volume',
  conditionLabel: 'Corner cut x',
  conditions: [1, 2, 3, 4, 5, 6].map((x) => ({ value: x, label: `${x} cm` })),
  summaryKey: 'V',
  predict: {
    question: 'A 20 × 20 cm sheet: which corner cut gives the biggest box?',
    options: ['Small cuts (1–2 cm)', 'Around 3–4 cm', 'Big cuts (5–6 cm)'],
    answer: 1,
    explain: 'V(x) = x(20 − 2x)². Small x gives a wide, shallow tray; big x a tall, narrow one. V′(x) = (20 − 2x)(20 − 6x) = 0 at x = 10/3 ≈ 3.33 cm.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Cut equal squares of side x from the corners of a 20 cm square card, fold up the sides and you have an open box of volume V(x) = x(20 − 2x)². Build boxes with different cuts, then use the derivative to find the best one.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'cut',
      kind: 'drag',
      axis: 'x',
      title: 'Mark the cut',
      instruction: `Slide the scissors and let go at x = ${ctx.cond} cm from the corner.`,
      why: 'All four squares must be the same size, or the box is lopsided and V(x) no longer describes it.',
      width: 340,
      height: 170,
      start: { x: 300, y: 70 },
      targets: [{ x: 30 + ctx.cond * 25, y: 70, r: 3 }],
      showTarget: false,
      measure: (x) => Math.max(0.3, Math.min(9.5, (x - 30) / 25)),
      scene: (
        <g>
          <rect x="30" y="20" width="250" height="100" fill={PAPER} stroke={INK} strokeWidth="1.4" />
          <rect x="30" y="20" width="250" height="100" fill="url(#hatch-light)" opacity="0.4" />
          <HRuler x={30} y={128} mm={100} px={2.5} />
        </g>
      ),
      item: (
        <g>
          <line x1="0" x2="0" y1="-50" y2="50" stroke={WINE} strokeDasharray="3 2" />
          <path d="M-8 -60 L0 -48 L8 -60" fill="none" stroke={INK} strokeWidth="1.6" />
          <circle cx="-9" cy="-66" r="6" fill="none" stroke={INK} strokeWidth="1.6" />
          <circle cx="9" cy="-66" r="6" fill="none" stroke={INK} strokeWidth="1.6" />
        </g>
      ),
    }),
    (ctx) => ({
      id: 'fold',
      kind: 'scrub',
      axis: 'y',
      title: 'Fold up the sides',
      instruction: 'Crease and fold the four flaps: 8 firm strokes in 6 seconds.',
      why: 'Square, firm folds make the box’s height equal to x and its base (20 − 2x) on each side.',
      strokes: 8,
      seconds: 6,
      width: 300,
      height: 200,
      art: (progress) => {
        const x = num(ctx, 'cut', ctx.cond) * 7;
        const base = 140 - 2 * x * 0.5;
        const h = x * progress;
        return (
          <g>
            <rect x={150 - base / 2} y={150 - base / 3} width={base} height={base / 1.5} fill={PAPER} stroke={INK} />
            <path d={`M${150 - base / 2} ${150 - base / 3} v${-h} h${base} v${h}`} fill="rgba(196,164,124,0.3)" stroke={INK} />
            <text x="150" y="190" textAnchor="middle" fontSize="11" fontStyle="italic" fill={INK}>
              {progress >= 1 ? 'A box!' : 'fold'}
            </text>
          </g>
        );
      },
    }),
    (ctx) => {
      const x = Math.round(num(ctx, 'cut', ctx.cond) * 100) / 100;
      return {
        id: 'V',
        kind: 'read',
        title: 'Volume of your box',
        instruction: `You cut x = ${x.toFixed(2)} cm. Compute V = x(20 − 2x)² in cm³.`,
        why: 'Height x, base side 20 − 2x. Writing V as a function of one variable is the key step in any optimisation problem.',
        art: <div className="pk-formula">V = {x.toFixed(2)} × (20 − 2 × {x.toFixed(2)})² = ?</div>,
        truth: boxVol(x),
        tolerance: 3,
        unit: 'cm³',
      };
    },
    () => ({
      id: 'mark',
      kind: 'mark',
      title: 'Find the peak on the graph',
      instruction: 'This is V(x) for every possible cut. Tap where the volume is greatest.',
      why: 'At a maximum the tangent is horizontal: V′(x) = 0. The graph shows it; the derivative pins it down exactly.',
      xDomain: [0, 10],
      yDomain: [0, 650],
      xLabel: 'x (cm)',
      yLabel: 'V (cm³)',
      series: [range(101).map((i) => [i / 10, boxVol(i / 10)] as [number, number])],
      scoreAt: (x) => Math.max(0, 1 - Math.abs(x - X_BEST) / 1.2),
      describe: (x) => `x ≈ ${x.toFixed(2)} cm, V ≈ ${boxVol(x).toFixed(0)} cm³`,
    }),
    () => ({
      id: 'calc',
      kind: 'read',
      title: 'Solve V′(x) = 0',
      instruction: 'V′(x) = (20 − 2x)² − 4x(20 − 2x) = (20 − 2x)(20 − 6x). Which root in 0 < x < 10 gives the maximum? (2 decimal places)',
      why: 'x = 10 makes V = 0 (no base), so the maximum is at the other root. V″ < 0 there confirms it is a maximum.',
      art: <div className="pk-formula">(20 − 2x)(20 − 6x) = 0</div>,
      truth: X_BEST,
      tolerance: 0.01,
      unit: 'cm',
    }),
  ],
  outcome: (ctx) => {
    const V = num(ctx, 'V', 0);
    const x = num(ctx, 'cut', ctx.cond);
    return {
      row: { V, x },
      headline: (
        <p style={{ margin: 0 }}>
          Your x = {x.toFixed(2)} cm box holds <strong>{V.toFixed(0)} cm³</strong>; the best possible is {boxVol(X_BEST).toFixed(0)} cm³ at x = 10/3 cm.
        </p>
      ),
    };
  },
  columns: [
    { key: 'V', label: 'V (cm³)', digits: 0 },
    { key: 'x', label: 'Actual cut (cm)', digits: 2 },
  ],
  chart: (runs) => condChart(runs, 'V', { xDomain: [0, 7], yDomain: [0, 650], xLabel: 'corner cut x (cm)', yLabel: 'volume (cm³)', curve: range(71).map((i) => [i / 10, boxVol(i / 10)]) }),
});

/* ================================================================== */
/* 3. Euler's method by hand                                           */
/* ================================================================== */

export const eulerY1 = (h: number) => (1 + h) ** Math.round(1 / h);

export const EulerByHand = makePractical({
  id: 'euler-hand',
  recordTitle: 'Euler’s method for dy/dx = y, y(0) = 1',
  conditionLabel: 'Step size h',
  conditions: [1, 0.5, 0.25, 0.1].map((h) => ({ value: h, label: `h = ${h}` })),
  summaryKey: 'err',
  intro: (
    <p style={{ margin: 0 }}>
      Euler’s method walks along the slope field: from (x, y), step to (x + h, y + h·f(x, y)). For dy/dx = y with y(0) = 1, the exact solution is y = eˣ, so y(1) = e ≈ 2.71828. Do the first two steps by hand; the bench finishes the walk to x = 1 and you see how the error depends on h.
    </p>
  ),
  steps: [
    () => ({
      id: 's0',
      kind: 'read',
      title: 'Slope at the start',
      instruction: 'dy/dx = y. What is the slope at (0, 1)?',
      why: 'The differential equation gives the slope at every point. Euler’s method uses the slope at the start of each step.',
      art: <div className="pk-formula">f(0, 1) = ?</div>,
      truth: 1,
      tolerance: 0.001,
      unit: '',
    }),
    (ctx) => ({
      id: 'y1',
      kind: 'read',
      title: 'First step',
      instruction: `y₁ = y₀ + h · slope, with h = ${ctx.cond}.`,
      why: 'You follow the tangent line for a distance h, which is the local linear approximation.',
      art: <div className="pk-formula">y₁ = 1 + {ctx.cond} × {num(ctx, 's0', 1)} = ?</div>,
      truth: 1 + ctx.cond * num(ctx, 's0', 1),
      tolerance: 0.0005,
      unit: '',
    }),
    (ctx) => ({
      id: 's1',
      kind: 'read',
      title: 'New slope',
      instruction: `What is the slope at (${ctx.cond}, ${num(ctx, 'y1', 1 + ctx.cond)})?`,
      why: 'Each step re-reads the slope at the new point. That is what lets the walk bend with the curve.',
      art: <div className="pk-formula">f(x₁, y₁) = y₁ = ?</div>,
      truth: num(ctx, 'y1', 1 + ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
    (ctx) => {
      const y1 = num(ctx, 'y1', 1 + ctx.cond);
      return {
        id: 'y2',
        kind: 'read',
        title: 'Second step',
        instruction: `y₂ = y₁ + h · slope.`,
        why: 'Notice the pattern: each step multiplies y by (1 + h), so after n steps y = (1 + h)ⁿ.',
        art: <div className="pk-formula">y₂ = {y1} + {ctx.cond} × {num(ctx, 's1', y1)} = ?</div>,
        truth: y1 + ctx.cond * num(ctx, 's1', y1),
        tolerance: 0.0005,
        unit: '',
      };
    },
    () => ({
      id: 'under',
      kind: 'choice',
      title: 'Over or under?',
      instruction: 'y = eˣ is concave up. Will Euler’s estimate of y(1) be too big or too small?',
      why: 'On a concave-up curve the tangent lies below the curve, so each step undershoots, and the errors add up.',
      options: [
        { text: 'Too small', score: 1, why: 'Correct: tangent lines lie below a concave-up curve.' },
        { text: 'Too big', score: 0, why: 'That happens on concave-down curves. Here the tangent lies under the curve.' },
        { text: 'Exact', score: 0, why: 'Only if the solution were a straight line.' },
      ],
    }),
  ],
  outcome: (ctx) => {
    const h = ctx.cond;
    const y = eulerY1(h);
    return {
      row: { y, err: Math.E - y, h },
      headline: (
        <p style={{ margin: 0 }}>
          With h = {h}, Euler gives y(1) ≈ <strong>{y.toFixed(5)}</strong>, an error of <strong>{(Math.E - y).toFixed(4)}</strong>. Halving h roughly halves the error: Euler’s method is first order.
        </p>
      ),
    };
  },
  columns: [
    { key: 'y', label: 'Euler y(1)', digits: 5 },
    { key: 'err', label: 'Error e − y', digits: 4 },
  ],
  chart: (runs) => condChart(runs, 'err', { xDomain: [0, 1.05], yDomain: [0, 0.75], xLabel: 'step size h', yLabel: 'error at x = 1', curve: [1, 0.5, 0.25, 0.2, 0.125, 0.1, 0.05].map((h) => [h, Math.E - eulerY1(h)] as [number, number]).reverse() }),
});

/* ================================================================== */
/* 4. Tuning a Taylor polynomial                                       */
/* ================================================================== */

export const TAYLOR = [
  { label: 'sin x', f: Math.sin, c: [0, 1, 0, -1 / 6], M: 1 },
  { label: 'cos x', f: Math.cos, c: [1, 0, -0.5, 0], M: 1 },
  { label: 'eˣ', f: Math.exp, c: [1, 1, 0.5, 1 / 6], M: Math.exp(0.5) },
  { label: 'ln(1 + x)', f: (x: number) => Math.log(1 + x), c: [0, 1, -0.5, 1 / 3], M: 6 },
];
export const poly = (c: number[], x: number) => c.reduce((s, a, i) => s + a * x ** i, 0);

function coeffs(ctx: RunCtx, upto: number, v?: number) {
  const ids = ['a0', 'a1', 'a2', 'a3'];
  return ids.map((id, i) => (i < upto ? num(ctx, id, 0) : i === upto && v !== undefined ? v : 0));
}

function TaylorArt({ k, c }: { k: number; c: number[] }) {
  const t = TAYLOR[k];
  const lo = k === 3 ? -0.9 : -2.5;
  const xs = range(121).map((i) => lo + ((2.5 - lo) * i) / 120);
  return (
    <Plot xDomain={[-2.5, 2.5]} yDomain={[-3, 4]} width={420} height={260} xLabel="x" yLabel="y" ariaLabel={`${t.label} and your polynomial`}>
      {(s) => (
        <g>
          <path d={pathFrom(xs.map((x) => [x, t.f(x)] as [number, number]), s)} fill="none" stroke={SAGE} strokeWidth="3" />
          <path d={pathFrom(xs.map((x) => [x, poly(c, x)] as [number, number]), s)} fill="none" stroke={WINE} strokeWidth="2" strokeDasharray="6 3" />
          <circle cx={s.x(0)} cy={s.y(t.f(0))} r="4" fill={INK} />
        </g>
      )}
    </Plot>
  );
}

const coeffStep = (i: number, name: string, why: string, tol: number) => (ctx: RunCtx) => ({
  id: `a${i}`,
  kind: 'tune' as const,
  title: `Tune ${name}`,
  instruction: `Green: ${TAYLOR[ctx.cond].label}. Dashed: your polynomial. Slide ${name} until the dashed curve hugs the green one as closely as possible near x = 0.`,
  why,
  min: i < 2 ? -2 : -1,
  max: i < 2 ? 2 : 1,
  step: 0.01,
  start: 0,
  unit: '',
  control: name,
  truth: TAYLOR[ctx.cond].c[i],
  tolerance: tol,
  describe: (v: number) => `You set ${name} = ${v.toFixed(2)}; the Taylor coefficient is f${"′".repeat(i)}(0)/${i}! = ${TAYLOR[ctx.cond].c[i].toFixed(3)}.`,
  art: (v: number) => <TaylorArt k={ctx.cond} c={coeffs(ctx, i, v)} />,
});

export const TaylorTuner = makePractical({
  id: 'taylor-tuner',
  recordTitle: 'Building a cubic Taylor polynomial by hand',
  conditionLabel: 'Function',
  conditions: TAYLOR.map((t, i) => ({ value: i, label: t.label })),
  summaryKey: 'err',
  intro: (
    <p style={{ margin: 0 }}>
      A Taylor polynomial matches a function’s value, slope, concavity and so on at a point. Build P₃(x) = a₀ + a₁x + a₂x² + a₃x³ around x = 0 by eye, one coefficient at a time, then check it against the theory: aₙ = f⁽ⁿ⁾(0)/n!.
    </p>
  ),
  steps: [
    coeffStep(0, 'a₀', 'a₀ = f(0) makes the polynomial pass through the right point.', 0.05),
    coeffStep(1, 'a₁', 'a₁ = f′(0) matches the slope: together with a₀ this is the tangent line.', 0.06),
    coeffStep(2, 'a₂', 'a₂ = f″(0)/2 matches the concavity, so the curve bends the right way.', 0.05),
    coeffStep(3, 'a₃', 'a₃ = f‴(0)/6. Its effect shows only further from 0, which is why higher terms are harder to see.', 0.04),
    (ctx) => {
      const c = coeffs(ctx, 4);
      return {
        id: 'p',
        kind: 'read',
        title: 'Evaluate your polynomial',
        instruction: `Your coefficients: ${c.map((a) => a.toFixed(2)).join(', ')}. Compute P₃(0.5).`,
        why: 'Plugging in turns the polynomial into an approximation you can check against the true value.',
        art: <div className="pk-formula">P₃(0.5) = {c[0].toFixed(2)} + {c[1].toFixed(2)}(0.5) + {c[2].toFixed(2)}(0.5)² + {c[3].toFixed(2)}(0.5)³</div>,
        truth: poly(c, 0.5),
        tolerance: 0.004,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const t = TAYLOR[ctx.cond];
    const c = coeffs(ctx, 4);
    const err = Math.abs(t.f(0.5) - poly(c, 0.5));
    const bound = (t.M * 0.5 ** 4) / 24;
    return {
      row: { err, bound, a0: c[0], a1: c[1], a2: c[2], a3: c[3] },
      headline: (
        <p style={{ margin: 0 }}>
          At x = 0.5 your polynomial is off by <strong>{err.toFixed(4)}</strong>. The Lagrange bound for the true Taylor polynomial is |R₃| ≤ M·0.5⁴/4! = <strong>{bound.toFixed(4)}</strong> (M = max |f⁽⁴⁾| on [0, 0.5] = {t.M.toFixed(2)}). {err <= bound + 1e-9 ? 'You are within the bound: excellent tuning.' : 'You are outside it: your coefficients differ from the Taylor ones.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'err', label: '|f(0.5) − P(0.5)|', digits: 4 },
    { key: 'bound', label: 'Lagrange bound', digits: 4 },
    { key: 'a1', label: 'a₁', digits: 2 },
    { key: 'a2', label: 'a₂', digits: 2 },
    { key: 'a3', label: 'a₃', digits: 2 },
  ],
});

/* ================================================================== */
/* 5. Ball on a ramp                                                   */
/* ================================================================== */

export const G = 9.81;
/** A solid ball rolling without slipping: a = (5/7) g sin θ. */
export const rampAccel = (deg: number) => (5 / 7) * G * Math.sin((deg * Math.PI) / 180);
const LEN = 1; // m

function Ramp({ deg, s }: { deg: number; s: number }) {
  const th = (deg * Math.PI) / 180;
  const L = 280;
  const x0 = 20;
  const y0 = 200 - L * Math.sin(th);
  const bx = x0 + Math.min(1, s / LEN) * L * Math.cos(th);
  const by = y0 + Math.min(1, s / LEN) * L * Math.sin(th);
  return (
    <svg viewBox="0 0 320 220" width="100%" style={{ maxWidth: 380 }} aria-label={`Ramp at ${deg.toFixed(1)} degrees`}>
      <path d={`M${x0} ${y0} L${x0 + L * Math.cos(th)} 200 L${x0} 200 Z`} fill="#e8dcc2" stroke={INK} strokeWidth="1.4" />
      {range(11).map((i) => {
        const px = x0 + (i / 10) * L * Math.cos(th);
        const py = y0 + (i / 10) * L * Math.sin(th);
        return <line key={i} x1={px} y1={py} x2={px + 6 * Math.sin(th)} y2={py - 6 * Math.cos(th)} stroke={INK} strokeWidth={i % 5 === 0 ? 1.4 : 0.7} />;
      })}
      <text x={x0 + L * Math.cos(th) - 30} y="214" fontSize="9" fill={WINE} fontStyle="italic">
        1 m mark
      </text>
      <circle cx={bx + 8 * Math.sin(th)} cy={by - 8 * Math.cos(th)} r="8" fill={CAMEL} stroke={INK} strokeWidth="1.3" />
      <path d={`M${x0 + L * Math.cos(th) - 40} 200 A40 40 0 0 0 ${x0 + L * Math.cos(th) - 40 * Math.cos(th)} ${200 - 40 * Math.sin(th)}`} fill="none" stroke={INK} strokeWidth="0.8" />
    </svg>
  );
}

export const RampMotion = makePractical({
  id: 'ramp-motion',
  recordTitle: 'A ball on a ramp: position, velocity and acceleration',
  conditionLabel: 'Ramp angle',
  conditions: [5, 10, 15, 20].map((d) => ({ value: d, label: `${d}°` })),
  summaryKey: 'a',
  intro: (
    <p style={{ margin: 0 }}>
      Release a ball from rest at the top of a 1 m ramp and time it to the bottom. Under constant acceleration, s(t) = ½at², v(t) = s′(t) = at, and the average velocity is half the final velocity. Find a and compare with theory: a = (5/7)g sin θ for a rolling ball.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'angle',
      kind: 'tune',
      title: 'Set the angle',
      instruction: `Raise the ramp to ${ctx.cond}° on the protractor.`,
      why: 'Acceleration depends on sin θ, so a 1° error at small angles changes a by 10–20%.',
      min: 0,
      max: 30,
      step: 0.5,
      start: 0,
      unit: '°',
      control: 'Angle',
      truth: ctx.cond,
      tolerance: 0.6,
      art: (v) => <Ramp deg={v} s={0} />,
    }),
    (ctx) => {
      const deg = num(ctx, 'angle', ctx.cond);
      const a = rampAccel(deg) * (1 + 0.03 * gauss(rng(ctx.seed)));
      const T = Math.sqrt((2 * LEN) / Math.max(0.05, a));
      return {
        id: 't',
        kind: 'timer',
        title: 'Release and time',
        instruction: 'Let go of the ball and stop the clock the instant it crosses the 1 m mark. (Real time: watch closely!)',
        why: 'Reaction time adds about 0.2 s to hand timing, the biggest error in this experiment. Light gates fix that in a real lab.',
        target: T,
        tolerance: Math.max(0.08, T * 0.05),
        speed: 1,
        max: Math.max(2, T * 2),
        unit: 's',
        startLabel: 'Release!',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <Ramp deg={deg} s={0.5 * a * v * v} />
            <div className="pk-readout">{v.toFixed(2)} s</div>
          </div>
        ),
      };
    },
    (ctx) => {
      const t = num(ctx, 't', 1);
      return {
        id: 'vavg',
        kind: 'read',
        title: 'Average velocity',
        instruction: `The ball covered 1.00 m in ${t.toFixed(2)} s. Average velocity (m/s)?`,
        why: 'Average velocity is the slope of the secant line on the s–t graph: Δs/Δt.',
        art: <div className="pk-formula">v̄ = 1.00 / {t.toFixed(2)} = ?</div>,
        truth: 1 / t,
        tolerance: 0.01,
        unit: 'm/s',
      };
    },
    (ctx) => {
      const t = num(ctx, 't', 1);
      return {
        id: 'a',
        kind: 'read',
        title: 'Acceleration',
        instruction: `From s = ½at², a = 2s/t². Use your time t = ${t.toFixed(2)} s.`,
        why: 'Starting from rest, s(t) = ½at² because v(t) = at integrates to ½at². Solve for a.',
        art: <div className="pk-formula">a = 2 × 1.00 / {t.toFixed(2)}² = ?</div>,
        truth: 2 / (t * t),
        tolerance: 0.03,
        unit: 'm/s²',
      };
    },
    (ctx) => {
      const t = num(ctx, 't', 1);
      const a = num(ctx, 'a', 2 / (t * t));
      return {
        id: 'vf',
        kind: 'read',
        title: 'Speed at the bottom',
        instruction: `v(t) = at. What is the ball’s speed as it crosses the 1 m mark?`,
        why: 'With constant acceleration from rest the final velocity is exactly twice the average velocity. Check: is your answer 2 × v̄?',
        art: <div className="pk-formula">v = {a.toFixed(2)} × {t.toFixed(2)} = ?</div>,
        truth: a * t,
        tolerance: 0.02,
        unit: 'm/s',
      };
    },
  ],
  outcome: (ctx) => {
    const a = num(ctx, 'a', 0);
    const deg = num(ctx, 'angle', ctx.cond);
    return {
      row: { a, theory: rampAccel(deg), sin: Math.sin((deg * Math.PI) / 180), v: num(ctx, 'vf', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          At {deg.toFixed(1)}° you measured <strong>a = {a.toFixed(2)} m/s²</strong>; a rolling ball should give {rampAccel(deg).toFixed(2)} m/s². Plot a against sin θ: the slope should be (5/7)g ≈ 7.0 m/s².
        </p>
      ),
    };
  },
  columns: [
    { key: 'a', label: 'a measured (m/s²)', digits: 2 },
    { key: 'theory', label: 'a theory (m/s²)', digits: 2 },
    { key: 'v', label: 'final v (m/s)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'a', { xDomain: [0, 0.4], yDomain: [0, 3], xLabel: 'sin θ', yLabel: 'acceleration (m/s²)', x: (d) => Math.sin((d * Math.PI) / 180), curve: [[0, 0], [0.4, (5 / 7) * G * 0.4]] }),
});
