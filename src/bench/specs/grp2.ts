import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Irreducible mass as a fraction of M for a Kerr hole of spin a. */
export const irreducible = (a: number) => Math.sqrt((1 + Math.sqrt(1 - a * a)) / 2);
/** Bekenstein–Hawking entropy S/k (10⁸⁰) of a hole of M solar masses. */
export const bhEntropy = (M: number) => 1.0494125100e-3 * M * M;
/** Hawking temperature (K) of a hole of mass M × 10²² kg. */
export const hawkingT = (M: number) => (2.725 * 4.5019058203) / M;
/** Light deflection (″) at the solar limb for PPN parameter γ. */
export const deflection = (g: number) => (1.7515431832 * (1 + g)) / 2;
/** Orbital-period decay (10⁻¹² s/s) of the Hulse–Taylor masses and eccentricity at period Pb (hours). */
export const pbDecay = (h: number) => 2.4025571672 * (h / 7.7519388889) ** (-5 / 3);
/** Main ringdown frequency (Hz) of a non-spinning final hole of mass M (M☉). */
export const ringdown = (M: number) => 12073.053623 / M;

export const GRP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'grp-u3-3-1',
    title: 'Spin Off Mass',
    intro: 'A Kerr hole of mass M and spin a holds an irreducible mass M√((1 + √(1 − a²))/2); the rest can be extracted.',
    rounds: [
      dial({
        prompt: r`Slide the spin until the irreducible mass is **0.800 M**.`,
        label: 'a', range: [0, 0.999], step: 0.0001, start: 0.5,
        value: irreducible, target: 0.8, tol: 0.002,
        readout: (x) => `M_irr = ${irreducible(x).toFixed(4)} M`,
        reveal: (x) => `You chose a = ${x.toFixed(4)}. The answer is 0.96.`,
        why: '(1 + √(1 − a²))/2 = 0.64 gives √(1 − a²) = 0.28.',
      }),
      order('For the same mass, put these holes in order of horizon area, largest first.', [
        'a = 0',
        'a = 0.3',
        'a = 0.6',
        'a = 0.9',
        'a = 0.99',
      ], 'A = 8π(GM/c²)²(1 + √(1 − a²)) shrinks with spin: 16π, 15.6π, 14.4π, 11.5π and 9.1π.'),
    ],
  },
  {
    id: 'grp-u3-3-2',
    title: 'Count the States',
    intro: 'The entropy S = kA/(4ℓ_P²) grows as the square of the mass: about 1.05 × 10⁷⁷ k for one solar mass.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the entropy reaches **10⁸⁰ k**.`,
        label: 'M', unit: 'M☉', range: [1, 100], step: 0.001, start: 10,
        value: bhEntropy, target: 1, tol: 0.005,
        readout: (x) => `S = ${bhEntropy(x).toFixed(4)} × 10⁸⁰ k`,
        reveal: (x) => `You chose ${x.toFixed(3)} M☉. The answer is about 30.87 M☉.`,
        why: 'S ∝ M², so M = √(10³/1.049) M☉.',
      }),
      sort('Sort these black-hole quantities by how they change as the mass grows.', ['Grows with mass', 'Falls with mass'], [
        ['Entropy', 0],
        ['Horizon area', 0],
        ['Evaporation time', 0],
        ['Hawking temperature', 1],
        ['Hawking luminosity', 1],
        ['Surface gravity', 1],
      ], 'S ∝ M², A ∝ M² and t ∝ M³ grow; T ∝ 1/M, L ∝ 1/M² and κ ∝ 1/M fall.'),
    ],
  },
  {
    id: 'grp-u3-3-3',
    title: 'Match the Sky',
    intro: 'The Hawking temperature T = ħc³/(8πGMk) falls as 1/M.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the hole is as warm as the microwave background, **2.725 K**.`,
        label: 'M', unit: '× 10²² kg', range: [0.5, 20], step: 0.0001, start: 2,
        value: hawkingT, target: 2.725, tol: 0.005,
        readout: (x) => `T = ${hawkingT(x).toFixed(4)} K`,
        reveal: (x) => `You chose ${x.toFixed(4)} × 10²² kg. The answer is about 4.50 × 10²² kg, less than the Moon.`,
        why: 'M = ħc³/(8πGk × 2.725 K).',
      }),
      order('Put these holes in order of evaporation time, shortest first.', [
        '10¹¹ kg',
        '10¹² kg',
        '10²⁰ kg',
        '1 M☉',
        '10⁶ M☉',
      ], 't ∝ M³: about 2.7 × 10⁹, 2.7 × 10¹², 2.7 × 10³⁶, 2 × 10⁶⁷ and 2 × 10⁸⁵ years.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'grp-u4-4-1',
    title: 'Bend Starlight',
    intro: 'In the PPN framework, light grazing the Sun bends by (1 + γ)/2 × 1.7515″; general relativity has γ = 1.',
    rounds: [
      dial({
        prompt: r`Slide γ until the deflection is **1.70″**.`,
        label: 'γ', range: [0, 2], step: 0.0001, start: 1,
        value: deflection, target: 1.7, tol: 0.005,
        readout: (x) => `δ = ${deflection(x).toFixed(4)}″`,
        reveal: (x) => `You chose γ = ${x.toFixed(4)}. The answer is about 0.941.`,
        why: 'γ = 2 × 1.70/1.7515 − 1.',
      }),
      match('Match each classic test with its result.', [
        ['Light bending at the Sun', 'About 1.75″ at the solar limb'],
        ['Mercury’s perihelion', 'About 43″ per century of extra precession'],
        ['Shapiro delay to Cassini', 'γ within a few parts in 10⁵ of 1'],
        ['Pound–Rebka experiment', 'Redshift over a 22.5 m tower'],
        ['Lunar laser ranging', 'The Earth and Moon fall alike towards the Sun'],
      ], 'Each test probes a different part of the weak-field metric.'),
    ],
  },
  {
    id: 'grp-u4-4-2',
    title: 'Shrink an Orbit',
    intro: 'For the Hulse–Taylor masses and eccentricity, the period decays as Pb^(−5/3): 2.40 × 10⁻¹² s/s at 7.75 hours.',
    rounds: [
      dial({
        prompt: r`Slide the orbital period until the decay rate is **1.00 × 10⁻¹² s/s**.`,
        label: 'Pb', unit: 'h', range: [2, 30], step: 0.001, start: 7.752,
        value: pbDecay, target: 1, tol: 0.02,
        readout: (x) => `|Ṗb| = ${pbDecay(x).toFixed(4)} × 10⁻¹²`,
        reveal: (x) => `You chose ${x.toFixed(3)} h. The answer is about 13.12 h.`,
        why: 'Pb = 7.752 h × 2.4026^(3/5).',
      }),
      order('Two 1.4 M☉ neutron stars orbit each other. Put these orbits in order of how fast the period shrinks, slowest first.', [
        '24 h, circular',
        '8 h, circular',
        '4 h, circular',
        '2 h, circular',
        '24 h, eccentricity 0.8',
      ], 'Ṗb ∝ Pb^(−5/3) f(e): about 0.03, 0.19, 0.60, 1.9 and 3.4 × 10⁻¹²; e = 0.8 multiplies the rate by about 110.'),
    ],
  },
  {
    id: 'grp-u4-4-3',
    title: 'Ring the Bell',
    intro: 'A non-spinning final hole rings at f = 0.3737c³/(2πGM) in its main mode.',
    rounds: [
      dial({
        prompt: r`Slide the final mass until the ringdown is at **250 Hz**.`,
        label: 'M', unit: 'M☉', range: [10, 150], step: 0.01, start: 62,
        value: ringdown, target: 250, tol: 1,
        readout: (x) => `f = ${ringdown(x).toFixed(2)} Hz`,
        reveal: (x) => `You chose ${x.toFixed(2)} M☉. The answer is about 48.3 M☉.`,
        why: 'f ∝ 1/M, so M = 62 × 194.7/250.',
      }),
      match('Match each strong-field test with what it constrains.', [
        ['GW170817 with its gamma-ray burst', 'The speed of gravity'],
        ['Several ringdown modes', 'The no-hair property of the final hole'],
        ['Event Horizon Telescope images', 'The size of the black-hole shadow'],
        ['Inspiral phase coefficients', 'Departures from post-Newtonian theory'],
        ['No dispersion in the waveform', 'A bound on the graviton mass'],
      ], 'Each test compares data with a prediction that has no free parameters left.'),
    ],
  },
];
