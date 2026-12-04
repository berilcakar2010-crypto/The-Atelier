import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const HBARC = 197.3269804; // MeV fm
const HBARC_J = 1.054571817e-34 * 2.99792458e8; // J m
const KB_EV = 8.617333262e-5; // eV/K
const M_PI = 139.57039; // MeV

/** Compton wavelength (fm) of a particle of mass m (MeV). */
export const compton = (m: number) => HBARC / m;
/** Average energy density ½A²ω² of a Klein–Gordon wave with ω = 2 and amplitude A. */
export const waveEnergy = (A: number) => 0.5 * A * A * 4;
/** Casimir pressure (Pa) between perfect plates a (nm) apart. */
export const casimirP = (a: number) => (Math.PI ** 2 * HBARC_J) / (240 * (a * 1e-9) ** 4);
/** Thermal occupation of a 1 meV boson mode at temperature T (K). */
export const occupation = (T: number) => 1 / (Math.exp(1e-3 / (KB_EV * T)) - 1);
/** Pion-exchange Yukawa factor e^(−r/λ_C) at distance r (fm). */
export const yukawaF = (r: number) => Math.exp((-r * M_PI) / HBARC);
/** Number of complete Wick pairings of n fields (n even). */
export const pairings = (n: number) => {
  let p = 1;
  for (let k = n - 1; k > 1; k -= 2) p *= k;
  return p;
};
/** Mandelstam t (GeV²) for equal-mass elastic scattering with p = 1 GeV at angle θ (degrees). */
export const mandelT = (th: number) => -2 * (1 - Math.cos((th * Math.PI) / 180));
/** Lifetime (10⁻²³ s) of a state of width Γ (MeV). */
export const lifetime = (G: number) => 6.582119569e-22 / G / 1e-23;

/** Quantum Field Theory benches, units 1–3. */
export const QFT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'qft-u1-1-1',
    title: 'Weigh a Force Carrier',
    intro: 'A field of mass m reaches about one Compton wavelength, ħc/mc² = 197.327 MeV fm/m.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the Compton wavelength is **1.000 fm**.`,
        label: 'm (MeV)', range: [50, 500], step: 0.01, start: 139.57,
        value: compton, target: 1, tol: 0.005,
        readout: (m) => `ħ/mc = ${compton(m).toFixed(4)} fm`,
        reveal: (m) => `You chose m = ${m.toFixed(2)} MeV. 197.33 MeV gives exactly 1 fm.`,
        why: 'λ_C = ħc/mc², so m = ħc/λ_C.',
      }),
      order('Put these particles in order of Compton wavelength, shortest first.', [
        'Z boson (91 188 MeV)',
        'Proton (938.27 MeV)',
        'Charged pion (139.57 MeV)',
        'Muon (105.66 MeV)',
        'Electron (0.511 MeV)',
      ], 'λ_C = 197.327/m fm: about 0.0022, 0.21, 1.41, 1.87 and 386 fm.'),
    ],
  },
  {
    id: 'qft-u1-1-2',
    title: 'Fill a Wave with Energy',
    intro: 'A Klein–Gordon wave φ = A cos(ωt − kx) carries average energy density ½A²ω². Here ω = 2.',
    rounds: [
      dial({
        prompt: r`Slide the amplitude until the average energy density is **1**.`,
        label: 'A', range: [0, 2], step: 0.0001, start: 1.5,
        value: waveEnergy, target: 1, tol: 0.005,
        readout: (a) => `⟨T⁰⁰⟩ = ${waveEnergy(a).toFixed(4)}`,
        reveal: (a) => `You chose A = ${a.toFixed(4)}. ½A² × 4 = 1 needs A = 1/√2 ≈ 0.7071.`,
        why: 'The kinetic, gradient and mass terms add to ½A²ω² on average.',
      }),
      match('Match each symmetry with the quantity Noether’s theorem conserves.', [
        ['Translation in time', 'Energy'],
        ['Translation in space', 'Momentum'],
        ['Rotation', 'Angular momentum'],
        ['Lorentz boost', 'Motion of the centre of energy'],
        ['Phase rotation φ → e^(iα)φ', 'Charge'],
      ], 'Each continuous symmetry has its own conserved current.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'qft-u2-2-1',
    title: 'Feel the Vacuum Push',
    intro: 'Perfect plates a apart attract with the Casimir pressure π²ħc/240a⁴.',
    rounds: [
      dial({
        prompt: r`Slide the separation until the Casimir pressure is **1 Pa**.`,
        label: 'a (nm)', range: [50, 1000], step: 0.01, start: 500,
        value: casimirP, target: 1, tol: 0.01,
        readout: (a) => `P = ${casimirP(a).toFixed(4)} Pa`,
        reveal: (a) => `You chose a = ${a.toFixed(2)} nm. (π²ħc/240)^(1/4) ≈ 189.9 nm.`,
        why: 'P ∝ a⁻⁴, so the pressure rises steeply below a micron.',
      }),
      order('Put these plate separations in order of Casimir pressure, weakest first.', [
        '5 μm',
        '1 μm',
        '500 nm',
        '100 nm',
        '10 nm',
      ], 'P = π²ħc/240a⁴: about 2.1 μPa, 1.3 mPa, 21 mPa, 13 Pa and 130 kPa.'),
    ],
  },
  {
    id: 'qft-u2-2-2',
    title: 'Warm a Mode',
    intro: 'A bosonic mode of energy 1 meV holds n̄ = 1/(e^(ε/k_BT) − 1) quanta at temperature T.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the mode holds **one quantum** on average.`,
        label: 'T (K)', range: [1, 100], step: 0.01, start: 50,
        value: occupation, target: 1, tol: 0.005,
        readout: (t) => `n̄ = ${occupation(t).toFixed(4)}`,
        reveal: (t) => `You chose T = ${t.toFixed(2)} K. n̄ = 1 needs ε/k_BT = ln 2, so T ≈ 16.74 K.`,
        why: 'n̄ = 1 when e^(ε/k_BT) = 2.',
      }),
      sort('Which occupation-number states of three modes are allowed for fermions as well as bosons?', ['Bosons and fermions', 'Bosons only'], [
        ['|0, 0, 0⟩', 0],
        ['|1, 0, 0⟩', 0],
        ['|1, 1, 0⟩', 0],
        ['|1, 1, 1⟩', 0],
        ['|2, 0, 0⟩', 1],
        ['|0, 3, 0⟩', 1],
        ['|2, 1, 0⟩', 1],
        ['|1, 1, 2⟩', 1],
      ], 'Fermion modes hold 0 or 1; boson modes hold any number.'),
    ],
  },
  {
    id: 'qft-u2-2-3',
    title: 'Reach of the Pion',
    intro: 'Pion exchange gives a Yukawa potential e^(−r/λ_C)/r with λ_C = 1.414 fm.',
    rounds: [
      dial({
        prompt: r`Slide the distance until the Yukawa factor is **one half** of a pure 1/r potential.`,
        label: 'r (fm)', range: [0, 5], step: 0.001, start: 3,
        value: yukawaF, target: 0.5, tol: 0.005,
        readout: (x) => `e^(−r/λ_C) = ${yukawaF(x).toFixed(4)}`,
        reveal: (x) => `You chose r = ${x.toFixed(3)} fm. λ_C ln 2 ≈ 0.980 fm.`,
        why: 'e^(−r/λ_C) = ½ at r = λ_C ln 2.',
      }),
      order('Put these forces in order of range, shortest first.', [
        'Z exchange (91 188 MeV)',
        'W exchange (80 369 MeV)',
        'ρ exchange (775.26 MeV)',
        'Pion exchange (139.57 MeV)',
        'Photon exchange (massless)',
      ], 'Range ≈ 197.327/m fm: 0.0022, 0.0025, 0.25 and 1.41 fm, and infinite for the photon.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'qft-u3-3-1',
    title: 'Count the Contractions',
    intro: 'Wick’s theorem pairs n fields in (n − 1)!! ways.',
    rounds: [
      dial({
        prompt: r`Slide the number of fields until there are **10 395** complete pairings.`,
        label: 'fields', range: [2, 20], step: 2, start: 4,
        value: pairings, target: 10395, tol: 1,
        readout: (n) => `pairings = ${pairings(n).toLocaleString('en')}`,
        reveal: (n) => `You chose ${n} fields. 11!! = 11 × 9 × 7 × 5 × 3 = 10 395, so 12 fields.`,
        why: 'The first field has n − 1 partners, the next free one n − 3, and so on.',
      }),
      match('Match each number of fields with its number of complete Wick pairings.', [
        ['2 fields', '1'],
        ['4 fields', '3'],
        ['6 fields', '15'],
        ['8 fields', '105'],
        ['10 fields', '945'],
      ], '(n − 1)!! grows faster than any power: perturbation series are asymptotic.'),
    ],
  },
  {
    id: 'qft-u3-3-2',
    title: 'Tilt the Scattering Angle',
    intro: 'For equal-mass elastic scattering with p = 1 GeV in the centre-of-mass frame, t = −2p²(1 − cos θ).',
    rounds: [
      dial({
        prompt: r`Slide the angle until **t = −1 GeV²**.`,
        label: 'θ (degrees)', range: [0, 180], step: 0.01, start: 120,
        value: mandelT, target: -1, tol: 0.005,
        readout: (th) => `t = ${mandelT(th).toFixed(4)} GeV²`,
        reveal: (th) => `You chose θ = ${th.toFixed(2)}°. 1 − cos θ = ½ needs θ = 60°.`,
        why: 't measures the momentum transferred; it is 0 forward and −4p² backward.',
      }),
      match('Match each QED process with the channels of its lowest-order diagrams.', [
        ['e⁺e⁻ → μ⁺μ⁻', 's only'],
        ['e⁻μ⁻ → e⁻μ⁻', 't only'],
        ['e⁺e⁻ → e⁺e⁻ (Bhabha)', 's and t'],
        ['e⁻e⁻ → e⁻e⁻ (Møller)', 't and u'],
        ['γe⁻ → γe⁻ (Compton)', 's and u'],
      ], 'The channel is the Mandelstam variable carried by the internal line.'),
    ],
  },
  {
    id: 'qft-u3-3-3',
    title: 'Time a Resonance',
    intro: 'A resonance of width Γ lives τ = ħ/Γ, with ħ = 6.582 × 10⁻²² MeV s.',
    rounds: [
      dial({
        prompt: r`Slide the width until the lifetime is **10⁻²³ s**.`,
        label: 'Γ (MeV)', range: [1, 500], step: 0.01, start: 149,
        value: lifetime, target: 1, tol: 0.005,
        readout: (g) => `τ = ${lifetime(g).toFixed(4)} × 10⁻²³ s`,
        reveal: (g) => `You chose Γ = ${g.toFixed(2)} MeV. ħ/10⁻²³ s = 65.82 MeV.`,
        why: 'Wide resonances are short-lived: τ = ħ/Γ.',
      }),
      order('Put these particles in order of lifetime, shortest first.', [
        'Z boson (Γ = 2495.5 MeV)',
        'W boson (Γ = 2085 MeV)',
        'ρ meson (Γ = 149.1 MeV)',
        'J/ψ (Γ = 92.6 keV)',
        'Υ(1S) (Γ = 54.0 keV)',
      ], 'τ = ħ/Γ: about 2.6 × 10⁻²⁵, 3.2 × 10⁻²⁵, 4.4 × 10⁻²⁴, 7.1 × 10⁻²¹ and 1.2 × 10⁻²⁰ s.'),
    ],
  },
];
