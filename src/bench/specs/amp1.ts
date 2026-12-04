import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
export const HC_EV_NM = 1239.84;
const MU_B_J = 9.274e-24;
const U_KG = 1.66054e-27;

/** Photon energy (eV) at wavelength λ (nm). */
export const photonEv = (l: number) => HC_EV_NM / l;
/** Frequency (MHz) of radio waves of wavelength λ (cm), c = 2.998 × 10¹⁰ cm/s. */
export const radioMHz = (l: number) => 2.998e10 / l / 1e6;
/** Stern–Gerlach deflection (mm) of silver atoms (107.87 u, 500 m/s, 0.10 m magnet) in gradient G (T/m), force μ_B G. */
export const sgDeflect = (G: number) => 0.5 * ((MU_B_J * G) / (107.87 * U_KG)) * (0.1 / 500) ** 2 * 1e3;
/** Gap E(J = 2) − E(J = 1) (meV) of a ³P term with spin–orbit constant A (meV). */
export const landeGap = (A: number) => 2 * A;
/** Duane–Hunt limit (nm) of a tube at V kilovolts. */
export const duaneHunt = (kV: number) => HC_EV_NM / (kV * 1e3);
/** Normal Zeeman splitting μ_B B (μeV) at B tesla. */
export const zeemanUeV = (B: number) => 5.788e-5 * B * 1e6;
/** Linear Stark shift 3ea₀ℰ (meV) of hydrogen n = 2 at ℰ (MV/m). */
export const starkMeV = (E: number) => 3 * 0.052918e-9 * E * 1e6 * 1e3;

/** Atomic & Molecular Physics benches, units 1–3. */
export const AMP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'amp-u1-1-1',
    title: 'Ionise from n = 2',
    intro: 'Hydrogen’s levels are E_n = −13.606 eV/n², and a photon carries hc/λ.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength until a photon carries exactly enough energy to ionise hydrogen from $n=2$ (**3.4015 eV**).`,
        label: 'λ (nm)', range: [200, 600], step: 0.01, start: 500,
        value: photonEv, target: 3.4015, tol: 0.005,
        readout: (l) => `hc/λ = ${photonEv(l).toFixed(4)} eV`,
        reveal: (l) => `You chose λ = ${l.toFixed(2)} nm. 1239.84/3.4015 ≈ 364.5 nm, the Balmer series limit.`,
        why: 'Set hc/λ equal to 13.606/4 eV.',
      }),
      order('Put these hydrogen lines in order of wavelength, shortest first.', [
        'Lyman-α (2 → 1)',
        'Balmer limit (∞ → 2)',
        'H-δ (6 → 2)',
        'H-β (4 → 2)',
        'H-α (3 → 2)',
        'Paschen-α (4 → 3)',
      ], 'λ = 1239.84/[13.606(1/n_l² − 1/n_u²)]: 121.5, 364.5, 410, 486, 656 and 1875 nm.'),
    ],
  },
  {
    id: 'amp-u1-1-2',
    title: 'Tune to 21 cm',
    intro: 'Hydrogen’s ground-state hyperfine transition radiates at 1420.406 MHz.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength of your radio receiver until it is tuned to **1420.406 MHz**.`,
        label: 'λ (cm)', range: [10, 40], step: 0.0001, start: 30,
        value: radioMHz, target: 1420.406, tol: 0.1,
        readout: (l) => `f = ${radioMHz(l).toFixed(3)} MHz`,
        reveal: (l) => `You chose λ = ${l.toFixed(4)} cm. c/f ≈ 21.107 cm.`,
        why: 'Divide the speed of light by the frequency: λ = c/f.',
      }),
      sort('Which kind of structure is each splitting?', ['Fine structure', 'Hyperfine structure'], [
        ['Spin–orbit coupling of the electron', 0],
        ['The relativistic kinetic-energy correction', 0],
        ['The 2P₃/₂–2P₁/₂ splitting of about 10.9 GHz', 0],
        ['Electron spin interacting with the proton’s magnetic moment', 1],
        ['The 21 cm radio line', 1],
        ['F = 1 against F = 0 in the ground state', 1],
      ], 'Fine structure is of order α² times the Rydberg energy; hyperfine involves the nucleus and is about a thousand times smaller again.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'amp-u2-2-1',
    title: 'Split the Silver Beam',
    intro: 'In a Stern–Gerlach magnet a silver atom feels a force ±μ_B dB/dz from its one unpaired spin.',
    rounds: [
      dial({
        prompt: r`Silver atoms (107.87 u) fly at 500 m/s through a 0.10 m magnet. Slide the field gradient until each beam is deflected **1.000 mm** at the magnet’s exit.`,
        label: 'dB/dz (T/m)', range: [100, 3000], step: 0.1, start: 2000,
        value: sgDeflect, target: 1, tol: 0.01,
        readout: (G) => `z = ${sgDeflect(G).toFixed(4)} mm`,
        reveal: (G) => `You chose ${G.toFixed(1)} T/m. z = ½(μ_B G/m)(L/v)² = 1 mm needs G ≈ 965.8 T/m.`,
        why: 'Solve z = ½(μ_B G/m)(L/v)² for G.',
      }),
      order('Put these subshells in the order they fill in neutral atoms.', ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p'], 'The Madelung rule: increasing n + l, then increasing n.'),
    ],
  },
  {
    id: 'amp-u2-2-2',
    title: 'Space the Triplet',
    intro: 'Spin–orbit coupling A L·S splits a term so that E(J) − E(J − 1) = AJ.',
    rounds: [
      dial({
        prompt: r`In a $^3P$ term, slide the spin–orbit constant until the $J=2$ level lies **10.0 meV** above $J=1$.`,
        label: 'A (meV)', range: [0.5, 20], step: 0.01, start: 12,
        value: landeGap, target: 10, tol: 0.05,
        readout: (A) => `E(2) − E(1) = ${landeGap(A).toFixed(3)} meV`,
        reveal: (A) => `You chose A = ${A.toFixed(2)} meV. 2A = 10 meV gives A = 5 meV.`,
        why: 'The interval rule gives E(2) − E(1) = 2A.',
      }),
      match('Match each atom with its ground term.', [
        ['Boron, 2p¹', '²P₁/₂'],
        ['Carbon, 2p²', '³P₀'],
        ['Nitrogen, 2p³', '⁴S₃/₂'],
        ['Oxygen, 2p⁴', '³P₂'],
        ['Fluorine, 2p⁵', '²P₃/₂'],
      ], 'Hund’s rules: maximum S, then maximum L, then lowest J below half filling and highest above.'),
    ],
  },
  {
    id: 'amp-u2-2-3',
    title: 'Cut Off at 50 pm',
    intro: 'An X-ray tube at V volts emits no wavelength shorter than hc/(eV).',
    rounds: [
      dial({
        prompt: r`Slide the tube voltage until the continuous spectrum stops at **0.0500 nm**.`,
        label: 'V (kV)', range: [5, 50], step: 0.001, start: 15,
        value: duaneHunt, target: 0.05, tol: 0.0002,
        readout: (v) => `λ_min = ${duaneHunt(v).toFixed(5)} nm`,
        reveal: (v) => `You chose ${v.toFixed(3)} kV. 1239.84 eV nm/0.05 nm ≈ 24.80 kV.`,
        why: 'Solve hc/(eV) = 0.05 nm for V.',
      }),
      order('Put these elements in order of Kα energy, lowest first.', ['Aluminium (Z = 13)', 'Iron (Z = 26)', 'Copper (Z = 29)', 'Molybdenum (Z = 42)', 'Silver (Z = 47)'], 'Moseley’s law: E ≈ 10.2 eV (Z − 1)² rises with Z.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'amp-u3-3-1',
    title: 'Split by 100 μeV',
    intro: 'In the normal Zeeman effect adjacent components are μ_B B apart.',
    rounds: [
      dial({
        prompt: r`Slide the magnetic field until the normal Zeeman splitting is **100.0 μeV**.`,
        label: 'B (T)', range: [0, 5], step: 0.0001, start: 3,
        value: zeemanUeV, target: 100, tol: 0.2,
        readout: (B) => `μ_B B = ${zeemanUeV(B).toFixed(3)} μeV`,
        reveal: (B) => `You chose B = ${B.toFixed(4)} T. 100 μeV/57.88 μeV per tesla ≈ 1.7277 T.`,
        why: 'B = ΔE/μ_B.',
      }),
      match('Match each level with its Landé g-factor.', [
        ['²S₁/₂', '2'],
        ['²P₁/₂', '2/3'],
        ['²P₃/₂', '4/3'],
        ['³P₁', '3/2'],
        ['¹P₁', '1'],
      ], 'g_J = 1 + [J(J + 1) + S(S + 1) − L(L + 1)]/[2J(J + 1)].'),
    ],
  },
  {
    id: 'amp-u3-3-2',
    title: 'Shift n = 2 by 2 meV',
    intro: 'Hydrogen’s n = 2 level splits linearly in an electric field, by ±3ea₀ℰ.',
    rounds: [
      dial({
        prompt: r`Slide the electric field until the linear Stark shift of hydrogen $n=2$ is **2.000 meV**.`,
        label: 'ℰ (MV/m)', range: [1, 30], step: 0.001, start: 20,
        value: starkMeV, target: 2, tol: 0.005,
        readout: (E) => `3ea₀ℰ = ${starkMeV(E).toFixed(4)} meV`,
        reveal: (E) => `You chose ${E.toFixed(3)} MV/m. 2 meV/(3 × 0.052918 nm) ≈ 12.598 MV/m.`,
        why: 'Solve 3a₀ℰ = 2 mV.',
      }),
      sort('Does this level show a linear or only a quadratic Stark effect in a weak field?', ['Linear', 'Quadratic only'], [
        ['Hydrogen n = 2', 0],
        ['Hydrogen n = 3', 0],
        ['Hydrogen ground state', 1],
        ['Helium ground state', 1],
        ['Sodium 3s', 1],
        ['Lithium 2s', 1],
      ], 'A linear shift needs degenerate states of opposite parity, which only hydrogen’s excited levels have.'),
    ],
  },
];
