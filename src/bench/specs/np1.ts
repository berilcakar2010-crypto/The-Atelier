import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const U = 931.494;
const M_H = 1.007825;
const M_N = 1.008665;

/** Nuclear radius (fm) for mass number A. */
export const radiusFm = (A: number) => 1.2 * Math.cbrt(A);
/** Binding energy (MeV) of ⁴He for an atomic mass m (u). */
export const he4Binding = (m: number) => (2 * M_H + 2 * M_N - m) * U;
/** Oscillator spacing 41A^(−1/3) (MeV). */
export const hwShell = (A: number) => 41 / Math.cbrt(A);
/** Percentage of ¹⁴C left after t years. */
export const c14Left = (t: number) => 100 * Math.pow(0.5, t / 5730);
/** Alpha kinetic energy (MeV) from Q (MeV) for a parent of A = 226. */
export const alphaK = (Q: number) => (Q * 222) / 226;
/** Energy above threshold (MeV) for ¹⁴N(α,p)¹⁷O with alpha energy K (MeV), non-relativistic. */
export const nAlphaExcess = (K: number) => (K * 14.003074) / (14.003074 + 4.002603) - 1.19231;
/** Gamow peak energy (keV) for D–T at temperature kT (keV), E_G = 1182.4 keV. */
export const gamowPeak = (kT: number) => Math.cbrt((1182.4 * kT * kT) / 4);

/** Nuclear & Particle Physics benches, units 1–3. */
export const NP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'np-u1-1-1',
    title: 'Size a Nucleus',
    intro: 'Nuclear matter has constant density, so R = 1.2A^(1/3) fm.',
    rounds: [
      dial({
        prompt: r`Slide the mass number until the nucleus has radius **6.00 fm**.`,
        label: 'A', range: [1, 260], step: 1, start: 50,
        value: radiusFm, target: 6, tol: 0.02,
        readout: (a) => `R = ${radiusFm(a).toFixed(3)} fm`,
        reveal: (a) => `You chose A = ${a}. (6.00/1.2)³ = 125, near tellurium and iodine.`,
        why: 'A = (R/1.2 fm)³.',
      }),
      match('Match each nucleus with its number of neutrons.', [
        ['⁴₂He', '2'],
        ['¹⁶₈O', '8'],
        ['⁵⁶₂₆Fe', '30'],
        ['²⁰⁸₈₂Pb', '126'],
        ['²³⁸₉₂U', '146'],
      ], 'Subtract the protons: N = A − Z.'),
    ],
  },
  {
    id: 'np-u1-1-2',
    title: 'Weigh Helium-4',
    intro: 'Binding energy is the mass of the free nucleons minus the mass of the nucleus, times 931.494 MeV/u.',
    rounds: [
      dial({
        prompt: r`Slide the atomic mass of $^4$He until its binding energy is **28.296 MeV**.`,
        label: 'm(⁴He) (u)', range: [3.99, 4.03], step: 0.000001, start: 4.02,
        value: he4Binding, target: 28.296, tol: 0.01,
        readout: (m) => `B = ${he4Binding(m).toFixed(3)} MeV`,
        reveal: (m) => `You chose ${m.toFixed(6)} u. The measured mass is 4.002603 u.`,
        why: 'B = [2m(¹H) + 2m_n − m(⁴He)] × 931.494 MeV.',
      }),
      order('Put these nuclei in order of binding energy per nucleon, lowest first.', ['²H', '⁴He', '²³⁸U', '⁵⁶Fe'], 'From the masses: 1.11, 7.07, 7.57 and 8.79 MeV per nucleon.'),
    ],
  },
  {
    id: 'np-u1-1-3',
    title: 'Space the Shells',
    intro: 'The oscillator spacing of the shell model is roughly ħω ≈ 41A^(−1/3) MeV.',
    rounds: [
      dial({
        prompt: r`Slide the mass number until the shell spacing is **10.25 MeV**.`,
        label: 'A', range: [4, 260], step: 1, start: 200,
        value: hwShell, target: 10.25, tol: 0.02,
        readout: (a) => `ħω = ${hwShell(a).toFixed(3)} MeV`,
        reveal: (a) => `You chose A = ${a}. 41/10.25 = 4, so A = 64.`,
        why: 'A = (41/ħω)³.',
      }),
      match('Match each nucleus with the ground-state spin the shell model predicts.', [
        ['¹⁷O (neutron in 1d₅/₂)', '5/2'],
        ['¹⁵N (proton hole in 1p₁/₂)', '1/2'],
        ['⁴¹Ca (neutron in 1f₇/₂)', '7/2'],
        ['⁴⁰Ca (doubly magic)', '0'],
        ['²⁰⁹Bi (proton in 1h₉/₂)', '9/2'],
      ], 'An odd nucleus takes the j of its unpaired nucleon or hole; even–even nuclei have spin 0.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'np-u2-2-1',
    title: 'Date the Charcoal',
    intro: 'Carbon-14 decays with a half-life of 5730 years.',
    rounds: [
      dial({
        prompt: r`Slide the age until **10 %** of the original carbon-14 remains.`,
        label: 'age (years)', range: [0, 40000], step: 1, start: 5000,
        value: c14Left, target: 10, tol: 0.05,
        readout: (t) => `${c14Left(t).toFixed(3)} % left`,
        reveal: (t) => `You chose ${t} years. 5730 × log₂10 ≈ 19 035 years.`,
        why: 't = t½ log₂(N₀/N).',
      }),
      match('For a nuclide with t½ = 10 min, match each quantity with its value.', [
        ['Decay constant λ', '0.0693 per min'],
        ['Mean lifetime τ', '14.43 min'],
        ['Fraction left after 20 min', '1/4'],
        ['Fraction left after 30 min', '1/8'],
        ['Time until 1 % is left', '66.4 min'],
      ], 'λ = ln2/t½, τ = 1/λ, N/N₀ = 2^(−t/t½).'),
    ],
  },
  {
    id: 'np-u2-2-2',
    title: 'Share the Alpha’s Energy',
    intro: 'In alpha decay the alpha and the daughter share Q with equal and opposite momenta.',
    rounds: [
      dial({
        prompt: r`A parent with $A=226$ decays by alpha emission. Slide $Q$ until the alpha particle carries **5.000 MeV**.`,
        label: 'Q (MeV)', range: [3, 8], step: 0.0001, start: 7,
        value: alphaK, target: 5, tol: 0.002,
        readout: (q) => `K_α = ${alphaK(q).toFixed(4)} MeV`,
        reveal: (q) => `You chose Q = ${q.toFixed(4)} MeV. 5.000 × 226/222 ≈ 5.0901 MeV.`,
        why: 'K_α = Q(A − 4)/A.',
      }),
      sort('Which kind of decay is each?', ['Alpha', 'Beta-minus', 'Beta-plus or capture'], [
        ['²³⁸U → ²³⁴Th', 0],
        ['²²⁶Ra → ²²²Rn', 0],
        ['¹⁴C → ¹⁴N', 1],
        ['⁶⁰Co → ⁶⁰Ni', 1],
        ['²²Na → ²²Ne', 2],
        ['¹¹C → ¹¹B', 2],
      ], 'Alpha lowers A by 4 and Z by 2; β⁻ raises Z by 1; β⁺ and capture lower Z by 1.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'np-u3-3-1',
    title: 'Reach the Threshold',
    intro: 'Rutherford’s ¹⁴N(α,p)¹⁷O has Q = −1.192 MeV, so the alpha must bring more than that.',
    rounds: [
      dial({
        prompt: r`Slide the alpha’s kinetic energy until the energy in the centre-of-mass frame just pays $|Q|$ (excess **0**).`,
        label: 'K_α (MeV)', range: [0, 3], step: 0.0001, start: 1.2,
        value: nAlphaExcess, target: 0, tol: 0.005,
        readout: (k) => `excess = ${nAlphaExcess(k).toFixed(4)} MeV`,
        reveal: (k) => `You chose ${k.toFixed(4)} MeV. The threshold is 1.192 × (1 + 4.0026/14.0031) ≈ 1.533 MeV.`,
        why: 'Only the centre-of-mass share K m_X/(m_a + m_X) can pay for −Q.',
      }),
      sort('Does each reaction release or absorb energy?', ['Releases (Q > 0)', 'Absorbs (Q < 0)'], [
        ['⁶Li(n,α)³H', 0],
        ['²H + ³H → ⁴He + n', 0],
        ['²H + ²H → ³He + n', 0],
        ['¹⁴N(α,p)¹⁷O', 1],
        ['²H(γ,n)¹H', 1],
        ['³H(p,n)³He', 1],
      ], 'Compare the masses before and after.'),
    ],
  },
  {
    id: 'np-u3-3-2',
    title: 'Find the Gamow Window',
    intro: 'In a hot D–T plasma fusion happens near the Gamow peak E₀ = (E_G (kT)²/4)^(1/3), with E_G = 1182.4 keV.',
    rounds: [
      dial({
        prompt: r`Slide the temperature $kT$ until the Gamow peak sits at **20.0 keV**.`,
        label: 'kT (keV)', range: [0.5, 30], step: 0.001, start: 20,
        value: gamowPeak, target: 20, tol: 0.05,
        readout: (t) => `E₀ = ${gamowPeak(t).toFixed(3)} keV`,
        reveal: (t) => `You chose kT = ${t.toFixed(3)} keV. √(4 × 20³/1182.4) ≈ 5.20 keV, about 60 million K.`,
        why: 'kT = √(4E₀³/E_G).',
      }),
      order('Put these pairs in order of Coulomb barrier height at contact, lowest first.', ['²H + ³H', 'p + p', 'p + ¹²C', '⁴He + ¹²C', '¹²C + ¹²C'], 'V = Z₁Z₂ × 1.44 MeV fm/(R₁ + R₂): 0.44, 0.60, 2.19, 3.72 and 9.44 MeV.'),
    ],
  },
];
