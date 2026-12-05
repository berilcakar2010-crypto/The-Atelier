import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Mass (units of 10¹² M☉) inside radius R kpc for a 220 km/s circular speed. */
export const haloMass = (R: number) => ((2.2e5) ** 2 * R * 3.086e19) / 6.674e-11 / 1.989e30 / 1e12;
/** Redshift at which a flat matter + Λ universe began to accelerate. */
export const accelZ = (l: number) => Math.cbrt((2 * l) / (1 - l)) - 1;
/** Age (Gyr) of a flat ΛCDM universe with matter fraction Ωm and H₀ (km/s/Mpc). */
export const flatAge = (m: number, H = 67.4) => {
  const l = 1 - m;
  return ((977.8 / H) * 2 * Math.asinh(Math.sqrt(l / m))) / (3 * Math.sqrt(l));
};
/** Linear δ today (matter-only growth) from δ at z = 1100 given in units of 10⁻³. */
export const deltaToday = (d: number) => d * 1e-3 * 1101;
/** Comoving distance (Mpc) to redshift z for H₀ = 70, Ωm = 0.3, ΩΛ = 0.7. */
export const comovingMpc = (z: number) => {
  const n = 400;
  const f = (x: number) => 1 / Math.sqrt(0.3 * (1 + x) ** 3 + 0.7);
  let s = f(0) + f(z);
  for (let i = 1; i < n; i += 1) s += (i % 2 ? 4 : 2) * f((z * i) / n);
  return ((299792.458 / 70) * s * z) / (3 * n);
};
/** Angle (degrees) subtended by the 147 Mpc BAO scale at redshift z. */
export const baoAngle = (z: number) => ((147 / comovingMpc(z)) * 180) / Math.PI;

export const COS_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cos-u4-4-1',
    title: 'Weigh a Dark Halo',
    intro: 'A flat rotation curve at 220 km/s means the mass inside radius R is M = v²R/G, growing with R.',
    rounds: [
      dial({
        prompt: r`Slide the radius until the enclosed mass is **10¹² M☉**.`,
        label: 'R', unit: 'kpc', range: [10, 300], step: 0.01, start: 40,
        value: haloMass, target: 1, tol: 0.005,
        readout: (x) => `M = ${haloMass(x).toFixed(4)} × 10¹² M☉`,
        reveal: (x) => `You chose ${x.toFixed(2)} kpc. The answer is about 88.9 kpc, far beyond the visible disc.`,
        why: 'For a constant speed, enclosed mass grows in proportion to radius.',
      }),
      sort('Is each dark-matter candidate made of baryons or not?', ['Baryonic', 'Non-baryonic'], [
        ['Hot gas in galaxy clusters', 0],
        ['Brown dwarfs', 0],
        ['Old white dwarfs', 0],
        ['Cold hydrogen clouds', 0],
        ['WIMPs', 1],
        ['Axions', 1],
        ['Massive neutrinos', 1],
        ['Sterile neutrinos', 1],
      ], 'Baryons are made of protons and neutrons; the others are new or neutral elementary particles.'),
    ],
  },
  {
    id: 'cos-u4-4-2',
    title: 'Start the Acceleration',
    intro: 'A flat universe of matter and Λ begins to accelerate when Ωm(1 + z)³ = 2ΩΛ, with Ωm = 1 − ΩΛ.',
    rounds: [
      dial({
        prompt: r`Slide the dark-energy fraction until acceleration begins at **z = 0.5**.`,
        label: 'ΩΛ', range: [0.34, 0.95], step: 0.0001, start: 0.8,
        value: accelZ, target: 0.5, tol: 0.003,
        readout: (x) => `z_acc = ${accelZ(x).toFixed(4)}`,
        reveal: (x) => `You chose ΩΛ = ${x.toFixed(4)}. The answer is ΩΛ = 27/43 ≈ 0.628.`,
        why: 'More dark energy makes acceleration start earlier.',
      }),
      order('Put these universes (H₀ = 70) in order of age, oldest first.', [
        'Ωm = 0.1, ΩΛ = 0.9',
        'Ωm = 0.3, ΩΛ = 0.7',
        'Ωm = 0.5, ΩΛ = 0.5',
        'Ωm = 0.3, ΩΛ = 0',
        'Ωm = 1, ΩΛ = 0',
      ], 'Less matter and more Λ mean slower early expansion and an older universe.'),
    ],
  },
  {
    id: 'cos-u4-4-3',
    title: 'Fit the Age of the Universe',
    intro: 'A flat ΛCDM universe has age t₀ = (2/3H₀√ΩΛ) arsinh√(ΩΛ/Ωm). Take H₀ = 67.4 km/s/Mpc.',
    rounds: [
      dial({
        prompt: r`Slide the matter fraction until the age is **13.8 Gyr**.`,
        label: 'Ωm', range: [0.1, 0.6], step: 0.0001, start: 0.45,
        value: (x) => flatAge(x), target: 13.8, tol: 0.02,
        readout: (x) => `t₀ = ${flatAge(x).toFixed(3)} Gyr`,
        reveal: (x) => `You chose Ωm = ${x.toFixed(4)}. The answer is about 0.315, Planck’s value.`,
        why: 'More matter decelerates the expansion and makes the universe younger.',
      }),
      match('Match each ΛCDM parameter with its measured value.', [
        [r`Baryon density $\Omega_bh^2$`, '0.0224'],
        [r`Cold dark matter density $\Omega_ch^2$`, '0.120'],
        [r`Spectral index $n_s$`, '0.965'],
        [r`Reionisation optical depth $\tau$`, '0.054'],
        [r`Fluctuation amplitude $A_s$`, '2.1 × 10⁻⁹'],
      ], 'These Planck 2018 values, with the sound-horizon angle, define base ΛCDM.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cos-u5-5-1',
    title: 'Grow a Cluster',
    intro: 'In a matter-only universe the linear density contrast grows as a: a factor of 1101 from z = 1100 to today. A region collapses once its linear δ reaches 1.686.',
    rounds: [
      dial({
        prompt: r`Slide the contrast at recombination until the region **just collapses today** (linear δ = 1.686).`,
        label: 'δ at z = 1100', unit: '× 10⁻³', range: [0.1, 5], step: 0.001, start: 0.5,
        value: deltaToday, target: 1.686, tol: 0.005,
        readout: (x) => `δ today = ${deltaToday(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} × 10⁻³. The answer is about 1.531 × 10⁻³.`,
        why: 'Linear growth multiplies every small contrast by the same factor.',
      }),
      order('Put these comoving spheres in order of mean mass, largest first.', [
        'R = 8 Mpc, Ωm = 1',
        'R = 20 Mpc, Ωm = 0.05',
        'R = 10 Mpc, Ωm = 0.3',
        'R = 12 Mpc, Ωm = 0.1',
        'R = 5 Mpc, Ωm = 1',
      ], 'M = Ωm ρc (4/3)πR³, so the mass goes as Ωm R³.'),
    ],
  },
  {
    id: 'cos-u5-5-2',
    title: 'Measure with the BAO Ruler',
    intro: 'The 147 Mpc BAO scale subtends θ = 147 Mpc/D_C(z), with D_C for H₀ = 70, Ωm = 0.3, ΩΛ = 0.7.',
    rounds: [
      dial({
        prompt: r`Slide the redshift until the BAO scale spans **2°**.`,
        label: 'z', range: [0.2, 3], step: 0.001, start: 0.5,
        value: baoAngle, target: 2, tol: 0.01,
        readout: (x) => `θ = ${baoAngle(x).toFixed(3)}°`,
        reveal: (x) => `You chose z = ${x.toFixed(3)}. The answer is about z = 1.42.`,
        why: 'A fixed ruler looks smaller the farther away it is.',
      }),
      order('Put these structures in order of size, largest first.', [
        'Observable universe (radius about 14 000 Mpc)',
        'BAO scale (about 147 Mpc)',
        'A large void (about 50 Mpc)',
        'A rich galaxy cluster (about 3 Mpc)',
        'The Milky Way’s disc (about 0.03 Mpc)',
      ], 'Sizes span six orders of magnitude, from galaxies to the horizon.'),
    ],
  },
];
