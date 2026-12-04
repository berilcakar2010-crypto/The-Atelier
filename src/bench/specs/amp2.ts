import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const U_KG = 1.66054e-27;
const H = 6.626e-34;
const C_CM = 2.998e10;
const KB_EV = 8.617e-5;

/** Coulomb energy (eV, magnitude) of two unit charges at r (nm). */
export const coulombEv = (r_: number) => 1.44 / r_;
/** ħω (eV) of a Morse oscillator with D_e = 4.75 eV, μ = 0.504 u and width a (Å⁻¹). */
export const morseHw = (a: number) => 1973.27 * a * Math.sqrt((2 * 4.75) / (0.504 * 931.494e6));
/** J = 0 → 1 frequency (GHz) of a rigid CO rotor (μ = 6.856 u) of bond length r (nm). */
export const coLine = (r_: number) => (2 * H) / (8 * Math.PI ** 2 * 6.856 * U_KG * (r_ * 1e-9) ** 2) / 1e9;
/** Harmonic wavenumber (cm⁻¹) of HCl (μ = 0.9796 u) with force constant k (N/m). */
export const hclWave = (k: number) => Math.sqrt(k / (0.9796 * U_KG)) / (2 * Math.PI * C_CM);
/** Stimulated over spontaneous emission in thermal light at 10 μm and temperature T (K). */
export const stimRatio = (T: number) => 1 / (Math.exp(0.123984 / (KB_EV * T)) - 1);
/** Doppler FWHM (pm) of H-α (656.3 nm, 1.008 u) at temperature T (K). */
export const dopplerHa = (T: number) => 656.3e3 * Math.sqrt((8 * KB_EV * T * Math.LN2) / (1.008 * 931.494e6));

/** Atomic & Molecular Physics benches, units 4–6. */
export const AMP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'amp-u4-4-1',
    title: 'Pay Back the Transfer',
    intro: 'Making Na⁺ and Cl⁻ from atoms costs 1.53 eV; their Coulomb attraction is 1.440 eV nm/r.',
    rounds: [
      dial({
        prompt: r`Slide the ion separation until the Coulomb attraction exactly repays the **1.53 eV** cost of making the ions.`,
        label: 'r (nm)', range: [0.2, 2], step: 0.0001, start: 0.5,
        value: coulombEv, target: 1.53, tol: 0.005,
        readout: (x) => `|U| = ${coulombEv(x).toFixed(4)} eV`,
        reveal: (x) => `You chose r = ${x.toFixed(4)} nm. 1.440/1.53 ≈ 0.9412 nm.`,
        why: 'Solve 1.440/r = 1.53.',
      }),
      sort('Which kind of bond holds each pair together?', ['Ionic', 'Covalent', 'Hydrogen bond', 'Van der Waals'], [
        ['Na and Cl in NaCl', 0],
        ['K and Br in KBr', 0],
        ['The two atoms of H₂', 1],
        ['The two atoms of Cl₂', 1],
        ['Two water molecules in ice', 2],
        ['Two argon atoms in Ar₂', 3],
      ], 'Electron transfer, sharing, H-bridges between electronegative atoms, and fluctuating dipoles.'),
    ],
  },
  {
    id: 'amp-u4-4-2',
    title: 'Shape the Morse Well',
    intro: 'A Morse bond has ħω = ħ a √(2D_e/μ).',
    rounds: [
      dial({
        prompt: r`With $D_e=4.75$ eV and $\mu=0.504$ u, slide the width parameter $a$ until $\hbar\omega=$ **0.500 eV**.`,
        label: 'a (Å⁻¹)', range: [0.5, 4], step: 0.0001, start: 3,
        value: morseHw, target: 0.5, tol: 0.002,
        readout: (a) => `ħω = ${morseHw(a).toFixed(4)} eV`,
        reveal: (a) => `You chose a = ${a.toFixed(4)} Å⁻¹. ħω scales with a, so a = 1.94 × 0.5/0.5446 ≈ 1.7812 Å⁻¹.`,
        why: 'ħω is proportional to a.',
      }),
      pick('Pick every true statement about a Morse oscillator.', [
        ['It has a finite number of bound levels', true],
        ['Its levels get closer together toward dissociation', true],
        ['D₀ is smaller than D_e', true],
        ['Near the bottom it behaves like a harmonic oscillator', true],
        ['Its levels are equally spaced all the way up', false],
        ['D₀ is larger than D_e', false],
      ], 'Anharmonicity crowds the levels; the zero-point energy makes D₀ = D_e − E₀.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'amp-u5-5-1',
    title: 'Measure CO from Its Line',
    intro: 'A rigid rotor absorbs J = 0 → 1 at 2B, with B = h/(8π²I) and I = μr².',
    rounds: [
      dial({
        prompt: r`CO has $\mu=6.856$ u. Slide the bond length until the rigid-rotor $J=0\to1$ line falls at the measured **115.271 GHz**.`,
        label: 'r (nm)', range: [0.08, 0.2], step: 0.00001, start: 0.15,
        value: coLine, target: 115.271, tol: 0.1,
        readout: (x) => `ν = ${coLine(x).toFixed(3)} GHz`,
        reveal: (x) => `You chose r = ${x.toFixed(5)} nm. r = √(h/(8π²μ × 57.64 GHz)) ≈ 0.11309 nm, close to the tabulated 0.1128 nm.`,
        why: 'Invert ν = h/(4π²μr²) for r.',
      }),
      order('Put these molecules in order of rotational constant, largest first.', ['H₂ (0.0741 nm)', 'HCl (0.1275 nm)', 'CO (0.1128 nm)', 'I₂ (0.2666 nm)'], 'B ∝ 1/(μr²); light, short molecules rotate fastest.'),
    ],
  },
  {
    id: 'amp-u5-5-2',
    title: 'Stiffen the HCl Spring',
    intro: 'A harmonic bond vibrates at ω̃ = √(k/μ)/(2πc).',
    rounds: [
      dial({
        prompt: r`HCl has $\mu=0.9796$ u. Slide the force constant until $\tilde\omega_e=$ **2990.9 cm⁻¹**.`,
        label: 'k (N/m)', range: [100, 1000], step: 0.01, start: 800,
        value: hclWave, target: 2990.9, tol: 0.5,
        readout: (k) => `ω̃ = ${hclWave(k).toFixed(2)} cm⁻¹`,
        reveal: (k) => `You chose k = ${k.toFixed(2)} N/m. k = μ(2πcω̃)² ≈ 516.3 N/m.`,
        why: 'Solve √(k/μ) = 2πcω̃ for k.',
      }),
      sort('Does this vibration absorb infrared light?', ['Infrared active', 'Infrared inactive'], [
        ['The HCl stretch', 0],
        ['The CO stretch', 0],
        ['The bend of CO₂', 0],
        ['The N₂ stretch', 1],
        ['The O₂ stretch', 1],
        ['The symmetric stretch of CO₂', 1],
      ], 'A vibration absorbs infrared only if it changes the dipole moment.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'amp-u6-6-1',
    title: 'Balance the Emissions',
    intro: 'In thermal light, stimulated over spontaneous emission is 1/(e^{hν/kT} − 1).',
    rounds: [
      dial({
        prompt: r`For a 10 μm transition, slide the temperature until stimulated and spontaneous emission are **equal**.`,
        label: 'T (K)', range: [300, 5000], step: 0.1, start: 1000,
        value: stimRatio, target: 1, tol: 0.005,
        readout: (T) => `ratio = ${stimRatio(T).toFixed(4)}`,
        reveal: (T) => `You chose T = ${T.toFixed(1)} K. hν = kT ln 2 gives T ≈ 2075.8 K.`,
        why: 'The ratio is 1 when e^{hν/kT} = 2.',
      }),
      match('Match each process or relation with its coefficient.', [
        ['Spontaneous emission', 'A₂₁'],
        ['Stimulated emission', 'B₂₁ρ'],
        ['Absorption', 'B₁₂ρ'],
        ['A₂₁ / B₂₁', '8πhν³/c³'],
        ['Detailed balance of the B coefficients', 'g₁B₁₂ = g₂B₂₁'],
      ], 'Einstein’s rates and the relations that thermal equilibrium forces on them.'),
    ],
  },
  {
    id: 'amp-u6-6-2',
    title: 'Narrow H-α to 40 pm',
    intro: 'Thermal motion broadens a line to Δλ/λ = √(8kT ln 2/mc²).',
    rounds: [
      dial({
        prompt: r`Slide the temperature of a hydrogen gas until the Doppler width of H-α (656.3 nm) is **40.0 pm**.`,
        label: 'T (K)', range: [1000, 20000], step: 0.1, start: 15000,
        value: dopplerHa, target: 40, tol: 0.05,
        readout: (T) => `Δλ = ${dopplerHa(T).toFixed(3)} pm`,
        reveal: (T) => `You chose T = ${T.toFixed(1)} K. Δλ ∝ √T, so T = 10 000 × (40/46.82)² ≈ 7299 K.`,
        why: 'Solve the Doppler formula for T.',
      }),
      pick('Pick every electric-dipole-allowed transition in hydrogen (ignoring spin).', [
        ['2p → 1s', true],
        ['3d → 2p', true],
        ['3s → 2p', true],
        ['4f → 3d', true],
        ['2s → 1s', false],
        ['3d → 1s', false],
      ], 'Allowed transitions change l by exactly one.'),
    ],
  },
];
