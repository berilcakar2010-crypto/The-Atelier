/**
 * Atomic & Molecular Physics practicals. Each one runs the real computation
 * in the browser: the vibrational levels of a Morse model of H₂ found by
 * finite differences and Sturm-sequence bisection; the temperature of CO gas
 * read from seeded rotational line counts with a Boltzmann plot; and
 * two-level atoms in thermal light simulated event by event with Einstein’s
 * rates. Randomness comes from a seeded Park–Miller generator, so every run
 * of a condition gives the same numbers.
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
/* 1. Morse levels by finite differences                                */
/* ================================================================== */

export const MORSE = { De: 4.75, a: 1.94, re: 0.741, lo: 0.2, hi: 3.0, K: 1973.27 ** 2 / (2 * 0.504 * 931.494e6) };

/** ħω and the exact Morse E₀ and E₁ − E₀ (eV above the well bottom). */
export function morseExact() {
  const hw = 1973.27 * MORSE.a * Math.sqrt((2 * MORSE.De) / (0.504 * 931.494e6));
  const E = (v: number) => hw * (v + 0.5) - ((hw * hw) / (4 * MORSE.De)) * (v + 0.5) ** 2;
  return { hw, E0: E(0), gap: E(1) - E(0) };
}

/** Lowest two eigenvalues of the finite-difference Hamiltonian on N interior points, by Sturm-sequence bisection. */
export function morseFD(N: number) {
  const { De, a, re, lo, hi, K } = MORSE;
  const h = (hi - lo) / (N + 1);
  const d = Array.from({ length: N }, (_, i) => {
    const r = lo + (i + 1) * h;
    return (2 * K) / (h * h) + De * (1 - Math.exp(-a * (r - re))) ** 2;
  });
  const off = -K / (h * h);
  const below = (x: number) => {
    let count = 0;
    let q = d[0] - x;
    if (q < 0) count++;
    for (let i = 1; i < N; i++) {
      q = d[i] - x - (off * off) / (q === 0 ? 1e-300 : q);
      if (q < 0) count++;
    }
    return count;
  };
  const eig = (k: number) => {
    let L = 0;
    let U = De;
    for (let it = 0; it < 80; it++) {
      const m = (L + U) / 2;
      if (below(m) > k) U = m;
      else L = m;
    }
    return (L + U) / 2;
  };
  const ex = morseExact();
  const E0 = eig(0);
  const E1 = eig(1);
  return { N, h, E0, E1, gap: E1 - E0, err: Math.abs(E0 - ex.E0), errMeV: Math.abs(E0 - ex.E0) * 1e3, exactE0: ex.E0, exactGap: ex.gap };
}

const MORSE_WAY = [
  { text: 'Replace d²/dr² by the three-point difference on a grid and find the lowest eigenvalues of the matrix', score: 1, why: 'The Schrödinger equation becomes a symmetric tridiagonal eigenproblem.' },
  { text: 'Treat the bond as a harmonic oscillator with ħω/2 for the ground state', score: 0.3, why: 'That ignores the anharmonic correction the experiment is meant to measure.' },
];

function WellArt() {
  const { De, a, re } = MORSE;
  const pts = Array.from({ length: 81 }, (_, i) => {
    const r = 0.45 + (i / 80) * 2.3;
    const V = De * (1 - Math.exp(-a * (r - re))) ** 2;
    return `${10 + (280 * (r - 0.45)) / 2.3},${90 - (80 * Math.min(V, 6)) / 6}`;
  });
  const ex = morseExact();
  const levels = [0, 1, 2, 3].map((v) => ex.hw * (v + 0.5) - ((ex.hw * ex.hw) / (4 * De)) * (v + 0.5) ** 2);
  return (
    <svg viewBox="0 0 300 100" width="100%" style={{ maxWidth: 400 }} aria-label="Morse potential with its lowest vibrational levels">
      <polyline fill="none" stroke={INK} strokeWidth="1" points={pts.join(' ')} />
      {levels.map((E, i) => (
        <line key={i} x1="40" x2="140" y1={90 - (80 * E) / 6} y2={90 - (80 * E) / 6} stroke={i ? SAGE : WINE} strokeWidth="1.2" />
      ))}
    </svg>
  );
}

const morseCache = new Map<number, ReturnType<typeof morseFD>>();
const mfd = (n: number) => {
  if (!morseCache.has(n)) morseCache.set(n, morseFD(n));
  return morseCache.get(n) as ReturnType<typeof morseFD>;
};

export const MorseLevels = makePractical({
  id: 'morse-levels',
  recordTitle: 'Vibrational levels of a Morse bond',
  conditionLabel: 'grid points N',
  conditions: [50, 100, 200, 400].map((n) => ({ value: n, label: `N = ${n}` })),
  summaryKey: 'errMeV',
  predict: {
    question: 'The Schrödinger equation for a Morse model of H₂ is solved on a grid. Doubling the number of grid points, how does the error in the ground-state energy change?',
    options: ['It halves', 'It falls about fourfold', 'It does not change'],
    answer: 1,
    explain: 'The three-point second difference has an error proportional to h², so halving h cuts the error about four times.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser builds the finite-difference Hamiltonian of a Morse model of H₂ (D_e = 4.75 eV, a = 1.94 Å⁻¹, r_e = 0.741 Å, μ = 0.504 u) on N points between 0.2 and 3.0 Å, and finds its two lowest eigenvalues by Sturm-sequence bisection.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you find the vibrational levels?', why: 'The Morse levels have an exact formula to test the numerics against.', options: MORSE_WAY }),
    (ctx) => {
      const g = mfd(ctx.cond);
      return {
        id: 'E0',
        kind: 'tune',
        title: 'Read the ground-state energy',
        instruction: `The lowest eigenvalue is ${g.E0.toFixed(5)} eV above the well bottom. Set the dial to it.`,
        why: 'This is the zero-point energy of the bond on this grid.',
        min: 0,
        max: 1,
        step: 0.00001,
        start: 0.5,
        unit: 'eV',
        control: 'E₀',
        truth: g.E0,
        tolerance: 0.00005,
        art: () => <WellArt />,
      };
    },
    (ctx) => {
      const g = mfd(ctx.cond);
      return {
        id: 'errMeV',
        kind: 'read',
        title: 'Compare with the exact Morse formula',
        instruction: `The exact Morse ground state is ${g.exactE0.toFixed(5)} eV. Enter the error |E₀ − exact| in meV (three decimals).`,
        why: `The first gap on this grid is ${g.gap.toFixed(5)} eV against the exact ${g.exactGap.toFixed(5)} eV.`,
        art: <div className="pk-formula">|{g.E0.toFixed(5)} − {g.exactE0.toFixed(5)}| eV = ? meV</div>,
        truth: g.errMeV,
        tolerance: 0.001,
        unit: 'meV',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mfd(ctx.cond);
    return {
      row: { errMeV: g.errMeV, E0: g.E0, gap: g.gap, yours: num(ctx, 'E0', g.E0) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} points the ground state is {g.E0.toFixed(5)} eV, off by <strong>{g.errMeV.toFixed(3)} meV</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'errMeV', label: 'error (meV)', digits: 4 },
    { key: 'E0', label: 'E₀ (eV)', digits: 5 },
    { key: 'gap', label: 'E₁ − E₀ (eV)', digits: 5 },
    { key: 'yours', label: 'your reading (eV)', digits: 5 },
  ],
  chart: (runs) =>
    condChart(runs, 'errMeV', {
      xDomain: [1.6, 2.7],
      yDomain: [0, 4],
      x: (c) => Math.log10(c),
      xLabel: 'log₁₀ N (dashed: error ∝ 1/N²)',
      yLabel: 'error in E₀, meV',
      curve: Array.from({ length: 23 }, (_, i) => {
        const L = 1.6 + i * 0.05;
        const ref = morseFD(50).errMeV * (51 / (10 ** L + 1)) ** 2;
        return [L, ref] as [number, number];
      }),
    }),
});

/* ================================================================== */
/* 2. Rotational thermometry                                            */
/* ================================================================== */

export const ROT = { B: 1.9313, c2: 1.4388, N: 100000, Jmax: 80, minCount: 10 };

function gauss(rnd: () => number) {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
}

/** Seeded line counts for CO at temperature T, and the temperature fitted from a weighted Boltzmann plot. */
export function rotThermo(T: number) {
  const { B, c2, N, Jmax, minCount } = ROT;
  const w = Array.from({ length: Jmax + 1 }, (_, J) => (2 * J + 1) * Math.exp((-B * J * (J + 1) * c2) / T));
  const Z = w.reduce((s, x) => s + x, 0);
  const rnd = parkMiller(1200 + T);
  const counts = w.map((x) => {
    const mu = (N * x) / Z;
    return Math.max(0, Math.round(mu + Math.sqrt(mu) * gauss(rnd)));
  });
  let S = 0, Sx = 0, Sy = 0, Sxx = 0, Sxy = 0, used = 0;
  counts.forEach((n, J) => {
    if (n < minCount) return;
    const x = J * (J + 1);
    const y = Math.log(n / (2 * J + 1));
    S += n; Sx += n * x; Sy += n * y; Sxx += n * x * x; Sxy += n * x * y;
    used++;
  });
  const den = S * Sxx - Sx * Sx;
  const slope = (S * Sxy - Sx * Sy) / den;
  const seSlope = Math.sqrt(S / den);
  const Tfit = (-B * c2) / slope;
  const peak = counts.indexOf(Math.max(...counts));
  return { counts, used, slope, Tfit, ratio: Tfit / T, relSe: seSlope / Math.abs(slope), peak };
}

const ROT_WAY = [
  { text: 'Plot ln(count/(2J + 1)) against J(J + 1) and read T from the slope −B̃hc/kT', score: 1, why: 'Every line contributes, and the degeneracy is divided out.' },
  { text: 'Use the brightest line alone and assume it sits at J = √(kT/2hcB̃)', score: 0.4, why: 'The peak is broad and integer-valued, so one line gives a coarse estimate.' },
];

function LinesArt({ counts }: { counts: number[] }) {
  const n = 40;
  const top = Math.max(...counts.slice(0, n), 1);
  return (
    <svg viewBox="0 0 300 80" width="100%" style={{ maxWidth: 400 }} aria-label="Counts in each rotational line">
      <line x1="10" y1="70" x2="290" y2="70" stroke={INK} strokeWidth="0.6" />
      {counts.slice(0, n).map((c, J) => (
        <line key={J} x1={12 + J * 7} x2={12 + J * 7} y1="70" y2={70 - (60 * c) / top} stroke={WINE} strokeWidth="2" />
      ))}
    </svg>
  );
}

const rotCache = new Map<number, ReturnType<typeof rotThermo>>();
const rot = (t: number) => {
  if (!rotCache.has(t)) rotCache.set(t, rotThermo(t));
  return rotCache.get(t) as ReturnType<typeof rotThermo>;
};

export const RotationalThermometry = makePractical({
  id: 'rotational-thermometry',
  recordTitle: 'Taking the temperature of CO gas',
  conditionLabel: 'gas temperature T (K)',
  conditions: [20, 77, 300, 1000].map((t) => ({ value: t, label: `T = ${t} K` })),
  summaryKey: 'Tfit',
  predict: {
    question: '100 000 photons are counted in the rotational lines of CO. As the gas warms from 20 K to 1000 K, what happens to the brightest line?',
    options: ['It stays at J = 0', 'It moves to higher J, roughly as √T', 'It moves to lower J'],
    answer: 1,
    explain: 'The population peaks near J ≈ √(kT/2hcB̃) − ½.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser draws seeded counts for CO’s rotational levels (B̃ = 1.9313 cm⁻¹) with Boltzmann weights (2J + 1)e^(−hcB̃J(J + 1)/kT), then fits a straight line to ln(count/(2J + 1)) against J(J + 1), weighting each line by its count and using lines with at least 10 counts.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you get the temperature from the line counts?', why: 'A Boltzmann plot uses every line.', options: ROT_WAY }),
    (ctx) => {
      const g = rot(ctx.cond);
      return {
        id: 'Tfit',
        kind: 'tune',
        title: 'Read the fitted temperature',
        instruction: `The fit over ${g.used} lines gives T = ${g.Tfit.toFixed(2)} K. Set the dial to it.`,
        why: 'This is the temperature the spectrum reports.',
        min: 0,
        max: 1200,
        step: 0.01,
        start: 600,
        unit: 'K',
        control: 'T',
        truth: g.Tfit,
        tolerance: 0.05,
        art: () => <LinesArt counts={g.counts} />,
      };
    },
    (ctx) => {
      const g = rot(ctx.cond);
      return {
        id: 'ratio',
        kind: 'read',
        title: 'Compare with the true temperature',
        instruction: `Enter T_fit/T for T = ${ctx.cond} K (four decimals).`,
        why: `The fit’s relative standard error is ${g.relSe.toFixed(4)}; the brightest line is J = ${g.peak}.`,
        art: <div className="pk-formula">{g.Tfit.toFixed(2)} / {ctx.cond} = ?</div>,
        truth: g.ratio,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = rot(ctx.cond);
    return {
      row: { Tfit: g.Tfit, ratio: g.ratio, peak: g.peak, yours: num(ctx, 'Tfit', g.Tfit) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} K the Boltzmann plot gives <strong>{g.Tfit.toFixed(1)} K</strong>, with the brightest line at J = {g.peak}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'Tfit', label: 'fitted T (K)', digits: 2 },
    { key: 'ratio', label: 'T_fit / T', digits: 4 },
    { key: 'peak', label: 'brightest J', digits: 0 },
    { key: 'yours', label: 'your reading (K)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'Tfit', {
      xDomain: [0, 1050],
      yDomain: [0, 1100],
      xLabel: 'true temperature, K (dashed: T_fit = T)',
      yLabel: 'fitted temperature, K',
      curve: [
        [0, 0],
        [1050, 1050],
      ],
    }),
});

/* ================================================================== */
/* 3. Einstein’s rates, atom by atom                                    */
/* ================================================================== */

export const EIN = { lambdaUm: 10, atoms: 1000, dt: 0.02, steps: 3000, burn: 1000 };

/** Simulates two-level atoms (equal weights, A = 1) in thermal light; returns the time-averaged N₂/N₁ and e^(−hν/kT). */
export function einsteinRates(T: number) {
  const { lambdaUm, atoms, dt, steps, burn } = EIN;
  const x = 1.23984 / lambdaUm / (8.617e-5 * T);
  const nbar = 1 / (Math.exp(x) - 1);
  const up = nbar * dt;
  const down = (1 + nbar) * dt;
  const rnd = parkMiller(1300 + T);
  const state = new Uint8Array(atoms);
  let n2 = 0;
  let sum = 0;
  for (let s = 0; s < steps; s++) {
    for (let i = 0; i < atoms; i++) {
      const u = rnd();
      if (state[i] === 0) {
        if (u < up) { state[i] = 1; n2++; }
      } else if (u < down) { state[i] = 0; n2--; }
    }
    if (s >= burn) sum += n2;
  }
  const mean2 = sum / (steps - burn);
  const ratio = mean2 / (atoms - mean2);
  return { x, nbar, ratio, boltz: Math.exp(-x), rel: ratio / Math.exp(-x) };
}

const EIN_WAY = [
  { text: 'Let each atom jump up at rate n̄A and down at rate (1 + n̄)A, with n̄ = 1/(e^{hν/kT} − 1)', score: 1, why: 'These are Einstein’s rates for absorption, and for stimulated plus spontaneous emission.' },
  { text: 'Let atoms jump up at rate n̄A and down only by spontaneous emission at rate A', score: 0.3, why: 'Without stimulated emission the populations cannot reach the Boltzmann ratio.' },
];

function PopArt({ r }: { r: number }) {
  const f2 = r / (1 + r);
  return (
    <svg viewBox="0 0 300 70" width="100%" style={{ maxWidth: 400 }} aria-label="Fractions of atoms in the lower and upper levels">
      <rect x="10" y="10" width={280 * (1 - f2)} height="18" fill={SAGE} opacity="0.7" />
      <rect x="10" y="38" width={280 * f2} height="18" fill={WINE} opacity="0.7" />
      <text x="14" y="24" fontSize="10" fill={INK}>lower level</text>
      <text x="14" y="52" fontSize="10" fill={INK}>upper level</text>
    </svg>
  );
}

const einCache = new Map<number, ReturnType<typeof einsteinRates>>();
const ein = (t: number) => {
  if (!einCache.has(t)) einCache.set(t, einsteinRates(t));
  return einCache.get(t) as ReturnType<typeof einsteinRates>;
};

export const EinsteinRates = makePractical({
  id: 'einstein-rates',
  recordTitle: 'Two-level atoms in thermal light',
  conditionLabel: 'radiation temperature T (K)',
  conditions: [300, 1000, 3000, 10000].map((t) => ({ value: t, label: `T = ${t} K` })),
  summaryKey: 'ratio',
  predict: {
    question: 'Atoms with a 10 μm transition sit in thermal radiation and absorb and emit according to Einstein’s rates. As T rises from 300 K to 10 000 K, what does the upper-to-lower population ratio approach?',
    options: ['It grows without limit', 'It approaches 1 but never exceeds it', 'It stays near zero'],
    answer: 1,
    explain: 'In equilibrium N₂/N₁ = e^(−hν/kT), which tends to 1 but cannot invert.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser follows {EIN.atoms} two-level atoms for {EIN.steps} time steps of {EIN.dt}/A. Each step, a lower atom jumps up with probability n̄A dt and an upper atom drops with probability (1 + n̄)A dt; after {EIN.burn} steps of settling, it averages the populations.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the rates', instruction: 'Which rates will you give the atoms?', why: 'Einstein needed stimulated emission to reach thermal equilibrium.', options: EIN_WAY }),
    (ctx) => {
      const g = ein(ctx.cond);
      return {
        id: 'ratio',
        kind: 'tune',
        title: 'Read the population ratio',
        instruction: `The time-averaged N₂/N₁ is ${g.ratio.toFixed(4)}. Set the dial to it.`,
        why: 'This is the steady state the rates produce.',
        min: 0,
        max: 1,
        step: 0.0001,
        start: 0.5,
        unit: '',
        control: 'N₂/N₁',
        truth: g.ratio,
        tolerance: 0.0005,
        art: () => <PopArt r={g.ratio} />,
      };
    },
    (ctx) => {
      const g = ein(ctx.cond);
      return {
        id: 'rel',
        kind: 'read',
        title: 'Compare with Boltzmann',
        instruction: `Boltzmann predicts e^(−hν/kT) = ${g.boltz.toFixed(4)}. Enter the ratio of the simulated N₂/N₁ to it (three decimals).`,
        why: `Here n̄ = ${g.nbar.toFixed(4)} photons per mode.`,
        art: <div className="pk-formula">{g.ratio.toFixed(4)} / {g.boltz.toFixed(4)} = ?</div>,
        truth: g.rel,
        tolerance: 0.001,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = ein(ctx.cond);
    return {
      row: { ratio: g.ratio, boltz: g.boltz, nbar: g.nbar, yours: num(ctx, 'ratio', g.ratio) },
      headline: (
        <p style={{ margin: 0 }}>
          At {ctx.cond} K the atoms settle at N₂/N₁ = <strong>{g.ratio.toFixed(4)}</strong>, against e^(−hν/kT) = {g.boltz.toFixed(4)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'ratio', label: 'N₂/N₁', digits: 4 },
    { key: 'boltz', label: 'e^(−hν/kT)', digits: 4 },
    { key: 'nbar', label: 'n̄', digits: 4 },
    { key: 'yours', label: 'your reading', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'ratio', {
      xDomain: [2.4, 4.1],
      yDomain: [0, 1],
      x: (c) => Math.log10(c),
      xLabel: 'log₁₀ T (dashed: e^(−hν/kT))',
      yLabel: 'upper / lower population',
      curve: Array.from({ length: 35 }, (_, i) => {
        const L = 2.4 + i * 0.05;
        return [L, Math.exp(-0.123984 / (8.617e-5 * 10 ** L))] as [number, number];
      }),
    }),
});
