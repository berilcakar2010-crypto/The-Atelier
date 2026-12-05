import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const K = 1.381e-23;
const MH = 1.674e-27;

/** Percentage of a beam transmitted through optical depth τ. */
export const transmitted = (tau: number) => 100 * Math.exp(-tau);
/** Thermal speed √(2kT/m_H) of hydrogen at T (K), in km/s. */
export const thermalSpeed = (T: number) => Math.sqrt((2 * K * T) / MH) / 1e3;
/** Virial temperature (MK) of a Sun of radius R (solar radii), μ = 0.6. */
export const virialT = (R: number) => 2.7755049308 / R;
/** Main-sequence lifetime (Gyr) of a star of M solar masses, t ∝ M^(−2.5). */
export const lifetime = (M: number) => 10 * M ** -2.5;
/** White-dwarf radius (km) for mass M (M☉), R ∝ M^(−1/3) through 8700 km at 0.6 M☉. */
export const wdRadius = (M: number) => 8700 * (M / 0.6) ** (-1 / 3);
/** Surface field (10⁸ T) of a pulsar with P = 0.1 s and Ṗ = x × 10⁻¹⁵. */
export const pulsarB = (x: number) => (3.2e15 * Math.sqrt(0.1 * x * 1e-15)) / 1e8;

export const APH_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'aph-u1-1-1',
    title: 'Thin a Beam',
    intro: 'A beam crossing optical depth τ keeps the fraction e^(−τ).',
    rounds: [
      dial({
        prompt: r`Slide the optical depth until only **10 %** of the beam gets through.`,
        label: 'τ', range: [0, 5], step: 0.001, start: 1,
        value: transmitted, target: 10, tol: 0.1,
        readout: (x) => `${transmitted(x).toFixed(3)} % transmitted`,
        reveal: (x) => `You chose τ = ${x.toFixed(3)}. The answer is ln 10 ≈ 2.303.`,
        why: 'e^(−τ) = 0.1 needs τ = ln 10.',
      }),
      order('A slab with source function S = 1 has no light behind it. Put these slabs in order of the intensity that emerges, faintest first.', [
        'τ = 0.1',
        'τ = 0.5',
        'τ = 1',
        'τ = 2',
        'τ = 5',
      ], 'I = S(1 − e^(−τ)) rises towards S as the slab thickens: 0.095, 0.39, 0.63, 0.86 and 0.99.'),
    ],
  },
  {
    id: 'aph-u1-1-2',
    title: 'Heat a Line',
    intro: 'Hydrogen atoms move with typical speed √(2kT/m_H), which sets the Doppler width of their lines.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the thermal speed is **10 km/s**.`,
        label: 'T', unit: 'K', range: [1000, 20000], step: 1, start: 12000,
        value: thermalSpeed, target: 10, tol: 0.01,
        readout: (x) => `v₀ = ${thermalSpeed(x).toFixed(4)} km/s`,
        reveal: (x) => `You chose ${x.toFixed(0)} K. The answer is about 6061 K.`,
        why: 'T = m_H v₀²/(2k).',
      }),
      match('Match each kind of line broadening with its cause.', [
        ['Natural broadening', 'The finite lifetime of the upper level'],
        ['Doppler broadening', 'Thermal motion of the atoms'],
        ['Pressure broadening', 'Collisions with neighbouring particles'],
        ['Rotational broadening', 'The spin of the whole star'],
        ['Zeeman splitting', 'A magnetic field splitting the levels'],
      ], 'Each mechanism shifts or spreads the frequencies an atom absorbs.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'aph-u2-2-1',
    title: 'Squeeze the Sun',
    intro: 'By the virial theorem, a Sun of radius R has mean internal temperature T ≈ GMμm_H/(5kR): about 2.78 MK today.',
    rounds: [
      dial({
        prompt: r`Slide the radius until the mean temperature reaches **10 million K**.`,
        label: 'R', unit: 'R☉', range: [0.1, 2], step: 0.0001, start: 1,
        value: virialT, target: 10, tol: 0.02,
        readout: (x) => `T = ${virialT(x).toFixed(3)} MK`,
        reveal: (x) => `You chose ${x.toFixed(4)} R☉. The answer is about 0.2776 R☉.`,
        why: 'T ∝ 1/R: contraction heats the gas.',
      }),
      order('Put these polytropes in order of central concentration ρc/ρ̄, least concentrated first.', [
        'n = 0 (uniform density)',
        'n = 1',
        'n = 1.5',
        'n = 3',
        'n = 4',
      ], 'The Lane–Emden equation gives ρc/ρ̄ = 1, 3.29, 5.99, 54.2 and 622.'),
    ],
  },
  {
    id: 'aph-u2-2-2',
    title: 'Burn the Fuel',
    intro: 'Main-sequence lifetimes scale as M^(−2.5), with 10 billion years for the Sun.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the star lives **1 billion years** on the main sequence.`,
        label: 'M', unit: 'M☉', range: [0.5, 20], step: 0.001, start: 1,
        value: lifetime, target: 1, tol: 0.005,
        readout: (x) => `t = ${lifetime(x).toFixed(4)} Gyr`,
        reveal: (x) => `You chose ${x.toFixed(3)} M☉. The answer is 10^0.4 ≈ 2.512 M☉.`,
        why: 'M^(−2.5) = 0.1 needs M = 10^0.4.',
      }),
      order('Put these main-sequence stars in order of lifetime, longest first.', [
        '0.5 M☉',
        '1 M☉',
        '2 M☉',
        '5 M☉',
        '20 M☉',
      ], 't ∝ M^(−2.5): 57, 10, 1.8, 0.18 and 0.006 Gyr.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'aph-u3-3-1',
    title: 'Squeeze a White Dwarf',
    intro: 'A 0.6 M☉ white dwarf has radius 8700 km, and degenerate stars obey R ∝ M^(−1/3).',
    rounds: [
      dial({
        prompt: r`Slide the mass until the white dwarf has radius **7000 km**.`,
        label: 'M', unit: 'M☉', range: [0.2, 1.4], step: 0.0001, start: 0.4,
        value: wdRadius, target: 7000, tol: 1,
        readout: (x) => `R = ${wdRadius(x).toFixed(1)} km`,
        reveal: (x) => `You chose ${x.toFixed(4)} M☉. The answer is 0.6 × (8700/7000)³ ≈ 1.152 M☉.`,
        why: 'Heavier white dwarfs are smaller.',
      }),
      sort('What holds each object up against gravity?', ['Electron degeneracy', 'Neutron degeneracy and nuclear forces'], [
        ['Sirius B', 0],
        ['The 0.6 M☉ remnant of a Sun-like star', 0],
        ['A 1.2 M☉ white dwarf', 0],
        ['The Crab pulsar', 1],
        ['A magnetar', 1],
        ['A millisecond pulsar', 1],
      ], 'White dwarfs are supported by electrons; pulsars and magnetars are neutron stars.'),
    ],
  },
  {
    id: 'aph-u3-3-2',
    title: 'Brake a Pulsar',
    intro: 'A pulsar’s surface field is about 3.2 × 10¹⁵ √(PṖ) tesla. Take P = 0.1 s.',
    rounds: [
      dial({
        prompt: r`Slide the spin-down rate until the field is **10⁸ T**.`,
        label: 'Ṗ', unit: '× 10⁻¹⁵', range: [0, 50], step: 0.001, start: 30,
        value: pulsarB, target: 1, tol: 0.002,
        readout: (x) => `B = ${pulsarB(x).toFixed(4)} × 10⁸ T`,
        reveal: (x) => `You chose ${x.toFixed(3)} × 10⁻¹⁵. The answer is (10⁸/3.2 × 10¹⁵)²/0.1 ≈ 9.766 × 10⁻¹⁵.`,
        why: 'B² ∝ PṖ, so Ṗ = (B/3.2 × 10¹⁵)²/P.',
      }),
      order('Put these pulsars in order of characteristic age P/(2Ṗ), youngest first.', [
        'P = 0.0334 s, Ṗ = 4.2 × 10⁻¹³',
        'P = 0.089 s, Ṗ = 1.25 × 10⁻¹³',
        'P = 0.5 s, Ṗ = 10⁻¹⁴',
        'P = 1 s, Ṗ = 10⁻¹⁵',
        'P = 0.005 s, Ṗ = 10⁻²⁰',
      ], 'Ages of about 1.3 kyr, 11 kyr, 0.8 Myr, 16 Myr and 7.9 Gyr.'),
    ],
  },
];
