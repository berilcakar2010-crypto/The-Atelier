import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order } from './helpers';

const r = String.raw;
const C = 2.998e8;
const G = 6.674e-11;
const MSUN = 1.989e30;

/** Clock rate √(1 − r_s/r) at r in units of r_s. */
export const clockRate = (x: number) => Math.sqrt(1 - 1 / x);
/** Hawking temperature (units of 10⁻⁷ K) of a black hole of M solar masses. */
export const hawkingT = (M: number) => (1.054571817e-34 * C ** 3) / (8 * Math.PI * G * M * MSUN * 1.380649e-23) / 1e-7;
/** Kerr horizon r₊ (units of M) for spin a (units of M). */
export const kerrHorizon = (a: number) => 1 + Math.sqrt(1 - a * a);
/** 2GM☉/(c²r), in units of 10⁻⁸, at r AU. */
export const sunStrain = (au: number) => (2 * G * MSUN) / (C ** 2 * au * 1.496e11) / 1e-8;
/** Gravitational-wave frequency (Hz) at the ISCO of a binary of total mass M (M☉). */
export const iscoFreq = (M: number) => C ** 3 / (6 ** 1.5 * Math.PI * G * M * MSUN);
/** Scale factor a(t) of a flat matter-only universe with H₀ = 70, for t in Gyr. */
export const eDSscale = (t: number) => (t / ((2 / 3) * (977.8 / 70))) ** (2 / 3);

export const GR_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'gr-u4-4-1',
    title: 'Lower a Clock towards a Black Hole',
    intro: 'A clock held at rest at radius r outside a Schwarzschild black hole ticks at √(1 − r_s/r) of the rate of a distant clock.',
    rounds: [
      dial({
        prompt: r`Slide the radius until the clock runs at **half** the distant rate.`,
        label: 'r', unit: 'r_s', range: [1.01, 5], step: 0.001, start: 3,
        value: clockRate, target: 0.5, tol: 0.005,
        readout: (x) => `rate = ${clockRate(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} r_s. The answer is 4/3 r_s.`,
        why: '1 − r_s/r = 1/4 gives r = 4r_s/3.',
      }),
      order('Put these radii around a non-spinning black hole in order, outermost first.', [
        'Innermost stable circular orbit',
        'Marginally bound circular orbit',
        'Photon sphere',
        'Event horizon',
      ], 'In units of r_s: 3, 2, 1.5 and 1.'),
    ],
  },
  {
    id: 'gr-u4-4-2',
    title: 'Take a Black Hole’s Temperature',
    intro: 'A black hole of mass M radiates as a blackbody at T = ħc³/(8πGMk), colder for larger masses.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the Hawking temperature is **10⁻⁷ K**.`,
        label: 'M', unit: 'M☉', range: [0.1, 5], step: 0.0001, start: 2,
        value: hawkingT, target: 1, tol: 0.005,
        readout: (x) => `T = ${hawkingT(x).toFixed(4)} × 10⁻⁷ K`,
        reveal: (x) => `You chose ${x.toFixed(4)} M☉. The answer is about 0.617 M☉.`,
        why: 'T falls as 1/M.',
      }),
      order('Put these black holes in order of mean density inside the horizon, highest first.', [
        'A hypothetical 0.5 M☉ black hole',
        'A 3 M☉ stellar black hole',
        'A 30 M☉ black hole',
        'Sgr A* (4.3 × 10⁶ M☉)',
        'M87* (6.5 × 10⁹ M☉)',
      ], 'Mean density inside r_s is 3c⁶/(32πG³M²), falling as 1/M².'),
    ],
  },
  {
    id: 'gr-u4-4-3',
    title: 'Spin Up a Black Hole',
    intro: 'A Kerr black hole of spin a has its horizon at r₊ = M + √(M² − a²), in units with G = c = 1.',
    rounds: [
      dial({
        prompt: r`Slide the spin until the horizon is at **1.5M**.`,
        label: 'a', unit: 'M', range: [0, 1], step: 0.0001, start: 0.3,
        value: kerrHorizon, target: 1.5, tol: 0.002,
        readout: (x) => `r₊ = ${kerrHorizon(x).toFixed(4)} M`,
        reveal: (x) => `You chose a = ${x.toFixed(4)}M. The answer is √3/2 ≈ 0.866M.`,
        why: 'Spin shrinks the horizon from 2M towards M.',
      }),
      order('Put these black holes in order of the fraction of their mass that can be extracted, largest first.', [
        'a = M (maximal spin)',
        'a = 0.9M',
        'a = 0.6M',
        'a = 0.3M',
        'a = 0 (no spin)',
      ], '1 − M_irr/M with M_irr = ½√(r₊² + a²): 29.3 %, 15.3 %, 5.1 %, 1.2 % and 0.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'gr-u5-5-1',
    title: 'Feel the Sun’s Weak Field',
    intro: 'The Sun’s metric perturbation at distance r is about 2GM☉/(c²r).',
    rounds: [
      dial({
        prompt: r`Slide the distance until the perturbation is **10⁻⁸**.`,
        label: 'r', unit: 'AU', range: [0.1, 10], step: 0.001, start: 5,
        value: sunStrain, target: 1, tol: 0.005,
        readout: (x) => `h = ${sunStrain(x).toFixed(4)} × 10⁻⁸`,
        reveal: (x) => `You chose ${x.toFixed(3)} AU. The answer is about 1.97 AU.`,
        why: 'h falls as 1/r, and is 1.97 × 10⁻⁸ at 1 AU.',
      }),
      match('Match each property of gravitational waves in GR with its value.', [
        ['Number of polarisations', 'Two: plus and cross'],
        ['Speed', 'The speed of light'],
        ['Lowest radiating multipole', 'The quadrupole'],
        ['Fall of the amplitude with distance', 'As 1/r'],
        ['Frequency from a circular binary', 'Twice the orbital frequency'],
      ], 'All follow from the linearised field equations in vacuum.'),
    ],
  },
  {
    id: 'gr-u5-5-2',
    title: 'Tune into a Merger',
    intro: 'Near the ISCO of a binary of total mass M, the wave frequency is about c³/(6^(3/2)πGM).',
    rounds: [
      dial({
        prompt: r`Slide the total mass until the ISCO frequency is **100 Hz**.`,
        label: 'M', unit: 'M☉', range: [2, 200], step: 0.01, start: 100,
        value: iscoFreq, target: 100, tol: 0.2,
        readout: (x) => `f = ${iscoFreq(x).toFixed(2)} Hz`,
        reveal: (x) => `You chose ${x.toFixed(2)} M☉. The answer is about 44.0 M☉.`,
        why: 'Heavier binaries merge at lower frequencies.',
      }),
      order('Put these binaries in order of gravitational-wave frequency, highest first.', [
        'Orbital period 1 ms',
        'Orbital period 10 ms',
        'Orbital period 1 s',
        'Orbital period 5.4 minutes (a white-dwarf pair)',
        'Orbital period 7.75 hours (the Hulse–Taylor pulsar)',
      ], 'The wave frequency is twice the orbital frequency, 2/P.'),
    ],
  },
  {
    id: 'gr-u5-5-3',
    title: 'Run the FRW Clock',
    intro: 'In a flat universe of matter only with H₀ = 70 km/s/Mpc, a = (t/t₀)^(2/3) with t₀ = 2/(3H₀) ≈ 9.31 Gyr.',
    rounds: [
      dial({
        prompt: r`Slide the time until the universe was **half** its present size.`,
        label: 't', unit: 'Gyr', range: [0, 9.3], step: 0.001, start: 6,
        value: eDSscale, target: 0.5, tol: 0.002,
        readout: (x) => `a = ${eDSscale(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} Gyr. The answer is 9.31/2^(3/2) ≈ 3.29 Gyr.`,
        why: 't ∝ a^(3/2) in the matter era.',
      }),
      order('For a galaxy at z = 1 (H₀ = 70, Ωm = 0.3, ΩΛ = 0.7), put these distances in order, largest first.', [
        'Luminosity distance',
        'Comoving distance today',
        'Light-travel distance (c × look-back time)',
        'Angular-diameter distance',
      ], 'D_L = (1 + z)D_C, D_A = D_C/(1 + z), and the light-travel distance lies between D_A and D_C.'),
    ],
  },
];
