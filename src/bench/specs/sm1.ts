import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const K = 1.381e-23;
const KEV = 8.617e-5;
const MUB = 9.274e-24;
const U = 1.6605e-27;

/** ln Γ by the Lanczos approximation (g = 7), accurate to about 1e-15 relative. */
export function lnGamma(x: number): number {
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lnGamma(1 - x);
  const xx = x - 1;
  let a = c[0];
  const t = xx + 7.5;
  for (let i = 1; i < 9; i++) a += c[i] / (xx + i);
  return 0.5 * Math.log(2 * Math.PI) + (xx + 0.5) * Math.log(t) - t + Math.log(a);
}
/** S/k = ln C(100, n) for 100 two-state spins with n up. */
export const spinEntropy = (n: number) => lnGamma(101) - lnGamma(n + 1) - lnGamma(101 - n);
/** Entropy (10⁻²¹ J/K) of N independent random two-state units. */
export const randomS = (N: number) => (N * K * Math.log(2)) / 1e-21;
/** Fraction of electron moments aligned at 1 K in field B (T). */
export const aligned = (B: number) => (1 + Math.tanh((MUB * B) / (K * 1))) / 2;
/** Population of a level 0.1 eV up relative to the ground state at T. */
export const boltzRatio = (T: number) => Math.exp(-0.1 / (KEV * T));
/** ⟨E⟩/ε of levels 0, ε, 2ε at kT = t ε. */
export const threeLevelE = (t: number) => {
  const a = Math.exp(-1 / t);
  const b = Math.exp(-2 / t);
  return (a + 2 * b) / (1 + a + b);
};
/** rms speed (m/s) of nitrogen (28 u) at T. */
export const vrmsN2 = (T: number) => Math.sqrt((3 * K * T) / (28 * U));

/** Statistical Mechanics benches, units 1–2. */
export const SM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'sm-u1-1-1',
    title: 'Count the Spins',
    intro: 'The multiplicity of n up spins among N is C(N, n).',
    rounds: [
      dial({
        prompt: r`100 spins, $n$ of them up. Slide $n$ until $\ln\Omega=\ln\binom{100}n$ is **58.64**.`,
        label: 'n', range: [0, 100], step: 1, start: 50,
        value: spinEntropy, target: 58.64, tol: 0.5,
        readout: (n) => `ln Ω = ${spinEntropy(n).toFixed(3)}`,
        reveal: (n) => `You chose n = ${n.toFixed(0)}. ln C(100, 30) = ln C(100, 70) ≈ 58.64.`,
        why: 'The multiplicity is symmetric: n up and n down count the same.',
      }),
      match('Match each system with its number of microstates.', [
        ['4 coins showing 2 heads', '6'],
        ['10 coins showing 5 heads', '252'],
        ['3 oscillators sharing 4 quanta', '15'],
        ['4 oscillators sharing 3 quanta', '20'],
        ['5 coins, any outcome', '32'],
      ], 'C(N, n) for coins, C(q + N − 1, q) for oscillators, 2ᴺ for all outcomes.'),
    ],
  },
  {
    id: 'sm-u1-1-2',
    title: 'Ten Zeptojoules per Kelvin',
    intro: 'N random two-state units carry S = Nk ln 2.',
    rounds: [
      dial({
        prompt: r`Slide the number of independent two-state units until their entropy is **$10^{-20}$ J/K** (10 in units of $10^{-21}$ J/K).`,
        label: 'N', range: [0, 3000], step: 1, start: 500,
        value: randomS, target: 10, tol: 0.02,
        readout: (N) => `S = ${randomS(N).toFixed(4)} × 10⁻²¹ J/K`,
        reveal: (N) => `You chose N = ${N.toFixed(0)}. N = S/(k ln 2) ≈ 1045.`,
        why: 'Solve Nk ln 2 = 10⁻²⁰ J/K for N.',
      }),
      pick('Pick every true statement about Boltzmann’s entropy.', [
        ['The entropies of independent systems add', true],
        ['A system with a single microstate has zero entropy', true],
        ['Doubling the volume of N gas particles adds Nk ln 2', true],
        ['An isolated system settles in the macrostate of largest Ω', true],
        ['The entropy of two independent systems is the product of their entropies', false],
        ['Adding energy to an ordinary system lowers Ω', false],
      ], 'S = k ln Ω, with Ω multiplying for independent systems.'),
    ],
  },
  {
    id: 'sm-u1-1-3',
    title: 'Align Nine in Ten',
    intro: 'A two-state moment aligns with probability (1 + tanh(μB/kT))/2.',
    rounds: [
      dial({
        prompt: r`Electron moments at 1 K. Slide the field until **90 %** of them align.`,
        label: 'B (T)', range: [0, 5], step: 0.001, start: 0.5,
        value: aligned, target: 0.9, tol: 0.002,
        readout: (B) => `aligned = ${aligned(B).toFixed(4)}`,
        reveal: (B) => `You chose B = ${B.toFixed(3)} T. tanh x = 0.8 gives x ≈ 1.0986 and B ≈ 1.636 T.`,
        why: 'Solve (1 + tanh(μ_B B/kT))/2 = 0.9 for B.',
      }),
      sort('Is the electron paramagnet mostly aligned or nearly random?', ['Mostly aligned (μB ≫ kT)', 'Nearly random (μB ≪ kT)'], [
        ['10 T at 1 K', 0],
        ['1 T at 0.1 K', 0],
        ['20 T at 0.5 K', 0],
        ['1 T at 300 K', 1],
        ['0.01 T at 1 K', 1],
        ['Earth’s field (5 × 10⁻⁵ T) at 300 K', 1],
      ], 'Compare μ_B B with kT.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sm-u2-2-1',
    title: 'One in Ten',
    intro: 'Two levels differ in population by e^(−ΔE/kT).',
    rounds: [
      dial({
        prompt: r`A level sits 0.1 eV above the ground state. Slide $T$ until it holds **one tenth** of the ground-state population.`,
        label: 'T (K)', range: [100, 2000], step: 0.1, start: 300,
        value: boltzRatio, target: 0.1, tol: 0.001,
        readout: (T) => `N₁/N₀ = ${boltzRatio(T).toFixed(5)}`,
        reveal: (T) => `You chose T = ${T.toFixed(1)} K. T = 0.1 eV/(k ln 10) ≈ 504 K.`,
        why: 'Solve e^(−ΔE/kT) = 0.1 for the temperature.',
      }),
      order('At 300 K, put these levels from the most populated to the least (equal degeneracy).', [
        'Ground state (0 eV)',
        'Level at 0.01 eV',
        'Level at 0.05 eV',
        'Level at 0.1 eV',
        'Level at 1 eV',
      ], 'The Boltzmann factor falls with energy.'),
    ],
  },
  {
    id: 'sm-u2-2-2',
    title: 'Half a Quantum',
    intro: 'Z gives every average: ⟨E⟩ = −∂ ln Z/∂β.',
    rounds: [
      dial({
        prompt: r`Levels $0,\varepsilon,2\varepsilon$. Slide $kT/\varepsilon$ until the mean energy is **0.5 ε**.`,
        label: 'kT/ε', range: [0.1, 5], step: 0.001, start: 1,
        value: threeLevelE, target: 0.5, tol: 0.002,
        readout: (t) => `⟨E⟩ = ${threeLevelE(t).toFixed(4)} ε`,
        reveal: (t) => `You chose kT/ε = ${t.toFixed(3)}. ⟨E⟩ = 0.5ε at kT ≈ 1.199ε.`,
        why: 'Solve (e^(−1/t) + 2e^(−2/t))/(1 + e^(−1/t) + e^(−2/t)) = 0.5.',
      }),
      match('Match each quantity with how it comes from Z.', [
        ['Mean energy', '−∂ ln Z/∂β'],
        ['Helmholtz free energy', '−kT ln Z'],
        ['Entropy', 'k(ln Z + β⟨E⟩)'],
        ['Probability of state n', 'e^(−βE_n)/Z'],
        ['Heat capacity', 'kβ² ∂² ln Z/∂β²'],
      ], 'Z is the generating function of the canonical ensemble.'),
    ],
  },
  {
    id: 'sm-u2-2-3',
    title: 'Six Hundred Metres a Second',
    intro: 'Equipartition gives v_rms = √(3kT/m).',
    rounds: [
      dial({
        prompt: r`Slide the temperature until nitrogen molecules (28 u) have an rms speed of **600 m/s**.`,
        label: 'T (K)', range: [50, 1000], step: 0.1, start: 300,
        value: vrmsN2, target: 600, tol: 1,
        readout: (T) => `v_rms = ${vrmsN2(T).toFixed(2)} m/s`,
        reveal: (T) => `You chose T = ${T.toFixed(1)} K. T = mv²/(3k) ≈ 404 K.`,
        why: 'Solve √(3kT/m) = 600 m/s for T.',
      }),
      sort('What is the molar C_V near room temperature, in units of R?', ['3/2', '5/2', '3'], [
        ['Helium gas', 0],
        ['Argon gas', 0],
        ['Nitrogen gas', 1],
        ['Oxygen gas', 1],
        ['Copper', 2],
        ['Lead', 2],
      ], 'Count active quadratic terms: 3 for atoms, 5 for diatomic molecules, 6 per atom in a solid.'),
    ],
  },
];
