import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Period (hours) of a circular Earth orbit of radius r km. */
export const earthOrbitHours = (rKm: number) => (2 * Math.PI * Math.sqrt((rKm * 1e3) ** 3 / (6.674e-11 * 5.972e24))) / 3600;
/** Noon altitude (degrees) of the Sun at the June solstice at latitude φ. */
export const juneNoon = (lat: number) => 90 - lat + 23.44;
/** Wien peak (nm) of a blackbody at temperature T. */
export const wienPeak = (T: number) => 2.898e6 / T;
/** Diffraction limit (arcseconds) of an aperture D (m) at 550 nm. */
export const diffLimit = (D: number) => ((1.22 * 550e-9) / D) * 206265;
/** Equilibrium temperature (K) at d AU with albedo 0.30. */
export const teqEarthlike = (d: number) => (5772 * Math.sqrt(6.957e8 / (2 * 1.496e11)) * 0.7 ** 0.25) / Math.sqrt(d);
/** Argon-40 daughters per potassium-40 parent after t Gyr (half-life 1.25 Gyr). */
export const daughterRatio = (t: number) => 2 ** (t / 1.25) - 1;
/** Apparent magnitude of a Sun-like star (M = 4.83) at d parsecs. */
export const sunMag = (d: number) => 4.83 + 5 * Math.log10(d / 10);
/** Luminosity (L☉) of a 3500 K star of radius R (R☉). */
export const coolLum = (R: number) => R * R * (3500 / 5772) ** 4;

export const AST_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ast-u1-1-1',
    title: 'Park a Geostationary Satellite',
    intro: 'A satellite on a circular orbit of radius r around Earth has period 2π√(r³/GM⊕). A geostationary one must match Earth’s rotation, 23.934 hours.',
    rounds: [
      dial({
        prompt: r`Slide the orbit radius until the period is **23.934 hours**.`,
        label: 'r', unit: 'km', range: [7000, 60000], step: 10, start: 30000,
        value: earthOrbitHours, target: 23.934, tol: 0.05,
        readout: (x) => `period = ${earthOrbitHours(x).toFixed(3)} h`,
        reveal: (x) => `You chose ${x.toFixed(0)} km. The answer is near 42 164 km, about 6.6 Earth radii.`,
        why: 'Kepler’s third law with Earth’s mass: r³ ∝ P².',
      }),
      order('Put these planets in order of orbital speed, slowest first.', [
        'Neptune (30.07 AU)',
        'Saturn (9.537 AU)',
        'Jupiter (5.204 AU)',
        'Earth (1 AU)',
        'Mercury (0.387 AU)',
      ], 'Circular speed falls as 1/√a, so outer planets move slowest.'),
    ],
  },
  {
    id: 'ast-u1-1-2',
    title: 'Follow the Summer Sun',
    intro: 'At the June solstice the noon Sun stands at 90° − φ + 23.44° above the horizon at latitude φ.',
    rounds: [
      dial({
        prompt: r`Slide the latitude until the June noon Sun is **50°** high.`,
        label: 'latitude', unit: '°N', range: [0, 66], step: 0.01, start: 20,
        value: juneNoon, target: 50, tol: 0.2,
        readout: (x) => `noon altitude = ${juneNoon(x).toFixed(2)}°`,
        reveal: (x) => `You chose ${x.toFixed(2)}°. The answer is 63.44° N, near Trondheim’s latitude.`,
        why: 'Each degree farther north lowers the noon Sun by a degree.',
      }),
      order('Put these phases in order of how much of the Moon’s face is lit, least first.', [
        'New moon',
        'Waxing crescent',
        'First quarter',
        'Waxing gibbous',
        'Full moon',
      ], 'The lit fraction is (1 − cos e)/2, rising with the Moon’s angle e from the Sun.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ast-u2-2-1',
    title: 'Colour a Star',
    intro: 'A blackbody at temperature T peaks at λ = 2.898 × 10⁶ nm K / T (Wien’s law).',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the spectrum peaks at **400 nm**, the violet edge of sight.`,
        label: 'T', unit: 'K', range: [2000, 40000], step: 1, start: 3000,
        value: wienPeak, target: 400, tol: 1,
        readout: (x) => `peak = ${wienPeak(x).toFixed(1)} nm`,
        reveal: (x) => `You chose ${x.toFixed(0)} K. The answer is 7245 K, a white F-type star.`,
        why: 'Hotter stars peak at shorter wavelengths.',
      }),
      order('Put these blackbodies in order of peak wavelength, longest first.', [
        '3000 K',
        '5800 K',
        '10 000 K',
        '20 000 K',
        '40 000 K',
      ], 'λ_max ∝ 1/T.'),
    ],
  },
  {
    id: 'ast-u2-2-2',
    title: 'Sharpen the Mirror',
    intro: 'A perfect telescope of diameter D resolves 1.22 λ/D radians; at 550 nm that is 0.138″ / D (in metres).',
    rounds: [
      dial({
        prompt: r`Slide the diameter until the diffraction limit is **0.1 arcsecond**.`,
        label: 'D', unit: 'm', range: [0.1, 5], step: 0.001, start: 0.5,
        value: diffLimit, target: 0.1, tol: 0.002,
        readout: (x) => `limit = ${diffLimit(x).toFixed(4)}″`,
        reveal: (x) => `You chose ${x.toFixed(3)} m. The answer is about 1.384 m.`,
        why: 'Resolution improves in proportion to the diameter.',
      }),
      order('Put these kinds of light in order of photon energy, highest first.', [
        'Gamma rays (0.001 nm)',
        'X-rays (1 nm)',
        'Ultraviolet (100 nm)',
        'Visible light (550 nm)',
        'Radio (21 cm)',
      ], 'Photon energy is hc/λ, so shorter waves carry more energy.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ast-u3-3-1',
    title: 'Place a Temperate World',
    intro: 'With albedo 0.30, a planet’s equilibrium temperature is 254.6 K / √d (d in AU).',
    rounds: [
      dial({
        prompt: r`Slide the distance until the equilibrium temperature is **273 K**.`,
        label: 'd', unit: 'AU', range: [0.3, 3], step: 0.001, start: 2,
        value: teqEarthlike, target: 273, tol: 0.5,
        readout: (x) => `T = ${teqEarthlike(x).toFixed(1)} K`,
        reveal: (x) => `You chose ${x.toFixed(3)} AU. The answer is about 0.870 AU.`,
        why: 'Temperature falls as the inverse square root of distance.',
      }),
      sort('Sort the planets by mean density.', ['Rocky (above 2.5 g/cm³)', 'Low density (below 2.5 g/cm³)'], [
        ['Mercury', 0],
        ['Venus', 0],
        ['Earth', 0],
        ['Mars', 0],
        ['Jupiter', 1],
        ['Saturn', 1],
        ['Uranus', 1],
        ['Neptune', 1],
      ], 'Density = mass / volume; the giants are made mostly of light elements.'),
    ],
  },
  {
    id: 'ast-u3-3-2',
    title: 'Read the Rock Clock',
    intro: 'Treat potassium-40 as decaying to one daughter with a half-life of 1.25 Gyr (in reality only about 11 % becomes argon-40). After time t, each surviving parent has 2^(t/1.25) − 1 daughters.',
    rounds: [
      dial({
        prompt: r`Slide the age until there is **one daughter for every two parents**.`,
        label: 'age', unit: 'Gyr', range: [0, 5], step: 0.001, start: 3,
        value: daughterRatio, target: 0.5, tol: 0.01,
        readout: (x) => `daughters per parent = ${daughterRatio(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} Gyr. 1.25 × log₂ 1.5 ≈ 0.731 Gyr.`,
        why: 'The daughter-to-parent ratio grows exponentially with age.',
      }),
      order('Put these in order of distance from the Sun, nearest first.', [
        'Mercury',
        'The main asteroid belt',
        'Jupiter',
        'The Kuiper belt',
        'The Oort cloud',
      ], 'About 0.39, 2.2–3.3, 5.2, 30–50 and thousands of AU.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ast-u4-4-1',
    title: 'Hide the Sun',
    intro: 'The Sun has absolute magnitude 4.83. Seen from d parsecs it would have m = 4.83 + 5 log₁₀(d/10).',
    rounds: [
      dial({
        prompt: r`Slide the distance until the Sun would sink to **m = 6**, the naked-eye limit.`,
        label: 'd', unit: 'pc', range: [1, 100], step: 0.01, start: 50,
        value: sunMag, target: 6, tol: 0.02,
        readout: (x) => `m = ${sunMag(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} pc. The answer is about 17.1 pc, 56 light-years.`,
        why: 'Five magnitudes are a factor of ten in distance.',
      }),
      order('Put these stars in order of how bright they look, brightest first.', [
        'm = −1.46',
        'm = 0.03',
        'm = 1.25',
        'm = 2.0',
        'm = 6.0',
      ], 'Smaller magnitudes are brighter; each step of 1 is a factor of 2.512.'),
    ],
  },
  {
    id: 'ast-u4-4-2',
    title: 'Size a Red Giant',
    intro: 'A star’s luminosity is L/L☉ = (R/R☉)² (T/5772 K)⁴. A red giant at 3500 K shines with 1000 L☉.',
    rounds: [
      dial({
        prompt: r`Slide the radius until a 3500 K star radiates **1000 L☉**.`,
        label: 'R', unit: 'R☉', range: [1, 200], step: 0.1, start: 20,
        value: coolLum, target: 1000, tol: 5,
        readout: (x) => `L = ${coolLum(x).toFixed(1)} L☉`,
        reveal: (x) => `You chose ${x.toFixed(1)} R☉. The answer is about 86 R☉, nearly half an AU.`,
        why: 'A cool star must be huge to be luminous.',
      }),
      sort('Is each star larger or smaller than the Sun?', ['Larger than the Sun', 'Smaller than the Sun'], [
        ['L = 1 L☉, T = 3000 K', 0],
        ['L = 1000 L☉, T = 4000 K', 0],
        ['L = 4 L☉, T = 5772 K', 0],
        ['L = 10 000 L☉, T = 10 000 K', 0],
        ['L = 0.01 L☉, T = 5772 K', 1],
        ['L = 0.001 L☉, T = 10 000 K', 1],
        ['L = 10 L☉, T = 20 000 K', 1],
        ['L = 0.5 L☉, T = 6000 K', 1],
      ], 'R/R☉ = √L × (5772/T)².'),
    ],
  },
];
