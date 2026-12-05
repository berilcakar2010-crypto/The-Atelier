import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order } from './helpers';

const r = String.raw;
const DEG = Math.PI / 180;

/** Strömgren radius (pc) for Q × 10⁴⁹ photons/s in gas of 100 cm⁻³ (α_B = 2.6 × 10⁻¹⁹ m³/s). */
export const stromgren = (Q: number) => 3.149561496 * Q ** (1 / 3);
/** Jeans mass (M☉) at 10 K, μ = 2.33, for n × 10¹⁰ particles per m³. */
export const jeansMass = (n: number) => 5.373588226 / Math.sqrt(n);
/** Mass (10¹⁰ M☉) inside radius r (kpc) for a flat 220 km/s rotation curve. */
export const flatMass = (rk: number) => (9.226439755 * rk) / 8.2;
/** Number of crossing times N/(8 ln N) needed for relaxation. */
export const relaxCrossings = (N: number) => N / (8 * Math.log(N));
/** Eddington luminosity (10³⁹ W) of a black hole of M × 10⁸ M☉. */
export const eddington = (M: number) => 1.25778432591 * M;
/** Apparent transverse speed (units of c) of a blob at speed β, 10° from the line of sight. */
export const apparentSpeed = (b: number) => (b * Math.sin(10 * DEG)) / (1 - b * Math.cos(10 * DEG));

export const APH_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'aph-u4-4-1',
    title: 'Grow an HII Region',
    intro: 'A star emitting Q ionising photons per second ionises a Strömgren sphere; in gas of 100 cm⁻³, 10⁴⁹ photons/s give 3.15 pc.',
    rounds: [
      dial({
        prompt: r`Slide the ionising output until the Strömgren radius is **5 pc**.`,
        label: 'Q', unit: '× 10⁴⁹ s⁻¹', range: [0.1, 10], step: 0.001, start: 1,
        value: stromgren, target: 5, tol: 0.005,
        readout: (x) => `R_S = ${stromgren(x).toFixed(4)} pc`,
        reveal: (x) => `You chose ${x.toFixed(3)} × 10⁴⁹ s⁻¹. The answer is (5/3.15)³ ≈ 4.00 × 10⁴⁹ s⁻¹.`,
        why: 'R_S ∝ Q^(1/3): eight times the photons only double the radius.',
      }),
      order('Put these phases of interstellar gas in order of temperature, coldest first.', [
        'Molecular clouds',
        'Cold neutral medium',
        'Warm neutral medium',
        'HII regions round O stars',
        'Hot ionised medium',
      ], 'About 10–20 K, 100 K, 8000 K, 10 000 K and 10⁶ K.'),
    ],
  },
  {
    id: 'aph-u4-4-2',
    title: 'Collapse a Cloud',
    intro: 'At 10 K with μ = 2.33, a cloud of 10¹⁰ particles per m³ has a Jeans mass of 5.37 M☉, and M_J ∝ ρ^(−1/2).',
    rounds: [
      dial({
        prompt: r`Slide the density until the Jeans mass is **1 M☉**.`,
        label: 'n', unit: '× 10¹⁰ m⁻³', range: [1, 100], step: 0.01, start: 5,
        value: jeansMass, target: 1, tol: 0.005,
        readout: (x) => `M_J = ${jeansMass(x).toFixed(4)} M☉`,
        reveal: (x) => `You chose ${x.toFixed(2)} × 10¹⁰ m⁻³. The answer is 5.37² ≈ 28.9 × 10¹⁰ m⁻³.`,
        why: 'Denser gas collapses in smaller pieces.',
      }),
      order('Put these clouds (μ = 2.33) in order of free-fall time, shortest first.', [
        '10¹² particles per m³',
        '10¹⁰ particles per m³',
        '10⁹ particles per m³',
        '10⁸ particles per m³',
        '10⁶ particles per m³',
      ], 't_ff ∝ ρ^(−1/2): about 34 000 years to 34 million years.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'aph-u5-5-1',
    title: 'Weigh the Galaxy',
    intro: 'With a flat rotation curve at 220 km/s, the mass inside r grows as v²r/G: 9.23 × 10¹⁰ M☉ inside 8.2 kpc.',
    rounds: [
      dial({
        prompt: r`Slide the radius until the enclosed mass is **10¹¹ M☉**.`,
        label: 'r', unit: 'kpc', range: [1, 30], step: 0.001, start: 20,
        value: flatMass, target: 10, tol: 0.01,
        readout: (x) => `M = ${flatMass(x).toFixed(4)} × 10¹⁰ M☉`,
        reveal: (x) => `You chose ${x.toFixed(3)} kpc. The answer is about 8.888 kpc.`,
        why: 'For a flat curve M ∝ r.',
      }),
      match('Match each rotation curve with the density profile that produces it.', [
        ['v ∝ r', 'Uniform density'],
        ['v ∝ r^(−1/2)', 'All the mass at the centre'],
        ['v constant', 'Density ∝ 1/r²'],
        ['v ∝ r^(1/2)', 'Density ∝ 1/r'],
        ['v ∝ r^(1/4)', 'Density ∝ r^(−3/2)'],
      ], 'Density ∝ r^(−α) gives M ∝ r^(3 − α) and v ∝ r^((2 − α)/2).'),
    ],
  },
  {
    id: 'aph-u5-5-2',
    title: 'Relax a Cluster',
    intro: 'Two-body relaxation takes about N/(8 ln N) crossing times.',
    rounds: [
      dial({
        prompt: r`Slide the number of stars until relaxation takes **100 crossing times**.`,
        label: 'N', range: [100, 20000], step: 1, start: 2000,
        value: relaxCrossings, target: 100, tol: 0.05,
        readout: (x) => `${relaxCrossings(x).toFixed(3)} crossing times`,
        reveal: (x) => `You chose N = ${x.toFixed(0)}. The answer is about 7094.`,
        why: 'N/(8 ln N) grows almost in proportion to N.',
      }),
      order('Put these systems in order of relaxation time, shortest first.', [
        'An open cluster: 1000 stars, 2 pc, 1 km/s',
        'A globular cluster: 10⁵ stars, 10 pc, 10 km/s',
        'A galaxy cluster: 1000 galaxies, 1 Mpc, 1000 km/s',
        'A dwarf galaxy: 10⁷ stars, 1 kpc, 10 km/s',
        'The Milky Way: 10¹¹ stars, 10 kpc, 200 km/s',
      ], 'About 35 Myr, 1.1 Gyr, 18 Gyr, 8 × 10¹² yr and 2 × 10¹⁶ yr.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'aph-u6-6-1',
    title: 'Feed a Black Hole',
    intro: 'The Eddington luminosity is 1.26 × 10³¹ W per solar mass.',
    rounds: [
      dial({
        prompt: r`Slide the black-hole mass until its Eddington luminosity is **10³⁹ W**.`,
        label: 'M', unit: '× 10⁸ M☉', range: [0.01, 10], step: 0.0001, start: 3,
        value: eddington, target: 1, tol: 0.002,
        readout: (x) => `L_Edd = ${eddington(x).toFixed(4)} × 10³⁹ W`,
        reveal: (x) => `You chose ${x.toFixed(4)} × 10⁸ M☉. The answer is about 0.795 × 10⁸ M☉.`,
        why: 'L_Edd grows in proportion to M.',
      }),
      order('Put these processes in order of the fraction of rest-mass energy they release, largest first.', [
        'A disk round a maximally spinning black hole',
        'Accretion onto a 1.4 M☉, 12 km neutron star',
        'A disk round a non-spinning black hole',
        'Fusing hydrogen into helium',
        'Accretion onto a 0.6 M☉, 8700 km white dwarf',
      ], 'About 42 %, 17 %, 5.7 %, 0.71 % and 0.01 %.'),
    ],
  },
  {
    id: 'aph-u6-6-2',
    title: 'Chase a Blob',
    intro: 'A blob at speed βc, 10° from our line of sight, seems to cross the sky at β sin θ/(1 − β cos θ).',
    rounds: [
      dial({
        prompt: r`Slide the blob’s speed until it appears to move at **5c**.`,
        label: 'β', range: [0.5, 0.999], step: 0.00001, start: 0.9,
        value: apparentSpeed, target: 5, tol: 0.02,
        readout: (x) => `β_app = ${apparentSpeed(x).toFixed(4)}`,
        reveal: (x) => `You chose β = ${x.toFixed(5)}. The answer is about 0.98084.`,
        why: 'Close to c, small changes in β change the apparent speed a lot.',
      }),
      match('Match each source with the radiation that dominates what we see.', [
        ['Radio waves from the Crab Nebula', 'Synchrotron radiation'],
        ['Visible light from the Sun’s photosphere', 'Thermal (near-blackbody) radiation'],
        ['The 21-cm line of the Galaxy’s gas', 'A hyperfine spin-flip transition'],
        ['Hα light from the Orion Nebula', 'Recombination in ionised gas'],
        ['Radio pulses from a pulsar', 'A beam swept round by rotation'],
      ], 'Each mechanism leaves its signature in the spectrum.'),
    ],
  },
];
