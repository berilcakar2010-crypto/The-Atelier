/**
 * Plasma Physics practicals. Each one runs the real computation in the
 * browser: a charged particle pushed by the Boris algorithm through a
 * field whose strength grows across it, to measure the grad-B drift; 400
 * seeded particles in a magnetic mirror, counted as they escape through
 * the ends; and a one-dimensional particle-in-cell plasma of 2048
 * electrons, whose oscillation is timed from the zero crossings of its
 * field. Units are normalised: charge, mass and the reference field are 1,
 * and for the plasma ε₀ = e = mₑ = 1, so ω_pe = √n₀. Randomness comes from
 * a seeded Park–Miller generator, so every run of a condition gives the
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

type V3 = [number, number, number];

/** One Boris rotation of velocity v in field B (q/m = 1) over a step dt. */
export function borisRotate(v: V3, B: V3, dt: number): V3 {
  const h = dt / 2;
  const tx = B[0] * h;
  const ty = B[1] * h;
  const tz = B[2] * h;
  const t2 = tx * tx + ty * ty + tz * tz;
  const sx = (2 * tx) / (1 + t2);
  const sy = (2 * ty) / (1 + t2);
  const sz = (2 * tz) / (1 + t2);
  const px = v[0] + (v[1] * tz - v[2] * ty);
  const py = v[1] + (v[2] * tx - v[0] * tz);
  const pz = v[2] + (v[0] * ty - v[1] * tx);
  return [v[0] + (py * sz - pz * sy), v[1] + (pz * sx - px * sz), v[2] + (px * sy - py * sx)];
}

/* ================================================================== */
/* 1. Grad-B drift                                                      */
/* ================================================================== */

export const GRADB = { dt: 0.02, periods: 50, x0: -1 };

/**
 * A unit charge with unit speed gyrating about x ≈ 0 in B_z = 1 + x/L.
 * Returns the measured guiding-centre drift along y and the first-order
 * prediction W⊥/(qBL) = 1/(2L).
 */
export function gradBDrift(L: number) {
  const { dt, periods, x0 } = GRADB;
  const steps = Math.round((periods * 2 * Math.PI) / dt);
  let x = x0;
  let y = 0;
  let v: V3 = [0, 1, 0];
  const gy0 = y - v[0] / (1 + x / L);
  const path: [number, number][] = [];
  for (let i = 0; i < steps; i++) {
    v = borisRotate(v, [0, 0, 1 + x / L], dt);
    x += v[0] * dt;
    y += v[1] * dt;
    if (i % 20 === 0 && i < 3000) path.push([x, y]);
  }
  const gy = y - v[0] / (1 + x / L);
  const T = steps * dt;
  const drift = (gy - gy0) / T;
  const theory = 1 / (2 * L);
  return { drift, theory, ratio: drift / theory, steps, energy: v[0] * v[0] + v[1] * v[1] + v[2] * v[2], path };
}

const GRADB_WAY = [
  { text: 'Push the particle step by step through the real field and track its guiding centre, x + v_y/Ω and y − v_x/Ω', score: 1, why: 'The guiding centre removes the fast gyration and leaves the slow drift.' },
  { text: 'Track the particle’s own y coordinate at a random moment', score: 0, why: 'The gyration swings y by a whole Larmor radius, hiding the drift.' },
];

function OrbitArt({ path }: { path: [number, number][] }) {
  const ys = path.map((p) => p[1]);
  const ymax = Math.max(1, ...ys);
  const k = Math.min(60, 260 / (ymax + 2.4));
  const sx = (x: number) => 150 + x * k;
  const sy = (y: number) => 10 + (y + 1.2) * k;
  return (
    <svg viewBox="0 0 300 280" width="100%" style={{ maxWidth: 260 }} aria-label="A gyrating orbit creeping along y in a field that grows to the right">
      <line x1="10" y1="275" x2="290" y2="275" stroke={INK} strokeWidth="0.6" />
      <text x="200" y="270" fontSize="8" fill={INK}>B stronger →</text>
      <polyline fill="none" stroke={WINE} strokeWidth="0.8" points={path.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} />
      <circle cx={sx(path[0][0])} cy={sy(path[0][1])} r="2.5" fill={SAGE} />
    </svg>
  );
}

const gradbCache = new Map<number, ReturnType<typeof gradBDrift>>();
const gradb = (L: number) => {
  if (!gradbCache.has(L)) gradbCache.set(L, gradBDrift(L));
  return gradbCache.get(L) as ReturnType<typeof gradBDrift>;
};

export const GradBDrift = makePractical({
  id: 'gradb-drift',
  recordTitle: 'A particle drifting in a field gradient',
  conditionLabel: 'gradient length L (Larmor radii)',
  conditions: [5, 10, 20, 40].map((L) => ({ value: L, label: `L = ${L}` })),
  summaryKey: 'drift',
  predict: {
    question: 'A particle gyrates in a field B = 1 + x/L. If the gradient length L doubles, what happens to its grad-B drift?',
    options: ['It doubles', 'It halves', 'It is unchanged'],
    answer: 1,
    explain: 'v = W⊥/(qBL) is inversely proportional to L.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser pushes one unit charge (unit mass, unit speed, Larmor radius 1) through the field B_z = 1 + x/L with the Boris algorithm, {GRADB.periods} gyrations at a step of {GRADB.dt}. The drift is how far the guiding centre moves along y, divided by the time.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the drift?', why: 'Drifts are slow motions hidden under fast gyration.', options: GRADB_WAY }),
    (ctx) => {
      const g = gradb(ctx.cond);
      return {
        id: 'drift',
        kind: 'tune',
        title: 'Read the drift speed',
        instruction: `Over ${g.steps.toLocaleString('en')} steps the guiding centre moves along y at ${g.drift.toFixed(5)} (in units of the particle speed). Set the dial to it.`,
        why: `The Boris push keeps the speed exactly: |v|² = ${g.energy.toFixed(12)} at the end.`,
        min: 0,
        max: 0.2,
        step: 0.00001,
        start: 0.15,
        unit: 'v',
        control: 'v_∇B',
        truth: g.drift,
        tolerance: 0.0001,
        art: () => <OrbitArt path={g.path} />,
      };
    },
    (ctx) => {
      const g = gradb(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the drift formula',
        instruction: `The first-order formula W⊥/(qBL) = 1/(2L) gives ${g.theory.toFixed(5)}. Enter the ratio of the measured drift to it (four decimals).`,
        why: 'The formula assumes the field changes little across one orbit; the error shrinks as the Larmor radius over L falls.',
        art: <div className="pk-formula">{g.drift.toFixed(5)} / {g.theory.toFixed(5)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = gradb(ctx.cond);
    return {
      row: { drift: g.drift, theory: g.theory, ratio: g.ratio, yours: num(ctx, 'drift', g.drift) },
      headline: (
        <p style={{ margin: 0 }}>
          With L = {ctx.cond} the guiding centre drifts at <strong>{g.drift.toFixed(4)}</strong>; the formula 1/(2L) gives {g.theory.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'drift', label: 'measured drift', digits: 5 },
    { key: 'theory', label: '1/(2L)', digits: 5 },
    { key: 'ratio', label: 'measured / formula', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'drift', {
      xDomain: [0, 45],
      yDomain: [0, 0.12],
      xLabel: 'gradient length L (dashed: 1/(2L))',
      yLabel: 'drift speed',
      curve: Array.from({ length: 41 }, (_, i) => {
        const L = 4 + i;
        return [L, 1 / (2 * L)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Magnetic mirror losses                                            */
/* ================================================================== */

export const MIRROR = { particles: 400, Lm: 50, dt: 0.05, tMax: 600 };

/** Isotropic unit velocities from a seeded generator (rejection inside the unit ball). */
export function isotropic(seed: number, n: number): V3[] {
  const rnd = parkMiller(seed);
  const out: V3[] = [];
  while (out.length < n) {
    const a = 2 * rnd() - 1;
    const b = 2 * rnd() - 1;
    const c = 2 * rnd() - 1;
    const r2 = a * a + b * b + c * c;
    if (r2 > 1 || r2 < 1e-6) continue;
    const m = Math.sqrt(r2);
    out.push([a / m, b / m, c / m]);
  }
  return out;
}

/**
 * 400 particles start at the centre of the mirror field B_z = 1 + (R − 1)(z/L)²
 * (with the radial components that keep ∇·B = 0) and are pushed until they
 * pass a throat at |z| = L or time runs out.
 */
export function mirrorRun(R: number) {
  const { particles, Lm, dt, tMax } = MIRROR;
  const k = (R - 1) / (Lm * Lm);
  const steps = Math.round(tMax / dt);
  const vs = isotropic(4200 + R, particles);
  let lost = 0;
  let inCone = 0;
  for (const v0 of vs) {
    if (v0[0] * v0[0] + v0[1] * v0[1] < 1 / R) inCone++;
    let v: V3 = [v0[0], v0[1], v0[2]];
    let x = 0;
    let y = 0;
    let z = 0;
    for (let s = 0; s < steps; s++) {
      const d = 2 * k * z;
      v = borisRotate(v, [(-x / 2) * d, (-y / 2) * d, 1 + k * z * z], dt);
      x += v[0] * dt;
      y += v[1] * dt;
      z += v[2] * dt;
      if (Math.abs(z) > Lm) {
        lost++;
        break;
      }
    }
  }
  const frac = lost / particles;
  const theory = 1 - Math.sqrt(1 - 1 / R);
  return { frac, theory, cone: inCone / particles, se: Math.sqrt((theory * (1 - theory)) / particles), lost };
}

const MIRROR_WAY = [
  { text: 'Launch particles in random directions from the centre and count how many escape through the throats', score: 1, why: 'Counting escapes measures the loss cone directly, without assuming μ is conserved.' },
  { text: 'Launch every particle straight along the axis', score: 0, why: 'Those all sit inside the loss cone and escape; the count says nothing about the cone’s size.' },
];

function MirrorArt({ R }: { R: number }) {
  const pts = Array.from({ length: 61 }, (_, i) => {
    const z = -1 + i / 30;
    const B = 1 + (R - 1) * z * z;
    return `${150 + z * 130},${110 - (B / R) * 90}`;
  });
  return (
    <svg viewBox="0 0 300 130" width="100%" style={{ maxWidth: 400 }} aria-label="Field strength rising from the centre of the mirror to its two throats">
      <line x1="20" y1="110" x2="280" y2="110" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={pts.join(' ')} />
      <text x="120" y="124" fontSize="8" fill={INK}>z (throats at ±L)</text>
      <text x="24" y="16" fontSize="8" fill={INK}>B/B_max, mirror ratio {R}</text>
    </svg>
  );
}

const mirrorCache = new Map<number, ReturnType<typeof mirrorRun>>();
const mirror = (R: number) => {
  if (!mirrorCache.has(R)) mirrorCache.set(R, mirrorRun(R));
  return mirrorCache.get(R) as ReturnType<typeof mirrorRun>;
};

export const MirrorLoss = makePractical({
  id: 'mirror-loss',
  recordTitle: 'Particles escaping a magnetic mirror',
  conditionLabel: 'mirror ratio R_m',
  conditions: [2, 4, 8, 16].map((r) => ({ value: r, label: `R_m = ${r}` })),
  summaryKey: 'frac',
  predict: {
    question: 'Particles start in random directions at the centre of a magnetic mirror. As the mirror ratio grows from 2 to 16, what happens to the fraction that escapes?',
    options: ['It grows', 'It falls but stays above zero', 'It falls to zero'],
    answer: 1,
    explain: 'The loss cone sin²θ < 1/R_m narrows but never closes.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser launches {MIRROR.particles} particles of unit speed in seeded random directions from the centre of a mirror field, with Larmor radius 1 and throats {MIRROR.Lm} units away, and pushes each with the Boris algorithm for up to {MIRROR.tMax} time units. A particle that passes a throat counts as lost.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the losses?', why: 'An isotropic launch samples every pitch angle fairly.', options: MIRROR_WAY }),
    (ctx) => {
      const g = mirror(ctx.cond);
      return {
        id: 'frac',
        kind: 'tune',
        title: 'Read the lost fraction',
        instruction: `${g.lost} of ${MIRROR.particles} particles passed a throat. Set the dial to the fraction lost.`,
        why: `Of the launched directions, ${(g.cone * 100).toFixed(2)} % lie inside the loss cone sin²θ < 1/R_m.`,
        min: 0,
        max: 0.5,
        step: 0.0025,
        start: 0.5,
        unit: '',
        control: 'lost',
        truth: g.frac,
        tolerance: 0.001,
        art: () => <MirrorArt R={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = mirror(ctx.cond);
      return {
        id: 'diff',
        kind: 'read',
        title: 'Compare with the loss-cone formula',
        instruction: `For an isotropic plasma the loss cone holds 1 − √(1 − 1/R_m) = ${g.theory.toFixed(4)}. Enter the measured fraction minus this (four decimals).`,
        why: `With ${MIRROR.particles} particles the sampling error is about ${g.se.toFixed(4)}.`,
        art: <div className="pk-formula">{g.frac.toFixed(4)} − {g.theory.toFixed(4)} = ?</div>,
        truth: g.frac - g.theory,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mirror(ctx.cond);
    return {
      row: { frac: g.frac, theory: g.theory, cone: g.cone, yours: num(ctx, 'frac', g.frac) },
      headline: (
        <p style={{ margin: 0 }}>
          With R_m = {ctx.cond}, <strong>{(g.frac * 100).toFixed(1)} %</strong> of the particles escaped; the loss-cone formula gives {(g.theory * 100).toFixed(1)} %.
        </p>
      ),
    };
  },
  columns: [
    { key: 'frac', label: 'fraction lost', digits: 4 },
    { key: 'theory', label: '1 − √(1 − 1/R_m)', digits: 4 },
    { key: 'cone', label: 'launched inside the cone', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'frac', {
      xDomain: [0, 18],
      yDomain: [0, 0.4],
      xLabel: 'mirror ratio R_m (dashed: loss-cone formula)',
      yLabel: 'fraction lost',
      curve: Array.from({ length: 33 }, (_, i) => {
        const R = 1.5 + i * 0.5;
        return [R, 1 - Math.sqrt(1 - 1 / R)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Plasma oscillation in a particle-in-cell code                     */
/* ================================================================== */

export const PIC = { cells: 64, electrons: 2048, amp: 0.01, dt: 0.05, steps: 800 };

/**
 * Cold electrons on a fixed ion background in a periodic box of length 2π,
 * displaced by A sin x. Cloud-in-cell weighting, Gauss’s law on the grid and
 * a leapfrog push. Returns ω from the zero crossings of the mode-1 field.
 */
export function picRun(n0: number) {
  const { cells: Ng, electrons: N, amp, dt, steps } = PIC;
  const L = 2 * Math.PI;
  const dx = L / Ng;
  const w = (n0 * L) / N;
  const x = new Float64Array(N);
  const v = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const x0 = ((i + 0.5) * L) / N;
    x[i] = x0 + amp * Math.sin(x0);
  }
  const rho = new Float64Array(Ng);
  const Eh = new Float64Array(Ng);
  const En = new Float64Array(Ng);
  const E1: number[] = [];
  for (let s = 0; s < steps; s++) {
    rho.fill(n0);
    for (let i = 0; i < N; i++) {
      const g = x[i] / dx;
      let j = Math.floor(g);
      const f = g - j;
      j %= Ng;
      rho[j] -= (w * (1 - f)) / dx;
      rho[(j + 1) % Ng] -= (w * f) / dx;
    }
    let acc = 0;
    for (let j = 0; j < Ng; j++) {
      acc += rho[j] * dx;
      Eh[j] = acc;
    }
    let mean = 0;
    for (let j = 0; j < Ng; j++) {
      En[j] = (Eh[(j + Ng - 1) % Ng] + Eh[j]) / 2;
      mean += En[j];
    }
    mean /= Ng;
    let e1 = 0;
    for (let j = 0; j < Ng; j++) {
      En[j] -= mean;
      e1 += En[j] * Math.sin(j * dx);
    }
    E1.push((e1 * 2) / Ng);
    for (let i = 0; i < N; i++) {
      const g = x[i] / dx;
      let j = Math.floor(g);
      const f = g - j;
      j %= Ng;
      const Ei = En[j] * (1 - f) + En[(j + 1) % Ng] * f;
      v[i] -= Ei * dt;
      let xi = x[i] + v[i] * dt;
      if (xi < 0) xi += L;
      else if (xi >= L) xi -= L;
      x[i] = xi;
    }
  }
  const cross: number[] = [];
  for (let s = 1; s < steps; s++) {
    const a = E1[s - 1];
    const b = E1[s];
    if (a < 0 !== b < 0) cross.push((s - 1 + a / (a - b)) * dt);
  }
  const omega = (Math.PI * (cross.length - 1)) / (cross[cross.length - 1] - cross[0]);
  const wp = Math.sqrt(n0);
  return { omega, wp, ratio: omega / wp, crossings: cross.length, e0: E1[0], trace: E1.filter((_, i) => i % 4 === 0) };
}

const PIC_WAY = [
  { text: 'Displace the electrons slightly, let the grid field pull them back, and time the oscillation from the zero crossings of the field', score: 1, why: 'Zero crossings come every half period, so they time the oscillation without fitting.' },
  { text: 'Read the frequency from the size of the initial field', score: 0, why: 'The amplitude depends on the displacement, not on how fast the plasma oscillates.' },
];

function TraceArt({ trace }: { trace: number[] }) {
  const m = Math.max(...trace.map(Math.abs)) || 1;
  const pts = trace.map((e, i) => `${10 + (i / (trace.length - 1)) * 280},${50 - (e / m) * 38}`);
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 400 }} aria-label="The plasma’s field oscillating in time">
      <line x1="10" y1="50" x2="290" y2="50" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={pts.join(' ')} />
      <text x="12" y="96" fontSize="8" fill={INK}>time → (mode-1 field)</text>
    </svg>
  );
}

const picCache = new Map<number, ReturnType<typeof picRun>>();
const pic = (n: number) => {
  if (!picCache.has(n)) picCache.set(n, picRun(n));
  return picCache.get(n) as ReturnType<typeof picRun>;
};

export const PlasmaOscillation = makePractical({
  id: 'plasma-oscillation',
  recordTitle: 'Timing a plasma oscillation',
  conditionLabel: 'density n₀',
  conditions: [0.25, 1, 2.25, 4].map((n) => ({ value: n, label: `n₀ = ${n}` })),
  summaryKey: 'omega',
  predict: {
    question: 'Electrons in a cold plasma are displaced and released. If the density is quadrupled, what happens to the oscillation frequency?',
    options: ['It doubles', 'It quadruples', 'It is unchanged'],
    answer: 0,
    explain: 'ω_pe = √(n₀e²/ε₀mₑ) grows as √n₀.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs a one-dimensional particle-in-cell plasma: {PIC.electrons.toLocaleString('en')} electrons on {PIC.cells} grid cells over a periodic box of length 2π, with a fixed ion background. Each step spreads the electron charge onto the grid, solves Gauss’s law for the field, and moves the electrons. They start displaced by {PIC.amp} sin x and at rest; {PIC.steps} steps of {PIC.dt} follow.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you measure the oscillation frequency?', why: 'The field reverses sign twice in every period.', options: PIC_WAY }),
    (ctx) => {
      const g = pic(ctx.cond);
      return {
        id: 'omega',
        kind: 'tune',
        title: 'Read the frequency',
        instruction: `The field crossed zero ${g.crossings} times; from the first to the last crossing the frequency is ${g.omega.toFixed(5)}. Set the dial to it.`,
        why: 'Consecutive zero crossings are half a period apart, so ω = π × (crossings − 1)/(time between first and last).',
        min: 0,
        max: 2.5,
        step: 0.0001,
        start: 2.4,
        unit: 'rad per time unit',
        control: 'ω',
        truth: g.omega,
        tolerance: 0.001,
        art: () => <TraceArt trace={g.trace} />,
      };
    },
    (ctx) => {
      const g = pic(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the plasma frequency',
        instruction: `In these units ω_pe = √n₀ = ${g.wp.toFixed(4)}. Enter ω/ω_pe (four decimals).`,
        why: 'The grid smooths the charge and field a little, which lowers ω by about 0.1 %; the leapfrog step raises it slightly at high density.',
        art: <div className="pk-formula">{g.omega.toFixed(5)} / {g.wp.toFixed(4)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = pic(ctx.cond);
    return {
      row: { omega: g.omega, wp: g.wp, ratio: g.ratio, yours: num(ctx, 'omega', g.omega) },
      headline: (
        <p style={{ margin: 0 }}>
          With n₀ = {ctx.cond} the plasma oscillates at <strong>ω = {g.omega.toFixed(4)}</strong>; √n₀ = {g.wp.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'omega', label: 'measured ω', digits: 5 },
    { key: 'wp', label: 'ω_pe = √n₀', digits: 4 },
    { key: 'ratio', label: 'ω/ω_pe', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'omega', {
      xDomain: [0, 4.5],
      yDomain: [0, 2.3],
      xLabel: 'density n₀ (dashed: √n₀)',
      yLabel: 'oscillation frequency ω',
      curve: Array.from({ length: 46 }, (_, i) => {
        const n = i * 0.1;
        return [n, Math.sqrt(n)] as [number, number];
      }),
    }),
});
