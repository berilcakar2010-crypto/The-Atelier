import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;
const ME = 0.51099895; // MeV
const ALPHA = 1 / 137.035999084;
const GEV2_NB = 0.3893793721e6; // nb GeV²
const MZ = 91.1876;
const B5 = 23 / (12 * Math.PI);

/** Energy (MeV) of an electron with momentum p (MeV). */
export const electronE = (p: number) => Math.sqrt(p * p + ME * ME);
/** Number of states of N identical fermions in 10 modes. */
export const fermiStates = (N: number) => {
  let c = 1;
  for (let k = 0; k < N; k++) c = (c * (10 - k)) / (k + 1);
  return Math.round(c);
};
/** σ(e⁺e⁻ → μ⁺μ⁻) in nb at centre-of-mass energy √s (GeV). */
export const muPairNb = (rs: number) => ((4 * Math.PI * ALPHA * ALPHA) / (3 * rs * rs)) * GEV2_NB;
/** Mass dimension of the φ⁶ coupling in d spacetime dimensions. */
export const phi6Dim = (d: number) => d - (6 * (d - 2)) / 2;
/** One-loop α_s at scale Q (GeV) from 0.118 at M_Z with five flavours. */
export const alphaS = (Q: number) => 1 / (1 / 0.118 + B5 * Math.log((Q * Q) / (MZ * MZ)));

/** Quantum Field Theory benches, units 4–5. */
export const QFT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'qft-u4-4-1',
    title: 'Boost a Dirac Electron',
    intro: 'Every component of a free Dirac spinor obeys Klein–Gordon, so E = √(p² + m²) with m = 0.511 MeV.',
    rounds: [
      dial({
        prompt: r`Slide the momentum until the electron’s energy is **1 MeV**.`,
        label: 'p (MeV)', range: [0, 3], step: 0.0001, start: 2,
        value: electronE, target: 1, tol: 0.002,
        readout: (p) => `E = ${electronE(p).toFixed(4)} MeV`,
        reveal: (p) => `You chose p = ${p.toFixed(4)} MeV. √(1 − 0.511²) ≈ 0.8596 MeV.`,
        why: 'Squaring the Dirac equation returns E² = p² + m².',
      }),
      sort('Is each gamma-matrix trace zero or non-zero?', ['Zero', 'Non-zero'], [
        ['tr(γ⁰)', 0],
        ['tr(γ¹γ²γ³)', 0],
        ['tr(γ⁵)', 0],
        ['tr(γ⁰γ¹)', 0],
        ['tr(γ⁰γ⁰)', 1],
        ['tr(γ¹γ¹)', 1],
        ['tr(γ⁰γ¹γ²γ³γ⁵)', 1],
        ['tr(1)', 1],
      ], 'Odd numbers of gammas and γ⁵ alone have zero trace; tr(γ^μγ^ν) = 4g^μν, and tr(γ⁰γ¹γ²γ³γ⁵) = −4i.'),
    ],
  },
  {
    id: 'qft-u4-4-2',
    title: 'Fill the Fermion Modes',
    intro: 'N identical fermions in 10 modes, at most one per mode, have C(10, N) states.',
    rounds: [
      dial({
        prompt: r`Slide the number of fermions until there are **252** states.`,
        label: 'N', range: [0, 10], step: 1, start: 1,
        value: fermiStates, target: 252, tol: 1,
        readout: (n) => `states = ${fermiStates(n)}`,
        reveal: (n) => `You chose N = ${n}. C(10, 5) = 252, the half-filled case.`,
        why: 'Choosing which modes are filled gives C(M, N); it peaks at half filling.',
      }),
      sort('Is each particle a boson or a fermion?', ['Boson', 'Fermion'], [
        ['Photon (spin 1)', 0],
        ['Gluon (spin 1)', 0],
        ['Higgs boson (spin 0)', 0],
        ['⁴He atom (spin 0)', 0],
        ['Electron (spin ½)', 1],
        ['Up quark (spin ½)', 1],
        ['Neutrino (spin ½)', 1],
        ['³He atom (spin ½)', 1],
      ], 'Spin–statistics: integer spin means boson, half-integer spin means fermion.'),
    ],
  },
  {
    id: 'qft-u4-4-3',
    title: 'Make Muon Pairs',
    intro: 'At high energy σ(e⁺e⁻ → μ⁺μ⁻) = 4πα²/3s ≈ 86.9 nb/(s in GeV²).',
    rounds: [
      dial({
        prompt: r`Slide the collision energy until the cross-section is **1 nb**.`,
        label: '√s (GeV)', range: [1, 50], step: 0.0001, start: 20,
        value: muPairNb, target: 1, tol: 0.005,
        readout: (e) => `σ = ${muPairNb(e).toFixed(4)} nb`,
        reveal: (e) => `You chose √s = ${e.toFixed(4)} GeV. √86.85 ≈ 9.32 GeV.`,
        why: 'σ ∝ 1/s, so √s = √(86.85 nb GeV²/σ).',
      }),
      order('Put these cross-sections in order, smallest first.', [
        'e⁺e⁻ → μ⁺μ⁻ at √s = 200 GeV (photon only)',
        'e⁺e⁻ → μ⁺μ⁻ at √s = 100 GeV (photon only)',
        'e⁺e⁻ → μ⁺μ⁻ at √s = 10 GeV',
        'e⁺e⁻ → μ⁺μ⁻ at √s = 1 GeV',
        'Thomson scattering of light by an electron',
      ], 'About 2.2 pb, 8.7 pb, 0.87 nb, 87 nb and 0.665 b.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'qft-u5-5-1',
    title: 'Find the Critical Dimension',
    intro: 'In d dimensions [φ] = (d − 2)/2, so the coupling of φⁿ has mass dimension d − n(d − 2)/2.',
    rounds: [
      dial({
        prompt: r`Slide the spacetime dimension until the **φ⁶ coupling is dimensionless**.`,
        label: 'd', range: [2, 6], step: 0.001, start: 4,
        value: phi6Dim, target: 0, tol: 0.01,
        readout: (d) => `[g₆] = ${phi6Dim(d).toFixed(3)}`,
        reveal: (d) => `You chose d = ${d.toFixed(3)}. 6 − 2d = 0 at d = 3, where φ⁶ is renormalisable.`,
        why: 'Each theory has a critical dimension where its coupling is dimensionless.',
      }),
      sort('In four dimensions, is each interaction renormalisable (coupling of mass dimension ≥ 0)?', ['Renormalisable', 'Non-renormalisable'], [
        ['φ³', 0],
        ['φ⁴', 0],
        ['Yukawa ψ̄ψφ', 0],
        ['QED ψ̄γ^μψA_μ', 0],
        ['φ⁶', 1],
        ['Fermi four-fermion ψ̄ψψ̄ψ', 1],
        ['Pauli term ψ̄σ^μνψF_μν', 1],
      ], 'With [φ] = [A] = 1 and [ψ] = 3/2, the couplings have dimensions 1, 0, 0, 0, −2, −2 and −1.'),
    ],
  },
  {
    id: 'qft-u5-5-2',
    title: 'Run the Strong Coupling',
    intro: 'At one loop with five flavours, 1/α_s(Q) = 1/0.118 + (23/12π) ln(Q²/M_Z²), with M_Z = 91.19 GeV.',
    rounds: [
      dial({
        prompt: r`Slide the scale until **α_s = 0.100**.`,
        label: 'Q (GeV)', range: [10, 2000], step: 0.1, start: 1000,
        value: alphaS, target: 0.1, tol: 0.0005,
        readout: (q) => `α_s = ${alphaS(q).toFixed(5)}`,
        reveal: (q) => `You chose Q = ${q.toFixed(1)} GeV. The one-loop answer is about 318 GeV.`,
        why: 'α_s falls logarithmically: asymptotic freedom.',
      }),
      order('Put these values of α_s in order, smallest first (one loop, five flavours).', [
        'α_s at 1000 GeV',
        'α_s at 200 GeV',
        'α_s at 91.19 GeV',
        'α_s at 10 GeV',
        'α_s at 2 GeV',
      ], 'About 0.088, 0.105, 0.118, 0.173 and 0.26: the coupling grows at low energy.'),
    ],
  },
];
