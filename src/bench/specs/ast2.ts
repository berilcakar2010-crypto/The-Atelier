import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Main-sequence lifetime (Gyr) of a star of mass M (M☉). */
export const msLife = (M: number) => 10 * M ** -2.5;
/** Escape speed (fraction of c) at the surface of a 1.4 M☉ star of radius R km. */
export const nsEscape = (R: number) => Math.sqrt((2 * 6.674e-11 * 1.4 * 1.989e30) / (2.998e8) ** 2 / (R * 1e3));
/** Mass (10¹¹ M☉) inside radius R kpc for a flat rotation speed of 230 km/s. */
export const galMass = (R: number) => ((2.3e5) ** 2 * R * 3.086e19) / 6.674e-11 / 1.989e30 / 1e11;
/** Hubble time (Gyr) for H₀ in km/s/Mpc. */
export const hubbleTime = (H: number) => 3.086e19 / H / 3.156e16;
/** Transit depth (ppm) of a planet of R Earth radii across a Sun-like star. */
export const depthPpm = (R: number) => ((R * 6371) / 695700) ** 2 * 1e6;
/** Flux (in Earth units) at d AU from a 0.04 L☉ star. */
export const dimFlux = (d: number) => 0.04 / (d * d);

export const AST_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ast-u5-5-1',
    title: 'Time a Star’s Life',
    intro: 'A main-sequence star lives about 10 Gyr × (M/M☉)^−2.5.',
    rounds: [
      dial({
        prompt: r`Slide the mass until the star lives **1 Gyr**.`,
        label: 'M', unit: 'M☉', range: [0.5, 10], step: 0.001, start: 5,
        value: msLife, target: 1, tol: 0.02,
        readout: (x) => `lifetime = ${msLife(x).toFixed(3)} Gyr`,
        reveal: (x) => `You chose ${x.toFixed(3)} M☉. The answer is 10^0.4 ≈ 2.512 M☉.`,
        why: 'Ten times shorter life needs 10^(1/2.5) times the mass.',
      }),
      order('Put these main-sequence stars in order of lifetime, shortest first.', [
        '20 M☉',
        '5 M☉',
        '2 M☉',
        '1 M☉',
        '0.5 M☉',
      ], 'Lifetime falls as M^−2.5.'),
    ],
  },
  {
    id: 'ast-u5-5-2',
    title: 'Squeeze a Neutron Star',
    intro: 'For 1.4 M☉ the Schwarzschild radius is 4.135 km, and the escape speed at radius R is c√(R_s/R).',
    rounds: [
      dial({
        prompt: r`Slide the radius until the escape speed is **half the speed of light**.`,
        label: 'R', unit: 'km', range: [5, 40], step: 0.01, start: 30,
        value: nsEscape, target: 0.5, tol: 0.002,
        readout: (x) => `escape speed = ${nsEscape(x).toFixed(4)} c`,
        reveal: (x) => `You chose ${x.toFixed(2)} km. The answer is 4 R_s ≈ 16.54 km.`,
        why: 'Escape speed rises as the star shrinks.',
      }),
      order('Put these objects in order of mean density, lowest first.', [
        'A red giant of 1 M☉ and 100 R☉',
        'Jupiter',
        'The Sun',
        'A white dwarf of 0.6 M☉ with Earth’s radius',
        'A neutron star of 1.4 M☉ and radius 12 km',
      ], 'Density = M / (4/3 πR³): about 10⁻³, 1330, 1410, 10⁹ and 4 × 10¹⁷ kg/m³.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ast-u6-6-1',
    title: 'Weigh the Galaxy',
    intro: 'With a flat rotation curve at 230 km/s, the mass inside radius R is v²R/G.',
    rounds: [
      dial({
        prompt: r`Slide the radius until **2 × 10¹¹ M☉** lies inside it.`,
        label: 'R', unit: 'kpc', range: [1, 40], step: 0.01, start: 30,
        value: galMass, target: 2, tol: 0.01,
        readout: (x) => `M = ${galMass(x).toFixed(3)} × 10¹¹ M☉`,
        reveal: (x) => `You chose ${x.toFixed(2)} kpc. The answer is about 16.26 kpc.`,
        why: 'A flat curve means the enclosed mass grows in proportion to radius.',
      }),
      sort('Is each a Population I or Population II object?', ['Population I (young, metal-rich)', 'Population II (old, metal-poor)'], [
        ['Young blue stars in spiral arms', 0],
        ['The Sun', 0],
        ['Open clusters in the disc', 0],
        ['Stars forming in the Orion Nebula', 0],
        ['Stars in globular clusters', 1],
        ['Old halo stars', 1],
        ['Stars with a hundredth of the Sun’s heavy elements', 1],
        ['RR Lyrae variables in the halo', 1],
      ], 'Later generations formed from gas enriched by earlier supernovae.'),
    ],
  },
  {
    id: 'ast-u6-6-2',
    title: 'Set the Expansion Rate',
    intro: 'The Hubble time 1/H₀ is 977.8 Gyr divided by H₀ in km/s/Mpc.',
    rounds: [
      dial({
        prompt: r`Slide H₀ until the Hubble time is **13.8 Gyr**.`,
        label: 'H₀', unit: 'km/s/Mpc', range: [40, 100], step: 0.01, start: 50,
        value: hubbleTime, target: 13.8, tol: 0.05,
        readout: (x) => `1/H₀ = ${hubbleTime(x).toFixed(3)} Gyr`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is about 70.9 km/s/Mpc.`,
        why: 'A faster expansion means a younger universe.',
      }),
      order('Type Ia supernovae (M = −19.3) are seen at these magnitudes. Order their galaxies by distance, nearest first.', [
        'm = 14',
        'm = 16',
        'm = 18',
        'm = 20',
        'm = 22',
      ], 'd = 10^((m − M + 5)/5) pc: each 2 magnitudes is a factor of 2.5 in distance.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'ast-u7-7-1',
    title: 'Measure a Planet',
    intro: 'A planet of radius R crossing a Sun-like star dims it by (R/695 700 km)².',
    rounds: [
      dial({
        prompt: r`Slide the planet’s radius until the transit is **1000 parts per million** deep.`,
        label: 'R', unit: 'R⊕', range: [0.5, 15], step: 0.001, start: 10,
        value: depthPpm, target: 1000, tol: 5,
        readout: (x) => `depth = ${depthPpm(x).toFixed(1)} ppm`,
        reveal: (x) => `You chose ${x.toFixed(3)} R⊕. The answer is about 3.45 R⊕, between Earth and Neptune.`,
        why: 'Depth grows as the square of the radius.',
      }),
      order('Put these planets in order of transit depth across the Sun, shallowest first.', [
        'Mars-size (3390 km)',
        'Earth-size (6371 km)',
        'Neptune-size (24 622 km)',
        'Saturn-size (58 232 km)',
        'Jupiter-size (69 911 km)',
      ], 'Depth = (R_p/R⋆)².'),
    ],
  },
  {
    id: 'ast-u7-7-2',
    title: 'Find the Habitable Zone',
    intro: 'Around a red dwarf of 0.04 L☉ a planet at d AU receives 0.04/d² of Earth’s flux.',
    rounds: [
      dial({
        prompt: r`Slide the distance until the planet receives **exactly Earth’s flux**.`,
        label: 'd', unit: 'AU', range: [0.05, 1], step: 0.0001, start: 0.5,
        value: dimFlux, target: 1, tol: 0.01,
        readout: (x) => `flux = ${dimFlux(x).toFixed(4)} × Earth’s`,
        reveal: (x) => `You chose ${x.toFixed(4)} AU. The answer is √0.04 = 0.2 AU.`,
        why: 'Flux ∝ L/d², so the Earth-like distance is √L AU.',
      }),
      order('Put these stars in order of where a planet gets Earth’s flux, closest first.', [
        '0.001 L☉',
        '0.04 L☉',
        '1 L☉',
        '10 L☉',
        '100 L☉',
      ], 'd = √(L/L☉) AU.'),
    ],
  },
];
