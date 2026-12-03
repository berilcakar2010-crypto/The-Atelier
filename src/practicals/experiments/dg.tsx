/**
 * Differential Geometry practicals. Each one runs a real computation in the
 * browser: measuring an ellipse with inscribed polygons against its true
 * length, estimating the area of spherical triangles by scattering random
 * points and comparing it with the angle excess, and parallel-transporting a
 * vector round circles of latitude by integrating the transport equations.
 * Nothing is faked; only the condition, the seed and the learner’s choices
 * change between runs.
 */
import { rng, condChart, INK, WINE, BEIGE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};
const fmtN = (n: number) => n.toLocaleString('en-GB');
const rad = (d: number) => (d * Math.PI) / 180;

/* ================================================================== */
/* 1. Measuring an ellipse with polygons                                */
/* ================================================================== */

/** The ellipse (2 cos t, sin t). */
const ell = (t: number): [number, number] => [2 * Math.cos(t), Math.sin(t)];
/** Length of the polygon through n equally spaced parameter values. */
export function polygonLength(n: number): number {
  let L = 0;
  for (let k = 0; k < n; k++) {
    const [x0, y0] = ell((2 * Math.PI * k) / n);
    const [x1, y1] = ell((2 * Math.PI * (k + 1)) / n);
    L += Math.hypot(x1 - x0, y1 - y0);
  }
  return L;
}
/** The arclength integral ∫|α′| dt by Simpson’s rule with 20,000 panels. */
export function ellipseLength(): number {
  const N = 20000;
  const speed = (t: number) => Math.hypot(2 * Math.sin(t), Math.cos(t));
  const h = (2 * Math.PI) / N;
  let s = speed(0) + speed(2 * Math.PI);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * speed(i * h);
  return (s * h) / 3;
}
export const ELLIPSE_LENGTH = ellipseLength();

const POLY_WAY = [
  { text: 'Join points of the curve by straight chords and add up the chord lengths', score: 1, why: 'Inscribed polygons approach the arclength from below as the chords get shorter.' },
  { text: 'Add up the distances of the points from the centre', score: 0.2, why: 'Distances from the centre say nothing about how far you travel along the curve.' },
];

function Ellipse({ n, cursor }: { n: number; cursor: number }) {
  const P = Array.from({ length: n + 1 }, (_, k) => ell((2 * Math.PI * k) / n));
  const X = (x: number) => 150 + x * 60;
  const Y = (y: number) => 70 - y * 55;
  const curve = Array.from({ length: 121 }, (_, i) => ell((2 * Math.PI * i) / 120));
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The ellipse with the inscribed polygon">
      <path d={curve.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(' ')} fill="none" stroke={SAGE} strokeWidth="1.2" />
      <path d={P.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x)} ${Y(y)}`).join(' ')} fill="none" stroke={WINE} strokeWidth="1.2" />
      {P.slice(0, n).map(([x, y], i) => (
        <circle key={i} cx={X(x)} cy={Y(y)} r="2" fill={INK} />
      ))}
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const CurvePolygons = makePractical({
  id: 'curve-polygons',
  recordTitle: 'Polygon length against the true length of an ellipse',
  conditionLabel: 'chords n',
  conditions: [4, 8, 16, 32].map((n) => ({ value: n, label: `n = ${n} chords` })),
  summaryKey: 'error',
  predict: {
    question: 'Doubling the number of chords inscribed in a smooth curve cuts the error in length by about what factor?',
    options: ['2', '4', '10'],
    answer: 1,
    explain: 'Each chord misses its arc by an amount proportional to (length)³ times curvature², so the total error falls like 1/n².',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser inscribes a polygon with n chords in the ellipse (2 cos t, sin t), adds up the chord lengths, and compares the total with the arclength integral ∫|α′(t)| dt, computed by Simpson’s rule.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you approximate the length of the curve?', why: 'Arclength is the limit of the lengths of inscribed polygons.', options: POLY_WAY }),
    (ctx) => {
      const L = polygonLength(ctx.cond);
      return {
        id: 'poly',
        kind: 'tune',
        title: 'Read the polygon’s length',
        instruction: `The ${ctx.cond} chords add up to ${L.toFixed(3)}. Set the dial to that length.`,
        why: 'Every chord is shorter than its arc, so the polygon is shorter than the curve.',
        min: 8,
        max: 10,
        step: 0.001,
        start: 8.5,
        unit: '',
        control: 'Polygon length',
        truth: L,
        tolerance: 0.002,
        art: (v) => <Ellipse n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const L = polygonLength(ctx.cond);
      const err = ((ELLIPSE_LENGTH - L) / ELLIPSE_LENGTH) * 100;
      return {
        id: 'error',
        kind: 'read',
        title: 'Compute the error',
        instruction: `The arclength integral gives ${ELLIPSE_LENGTH.toFixed(4)}. Compute the percentage error of the polygon (two decimals).`,
        why: 'Watch how the error shrinks as n doubles.',
        art: <div className="pk-formula">100 × ({ELLIPSE_LENGTH.toFixed(4)} − {L.toFixed(4)}) / {ELLIPSE_LENGTH.toFixed(4)} = ?</div>,
        truth: err,
        tolerance: 0.02,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const L = polygonLength(ctx.cond);
    const err = ((ELLIPSE_LENGTH - L) / ELLIPSE_LENGTH) * 100;
    return {
      row: { poly: L, error: err, yours: num(ctx, 'error', err) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} chords the polygon is <strong>{L.toFixed(4)}</strong> long, {err.toFixed(2)}% short of the true length {ELLIPSE_LENGTH.toFixed(4)}. Doubling n cuts the error by about four.
        </p>
      ),
    };
  },
  columns: [
    { key: 'poly', label: 'polygon length', digits: 4 },
    { key: 'error', label: 'error (%)', digits: 3 },
    { key: 'yours', label: 'your error (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'error', {
      xDomain: [0, 36],
      yDomain: [0, 8],
      xLabel: 'number of chords n',
      yLabel: 'error (%)',
      curve: Array.from({ length: 33 }, (_, i) => 4 + i).map((n) => [n, ((ELLIPSE_LENGTH - polygonLength(n)) / ELLIPSE_LENGTH) * 100] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Area and angle excess of spherical triangles                      */
/* ================================================================== */

type V3 = [number, number, number];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const det = (a: V3, b: V3, c: V3) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);

/** The triangle with one vertex at the north pole and two at colatitude θ₀, longitudes 0° and 90°. */
export function triangle(colat: number): [V3, V3, V3] {
  const t = rad(colat);
  return [
    [0, 0, 1],
    [Math.sin(t), 0, Math.cos(t)],
    [0, Math.sin(t), Math.cos(t)],
  ];
}
/** Interior angle at P of the geodesic triangle PQR on the unit sphere. */
function angleAt(P: V3, Q: V3, R: V3): number {
  const tq = Q.map((q, i) => q - dot(P, Q) * P[i]) as V3;
  const tr = R.map((x, i) => x - dot(P, R) * P[i]) as V3;
  return Math.acos(Math.max(-1, Math.min(1, dot(tq, tr) / Math.sqrt(dot(tq, tq) * dot(tr, tr)))));
}
/** Sum of the three angles, in radians. */
export function angleSum(colat: number): number {
  const [A, B, C] = triangle(colat);
  return angleAt(A, B, C) + angleAt(B, C, A) + angleAt(C, A, B);
}
export const SPHERE_POINTS = 20000;
/** Scatters points uniformly on the sphere (z uniform, by Archimedes) and counts those inside the triangle. */
export function sphereRun(colat: number, seed: number) {
  const r = rng(seed);
  const [A, B, C] = triangle(colat);
  const s = Math.sign(det(A, B, C));
  let inside = 0;
  for (let i = 0; i < SPHERE_POINTS; i++) {
    const z = 2 * r() - 1;
    const ph = 2 * Math.PI * r();
    const q = Math.sqrt(1 - z * z);
    const p: V3 = [q * Math.cos(ph), q * Math.sin(ph), z];
    if (Math.sign(det(A, B, p)) === s && Math.sign(det(B, C, p)) === s && Math.sign(det(C, A, p)) === s) inside++;
  }
  return { inside, area: (4 * Math.PI * inside) / SPHERE_POINTS };
}

const SPH_WAY = [
  { text: 'Scatter points uniformly over the sphere and count the share inside the triangle', score: 1, why: 'The share inside, times 4π, estimates the area without any formula.' },
  { text: 'Scatter points uniformly in latitude and longitude', score: 0.3, why: 'That crowds points near the poles; uniform height z (Archimedes) is what gives uniform area.' },
];

function Globe({ colat, cursor }: { colat: number; cursor: number }) {
  const [, B, C] = triangle(colat);
  const P = (v: V3): [number, number] => [150 + 60 * (v[1] - 0.5 * v[0]), 75 - 60 * (v[2] - 0.3 * v[0])];
  const arc = (u: V3, v: V3) =>
    Array.from({ length: 21 }, (_, i) => {
      const t = i / 20;
      const w = u.map((x, k) => (1 - t) * x + t * v[k]) as V3;
      const n = Math.sqrt(dot(w, w));
      return P(w.map((x) => x / n) as V3);
    });
  const A: V3 = [0, 0, 1];
  const pts = [...arc(A, B), ...arc(B, C), ...arc(C, A)];
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The spherical triangle on the globe">
      <circle cx="150" cy="75" r="60" fill={BEIGE} stroke={INK} strokeWidth="0.6" />
      <path d={pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + 'Z'} fill={WINE} opacity="0.5" stroke={WINE} />
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(0)}`}</text>
    </svg>
  );
}

export const SphereTriangles = makePractical({
  id: 'sphere-triangles',
  recordTitle: 'Area of spherical triangles against their angle excess',
  conditionLabel: 'colatitude θ₀',
  conditions: [30, 60, 90, 120].map((c) => ({ value: c, label: `θ₀ = ${c}°` })),
  summaryKey: 'area',
  predict: {
    question: 'On the unit sphere, how does the area of a geodesic triangle compare with its angle sum minus π?',
    options: ['They are equal', 'The area is always smaller', 'They are unrelated'],
    answer: 0,
    explain: 'Gauss–Bonnet with K = 1: angle sum − π = area.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      The triangle has one corner at the north pole and two at colatitude θ₀, a quarter-turn apart in longitude. Your browser scatters {fmtN(SPHERE_POINTS)} random points over the unit sphere, counts those inside, and computes the three angles from the corners.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you estimate the area?', why: 'A random sample estimates the share of the sphere the triangle covers.', options: SPH_WAY }),
    (ctx) => {
      const e = sphereRun(ctx.cond, ctx.seed);
      return {
        id: 'inside',
        kind: 'tune',
        title: 'Count the points inside',
        instruction: `${fmtN(e.inside)} of the ${fmtN(SPHERE_POINTS)} points fell inside the triangle. Set the dial to that count.`,
        why: 'The share inside times 4π estimates the area.',
        min: 0,
        max: 12000,
        step: 1,
        start: 6000,
        unit: 'points',
        control: 'Points inside',
        truth: e.inside,
        tolerance: 0.5,
        art: (v) => <Globe colat={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => {
      const e = sphereRun(ctx.cond, ctx.seed);
      return {
        id: 'area',
        kind: 'read',
        title: 'Estimate the area',
        instruction: `Compute 4π × ${fmtN(e.inside)} / ${fmtN(SPHERE_POINTS)} (three decimals). The angles add up to ${((angleSum(ctx.cond) * 180) / Math.PI).toFixed(2)}°.`,
        why: 'Compare it with the angle excess, angle sum − π.',
        art: <div className="pk-formula">4π × {e.inside} / {SPHERE_POINTS} = ?</div>,
        truth: e.area,
        tolerance: 0.003,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const e = sphereRun(ctx.cond, ctx.seed);
    const excess = angleSum(ctx.cond) - Math.PI;
    return {
      row: { area: e.area, excess, yours: num(ctx, 'area', e.area) },
      headline: (
        <p style={{ margin: 0 }}>
          The random points give an area of <strong>{e.area.toFixed(3)}</strong>; the angle excess is {excess.toFixed(3)}. The difference, {(e.area - excess).toFixed(3)}, is sampling noise of about ±{(4 * Math.PI * Math.sqrt((e.inside / SPHERE_POINTS) * (1 - e.inside / SPHERE_POINTS) / SPHERE_POINTS)).toFixed(3)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'area', label: 'area from points', digits: 3 },
    { key: 'excess', label: 'angle excess', digits: 3 },
    { key: 'yours', label: 'your area', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'area', {
      xDomain: [20, 130],
      yDomain: [0, 4],
      xLabel: 'colatitude θ₀ (°)',
      yLabel: 'area',
      curve: Array.from({ length: 101 }, (_, i) => 25 + i).map((c) => [c, angleSum(c) - Math.PI] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. Parallel transport round a circle of latitude                     */
/* ================================================================== */

export const TRANSPORT_STEPS = 360;
/**
 * Integrates the parallel-transport equations da/dφ = cos θ₀ b, db/dφ = −cos θ₀ a
 * (components in the orthonormal frame e_θ, e_φ) once round the circle at
 * colatitude θ₀ by fourth-order Runge–Kutta, starting from e_θ, and returns
 * the anticlockwise angle from the start vector to the result, in degrees.
 */
export function transport(colat: number): number {
  const c = Math.cos(rad(colat));
  const f = (v: [number, number]): [number, number] => [c * v[1], -c * v[0]];
  let v: [number, number] = [1, 0];
  const h = (2 * Math.PI) / TRANSPORT_STEPS;
  for (let i = 0; i < TRANSPORT_STEPS; i++) {
    const k1 = f(v);
    const k2 = f([v[0] + (h / 2) * k1[0], v[1] + (h / 2) * k1[1]]);
    const k3 = f([v[0] + (h / 2) * k2[0], v[1] + (h / 2) * k2[1]]);
    const k4 = f([v[0] + h * k3[0], v[1] + h * k3[1]]);
    v = [v[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), v[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }
  const deg = (Math.atan2(v[1], v[0]) * 180) / Math.PI;
  return ((deg % 360) + 360) % 360;
}
/** The enclosed area 2π(1 − cos θ₀), as an angle in degrees modulo 360. */
export const capDegrees = (colat: number) => ((360 * (1 - Math.cos(rad(colat)))) % 360 + 360) % 360;

const PT_WAY = [
  { text: 'Move the vector step by step, keeping its covariant derivative zero (no turning within the surface)', score: 1, why: 'That is parallel transport.' },
  { text: 'Keep the vector pointing at the same compass direction all the way round', score: 0.2, why: 'That keeps the angle to the frame fixed, so the vector would come back unchanged; it is not parallel transport.' },
];

function Cap({ colat, cursor }: { colat: number; cursor: number }) {
  const t = rad(colat);
  const y = 75 - 60 * Math.cos(t);
  const w = 60 * Math.sin(t);
  const a = rad(cursor);
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="The circle of latitude and the returned vector">
      <circle cx="110" cy="75" r="60" fill={BEIGE} stroke={INK} strokeWidth="0.6" />
      <ellipse cx="110" cy={y} rx={w} ry={w * 0.25} fill="none" stroke={WINE} strokeWidth="1.4" />
      <line x1="230" y1="75" x2="230" y2="35" stroke={SAGE} strokeWidth="2" />
      <line x1="230" y1="75" x2={230 + 40 * Math.sin(a)} y2={75 - 40 * Math.cos(a)} stroke={WINE} strokeWidth="2" />
      <text x="290" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(1)}°`}</text>
    </svg>
  );
}

export const ParallelTransport = makePractical({
  id: 'parallel-transport',
  recordTitle: 'Holonomy of circles of latitude',
  conditionLabel: 'colatitude θ₀',
  conditions: [30, 45, 60, 75].map((c) => ({ value: c, label: `θ₀ = ${c}°` })),
  summaryKey: 'turn',
  predict: {
    question: 'A vector is parallel-transported once round the circle at colatitude 60° on a sphere. Through what angle has it turned when it comes back?',
    options: ['0°: parallel transport never turns a vector', '180°: the angle is the enclosed area, π', '360°'],
    answer: 1,
    explain: 'The holonomy equals the enclosed curvature: area 2π(1 − cos 60°) = π for the unit sphere.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser integrates the parallel-transport equations round the circle at colatitude θ₀ on the unit sphere, using {TRANSPORT_STEPS} Runge–Kutta steps, and reports how far the vector has turned relative to the frame it started in.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you carry the vector round?', why: 'Parallel transport is defined by ∇_γ′V = 0.', options: PT_WAY }),
    (ctx) => {
      const turn = transport(ctx.cond);
      return {
        id: 'turn',
        kind: 'tune',
        title: 'Read the turn',
        instruction: `After one circuit the vector has turned through ${turn.toFixed(1)}° anticlockwise. Set the dial to that angle.`,
        why: 'The returned vector is compared with the starting one in the same tangent plane.',
        min: 0,
        max: 360,
        step: 0.1,
        start: 0,
        unit: '°',
        control: 'Turn',
        truth: turn,
        tolerance: 0.1,
        art: (v) => <Cap colat={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'cap',
      kind: 'read',
      title: 'Compute the enclosed area',
      instruction: `Compute the area of the cap inside the circle, 2π(1 − cos ${ctx.cond}°), and convert it to degrees (one decimal).`,
      why: 'Gauss–Bonnet predicts the turn equals the enclosed curvature, here the area since K = 1.',
      art: <div className="pk-formula">2π(1 − cos {ctx.cond}°) × 180/π = ?</div>,
      truth: capDegrees(ctx.cond),
      tolerance: 0.1,
      unit: '°',
    }),
  ],
  outcome: (ctx) => {
    const turn = transport(ctx.cond);
    return {
      row: { turn, cap: capDegrees(ctx.cond), yours: num(ctx, 'cap', capDegrees(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          Round the circle at colatitude {ctx.cond}° the vector turned <strong>{turn.toFixed(2)}°</strong>; the cap it encloses has area {capDegrees(ctx.cond).toFixed(2)}° in angle units. Curvature enclosed equals rotation.
        </p>
      ),
    };
  },
  columns: [
    { key: 'turn', label: 'turn (°)', digits: 2 },
    { key: 'cap', label: 'enclosed area (°)', digits: 2 },
    { key: 'yours', label: 'your area (°)', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'turn', {
      xDomain: [20, 85],
      yDomain: [0, 300],
      xLabel: 'colatitude θ₀ (°)',
      yLabel: 'turn (°)',
      curve: Array.from({ length: 61 }, (_, i) => 22 + i).map((c) => [c, capDegrees(c)] as [number, number]),
    }),
});
