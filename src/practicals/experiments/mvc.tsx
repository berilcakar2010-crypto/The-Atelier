/**
 * Multivariable Calculus practicals. Each one runs a real computation in
 * the browser: Monte Carlo integration of a triple integral (the Steinmetz
 * solid), gradient descent on an elongated quadratic bowl, and a line
 * integral around polygons checked against Green's theorem. Nothing is
 * faked; only the condition, the seed and the learner's choices change.
 */
import { rng, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Monte Carlo volume of the Steinmetz solid                        */
/* ================================================================== */

/** The volume inside both cylinders x² + y² ≤ 1 and x² + z² ≤ 1: ∫₋₁¹ 4(1 − x²) dx = 16/3. */
export const STEINMETZ = 16 / 3;

/** N seeded points uniform in the cube [−1, 1]³; returns the volume estimate, its standard error and the first points (x, y, hit). */
export function steinmetz(N: number, seed: number) {
  const g = rng(seed);
  let hits = 0;
  const pts: [number, number, boolean][] = [];
  for (let i = 0; i < N; i++) {
    const x = 2 * g() - 1;
    const y = 2 * g() - 1;
    const z = 2 * g() - 1;
    const hit = x * x + y * y <= 1 && x * x + z * z <= 1;
    if (hit) hits++;
    if (i < 400) pts.push([x, y, hit]);
  }
  const p = hits / N;
  return { V: 8 * p, se: 8 * Math.sqrt((p * (1 - p)) / N), pts };
}

const STEIN_WAY = [
  { text: 'Uniform points in the cube [−1, 1]³, volume = 8 × fraction inside', score: 1, why: 'Uniform in volume, so the hit fraction is the volume ratio.' },
  { text: 'Uniform radius and angle around the x-axis, then 8 × fraction inside', score: 0.3, why: 'Uniform in r crowds points near the axis, so the fraction is no longer a volume ratio.' },
];

function Cube({ pts, cursor }: { pts: [number, number, boolean][]; cursor: number }) {
  const S = 90;
  return (
    <svg viewBox="0 0 280 210" width="100%" style={{ maxWidth: 360 }} aria-label="Sample points seen from above, inside and outside the solid">
      <rect x="10" y="10" width={2 * S} height={2 * S} fill="none" stroke={INK} />
      <circle cx={10 + S} cy={10 + S} r={S} fill="none" stroke={WINE} strokeWidth="1.2" />
      {pts.map(([x, y, hit], i) => (
        <circle key={i} cx={10 + S + x * S} cy={10 + S - y * S} r="1.6" fill={hit ? WINE : CAMEL} opacity="0.8" />
      ))}
      <text x="200" y="40" fontSize="9" fill={INK}>your V</text>
      <text x="200" y="56" fontSize="12" fill={INK} fontFamily="monospace">{cursor.toFixed(3)}</text>
      <text x="200" y="90" fontSize="8" fill={INK}>seen from above;</text>
      <text x="200" y="101" fontSize="8" fill={INK}>red = inside both</text>
    </svg>
  );
}

export const SteinmetzVolume = makePractical({
  id: 'steinmetz-volume',
  recordTitle: 'Monte Carlo volume against the number of points',
  conditionLabel: 'Points N',
  conditions: [100, 1000, 10000, 100000].map((n) => ({ value: n, label: n.toLocaleString('en-GB') })),
  summaryKey: 'V',
  predict: {
    question: 'Two cylinders of radius 1 cross at right angles. Is the shared volume closer to 4, 5.3 or 6.3?',
    options: ['4', '5.3', '6.3'],
    answer: 1,
    explain: 'Each slice at x is a square of side 2√(1 − x²), so V = ∫₋₁¹ 4(1 − x²) dx = 16/3 ≈ 5.33.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      The region inside both x² + y² ≤ 1 and x² + z² ≤ 1 is a triple integral that slicing solves exactly. Here your browser estimates it the other way: throw N seeded random points into the cube around it, count the hits and scale by the cube’s volume. Read the estimate, then see how many standard errors it lies from 16/3.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the sampling', instruction: 'How will you place the points?', why: 'A Monte Carlo volume is only as good as the uniformity of its points.', options: STEIN_WAY }),
    (ctx) => {
      const { V, pts } = steinmetz(ctx.cond, ctx.seed);
      return {
        id: 'V',
        kind: 'tune',
        title: 'Read the estimate',
        instruction: `${ctx.cond.toLocaleString('en-GB')} points were thrown into a cube of volume 8. Set the dial to 8 × (fraction inside both cylinders).`,
        why: 'The fraction of the cube’s volume that the solid fills is V/8.',
        min: 0,
        max: 8,
        step: 0.001,
        start: 4,
        unit: '',
        control: 'Volume estimate',
        truth: V,
        tolerance: 0.02,
        art: (v) => <Cube pts={pts} cursor={v} />,
      };
    },
    (ctx) => {
      const { V, se } = steinmetz(ctx.cond, ctx.seed);
      return {
        id: 'z',
        kind: 'read',
        title: 'How far from 16/3?',
        instruction: `The estimate is ${V.toFixed(4)} with standard error 8√(p(1 − p)/N) = ${se.toFixed(4)}. Give (estimate − 16/3) / SE, with its sign.`,
        why: 'Measured in standard errors, a good estimate is usually within ±2.',
        art: <div className="pk-formula">({V.toFixed(4)} − 5.3333) / {se.toFixed(4)} = ?</div>,
        truth: (V - STEINMETZ) / se,
        tolerance: 0.05,
        unit: 'SE',
      };
    },
  ],
  outcome: (ctx) => {
    const { V, se } = steinmetz(ctx.cond, ctx.seed);
    const v = num(ctx, 'V', V);
    const z = num(ctx, 'z', (V - STEINMETZ) / se);
    return {
      row: { V: v, z },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond.toLocaleString('en-GB')} points the volume came out <strong>{V.toFixed(4)}</strong> ± {se.toFixed(4)}, {Math.abs(z).toFixed(1)} standard errors from the exact 16/3 = 5.3333 that slicing gives. Each hundredfold increase in N buys one more digit.
        </p>
      ),
    };
  },
  columns: [
    { key: 'V', label: 'volume', digits: 4 },
    { key: 'z', label: 'SEs from 16/3', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'V', {
      xDomain: [1.8, 5.2],
      yDomain: [4, 6.6],
      xLabel: 'log₁₀ N',
      yLabel: 'volume estimate',
      x: (n) => Math.log10(n),
      curve: [[1.8, STEINMETZ], [5.2, STEINMETZ]],
    }),
});

/* ================================================================== */
/* 2. Gradient descent on an elongated bowl                             */
/* ================================================================== */

export const GD_TOL = 1e-6;
export const GD_CAP = 3000;

/** Gradient descent on f = ½(x² + κy²) from (cos φ, sin φ) with step η; steps until ‖∇f‖ < 10⁻⁶ ‖∇f₀‖ (GD_CAP if it never gets there), and the first points of the path. */
export function gdRun(kappa: number, eta: number, phi: number) {
  let x = Math.cos(phi);
  let y = Math.sin(phi);
  const g0 = Math.hypot(x, kappa * y);
  const path: [number, number][] = [[x, y]];
  let k = 0;
  while (Math.hypot(x, kappa * y) >= GD_TOL * g0 && k < GD_CAP) {
    x -= eta * x;
    y -= eta * kappa * y;
    k++;
    if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) + Math.abs(y) > 1e6) return { k: GD_CAP, path, diverged: true };
    if (path.length < 60) path.push([x, y]);
  }
  return { k, path, diverged: k >= GD_CAP };
}
/** Seeded starting angle φ ∈ [0.3, 1.3] rad. */
export const gdStart = (seed: number) => 0.3 + rng(seed)();
/** The best fixed step 2/(λmin + λmax) = 2/(1 + κ) and its rate (κ − 1)/(κ + 1). */
export const gdBestEta = (kappa: number) => 2 / (1 + kappa);
export const gdRate = (kappa: number) => (kappa - 1) / (kappa + 1);
/** Steps at the best step size: both components shrink by the rate each step. */
export const gdTheory = (kappa: number) => (kappa === 1 ? 1 : Math.ceil(Math.log(GD_TOL) / Math.log(gdRate(kappa))));

const ETA_MIN = 0.005;
const ETA_MAX = 1.2;
const etaGrid = Array.from({ length: 120 }, (_, i) => ETA_MIN * (ETA_MAX / ETA_MIN) ** (i / 119));
const curveCache = new Map<string, [number, number][]>();
/** Steps against step size on 120 log-spaced η values (cached). */
function gdCurve(kappa: number, phi: number) {
  const key = `${kappa}:${phi}`;
  const hit = curveCache.get(key);
  if (hit) return hit;
  const c = etaGrid.map((e) => [e, gdRun(kappa, e, phi).k] as [number, number]);
  curveCache.set(key, c);
  return c;
}
/** The dial turns log₁₀ η, from −2.3 to 0.08 in steps of 0.002. */
export const LOG_ETA = { min: -2.3, max: 0.08, step: 0.002 };
const bestCache = new Map<string, number>();
/** The step size with the fewest steps from this start, searched over every position of the dial (cached). */
export function gdBestOnDial(kappa: number, phi: number) {
  const key = `${kappa}:${phi}`;
  const hit = bestCache.get(key);
  if (hit !== undefined) return hit;
  let best = 0;
  let bk = Infinity;
  const n = Math.round((LOG_ETA.max - LOG_ETA.min) / LOG_ETA.step);
  for (let i = 0; i <= n; i++) {
    const e = 10 ** (LOG_ETA.min + i * LOG_ETA.step);
    const k = gdRun(kappa, e, phi).k;
    if (k < bk) {
      bk = k;
      best = e;
    }
  }
  bestCache.set(key, best);
  return best;
}

const GD_STOP = [
  { text: 'Stop when the gradient is a millionth of its starting size', score: 1, why: 'At a minimum the gradient is zero, and a relative test does not depend on units.' },
  { text: 'Stop when f changes by less than 10⁻⁶ in a step', score: 0.4, why: 'In a long flat valley f can change very little while the point is still far from the minimum.' },
];

function Bowl({ kappa, phi, eta, curve }: { kappa: number; phi: number; eta: number; curve: [number, number][] }) {
  const run = gdRun(kappa, eta, phi);
  const S = 45;
  const lx = (e: number) => 150 + ((Math.log(e) - Math.log(ETA_MIN)) / (Math.log(ETA_MAX) - Math.log(ETA_MIN))) * 120;
  const ly = (k: number) => 130 - (Math.log10(Math.max(k, 1)) / Math.log10(GD_CAP)) * 100;
  return (
    <svg viewBox="0 0 280 160" width="100%" style={{ maxWidth: 400 }} aria-label="Descent path on the contour plot and steps against step size">
      {[0.25, 0.5, 0.75, 1].map((c) => (
        <ellipse key={c} cx="70" cy="75" rx={S * c * 1.2} ry={(S * c * 1.2) / Math.sqrt(kappa)} fill="none" stroke={SAGE} strokeWidth="0.7" />
      ))}
      <path d={run.path.map(([x, y], i) => `${i ? 'L' : 'M'}${70 + Math.max(-1.4, Math.min(1.4, x)) * S} ${75 - Math.max(-1.4, Math.min(1.4, y)) * S}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.1" />
      <line x1="150" y1="130" x2="270" y2="130" stroke={INK} />
      <line x1="150" y1="30" x2="150" y2="130" stroke={INK} />
      <path d={curve.map(([e, k], i) => `${i ? 'L' : 'M'}${lx(e)} ${ly(k)}`).join(' ')} fill="none" stroke={CAMEL} strokeWidth="1.3" />
      <line x1={lx(eta)} y1="30" x2={lx(eta)} y2="130" stroke={WINE} strokeDasharray="3 2" />
      <text x="210" y="145" fontSize="7.5" textAnchor="middle" fill={INK}>step size η (log)</text>
      <text x="152" y="24" fontSize="7.5" fill={INK}>steps (log)</text>
      <text x="270" y="24" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{run.diverged ? 'no convergence' : `${run.k} steps`}</text>
      <text x="270" y="155" fontSize="8" textAnchor="end" fill={INK} fontFamily="monospace">{`η = ${eta.toFixed(4)}`}</text>
    </svg>
  );
}

export const GdCondition = makePractical({
  id: 'gd-condition',
  recordTitle: 'Gradient-descent steps against the condition number',
  conditionLabel: 'Condition number κ',
  conditions: [1, 4, 16, 64].map((k) => ({ value: k, label: `κ = ${k}` })),
  summaryKey: 'k',
  predict: {
    question: 'The bowl f = ½(x² + κy²) is stretched from κ = 4 to κ = 64. Even with the best fixed step, how do the steps to converge change?',
    options: ['They stay about the same', 'They grow roughly in proportion to κ', 'They grow like κ²'],
    answer: 1,
    explain: 'The best rate is (κ − 1)/(κ + 1) ≈ 1 − 2/κ, so the steps grow roughly like κ/2 × ln(10⁶).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Gradient descent walks downhill on f(x, y) = ½(x² + κy²): each step moves by −η∇f. The Hessian has eigenvalues 1 and κ, so κ is its condition number. Your browser runs the descent from a seeded start for every step size you try. Find the step size that converges fastest, then compare with the theory.
    </p>
  ),
  steps: [
    () => ({ id: 'stop', kind: 'choice', title: 'Choose the stopping rule', instruction: 'When has the descent arrived?', why: 'A stopping rule decides what “converged” means.', options: GD_STOP }),
    (ctx) => {
      const phi = gdStart(ctx.seed);
      const curve = gdCurve(ctx.cond, phi);
      const best = gdBestOnDial(ctx.cond, phi);
      return {
        id: 'logEta',
        kind: 'tune',
        title: 'Find the fastest step size',
        instruction: 'Turn the dial (it sets log₁₀ η) and watch the path and the step count. Too small crawls; too large zigzags across the valley and can blow up. Find the smallest count.',
        why: 'The best fixed step balances the slow direction (eigenvalue 1) against the steep one (eigenvalue κ).',
        min: LOG_ETA.min,
        max: LOG_ETA.max,
        step: LOG_ETA.step,
        start: -0.1,
        unit: '',
        control: 'log₁₀ step size',
        truth: Math.log10(best),
        tolerance: 0.03,
        art: (v) => <Bowl kappa={ctx.cond} phi={phi} eta={10 ** v} curve={curve} />,
      };
    },
    (ctx) => ({
      id: 'rate',
      kind: 'read',
      title: 'The convergence rate',
      instruction: `At the best step η = 2/(1 + κ), each step multiplies the error in both directions by (κ − 1)/(κ + 1). Give it for κ = ${ctx.cond}.`,
      why: 'The closer the rate is to 1, the slower the descent: ill-conditioning is what slows it.',
      art: <div className="pk-formula">({ctx.cond} − 1) / ({ctx.cond} + 1) = ?</div>,
      truth: gdRate(ctx.cond),
      tolerance: 0.005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const phi = gdStart(ctx.seed);
    const eta = 10 ** num(ctx, 'logEta', Math.log10(gdBestOnDial(ctx.cond, phi)));
    const run = gdRun(ctx.cond, eta, phi);
    const rate = num(ctx, 'rate', gdRate(ctx.cond));
    return {
      row: { eta, k: run.k, rate },
      headline: (
        <p style={{ margin: 0 }}>
          At κ = {ctx.cond} your step η = {eta.toFixed(4)} took <strong>{run.diverged ? 'too many (no convergence)' : `${run.k} steps`}</strong>; the fewest from this start is {gdRun(ctx.cond, gdBestOnDial(ctx.cond, phi), phi).k}, at η = {gdBestOnDial(ctx.cond, phi).toFixed(4)}, just below the textbook step 2/(1 + κ) = {gdBestEta(ctx.cond).toFixed(4)}, which shrinks the error by the same rate in every direction and takes {gdTheory(ctx.cond)} steps from any start. The rate {rate.toFixed(3)} is close to 1 when κ is large: stretched bowls are slow for any fixed step.
        </p>
      ),
    };
  },
  columns: [
    { key: 'eta', label: 'step size', digits: 4 },
    { key: 'k', label: 'steps', digits: 0 },
    { key: 'rate', label: 'rate', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'k', {
      xDomain: [0, 70],
      yDomain: [0, 600],
      xLabel: 'condition number κ',
      yLabel: 'steps to 10⁻⁶ (curve: η = 2/(1 + κ))',
      curve: [1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 70].map((k) => [k, gdTheory(k)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Green's theorem around polygons                                   */
/* ================================================================== */

/** For F = (−y³, x³), curl F = 3(x² + y²), so ∬ over the unit disc is 3π/2. */
export const DISC = (3 * Math.PI) / 2;

/** Vertices of the regular n-gon inscribed in the unit circle, rotated by φ, anticlockwise (or clockwise). */
export function polygon(n: number, phi: number, clockwise = false) {
  const v = Array.from({ length: n }, (_, k) => [Math.cos(phi + (2 * Math.PI * k) / n), Math.sin(phi + (2 * Math.PI * k) / n)] as [number, number]);
  return clockwise ? v.reverse() : v;
}
/** ∮ F · dr around the polygon: Simpson’s rule on each edge, exact because F · r′ is a cubic in t. */
export function circulation(v: [number, number][]) {
  let s = 0;
  for (let k = 0; k < v.length; k++) {
    const [x0, y0] = v[k];
    const [x1, y1] = v[(k + 1) % v.length];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const g = (t: number) => {
      const x = x0 + t * dx;
      const y = y0 + t * dy;
      return -(y ** 3) * dx + x ** 3 * dy;
    };
    s += (g(0) + 4 * g(0.5) + g(1)) / 6;
  }
  return s;
}
/** ∬ 3(x² + y²) dA over the polygon: fan triangles from the centre, edge-midpoint rule (exact for quadratics). */
export function curlIntegral(v: [number, number][]) {
  const f = (x: number, y: number) => 3 * (x * x + y * y);
  let s = 0;
  for (let k = 0; k < v.length; k++) {
    const [x1, y1] = v[k];
    const [x2, y2] = v[(k + 1) % v.length];
    const area = Math.abs(x1 * y2 - x2 * y1) / 2;
    s += (area * (f(x1 / 2, y1 / 2) + f(x2 / 2, y2 / 2) + f((x1 + x2) / 2, (y1 + y2) / 2))) / 3;
  }
  return s;
}
/** Closed form for the regular n-gon: 3n · cos⁴(π/n)/2 · (t + t³/3), t = tan(π/n). */
export function greenTheory(n: number) {
  const t = Math.tan(Math.PI / n);
  return ((3 * n * Math.cos(Math.PI / n) ** 4) / 2) * (t + t ** 3 / 3);
}
export const greenPhase = (seed: number) => rng(seed)() * 2 * Math.PI;

const GREEN_WAY = [
  { text: 'Anticlockwise, with the region on the left', score: 1, why: 'Green’s theorem is stated for the positive (anticlockwise) orientation.' },
  { text: 'Clockwise', score: 0.3, why: 'Reversing the direction flips the sign of every line integral: you would get −∬ curl F dA.' },
];

function Gauge({ v, n, cursor }: { v: [number, number][]; n: number; cursor: number }) {
  const C = circulation(v);
  const X = (c: number) => 20 + ((c - 1.8) / 3) * 240;
  return (
    <svg viewBox="0 0 280 200" width="100%" style={{ maxWidth: 380 }} aria-label="The polygon inside the unit circle and its circulation on a scale">
      <circle cx="140" cy="70" r="55" fill="none" stroke={SAGE} strokeDasharray="3 2" />
      <path d={v.map(([x, y], i) => `${i ? 'L' : 'M'}${140 + 55 * x} ${70 - 55 * y}`).join(' ') + 'Z'} fill="none" stroke={WINE} strokeWidth="1.3" />
      <text x="205" y="30" fontSize="8" fill={INK}>{`${n} sides`}</text>
      <line x1={X(1.8)} y1="170" x2={X(4.8)} y2="170" stroke={INK} />
      {[2, 2.5, 3, 3.5, 4, 4.5].map((c) => (
        <g key={c}>
          <line x1={X(c)} y1="166" x2={X(c)} y2="174" stroke={INK} />
          <text x={X(c)} y="186" fontSize="7.5" textAnchor="middle" fill={INK}>{c}</text>
        </g>
      ))}
      <circle cx={X(C)} cy="150" r="4.5" fill={WINE} />
      <text x={X(C)} y="140" fontSize="8" textAnchor="middle" fill={INK}>∮ F·dr</text>
      <line x1={X(DISC)} y1="145" x2={X(DISC)} y2="176" stroke={SAGE} strokeWidth="1.5" />
      <text x={X(DISC)} y="198" fontSize="7.5" textAnchor="middle" fill={INK}>3π/2</text>
      <line x1={X(cursor)} y1="146" x2={X(cursor)} y2="176" stroke={CAMEL} strokeWidth="2" strokeDasharray="3 2" />
      <text x="20" y="30" fontSize="9" fill={INK} fontFamily="monospace">{`yours ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const GreenPolygon = makePractical({
  id: 'green-polygon',
  recordTitle: 'Circulation around polygons against Green’s theorem',
  conditionLabel: 'Sides n',
  conditions: [4, 8, 16, 32, 64].map((n) => ({ value: n, label: `n = ${n}` })),
  summaryKey: 'logGap',
  predict: {
    question: 'You double the number of sides of a polygon inscribed in the unit circle. By what factor does the gap between ∮ F·dr and the disc’s 3π/2 shrink?',
    options: ['2', '4', 'It does not shrink'],
    answer: 1,
    explain: 'The polygon misses a sliver of the disc of width about 1 − cos(π/n) ≈ π²/(2n²), so the gap falls like 1/n².',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Take F = (−y³, x³). Its curl is ∂Q/∂x − ∂P/∂y = 3(x² + y²), so by Green’s theorem the circulation around a closed curve equals ∬ 3(x² + y²) dA inside it; for the unit disc that is 3π/2. Your browser walks around a regular n-gon (at a seeded rotation) adding up F · dr edge by edge, and separately integrates the curl over the polygon. Compare them, and watch the polygon close in on the disc.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the direction', instruction: 'Which way will you walk around the polygon?', why: 'The orientation is part of the theorem.', options: GREEN_WAY }),
    (ctx) => {
      const v = polygon(ctx.cond, greenPhase(ctx.seed), num(ctx, 'way', 0) === 1);
      const C = circulation(v);
      return {
        id: 'C',
        kind: 'tune',
        title: 'Read the circulation',
        instruction: num(ctx, 'way', 0) === 1 ? 'Walking clockwise gave a negative circulation, off the scale. The walk has been turned anticlockwise: move the dashed line to the red dot.' : 'Move the dashed line to the red dot, the circulation ∮ F · dr computed edge by edge.',
        why: 'Each edge is a straight segment, so the line integral along it is an ordinary integral in t.',
        min: 1.8,
        max: 4.8,
        step: 0.001,
        start: 3,
        unit: '',
        control: 'Circulation',
        truth: Math.abs(C),
        tolerance: 0.01,
        art: (x) => <Gauge v={polygon(ctx.cond, greenPhase(ctx.seed))} n={ctx.cond} cursor={x} />,
      };
    },
    (ctx) => {
      const C = circulation(polygon(ctx.cond, greenPhase(ctx.seed)));
      return {
        id: 'logGap',
        kind: 'read',
        title: 'The gap to the disc',
        instruction: `∮ F · dr = ${C.toFixed(6)} for ${ctx.cond} sides; the disc gives 3π/2 = ${DISC.toFixed(6)}. Give log₁₀ of the gap 3π/2 − ∮ F · dr.`,
        why: 'On a log scale a 1/n² law is a straight line of slope −2 against log n.',
        art: <div className="pk-formula">log₁₀({DISC.toFixed(6)} − {C.toFixed(6)}) = ?</div>,
        truth: Math.log10(DISC - C),
        tolerance: 0.05,
        unit: 'log₁₀',
      };
    },
  ],
  outcome: (ctx) => {
    const v = polygon(ctx.cond, greenPhase(ctx.seed));
    const C = circulation(v);
    const A = curlIntegral(v);
    const c = num(ctx, 'C', C);
    const logGap = num(ctx, 'logGap', Math.log10(DISC - C));
    return {
      row: { C: c, logGap },
      headline: (
        <p style={{ margin: 0 }}>
          Around the {ctx.cond}-gon the circulation was <strong>{C.toFixed(6)}</strong>, and the curl integrated over the inside gave {A.toFixed(6)}: Green’s theorem holds to {Math.max(0, -Math.log10(Math.abs(C - A) + 1e-16)).toFixed(0)} digits. The rotation was random and changed nothing, because curl F depends only on the distance from the centre. The gap to 3π/2 falls fourfold when n doubles.
        </p>
      ),
    };
  },
  columns: [
    { key: 'C', label: '∮ F·dr', digits: 5 },
    { key: 'logGap', label: 'log₁₀ gap', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'logGap', {
      xDomain: [0.5, 1.9],
      yDomain: [-3.5, 0.5],
      xLabel: 'log₁₀ n',
      yLabel: 'log₁₀ (3π/2 − ∮ F·dr)',
      x: (n) => Math.log10(n),
      curve: Array.from({ length: 30 }, (_, i) => 3 + i * 2.3).map((n) => [Math.log10(n), Math.log10(DISC - greenTheory(n))] as [number, number]),
    }),
});
