import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Chirp mass (M☉) of a binary with masses m1 and m2 (M☉). */
export const chirpMass = (m1: number, m2: number) => (m1 * m2) ** 0.6 / (m1 + m2) ** 0.2;
/** Strain (10⁻²¹) of a 28 M☉ chirp-mass binary at 410 Mpc at wave frequency f (Hz): h ∝ f^(2/3). */
export const strainAt = (f: number) => 0.07486611700 * f ** (2 / 3);
/** Continuous-wave amplitude (10⁻²⁶) of the Crab for ellipticity ε × 10⁻⁶. */
export const crabH0 = (eps: number) => 0.18947877369 * eps;
/** Arm-length change (10⁻¹⁸ m) for strain 5 × 10⁻²² and arm length L (km). */
export const armChange = (L: number) => 0.25 * L;
/** Shot-noise level relative to a 100 kW arm power, for power P (kW). */
export const shotNoise = (P: number) => Math.sqrt(100 / P);
/** Arrival-time difference (ms) between sites 3002 km apart for a wave at angle θ (degrees) to their baseline. */
export const delayMs = (theta: number) => ((3002e3 * Math.cos((theta * Math.PI) / 180)) / 2.998e8) * 1e3;

export const GRP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'grp-u1-1-1',
    title: 'Tune a Chirp',
    intro: 'The inspiral’s frequency sweep depends on the masses only through the chirp mass (m₁m₂)^(3/5)/(m₁ + m₂)^(1/5).',
    rounds: [
      dial({
        prompt: r`One star is **1.4 M☉**. Slide the companion’s mass until the chirp mass is **1.000 M☉**.`,
        label: 'm₂', unit: 'M☉', range: [0.3, 3], step: 0.0001, start: 1.4,
        value: (x) => chirpMass(1.4, x), target: 1, tol: 0.005,
        readout: (x) => `𝓜 = ${chirpMass(1.4, x).toFixed(4)} M☉`,
        reveal: (x) => `You chose ${x.toFixed(4)} M☉. The answer is about 0.9496 M☉.`,
        why: 'The chirp mass grows with either mass, so a lighter companion lowers it.',
      }),
      order('Put these binaries in order of the time they take to merge once their waves pass 20 Hz, longest first.', [
        '1 M☉ + 1 M☉',
        '1.4 M☉ + 1.4 M☉',
        '1.4 M☉ + 10 M☉',
        '10 M☉ + 10 M☉',
        '30 M☉ + 30 M☉',
      ], 'τ ∝ 𝓜^(−5/3): about 277 s, 158 s, 35 s, 6 s and 1 s.'),
    ],
  },
  {
    id: 'grp-u1-1-2',
    title: 'Climb the Strain',
    intro: 'For a binary of chirp mass 28 M☉ at 410 Mpc, the strain grows as f^(2/3) during the inspiral.',
    rounds: [
      dial({
        prompt: r`Slide the wave frequency until the strain reaches **1.00 × 10⁻²¹**.`,
        label: 'f', unit: 'Hz', range: [10, 300], step: 0.01, start: 150,
        value: strainAt, target: 1, tol: 0.01,
        readout: (x) => `h = ${strainAt(x).toFixed(4)} × 10⁻²¹`,
        reveal: (x) => `You chose ${x.toFixed(2)} Hz. The answer is about 48.8 Hz.`,
        why: 'h ∝ f^(2/3), so f = (h/A)^(3/2).',
      }),
      match('Match each source with the band and method that can hear it.', [
        ['Two stellar-mass black holes merging', 'Tens to hundreds of hertz, ground interferometers'],
        ['Two million-solar-mass black holes merging', 'Millihertz, space interferometers'],
        ['Billion-solar-mass black holes orbiting for years', 'Nanohertz, pulsar timing arrays'],
        ['Waves from inflation', '10⁻¹⁸ to 10⁻¹⁶ Hz, CMB polarisation'],
      ], 'The wave frequency falls as the masses and orbits grow.'),
    ],
  },
  {
    id: 'grp-u1-1-3',
    title: 'Raise a Mountain',
    intro: 'A neutron star of ellipticity ε radiates h₀ = 4π²GIεf²/(c⁴d). For the Crab, f = 59.9 Hz and d = 2 kpc.',
    rounds: [
      dial({
        prompt: r`Slide the ellipticity until the Crab’s amplitude reaches **1.0 × 10⁻²⁵**.`,
        label: 'ε', unit: '× 10⁻⁶', range: [0, 100], step: 0.01, start: 20,
        value: crabH0, target: 10, tol: 0.05,
        readout: (x) => `h₀ = ${crabH0(x).toFixed(3)} × 10⁻²⁶`,
        reveal: (x) => `You chose ${x.toFixed(2)} × 10⁻⁶. The answer is about 52.8 × 10⁻⁶.`,
        why: 'h₀ is proportional to ε.',
      }),
      sort('Sort these sources by the kind of signal they give.', ['Continuous', 'Transient'], [
        ['A spinning neutron star with a small mountain', 0],
        ['A white-dwarf binary in our Galaxy', 0],
        ['An accreting neutron star in an X-ray binary', 0],
        ['Two black holes merging', 1],
        ['A core-collapse supernova', 1],
        ['Two neutron stars merging', 1],
      ], 'Steady rotation or a wide orbit gives a nearly fixed tone for years; a merger or collapse lasts seconds.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'grp-u2-2-1',
    title: 'Stretch an Arm',
    intro: 'A wave of strain h changes an arm of length L by ΔL = hL/2.',
    rounds: [
      dial({
        prompt: r`For a strain of **5 × 10⁻²²**, slide the arm length until the arm changes by **1.5 × 10⁻¹⁸ m**.`,
        label: 'L', unit: 'km', range: [0.5, 50], step: 0.001, start: 4,
        value: armChange, target: 1.5, tol: 0.01,
        readout: (x) => `ΔL = ${armChange(x).toFixed(4)} × 10⁻¹⁸ m`,
        reveal: (x) => `You chose ${x.toFixed(3)} km. The answer is 6 km.`,
        why: 'L = 2ΔL/h = 6 km.',
      }),
      order('Put these detectors in order of arm length, shortest first.', [
        'GEO600',
        'Virgo',
        'LIGO',
        'Cosmic Explorer (planned)',
        'LISA (planned)',
      ], 'Their arms are 600 m, 3 km, 4 km, 40 km and 2.5 million km.'),
    ],
  },
  {
    id: 'grp-u2-2-2',
    title: 'Quiet the Light',
    intro: 'Shot noise in strain falls as 1/√P with the light power P in the arms.',
    rounds: [
      dial({
        prompt: r`Slide the arm power until the shot noise is **half** its level at 100 kW.`,
        label: 'P', unit: 'kW', range: [10, 1000], step: 0.1, start: 100,
        value: shotNoise, target: 0.5, tol: 0.005,
        readout: (x) => `${shotNoise(x).toFixed(4)} × the 100 kW level`,
        reveal: (x) => `You chose ${x.toFixed(1)} kW. The answer is 400 kW.`,
        why: 'Halving 1/√P needs four times the power.',
      }),
      match('Match each kind of noise with its cause.', [
        ['Shot noise', 'Counting statistics of photons at the output'],
        ['Radiation-pressure noise', 'Random photon kicks on the mirrors'],
        ['Seismic noise', 'Ground motion shaking the suspensions'],
        ['Thermal noise', 'Brownian motion in coatings and suspensions'],
        ['Newtonian noise', 'Moving masses nearby pulling on the mirrors'],
      ], 'Each source dominates in a different part of the band.'),
    ],
  },
  {
    id: 'grp-u2-2-3',
    title: 'Point the Sky',
    intro: 'Two sites 3002 km apart see a wave arrive Δt = (d/c) cos θ apart, where θ is the angle to their baseline.',
    rounds: [
      dial({
        prompt: r`Slide the angle until the delay is **7.00 ms**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.01, start: 60,
        value: delayMs, target: 7, tol: 0.02,
        readout: (x) => `Δt = ${delayMs(x).toFixed(3)} ms`,
        reveal: (x) => `You chose ${x.toFixed(2)}°. The answer is about 45.65°.`,
        why: 'cos θ = cΔt/d ≈ 0.699.',
      }),
      order('Put these binaries in order of the wave cycles they spend between 20 Hz and their innermost stable orbit, most first.', [
        '1.4 M☉ + 1.4 M☉',
        '1.4 M☉ + 10 M☉',
        '10 M☉ + 10 M☉',
        '30 M☉ + 30 M☉',
        '50 M☉ + 50 M☉',
      ], 'Lighter binaries sweep more slowly: about 5000, 1100, 190, 27 and 10 cycles.'),
    ],
  },
];
