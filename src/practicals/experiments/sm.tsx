/**
 * Statistical Mechanics practicals. Each one runs the real computation in
 * the browser: the exact distribution of energy between two Einstein solids
 * from their multiplicities; a seeded Metropolis simulation of the 2D Ising
 * model; and molecular speeds drawn from the Maxwell–Boltzmann distribution
 * with seeded normal velocity components. Randomness comes from seeded
 * Park–Miller generators, so every run of a condition gives the same numbers.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';
import { lnGamma } from '../../bench/specs/sm1';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Sharing energy between two Einstein solids                        */
/* ================================================================== */

const lnOmega = (N: number, q: number) => lnGamma(q + N) - lnGamma(q + 1) - lnGamma(N);

/** Exact distribution of q_A when two N-oscillator solids share 2N quanta. */
export function sharing(N: number) {
  const q = 2 * N;
  const lw = Array.from({ length: q + 1 }, (_, a) => lnOmega(N, a) + lnOmega(N, q - a));
  const top = Math.max(...lw);
  const w = lw.map((x) => Math.exp(x - top));
  const tot = w.reduce((s, x) => s + x, 0);
  const p = w.map((x) => x / tot);
  const mean = p.reduce((s, x, a) => s + a * x, 0);
  const sd = Math.sqrt(p.reduce((s, x, a) => s + (a - mean) ** 2 * x, 0));
  return { p, mean, sd, rel: sd / mean, scaled: (sd / mean) * Math.sqrt(N), peak: Math.max(...p) };
}

const SHARE_WAY = [
  { text: 'Weight each split q_A by Ω_A(q_A) Ω_B(q − q_A), normalise, and take the standard deviation', score: 1, why: 'Every microstate of the combined system is equally likely.' },
  { text: 'Assume every split q_A is equally likely', score: 0.2, why: 'Splits differ enormously in multiplicity.' },
];

function ShareArt({ p }: { p: number[] }) {
  const n = p.length;
  const top = Math.max(...p);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Probability of each division of the energy">
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
      <polyline fill="none" stroke={WINE} strokeWidth="1.4" points={p.map((x, i) => `${10 + (280 * i) / (n - 1)},${70 - (60 * x) / top}`).join(' ')} />
      <line x1="150" y1="70" x2="150" y2="10" stroke={SAGE} strokeDasharray="3 2" />
    </svg>
  );
}

export const EinsteinSharing = makePractical({
  id: 'einstein-sharing',
  recordTitle: 'Sharing energy between two Einstein solids',
  conditionLabel: 'oscillators per solid N',
  conditions: [10, 30, 100, 300].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'rel',
  predict: {
    question: 'Two solids of N oscillators share 2N quanta. When N grows from 10 to 300, what happens to the relative spread of solid A’s share?',
    options: ['It stays the same', 'It shrinks roughly as 1/√N', 'It grows'],
    answer: 1,
    explain: 'The multiplicity peak sharpens: its width grows like √N while the mean grows like N.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser takes two Einstein solids of N oscillators each sharing 2N quanta, weights every split by the product of their multiplicities C(q + N − 1, q), and computes the mean and standard deviation of solid A’s share exactly.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the probability of each split?', why: 'Equal a priori probabilities for the combined microstates.', options: SHARE_WAY }),
    (ctx) => {
      const s = sharing(ctx.cond);
      return {
        id: 'rel',
        kind: 'tune',
        title: 'Read the relative spread',
        instruction: `The mean share is ${s.mean.toFixed(3)} quanta with standard deviation ${s.sd.toFixed(4)}. Set the dial to σ/mean = ${s.rel.toFixed(4)}.`,
        why: 'A smaller relative spread means the equilibrium split is sharper.',
        min: 0,
        max: 0.5,
        step: 0.0001,
        start: 0.25,
        unit: '',
        control: 'σ/mean',
        truth: s.rel,
        tolerance: 0.0005,
        art: () => <ShareArt p={s.p} />,
      };
    },
    (ctx) => {
      const s = sharing(ctx.cond);
      return {
        id: 'scaled',
        kind: 'read',
        title: 'Scale by √N',
        instruction: `Multiply ${s.rel.toFixed(5)} by √${ctx.cond} (four decimals).`,
        why: 'If the product settles, the spread falls as 1/√N.',
        art: <div className="pk-formula">{s.rel.toFixed(5)} × √{ctx.cond} = ?</div>,
        truth: s.scaled,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = sharing(ctx.cond);
    return {
      row: { rel: s.rel, scaled: s.scaled, peak: s.peak, yours: num(ctx, 'rel', s.rel) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} oscillators each, solid A holds {s.mean.toFixed(1)} ± {s.sd.toFixed(2)} quanta: a relative spread of <strong>{s.rel.toFixed(4)}</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rel', label: 'σ/mean', digits: 4 },
    { key: 'scaled', label: 'σ/mean × √N', digits: 4 },
    { key: 'peak', label: 'most likely split’s probability', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'rel', {
      xDomain: [0, 320],
      yDomain: [0, 0.35],
      xLabel: 'oscillators per solid N (dashed: 1/√N)',
      yLabel: 'relative spread σ/mean',
      curve: Array.from({ length: 64 }, (_, i) => {
        const n = 8 + i * 5;
        return [n, 1 / Math.sqrt(n)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Metropolis simulation of the 2D Ising model                       */
/* ================================================================== */

export const ISING_L = 16;
export const ISING_SWEEPS = 1500;
export const ISING_BURN = 500;

/** Onsager’s spontaneous magnetisation (J = k = 1), zero at and above T_c. */
export const onsager = (T: number) => {
  const s = Math.sinh(2 / T);
  const v = 1 - s ** -4;
  return v > 0 ? v ** 0.125 : 0;
};

/** Metropolis on an L × L periodic lattice from all spins up; returns ⟨|m|⟩ over the sweeps after burn-in. */
export function isingRun(T: number) {
  const L = ISING_L;
  const rand = parkMiller(1000 + Math.round(100 * T));
  const s = new Array<number>(L * L).fill(1);
  const acc = [Math.exp(-4 / T), Math.exp(-8 / T)];
  let sum = 0;
  for (let sw = 0; sw < ISING_SWEEPS; sw++) {
    for (let i = 0; i < L; i++) {
      for (let j = 0; j < L; j++) {
        const k = i * L + j;
        const nb = s[((i + 1) % L) * L + j] + s[((i + L - 1) % L) * L + j] + s[i * L + ((j + 1) % L)] + s[i * L + ((j + L - 1) % L)];
        const dE = 2 * s[k] * nb;
        if (dE <= 0) s[k] = -s[k];
        else {
          const u = rand();
          if (u < acc[dE / 4 - 1]) s[k] = -s[k];
        }
      }
    }
    if (sw >= ISING_BURN) {
      let m = 0;
      for (const x of s) m += x;
      sum += Math.abs(m) / (L * L);
    }
  }
  return { m: sum / (ISING_SWEEPS - ISING_BURN), exact: onsager(T), spins: s.slice() };
}

const isingCache = new Map<number, ReturnType<typeof isingRun>>();
const ising = (T: number) => {
  if (!isingCache.has(T)) isingCache.set(T, isingRun(T));
  return isingCache.get(T) as ReturnType<typeof isingRun>;
};

const ISING_WAY = [
  { text: 'Flip spins one at a time, accepting with probability min(1, e^(−ΔE/T)), and average |m| after the lattice has settled', score: 1, why: 'Metropolis sampling visits states with Boltzmann weights.' },
  { text: 'Set each spin up or down at random and average m', score: 0.2, why: 'That samples infinite temperature, not T.' },
];

function SpinArt({ s }: { s: number[] }) {
  const L = ISING_L;
  const c = 8;
  return (
    <svg viewBox={`0 0 ${L * c} ${L * c}`} width="100%" style={{ maxWidth: 200 }} aria-label="Final spin configuration">
      {s.map((v, k) => (
        <rect key={k} x={(k % L) * c} y={Math.floor(k / L) * c} width={c} height={c} fill={v > 0 ? WINE : SAGE} opacity="0.85" />
      ))}
    </svg>
  );
}

export const IsingMetropolis = makePractical({
  id: 'ising-metropolis',
  recordTitle: 'Metropolis simulation of the 2D Ising model',
  conditionLabel: 'temperature T (J/k)',
  conditions: [1.5, 2.0, 2.5, 3.5].map((t) => ({ value: t, label: `T = ${t}` })),
  summaryKey: 'm',
  predict: {
    question: 'A 16 × 16 Ising lattice is simulated at T = 1.5, 2.0, 2.5 and 3.5 (T_c ≈ 2.27). What happens to the average |m|?',
    options: ['It stays near 1 at every temperature', 'It stays near 1 below T_c and drops steeply above it', 'It rises with temperature'],
    answer: 1,
    explain: 'Below T_c the lattice orders; above it, only finite-size fluctuations keep |m| above zero.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser starts a {ISING_L} × {ISING_L} periodic Ising lattice with all spins up, runs {ISING_SWEEPS} Metropolis sweeps with a seeded generator, and averages |m| over the last {ISING_SWEEPS - ISING_BURN}. Onsager’s exact infinite-lattice value is shown for comparison.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you sample the lattice at temperature T?', why: 'States must appear with their Boltzmann weights.', options: ISING_WAY }),
    (ctx) => {
      const g = ising(ctx.cond);
      return {
        id: 'm',
        kind: 'tune',
        title: 'Read the magnetisation',
        instruction: `The average |m| is ${g.m.toFixed(4)}. Set the dial to it.`,
        why: 'This is the order parameter of the finite lattice.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: '⟨|m|⟩',
        truth: g.m,
        tolerance: 0.0005,
        art: () => <SpinArt s={g.spins} />,
      };
    },
    (ctx) => {
      const g = ising(ctx.cond);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Compare with Onsager',
        instruction: `Onsager’s infinite-lattice value is ${g.exact.toFixed(4)}. Enter |⟨|m|⟩ − ${g.exact.toFixed(4)}| (four decimals).`,
        why: 'Below T_c the gap is small; above T_c a small lattice keeps a finite |m| that would vanish for an infinite one.',
        art: <div className="pk-formula">|{g.m.toFixed(4)} − {g.exact.toFixed(4)}| = ?</div>,
        truth: Math.abs(g.m - g.exact),
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ising(ctx.cond);
    return {
      row: { m: g.m, exact: g.exact, gap: Math.abs(g.m - g.exact), yours: num(ctx, 'm', g.m) },
      headline: (
        <p style={{ margin: 0 }}>
          At T = {ctx.cond} the lattice averages |m| = <strong>{g.m.toFixed(4)}</strong>, against Onsager’s {g.exact.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'm', label: '⟨|m|⟩', digits: 4 },
    { key: 'exact', label: 'Onsager', digits: 4 },
    { key: 'gap', label: 'gap', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'm', {
      xDomain: [1, 4],
      yDomain: [0, 1.05],
      xLabel: 'temperature T (dashed: Onsager’s exact curve)',
      yLabel: 'average |m|',
      curve: Array.from({ length: 61 }, (_, i) => {
        const t = 1 + i * 0.05;
        return [t, onsager(t)] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 3. Maxwell–Boltzmann speeds                                          */
/* ================================================================== */

export const MB_N = 20000;
const KB = 1.381e-23;
const M_N2 = 28 * 1.6605e-27;

/** Speeds of N₂ molecules from seeded normal velocity components at temperature T. */
export function maxwellSample(T: number) {
  const rand = parkMiller(500 + Math.round(T));
  const sd = Math.sqrt((KB * T) / M_N2);
  const normal = () => {
    const u1 = Math.max(rand(), 1e-12);
    const u2 = rand();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  };
  let sum = 0;
  let sum2 = 0;
  const hist = new Array<number>(30).fill(0);
  for (let i = 0; i < MB_N; i++) {
    const v = sd * Math.hypot(normal(), normal(), normal());
    sum += v;
    sum2 += v * v;
    hist[Math.min(29, Math.floor(v / 50))]++;
  }
  const mean = sum / MB_N;
  const theory = Math.sqrt((8 * KB * T) / (Math.PI * M_N2));
  return { mean, rms: Math.sqrt(sum2 / MB_N), theory, ratio: mean / theory, hist };
}

const MB_WAY = [
  { text: 'Draw three independent normal velocity components of variance kT/m for each molecule and average the speed', score: 1, why: 'The Boltzmann factor for ½mv² makes each component Gaussian.' },
  { text: 'Give every molecule the speed √(3kT/m)', score: 0.2, why: 'That is only the rms value; real speeds are spread out.' },
];

function HistArt({ h }: { h: number[] }) {
  const top = Math.max(...h);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Histogram of molecular speeds, 50 m/s bins">
      {h.map((x, i) => (
        <rect key={i} x={10 + i * 9.3} y={70 - (60 * x) / top} width="8" height={(60 * x) / top} fill={WINE} opacity="0.75" />
      ))}
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
    </svg>
  );
}

export const MaxwellSpeeds = makePractical({
  id: 'maxwell-speeds',
  recordTitle: 'Maxwell–Boltzmann speeds of nitrogen',
  conditionLabel: 'temperature T',
  conditions: [100, 300, 600, 1000].map((t) => ({ value: t, label: `${t} K` })),
  summaryKey: 'mean',
  predict: {
    question: 'Nitrogen’s mean molecular speed is about 476 m/s at 300 K. Roughly what is it at 1200 K?',
    options: ['About 476 m/s', 'About 950 m/s', 'About 1900 m/s'],
    answer: 1,
    explain: 'Speeds scale as √T: four times the temperature doubles the speed.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws {MB_N} nitrogen molecules, each with three seeded normal velocity components of variance kT/m, and computes the mean speed and a histogram, for comparison with √(8kT/πm).
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you sample the molecules’ speeds?', why: 'Each velocity component carries Boltzmann weight e^(−mv²/2kT).', options: MB_WAY }),
    (ctx) => {
      const s = maxwellSample(ctx.cond);
      return {
        id: 'mean',
        kind: 'tune',
        title: 'Read the mean speed',
        instruction: `The sample’s mean speed is ${s.mean.toFixed(2)} m/s. Set the dial to it.`,
        why: 'The Maxwell–Boltzmann mean is √(8kT/πm).',
        min: 0,
        max: 1200,
        step: 0.01,
        start: 600,
        unit: 'm/s',
        control: 'Mean speed',
        truth: s.mean,
        tolerance: 0.05,
        art: () => <HistArt h={s.hist} />,
      };
    },
    (ctx) => {
      const s = maxwellSample(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with theory',
        instruction: `Theory gives ${s.theory.toFixed(2)} m/s. Enter the ratio of the sample mean to it (four decimals).`,
        why: 'With 20 000 molecules the standard error is about 0.3 %, so the ratio should be within about 1 % of 1.',
        art: <div className="pk-formula">{s.mean.toFixed(2)} ÷ {s.theory.toFixed(2)} = ?</div>,
        truth: s.ratio,
        tolerance: 0.0002,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const s = maxwellSample(ctx.cond);
    return {
      row: { mean: s.mean, theory: s.theory, rms: s.rms, yours: num(ctx, 'mean', s.mean) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} K the sampled mean speed is <strong>{s.mean.toFixed(1)}</strong> m/s, against √(8kT/πm) = {s.theory.toFixed(1)} m/s.
        </p>
      ),
    };
  },
  columns: [
    { key: 'mean', label: 'mean speed (m/s)', digits: 1 },
    { key: 'theory', label: '√(8kT/πm)', digits: 1 },
    { key: 'rms', label: 'rms speed (m/s)', digits: 1 },
    { key: 'yours', label: 'your reading', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'mean', {
      xDomain: [0, 1100],
      yDomain: [0, 1000],
      xLabel: 'temperature in K (dashed: √(8kT/πm))',
      yLabel: 'mean speed (m/s)',
      curve: Array.from({ length: 56 }, (_, i) => {
        const t = 10 + i * 20;
        return [t, Math.sqrt((8 * KB * t) / (Math.PI * M_N2))] as [number, number];
      }),
    }),
});
