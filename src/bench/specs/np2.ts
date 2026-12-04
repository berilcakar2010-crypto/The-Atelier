import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const HBARC = 197.327;
const MP = 938.272;
const MPI0 = 134.977;

/** Range (fm) of a force carried by a boson of mass m (MeV). */
export const yukawaFm = (m: number) => HBARC / m;
/** Coulomb over gravitational force for two particles of charge e and mass m (in 10⁻⁹ kg). */
export const forceRatio = (m: number) => (8.9875517923e9 * 1.602176634e-19 ** 2) / (6.6743e-11 * (m * 1e-9) ** 2);
/** √s (GeV) of a proton beam of total energy E (GeV) on protons at rest. */
export const fixedSqrtS = (E: number) => Math.sqrt(2 * 0.938272 * E + 2 * 0.938272 ** 2);
/** √s (MeV) of a proton of kinetic energy K (MeV) on a proton at rest. */
export const ppSqrtS = (K: number) => Math.sqrt(2 * MP * (K + MP) + 2 * MP * MP);
/** Quark-model proton magnetic moment (nuclear magnetons) for a constituent quark mass m (MeV). */
export const muProton = (m: number) => MP / m;
/** One-loop α_s at scale Q (GeV) from α_s(M_Z) = 0.118 with five flavours. */
export const alphaS = (Q: number) => 0.118 / (1 + ((0.118 * 23) / 3 / (4 * Math.PI)) * Math.log((Q * Q) / 91.188 ** 2));
/** Fermi-theory lifetime (ps) of a lepton of mass m (GeV) decaying like the muon. */
export const fermiPs = (m: number) => ((6.582119569e-25 * 192 * Math.PI ** 3) / (1.1663787e-5 ** 2 * m ** 5)) * 1e12;

/** Nuclear & Particle Physics benches, units 4–6. */
export const NP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'np-u4-4-1',
    title: 'Weigh Yukawa’s Particle',
    intro: 'A force of range R is carried by a particle with mc² ≈ ħc/R.',
    rounds: [
      dial({
        prompt: r`Slide the carrier’s mass until the force has range **2.000 fm**.`,
        label: 'mc² (MeV)', range: [20, 400], step: 0.01, start: 300,
        value: yukawaFm, target: 2, tol: 0.005,
        readout: (m) => `R = ${yukawaFm(m).toFixed(4)} fm`,
        reveal: (m) => `You chose ${m.toFixed(2)} MeV. 197.327/2 ≈ 98.66 MeV.`,
        why: 'mc² = ħc/R.',
      }),
      sort('Is each particle a lepton or a hadron?', ['Lepton', 'Hadron'], [
        ['Electron', 0],
        ['Muon', 0],
        ['Tau neutrino', 0],
        ['Proton', 1],
        ['π⁺', 1],
        ['Λ', 1],
      ], 'Hadrons feel the strong force and are made of quarks; leptons do not.'),
    ],
  },
  {
    id: 'np-u4-4-2',
    title: 'Balance Gravity and Charge',
    intro: 'Between two protons the Coulomb force is about 10³⁶ times gravity. How heavy must two charges e be for the forces to balance?',
    rounds: [
      dial({
        prompt: r`Slide the mass of two particles of charge $e$ until gravity equals their Coulomb repulsion (ratio **1**).`,
        label: 'm (10⁻⁹ kg)', range: [0.5, 5], step: 0.0001, start: 4,
        value: forceRatio, target: 1, tol: 0.005,
        readout: (m) => `F_C/F_G = ${forceRatio(m).toFixed(4)}`,
        reveal: (m) => `You chose ${m.toFixed(4)} × 10⁻⁹ kg. e√(k/G) ≈ 1.859 × 10⁻⁹ kg, about 10¹⁸ proton masses.`,
        why: 'm = e√(k/G).',
      }),
      match('Match each force with its carrier.', [
        ['Electromagnetic', 'Photon'],
        ['Charged weak', 'W±'],
        ['Neutral weak', 'Z⁰'],
        ['Strong', 'Gluon'],
        ['The field that gives the W and Z mass', 'Higgs boson'],
      ], 'Spin-1 bosons carry the three forces; the Higgs is a scalar.'),
    ],
  },
  {
    id: 'np-u4-4-3',
    title: 'Reach 10 GeV on a Fixed Target',
    intro: 'On a fixed target, √s = √(2m_pE + 2m_p²) grows only as the square root of the beam energy.',
    rounds: [
      dial({
        prompt: r`Slide the beam energy until protons on protons at rest reach $\sqrt s=$ **10.000 GeV**.`,
        label: 'E (GeV)', range: [1, 100], step: 0.001, start: 90,
        value: fixedSqrtS, target: 10, tol: 0.005,
        readout: (e) => `√s = ${fixedSqrtS(e).toFixed(4)} GeV`,
        reveal: (e) => `You chose ${e.toFixed(3)} GeV. (100 − 2 × 0.938²)/(2 × 0.938) ≈ 52.35 GeV; a collider needs 5 GeV per beam.`,
        why: 'E = (s − 2m²)/2m.',
      }),
      order('Put these machines in order of centre-of-mass energy, lowest first.', ['450 GeV protons on a fixed target', '1 TeV protons on a fixed target', '7 TeV protons on a fixed target', '100 GeV + 100 GeV collider', '6.8 TeV + 6.8 TeV collider'], '√s ≈ 29.1, 43.3 and 114.6 GeV on fixed targets; 200 GeV and 13.6 TeV for the colliders.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'np-u5-5-1',
    title: 'Make a Neutral Pion',
    intro: 'p + p → p + p + π⁰ needs √s at least 2m_p + m_π⁰ = 2011.521 MeV.',
    rounds: [
      dial({
        prompt: r`Slide the beam’s kinetic energy until $\sqrt s$ reaches **2011.52 MeV** on protons at rest.`,
        label: 'K (MeV)', range: [0, 600], step: 0.01, start: 100,
        value: ppSqrtS, target: 2 * MP + MPI0, tol: 0.05,
        readout: (k) => `√s = ${ppSqrtS(k).toFixed(3)} MeV`,
        reveal: (k) => `You chose ${k.toFixed(2)} MeV. The threshold is about 279.7 MeV, not the 135 MeV of the pion’s mass.`,
        why: 'Solve √s = 2m_p + m_π⁰ for K.',
      }),
      pick('Pick every process allowed by charge, baryon number and lepton numbers (weak decays may change strangeness by 1).', [
        ['π⁻ + p → K⁰ + Λ', true],
        ['p + p → p + p + π⁰', true],
        ['Λ → p + π⁻', true],
        ['n → p + e⁻ + ν̄_e', true],
        ['p → e⁺ + π⁰', false],
        ['n → p + e⁻', false],
        ['p + p → p + π⁺', false],
      ], 'Count Q, B, L_e and S on each side.'),
    ],
  },
  {
    id: 'np-u5-5-2',
    title: 'Weigh a Constituent Quark',
    intro: 'In the quark model μ_p = (m_p/m_q) μ_N when the u and d quarks have equal mass m_q.',
    rounds: [
      dial({
        prompt: r`Slide the quark mass until the model gives the measured $\mu_p=$ **2.793** $\mu_N$.`,
        label: 'm_q (MeV)', range: [100, 600], step: 0.01, start: 500,
        value: muProton, target: 2.793, tol: 0.005,
        readout: (m) => `μ_p = ${muProton(m).toFixed(4)} μ_N`,
        reveal: (m) => `You chose ${m.toFixed(2)} MeV. 938.272/2.793 ≈ 335.9 MeV, about a third of the proton’s mass.`,
        why: 'm_q = m_p/(μ_p/μ_N).',
      }),
      match('Match each hadron with its quarks.', [
        ['Proton', 'uud'],
        ['Neutron', 'udd'],
        ['Λ', 'uds'],
        ['π⁺', 'ud̄'],
        ['K⁺', 'us̄'],
      ], 'Charge, baryon number and strangeness fix the quarks.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'np-u6-6-1',
    title: 'Run the Strong Coupling',
    intro: 'At one loop α_s(Q) = α_s(M_Z)/[1 + α_s(M_Z) b₀ ln(Q²/M_Z²)/4π], with α_s(M_Z) = 0.118 and b₀ = 23/3.',
    rounds: [
      dial({
        prompt: r`Slide the energy scale until $\alpha_s=$ **0.200**.`,
        label: 'Q (GeV)', range: [2, 100], step: 0.001, start: 50,
        value: alphaS, target: 0.2, tol: 0.0005,
        readout: (q) => `α_s = ${alphaS(q).toFixed(5)}`,
        reveal: (q) => `You chose ${q.toFixed(3)} GeV. Solving the formula gives Q ≈ 5.29 GeV.`,
        why: 'Lower energies give a stronger coupling.',
      }),
      order('Put these energy ranges in order of R = σ(hadrons)/σ(μμ), smallest first.', ['Below charm (u, d, s)', 'Above charm', 'Above bottom', 'Above top'], 'R = 3ΣQ²: 2, 10/3, 11/3 and 5.'),
    ],
  },
  {
    id: 'np-u6-6-2',
    title: 'Time a Heavy Lepton',
    intro: 'In Fermi theory a muon-like lepton lives τ = 192π³ħ/(G_F² m⁵).',
    rounds: [
      dial({
        prompt: r`Slide the lepton mass until its lifetime is **1.000 ps**.`,
        label: 'm (GeV)', range: [0.5, 5], step: 0.0001, start: 1,
        value: fermiPs, target: 1, tol: 0.005,
        readout: (m) => `τ = ${fermiPs(m).toFixed(4)} ps`,
        reveal: (m) => `You chose ${m.toFixed(4)} GeV. (192π³ħ/(G_F² × 1 ps))^(1/5) ≈ 1.959 GeV.`,
        why: 'τ ∝ m⁻⁵, so m = (192π³ħ/(G_F²τ))^(1/5).',
      }),
      match('Match each electroweak quantity with its value.', [
        ['sin²θ_W = 1 − M_W²/M_Z²', '0.223'],
        ['W mass', '80.4 GeV'],
        ['Z mass', '91.2 GeV'],
        ['Higgs boson mass', '125 GeV'],
        ['Light neutrino types from the Z width', '3'],
      ], 'The W and Z masses fix the mixing angle; the Z width counts neutrinos.'),
    ],
  },
];
