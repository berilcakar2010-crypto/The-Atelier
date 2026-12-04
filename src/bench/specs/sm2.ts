import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const K = 1.381e-23;
const KEV = 8.617e-5;
const HBAR = 6.626e-34 / (2 * Math.PI);
const ME = 9.11e-31;
const EV = 1.602e-19;

/** Temperature (K) of 10²² monatomic atoms holding E joules. */
export const gasT = (E: number) => (2 * E) / (3 * 1e22 * K);
/** Relative energy fluctuation × 10³ of an ideal monatomic gas of 10^L atoms. */
export const relFluct = (L: number) => Math.sqrt(2 / (3 * 10 ** L)) * 1e3;
/** Occupancy at 300 K of a site with ε = −0.2 eV at chemical potential μ (eV). */
export const siteFill = (mu: number) => 1 / (Math.exp((-0.2 - mu) / (KEV * 300)) + 1);
/** Fermi–Dirac occupation 0.1 eV above μ at T. */
export const fdAbove = (T: number) => 1 / (Math.exp(0.1 / (KEV * T)) + 1);
/** Wien peak (nm) at T. */
export const wienPeak = (T: number) => (2.898e-3 / T) * 1e9;
/** Fermi energy (eV) of electrons at density n × 10²⁸ m⁻³. */
export const fermiE = (n: number) => ((HBAR * HBAR) / (2 * ME)) * (3 * Math.PI * Math.PI * n * 1e28) ** (2 / 3) / EV;
/** ⟨s₀s₅⟩ in a 1D Ising chain at βJ = b. */
export const corr5 = (b: number) => Math.tanh(b) ** 5;
/** Mean-field magnetisation at T/T_c = t (largest root of m = tanh(m/t)). */
export function mfM(t: number) {
  if (t >= 1) return 0;
  let lo = 1e-12;
  let hi = 1;
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (m - Math.tanh(m / t) < 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
/** 2D Ising magnetisation scale t^(1/8). */
export const isingM = (t: number) => t ** 0.125;

/** Statistical Mechanics benches, units 3–5. */
export const SM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'sm-u3-3-1',
    title: 'Heat the Gas to 500 K',
    intro: 'In the microcanonical ensemble 1/T = ∂S/∂E gives E = (3/2)NkT.',
    rounds: [
      dial({
        prompt: r`$10^{22}$ monatomic atoms. Slide their total energy until their temperature is **500 K**.`,
        label: 'E (J)', range: [0, 300], step: 0.01, start: 50,
        value: gasT, target: 500, tol: 0.5,
        readout: (E) => `T = ${gasT(E).toFixed(2)} K`,
        reveal: (E) => `You chose E = ${E.toFixed(2)} J. E = (3/2)NkT ≈ 103.58 J.`,
        why: 'Solve E = (3/2)NkT for the energy.',
      }),
      sort('Two 3-oscillator Einstein solids share 6 quanta. Is each division of energy more or less likely than 0.1?', ['Probability above 0.1', 'Probability below 0.1'], [
        ['A holds 1 quantum', 0],
        ['A holds 2 quanta', 0],
        ['A holds 3 quanta', 0],
        ['A holds 5 quanta', 0],
        ['A holds 0 quanta', 1],
        ['A holds 6 quanta', 1],
      ], 'P(q_A) = Ω_A Ω_B/462.'),
    ],
  },
  {
    id: 'sm-u3-3-2',
    title: 'One Part in a Thousand',
    intro: 'Canonical energy fluctuations shrink as √(2/(3N)).',
    rounds: [
      dial({
        prompt: r`Slide $\log_{10}N$ until an ideal monatomic gas’s relative energy fluctuation is **$10^{-3}$** (1 in units of $10^{-3}$).`,
        label: 'log₁₀ N', range: [0, 24], step: 0.001, start: 2,
        value: relFluct, target: 1, tol: 0.01,
        readout: (L) => `σ_E/⟨E⟩ = ${relFluct(L).toFixed(4)} × 10⁻³`,
        reveal: (L) => `You chose log₁₀N = ${L.toFixed(3)}. N = 2/(3 × 10⁻⁶) ≈ 6.7 × 10⁵.`,
        why: 'Solve √(2/(3N)) = 10⁻³ for N.',
      }),
      match('Match each ensemble with what it holds fixed.', [
        ['Microcanonical', 'N, V and E'],
        ['Canonical', 'N, V and T'],
        ['Grand canonical', 'μ, V and T'],
        ['Isothermal–isobaric', 'N, P and T'],
      ], 'Each ensemble fixes what the experiment controls.'),
    ],
  },
  {
    id: 'sm-u3-3-3',
    title: 'Fill Three Sites in Four',
    intro: 'A single site has occupancy 1/(e^(β(ε−μ)) + 1).',
    rounds: [
      dial({
        prompt: r`An adsorption site has $\varepsilon=-0.2$ eV at 300 K. Slide $\mu$ until it is filled **75 %** of the time.`,
        label: 'μ (eV)', range: [-0.5, 0], step: 0.0001, start: -0.3,
        value: siteFill, target: 0.75, tol: 0.005,
        readout: (m) => `occupancy = ${siteFill(m).toFixed(4)}`,
        reveal: (m) => `You chose μ = ${m.toFixed(4)} eV. μ = ε + kT ln 3 ≈ −0.1716 eV.`,
        why: 'Solve 1/(e^(β(ε−μ)) + 1) = 0.75 for μ.',
      }),
      sort('At 300 K, is each site mostly filled or mostly empty?', ['Mostly filled', 'Mostly empty'], [
        ['ε − μ = −0.1 eV', 0],
        ['ε − μ = −0.01 eV', 0],
        ['ε − μ = −2kT', 0],
        ['ε − μ = +0.05 eV', 1],
        ['ε − μ = +3kT', 1],
        ['ε − μ = +0.001 eV', 1],
      ], 'Filled when ε < μ, empty when ε > μ.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sm-u4-4-1',
    title: 'Blur the Fermi Edge',
    intro: 'Heating blurs the Fermi step over a few kT.',
    rounds: [
      dial({
        prompt: r`Slide $T$ until a state **0.1 eV above $\mu$** is occupied with probability **0.1**.`,
        label: 'T (K)', range: [50, 2000], step: 0.1, start: 300,
        value: fdAbove, target: 0.1, tol: 0.002,
        readout: (T) => `f = ${fdAbove(T).toFixed(5)}`,
        reveal: (T) => `You chose T = ${T.toFixed(1)} K. kT = 0.1/ln 9 eV, so T ≈ 528 K.`,
        why: 'Solve 1/(e^(0.1 eV/kT) + 1) = 0.1 for T.',
      }),
      sort('Is each particle a fermion or a boson?', ['Fermion', 'Boson'], [
        ['Electron', 0],
        ['Neutron', 0],
        ['Helium-3 atom', 0],
        ['Helium-4 atom', 1],
        ['Deuteron', 1],
        ['Photon', 1],
      ], 'An odd number of constituent fermions gives a fermion; photons have spin 1.'),
    ],
  },
  {
    id: 'sm-u4-4-2',
    title: 'A Red-Hot Peak',
    intro: 'Wien’s law: λ_max T = 2.898 × 10⁻³ m K.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until a blackbody’s spectrum peaks at **700 nm**.`,
        label: 'T (K)', range: [1000, 10000], step: 1, start: 5772,
        value: wienPeak, target: 700, tol: 1,
        readout: (T) => `λ_max = ${wienPeak(T).toFixed(2)} nm`,
        reveal: (T) => `You chose T = ${T.toFixed(0)} K. T = b/λ = 4140 K.`,
        why: 'Solve b/T = 700 nm for T.',
      }),
      order('Put these blackbodies in order from the longest peak wavelength to the shortest.', [
        'Cosmic microwave background (2.7 K)',
        'Human skin (310 K)',
        'Incandescent filament (2800 K)',
        'The Sun’s surface (5772 K)',
        'A blue-white star (20 000 K)',
      ], 'λ_max = b/T: hotter means shorter.'),
    ],
  },
  {
    id: 'sm-u4-4-3',
    title: 'Five Electronvolts',
    intro: 'E_F = ħ²(3π²n)^(2/3)/2m grows as n^(2/3).',
    rounds: [
      dial({
        prompt: r`Slide the electron density until the Fermi energy is **5 eV**.`,
        label: 'n (10²⁸ m⁻³)', range: [0.1, 20], step: 0.001, start: 8.47,
        value: fermiE, target: 5, tol: 0.01,
        readout: (n) => `E_F = ${fermiE(n).toFixed(4)} eV`,
        reveal: (n) => `You chose n = ${n.toFixed(3)} × 10²⁸ m⁻³. n = (2mE_F/ħ²)^(3/2)/(3π²) ≈ 5.077 × 10²⁸ m⁻³.`,
        why: 'Invert E_F = ħ²(3π²n)^(2/3)/2m for n.',
      }),
      sort('Is each gas in the quantum (degenerate) regime?', ['Quantum (nλ³ ≳ 1)', 'Classical (nλ³ ≪ 1)'], [
        ['Electrons, n = 8.5 × 10²⁸ m⁻³, 300 K', 0],
        ['Rubidium-87 atoms, n = 10²⁰ m⁻³, 100 nK', 0],
        ['Liquid helium-4, n = 2.2 × 10²⁸ m⁻³, 2 K', 0],
        ['Helium atoms, n = 2.4 × 10²⁵ m⁻³, 300 K', 1],
        ['Nitrogen molecules, n = 2.4 × 10²⁵ m⁻³, 300 K', 1],
        ['Electrons, n = 10¹⁶ m⁻³, 300 K', 1],
      ], 'Compare n with 1/λ³, where λ = h/√(2πmkT).'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'sm-u5-5-1',
    title: 'Correlate Five Sites',
    intro: 'In a 1D Ising chain ⟨s₀s_r⟩ = tanh(βJ)^r.',
    rounds: [
      dial({
        prompt: r`Slide $\beta J$ until spins five sites apart have **$\langle s_0s_5\rangle=0.5$**.`,
        label: 'βJ', range: [0, 3], step: 0.0001, start: 0.5,
        value: corr5, target: 0.5, tol: 0.002,
        readout: (b) => `⟨s₀s₅⟩ = ${corr5(b).toFixed(4)}`,
        reveal: (b) => `You chose βJ = ${b.toFixed(4)}. tanh βJ = 0.5^(1/5), so βJ ≈ 1.3353.`,
        why: 'Solve tanh⁵(βJ) = 0.5.',
      }),
      match('Match each Ising model with its critical temperature kT_c/J.', [
        ['One-dimensional chain (exact)', '0 (no transition)'],
        ['Square lattice (exact, Onsager)', '2.269'],
        ['Square lattice (mean field)', '4'],
        ['Simple cubic lattice (simulation)', '4.51'],
        ['Simple cubic lattice (mean field)', '6'],
      ], 'Mean field gives z; exact values are lower.'),
    ],
  },
  {
    id: 'sm-u5-5-2',
    title: 'Half Magnetised',
    intro: 'Mean field: m = tanh(m T_c/T).',
    rounds: [
      dial({
        prompt: r`Slide $T/T_c$ until the mean-field magnetisation is **m = 0.5**.`,
        label: 'T/T_c', range: [0.1, 1.5], step: 0.0001, start: 0.5,
        value: mfM, target: 0.5, tol: 0.002,
        readout: (t) => `m = ${mfM(t).toFixed(4)}`,
        reveal: (t) => `You chose T/T_c = ${t.toFixed(4)}. t = m/artanh(m) ≈ 0.9102.`,
        why: 'Solve 0.5 = tanh(0.5/t) for t.',
      }),
      sort('In mean-field theory at h = 0, is the system ordered or disordered?', ['Ordered (m > 0)', 'Disordered (m = 0)'], [
        ['T = 0.3 T_c', 0],
        ['T = 0.7 T_c', 0],
        ['T = 0.95 T_c', 0],
        ['T = 1.05 T_c', 1],
        ['T = 1.5 T_c', 1],
        ['T = 2 T_c', 1],
      ], 'A nonzero root exists only below T_c.'),
    ],
  },
  {
    id: 'sm-u5-5-3',
    title: 'Steep Below T_c',
    intro: 'In 2D Ising m ∝ t^(1/8): it rises almost vertically below T_c.',
    rounds: [
      dial({
        prompt: r`Take $m=t^{1/8}$ with $t=(T_c-T)/T_c$. Slide $t$ until **m = 0.75**.`,
        label: 't', range: [0, 1], step: 0.0001, start: 0.5,
        value: isingM, target: 0.75, tol: 0.002,
        readout: (t) => `m = ${isingM(t).toFixed(4)}`,
        reveal: (t) => `You chose t = ${t.toFixed(4)}. t = 0.75⁸ ≈ 0.1001.`,
        why: 'Solve t^(1/8) = 0.75 for t.',
      }),
      match('Match each exponent with its value.', [
        ['Mean-field β', '1/2'],
        ['Mean-field γ', '1'],
        ['Mean-field δ', '3'],
        ['2D Ising β', '1/8'],
        ['2D Ising γ', '7/4'],
      ], 'Mean-field exponents from the self-consistency equation; 2D values from Onsager’s solution.'),
    ],
  },
];
