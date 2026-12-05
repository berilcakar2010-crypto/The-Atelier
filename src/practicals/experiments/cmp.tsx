/**
 * Condensed Matter Physics practicals. Each one runs the real computation
 * in the browser: 2000 seeded Drude electrons accelerated by a field and
 * stopped by random collisions, timed to give the drift velocity; the
 * normal modes of a ring of 48 atoms with alternating masses, found by
 * diagonalising the dynamical matrix with Jacobi rotations; and a 24 × 24
 * Ising ferromagnet sampled by the Metropolis algorithm. Randomness comes
 * from a seeded Park–Miller generator, so every run of a condition gives
 * the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Drude drift                                                       */
/* ================================================================== */

export const DRUDE = { electrons: 2000, flights: 200, E: 1, qm: 1.602176634e-19 / 9.1093837015e-31 };

/** Seeded Drude electrons in a field of 1 V/m with mean free time tau (fs). Drift velocity in mm/s. */
export function drudeDrift(tauFs: number) {
  const { electrons, flights, E, qm } = DRUDE;
  const tau = tauFs * 1e-15;
  const a = qm * E;
  const total = flights * tau;
  const rnd = parkMiller(1600 + Math.round(tauFs));
  let x = 0;
  let n = 0;
  for (let i = 0; i < electrons; i++) {
    let t = 0;
    for (;;) {
      const dt = -tau * Math.log(1 - rnd());
      const step = Math.min(dt, total - t);
      x += 0.5 * a * step * step;
      n++;
      t += dt;
      if (t >= total) break;
    }
  }
  const vd = x / (electrons * total);
  const vth = a * tau;
  return { vd: vd * 1e3, vth: vth * 1e3, ratio: vd / vth, expect: 1 - 1 / flights, flights: n, se: Math.sqrt(5 / n) };
}

const DRUDE_WAY = [
  { text: 'Let each electron accelerate freely, stop it at random collision times drawn with mean τ, and divide the total distance by the total time', score: 1, why: 'This is exactly Drude’s picture of conduction.' },
  { text: 'Let the electrons accelerate without collisions and take their final speed', score: 0, why: 'Without collisions the current would grow forever; there would be no resistance.' },
];

function DrudeArt({ tau }: { tau: number }) {
  const rnd = parkMiller(77);
  let x = 10;
  const pts: string[] = ['10,60'];
  while (x < 290) {
    const dt = -Math.log(1 - rnd()) * (tau / 10);
    for (let k = 1; k <= 6; k++) {
      const s = (dt * k) / 6;
      pts.push(`${Math.min(290, x + 6 * s)},${60 - 40 * Math.min(1, (s * s) / 8)}`);
    }
    x += 6 * dt;
    pts.push(`${Math.min(290, x)},60`);
  }
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="An electron’s speed rising in the field and falling to zero at each collision">
      <line x1="10" y1="60" x2="290" y2="60" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.2" points={pts.join(' ')} />
      <text x="12" y="74" fontSize="8" fill={INK}>time →</text>
      <text x="12" y="14" fontSize="8" fill={INK}>speed along the field (mean τ = {tau} fs)</text>
    </svg>
  );
}

const drudeCache = new Map<number, ReturnType<typeof drudeDrift>>();
const drude = (t: number) => {
  if (!drudeCache.has(t)) drudeCache.set(t, drudeDrift(t));
  return drudeCache.get(t) as ReturnType<typeof drudeDrift>;
};

export const DrudeDrift = makePractical({
  id: 'drude-drift',
  recordTitle: 'Electrons drifting between collisions',
  conditionLabel: 'mean free time τ (fs)',
  conditions: [10, 20, 30, 40].map((t) => ({ value: t, label: `τ = ${t} fs` })),
  summaryKey: 'vd',
  predict: {
    question: 'Electrons in a field of 1 V/m collide at random with mean free time τ. If τ doubles, what happens to the drift velocity?',
    options: ['It halves', 'It doubles', 'It quadruples'],
    answer: 1,
    explain: 'v_d = eτE/m is proportional to τ.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser follows {DRUDE.electrons.toLocaleString('en')} electrons in a field of {DRUDE.E} V/m for {DRUDE.flights} mean free times each. Each electron accelerates at eE/m, and at seeded random moments (exponentially distributed with mean τ) a collision stops it dead. The drift velocity is the total distance over the total time.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the drift velocity?', why: 'Collisions are what turn steady acceleration into a steady current.', options: DRUDE_WAY }),
    (ctx) => {
      const g = drude(ctx.cond);
      return {
        id: 'vd',
        kind: 'tune',
        title: 'Read the drift velocity',
        instruction: `Over ${g.flights.toLocaleString('en')} free flights the electrons drift at ${g.vd.toFixed(4)} mm/s. Set the dial to it.`,
        why: 'Total distance over total time, averaged over all the electrons.',
        min: 0,
        max: 10,
        step: 0.0001,
        start: 9,
        unit: 'mm/s',
        control: 'v_d',
        truth: g.vd,
        tolerance: 0.001,
        art: () => <DrudeArt tau={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = drude(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with Drude',
        instruction: `Drude’s formula eτE/m gives ${g.vth.toFixed(4)} mm/s. Enter the ratio of the simulated drift to it (three decimals).`,
        why: `Each electron starts at rest, which costs one τ of drift in ${DRUDE.flights}, so expect 1 − 1/${DRUDE.flights} = ${(1 - 1 / DRUDE.flights).toFixed(3)}; the statistical error is about ${g.se.toFixed(4)}.`,
        art: <div className="pk-formula">{g.vd.toFixed(4)} / {g.vth.toFixed(4)} = ?</div>,
        truth: g.ratio,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = drude(ctx.cond);
    return {
      row: { vd: g.vd, vth: g.vth, ratio: g.ratio, yours: num(ctx, 'vd', g.vd) },
      headline: (
        <p style={{ margin: 0 }}>
          With τ = {ctx.cond} fs the electrons drift at <strong>{g.vd.toFixed(3)} mm/s</strong>; Drude’s eτE/m gives {g.vth.toFixed(3)} mm/s.
        </p>
      ),
    };
  },
  columns: [
    { key: 'vd', label: 'drift velocity (mm/s)', digits: 4 },
    { key: 'vth', label: 'eτE/m (mm/s)', digits: 4 },
    { key: 'ratio', label: 'simulated / formula', digits: 3 },
    { key: 'yours', label: 'your reading (mm/s)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'vd', {
      xDomain: [0, 45],
      yDomain: [0, 8],
      xLabel: 'mean free time τ, fs (dashed: eτE/m)',
      yLabel: 'drift velocity, mm/s',
      curve: [
        [0, 0],
        [45, DRUDE.qm * DRUDE.E * 45e-15 * 1e3],
      ],
    }),
});

/* ================================================================== */
/* 2. Normal modes of a diatomic ring                                   */
/* ================================================================== */

export const RING = { cells: 24, K: 10, m: 2e-26 };

/** Eigenvalues of a real symmetric matrix by cyclic Jacobi rotations, ascending. */
export function jacobiEigen(A0: number[][]) {
  const n = A0.length;
  const A = A0.map((row) => row.slice());
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] * A[p][q];
    if (off < 1e-26) break;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const theta = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const akp = A[k][p];
          const akq = A[k][q];
          A[k][p] = c * akp - s * akq;
          A[k][q] = s * akp + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k];
          const aqk = A[q][k];
          A[p][k] = c * apk - s * aqk;
          A[q][k] = s * apk + c * aqk;
        }
      }
    }
  }
  return A.map((row, i) => row[i]).sort((a, b) => a - b);
}

/** Normal modes of a ring of 24 cells, light mass m and heavy mass ratio × m, springs K. Frequencies in 10¹³ rad/s. */
export function ringModes(ratio: number) {
  const { cells, K, m } = RING;
  const n = 2 * cells;
  const mass = Array.from({ length: n }, (_, i) => (i % 2 ? ratio * m : m));
  // dynamical matrix scaled by 10⁻²⁶ so its entries are of order 1
  const D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => {
    if (i === j) return (2 * K) / mass[i] / 1e26;
    if ((i + 1) % n === j || (j + 1) % n === i) return -K / Math.sqrt(mass[i] * mass[j]) / 1e26;
    return 0;
  }));
  const w = jacobiEigen(D).map((l) => Math.sqrt(Math.max(l, 0) * 1e26) / 1e13);
  const acTop = w[cells - 1];
  const opBottom = w[cells];
  const opTop = w[n - 1];
  const M = ratio * m;
  return {
    w,
    acTop,
    opBottom,
    opTop,
    gap: opBottom - acTop,
    acEdge: Math.sqrt((2 * K) / M) / 1e13,
    opEdge: Math.sqrt((2 * K) / m) / 1e13,
    opZero: Math.sqrt(2 * K * (1 / m + 1 / M)) / 1e13,
  };
}

const RING_WAY = [
  { text: 'Write Newton’s law for every atom, build the dynamical matrix K/√(mᵢmⱼ) and find its eigenvalues ω²', score: 1, why: 'Each eigenvector is a normal mode; there are exactly as many as atoms.' },
  { text: 'Use the monatomic formula 2√(K/m)|sin(ka/2)| with the average mass', score: 0.2, why: 'An average mass hides the gap between the two branches.' },
];

function RingArt({ w }: { w: number[] }) {
  const top = Math.max(...w, 1e-9);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="The 48 mode frequencies in rising order">
      <line x1="10" y1="72" x2="290" y2="72" stroke={INK} strokeWidth="0.6" />
      {w.map((v, i) => (
        <circle key={i} cx={10 + (280 * i) / (w.length - 1)} cy={72 - (62 * v) / top} r="1.6" fill={i < w.length / 2 ? SAGE : WINE} />
      ))}
    </svg>
  );
}

const ringCache = new Map<number, ReturnType<typeof ringModes>>();
const ring = (r: number) => {
  if (!ringCache.has(r)) ringCache.set(r, ringModes(r));
  return ringCache.get(r) as ReturnType<typeof ringModes>;
};

export const ChainModes = makePractical({
  id: 'chain-modes',
  recordTitle: 'The gap in a diatomic chain',
  conditionLabel: 'mass ratio M/m',
  conditions: [1, 2, 3, 5].map((r) => ({ value: r, label: `M/m = ${r}` })),
  summaryKey: 'gap',
  predict: {
    question: 'A ring of 48 atoms alternates light (m) and heavy (M) masses joined by equal springs. As M/m grows from 1 to 5, what happens to the range of frequencies with no modes?',
    options: ['It stays at zero', 'It opens and widens', 'It closes'],
    answer: 1,
    explain: 'The gap runs from √(2K/M) to √(2K/m), which separate as M grows.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the 48 × 48 dynamical matrix of a ring of {RING.cells} cells (light mass {RING.m.toExponential(0)} kg, springs {RING.K} N/m), finds all 48 eigenvalues by Jacobi rotations, and sorts the frequencies. The lower 24 form the acoustic branch, the upper 24 the optical branch.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the vibration frequencies?', why: 'Coupled oscillators are solved by their normal modes.', options: RING_WAY }),
    (ctx) => {
      const g = ring(ctx.cond);
      return {
        id: 'gap',
        kind: 'tune',
        title: 'Read the gap',
        instruction: `The highest acoustic mode is at ${g.acTop.toFixed(4)} and the lowest optical mode at ${g.opBottom.toFixed(4)} × 10¹³ rad/s. Set the dial to the gap between them.`,
        why: `The zone-edge formulas √(2K/M) and √(2K/m) give ${g.acEdge.toFixed(4)} and ${g.opEdge.toFixed(4)}.`,
        min: 0,
        max: 3,
        step: 0.0001,
        start: 2.5,
        unit: '× 10¹³ rad/s',
        control: 'gap',
        truth: g.gap,
        tolerance: 0.001,
        art: () => <RingArt w={g.w} />,
      };
    },
    (ctx) => {
      const g = ring(ctx.cond);
      return {
        id: 'opTop',
        kind: 'read',
        title: 'Find the top of the optical branch',
        instruction: `Enter the highest of the 48 frequencies, in 10¹³ rad/s (four decimals). The k = 0 optical formula √(2K(1/m + 1/M)) gives ${g.opZero.toFixed(4)}.`,
        why: 'At k = 0 neighbouring atoms move against each other with the centre of mass at rest.',
        art: <div className="pk-formula">ω_max = ?</div>,
        truth: g.opTop,
        tolerance: 0.0005,
        unit: '× 10¹³ rad/s',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ring(ctx.cond);
    return {
      row: { gap: g.gap, acTop: g.acTop, opTop: g.opTop, yours: num(ctx, 'gap', g.gap) },
      headline: (
        <p style={{ margin: 0 }}>
          With M/m = {ctx.cond} no modes lie between {g.acTop.toFixed(3)} and {g.opBottom.toFixed(3)} × 10¹³ rad/s: a gap of <strong>{g.gap.toFixed(3)}</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'gap', label: 'gap (10¹³ rad/s)', digits: 4 },
    { key: 'acTop', label: 'acoustic top', digits: 4 },
    { key: 'opTop', label: 'optical top', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'gap', {
      xDomain: [0.5, 5.5],
      yDomain: [0, 2],
      xLabel: 'mass ratio M/m (dashed: √(2K/m) − √(2K/M))',
      yLabel: 'gap, 10¹³ rad/s',
      curve: Array.from({ length: 46 }, (_, i) => {
        const q = 1 + i * 0.1;
        return [q, Math.sqrt(20 / 2e-26) / 1e13 - Math.sqrt(20 / (q * 2e-26)) / 1e13] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. An Ising ferromagnet                                              */
/* ================================================================== */

export const ISING = { L: 24, warm: 300, sweeps: 1000, blocks: 20 };

/** Onsager’s spontaneous magnetisation of the square-lattice Ising model (J = k_B = 1). */
export const onsagerM = (T: number) => (T >= 2 / Math.log(1 + Math.SQRT2) ? 0 : (1 - Math.sinh(2 / T) ** -4) ** 0.125);

/** Metropolis simulation of a 24 × 24 periodic Ising model at temperature T (units of J/k_B), started all up. */
export function isingRun(T: number) {
  const { L, warm, sweeps, blocks } = ISING;
  const N = L * L;
  const s = new Int8Array(N).fill(1);
  const rnd = parkMiller(1700 + Math.round(T * 100));
  const acc = [Math.exp(-4 / T), Math.exp(-8 / T)];
  let M = N;
  const per = sweeps / blocks;
  const blockMeans: number[] = [];
  let blockSum = 0;
  for (let sw = 0; sw < warm + sweeps; sw++) {
    for (let i = 0; i < N; i++) {
      const x = i % L;
      const y = (i - x) / L;
      const nb = s[y * L + ((x + 1) % L)] + s[y * L + ((x + L - 1) % L)] + s[((y + 1) % L) * L + x] + s[((y + L - 1) % L) * L + x];
      const dE = 2 * s[i] * nb;
      const u = rnd();
      if (dE <= 0 || u < acc[dE / 4 - 1]) {
        s[i] = -s[i];
        M += 2 * s[i];
      }
    }
    if (sw >= warm) {
      blockSum += Math.abs(M) / N;
      if ((sw - warm + 1) % per === 0) {
        blockMeans.push(blockSum / per);
        blockSum = 0;
      }
    }
  }
  const mAbs = blockMeans.reduce((a, b) => a + b, 0) / blocks;
  const se = Math.sqrt(blockMeans.reduce((a, b) => a + (b - mAbs) ** 2, 0) / (blocks - 1) / blocks);
  const mOns = onsagerM(T);
  return { mAbs, se, mOns, diff: mAbs - mOns };
}

const ISING_WAY = [
  { text: 'Visit every spin in turn and flip it with probability min(1, e^(−ΔE/T)), then average |m| over many sweeps', score: 1, why: 'The Metropolis rule samples the Boltzmann distribution.' },
  { text: 'Solve the mean-field equation m = tanh(4m/T)', score: 0.3, why: 'Mean field ignores fluctuations and puts T_c at 4 instead of 2.269.' },
];

function IsingArt({ T }: { T: number }) {
  const L = 16;
  const rnd = parkMiller(900 + Math.round(T * 100));
  const up = Math.max(onsagerM(T), 0) * 0.5 + 0.5;
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="A patch of spins, mostly aligned at low temperature">
      {Array.from({ length: L * 4 }, (_, i) => (
        <rect key={i} x={10 + (i % (L * 2)) * 8.7} y={6 + Math.floor(i / (L * 2)) * 34} width="8" height="32" fill={rnd() < up ? WINE : SAGE} opacity="0.8" />
      ))}
    </svg>
  );
}

const isingCache = new Map<number, ReturnType<typeof isingRun>>();
const ising = (t: number) => {
  if (!isingCache.has(t)) isingCache.set(t, isingRun(t));
  return isingCache.get(t) as ReturnType<typeof isingRun>;
};

export const IsingCurie = makePractical({
  id: 'ising-curie',
  recordTitle: 'An Ising magnet near its Curie point',
  conditionLabel: 'temperature T (J/k_B)',
  conditions: [1.5, 2, 2.5, 3].map((t) => ({ value: t, label: `T = ${t}` })),
  summaryKey: 'mAbs',
  predict: {
    question: 'A 24 × 24 square lattice of Ising spins is warmed from T = 1.5 to T = 3 (in units of J/k_B). What happens to the magnetisation?',
    options: ['It stays near 1', 'It falls steeply between about 2 and 2.5', 'It falls in proportion to T'],
    answer: 1,
    explain: 'Onsager’s exact T_c is 2.269 J/k_B; the order collapses there.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser runs the Metropolis algorithm on a {ISING.L} × {ISING.L} periodic lattice, starting with every spin up: {ISING.warm} sweeps to settle, then {ISING.sweeps} sweeps in which |m| is recorded after each, grouped into {ISING.blocks} blocks to estimate the error.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the magnetisation at temperature T?', why: 'Thermal fluctuations decide where order is lost.', options: ISING_WAY }),
    (ctx) => {
      const g = ising(ctx.cond);
      return {
        id: 'mAbs',
        kind: 'tune',
        title: 'Read the magnetisation',
        instruction: `Averaged over ${ISING.sweeps} sweeps, ⟨|m|⟩ = ${g.mAbs.toFixed(4)} ± ${g.se.toFixed(4)}. Set the dial to it.`,
        why: 'The absolute value is used because a finite lattice can flip as a whole.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: '⟨|m|⟩',
        truth: g.mAbs,
        tolerance: 0.002,
        art: () => <IsingArt T={ctx.cond} />,
      };
    },
    (ctx) => {
      const g = ising(ctx.cond);
      return {
        id: 'diff',
        kind: 'read',
        title: 'Compare with Onsager',
        instruction: `For an infinite lattice Onsager’s exact result is m = ${g.mOns.toFixed(4)}. Enter ⟨|m|⟩ minus that value (four decimals).`,
        why: 'Above T_c an infinite magnet has m = 0, but a finite one keeps some order from fluctuations, most strongly just above T_c, where they span much of the lattice.',
        art: <div className="pk-formula">{g.mAbs.toFixed(4)} − {g.mOns.toFixed(4)} = ?</div>,
        truth: g.diff,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ising(ctx.cond);
    return {
      row: { mAbs: g.mAbs, mOns: g.mOns, diff: g.diff, yours: num(ctx, 'mAbs', g.mAbs) },
      headline: (
        <p style={{ margin: 0 }}>
          At T = {ctx.cond} the lattice has ⟨|m|⟩ = <strong>{g.mAbs.toFixed(3)}</strong>; Onsager gives {g.mOns.toFixed(3)} for an infinite lattice.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mAbs', label: '⟨|m|⟩', digits: 4 },
    { key: 'mOns', label: 'Onsager m', digits: 4 },
    { key: 'diff', label: 'difference', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'mAbs', {
      xDomain: [1.2, 3.3],
      yDomain: [0, 1.05],
      xLabel: 'temperature, J/k_B (dashed: Onsager)',
      yLabel: 'magnetisation ⟨|m|⟩',
      curve: Array.from({ length: 43 }, (_, i) => {
        const t = 1.2 + i * 0.05;
        return [t, onsagerM(t)] as [number, number];
      }),
    }),
});
