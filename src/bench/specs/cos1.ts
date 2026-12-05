import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Recession speed as a fraction of c at d Mpc, for H₀ = 70 km/s/Mpc. */
export const hubbleBeta = (d: number) => (70 * d) / 299792.458;
/** Deceleration parameter of a flat universe with matter fraction Ωm. */
export const flatQ0 = (m: number) => 1.5 * m - 1;
/** Scale factor at redshift z. */
export const scaleAt = (z: number) => 1 / (1 + z);
/** Neutron-to-proton ratio at freeze-out temperature kT (MeV). */
export const npRatio = (kT: number) => Math.exp(-1.293 / kT);
/** CMB temperature (K) at redshift z. */
export const cmbTemp = (z: number) => 2.7255 * (1 + z);
/** Wien peak (mm) of a blackbody at temperature T (K). */
export const peakMm = (T: number) => 2.8978 / T;
/** Multipole for an angular scale θ (degrees). */
export const multipole = (theta: number) => 180 / theta;

export const COS_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cos-u1-1-1',
    title: 'Ride the Hubble Flow',
    intro: 'Hubble’s law v = H₀d with H₀ = 70 km/s/Mpc gives each galaxy a recession speed proportional to its distance.',
    rounds: [
      dial({
        prompt: r`Slide the distance until the galaxy recedes at **0.1 c**.`,
        label: 'd', unit: 'Mpc', range: [0, 1000], step: 0.1, start: 200,
        value: hubbleBeta, target: 0.1, tol: 0.001,
        readout: (x) => `v/c = ${hubbleBeta(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} Mpc. The answer is about 428.3 Mpc, a tenth of the Hubble distance.`,
        why: 'Speed grows in proportion to distance, so v = 0.1c at d = 0.1 c/H₀.',
      }),
      order('Put these galaxies in order of recession speed, fastest first (H₀ = 70).', [
        'A galaxy 900 Mpc away',
        'A galaxy 450 Mpc away',
        'A galaxy 120 Mpc away',
        'A galaxy 40 Mpc away',
        'A galaxy 15 Mpc away',
      ], 'v = H₀d: farther galaxies recede faster, in direct proportion.'),
    ],
  },
  {
    id: 'cos-u1-1-2',
    title: 'Balance the Friedmann Budget',
    intro: 'For a flat universe of matter and a cosmological constant, ΩΛ = 1 − Ωm and the deceleration parameter is q₀ = Ωm/2 − ΩΛ = 1.5Ωm − 1.',
    rounds: [
      dial({
        prompt: r`Slide the matter fraction until the flat universe is **neither accelerating nor decelerating** ($q_0=0$).`,
        label: 'Ωm', range: [0, 1], step: 0.001, start: 0.3,
        value: flatQ0, target: 0, tol: 0.01,
        readout: (x) => `q₀ = ${flatQ0(x).toFixed(3)}`,
        reveal: (x) => `You chose Ωm = ${x.toFixed(3)}. The answer is Ωm = 2/3, ΩΛ = 1/3.`,
        why: 'Matter pulls with half its density; Λ pushes with all of it.',
      }),
      sort('Sort each universe by its spatial geometry (radiation neglected).', ['Open (Ωk > 0)', 'Flat (Ωk = 0)', 'Closed (Ωk < 0)'], [
        ['Ωm = 0.3, ΩΛ = 0', 0],
        ['Ωm = 0.2, ΩΛ = 0.6', 0],
        ['Ωm = 0.3, ΩΛ = 0.7', 1],
        ['Ωm = 1, ΩΛ = 0', 1],
        ['Ωm = 0.5, ΩΛ = 0.5', 1],
        ['Ωm = 2, ΩΛ = 0', 2],
        ['Ωm = 0.4, ΩΛ = 0.8', 2],
      ], 'Ωk = 1 − Ωm − ΩΛ: positive is open, negative is closed.'),
    ],
  },
  {
    id: 'cos-u1-1-3',
    title: 'Shrink the Universe',
    intro: 'Light emitted when the scale factor was a arrives with redshift 1 + z = 1/a.',
    rounds: [
      dial({
        prompt: r`Slide the redshift until the universe was **one fifth** of its present size.`,
        label: 'z', range: [0, 10], step: 0.01, start: 1,
        value: scaleAt, target: 0.2, tol: 0.002,
        readout: (x) => `a = ${scaleAt(x).toFixed(4)}`,
        reveal: (x) => `You chose z = ${x.toFixed(2)}. The answer is z = 4.`,
        why: 'a = 1/(1 + z), so a = 0.2 means 1 + z = 5.',
      }),
      order('Put these components in order of how fast their density falls as the universe expands, fastest first.', [
        'Radiation (w = 1/3)',
        'Matter (w = 0)',
        'Curvature term (w = −1/3)',
        'Cosmological constant (w = −1)',
      ], 'Density falls as a^(−3(1 + w)): a⁻⁴, a⁻³, a⁻² and a⁰.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cos-u2-2-1',
    title: 'Freeze the Neutrons',
    intro: 'Before freeze-out, weak reactions keep n/p = exp(−Δmc²/kT) with Δmc² = 1.293 MeV. Once they stop, the ratio is frozen (apart from neutron decay).',
    rounds: [
      dial({
        prompt: r`Slide the freeze-out temperature until **n/p = 1/6**.`,
        label: 'kT', unit: 'MeV', range: [0.3, 2], step: 0.0001, start: 1.2,
        value: npRatio, target: 1 / 6, tol: 0.002,
        readout: (x) => `n/p = ${npRatio(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(4)} MeV. The answer is 1.293/ln 6 ≈ 0.7216 MeV.`,
        why: 'The Boltzmann factor for the neutron–proton mass difference sets the ratio.',
      }),
      order('Put these primordial nuclei in order of abundance, most abundant first.', [
        'Hydrogen-1 (about 75 % of the mass)',
        'Helium-4 (about 25 % of the mass)',
        'Deuterium (about 2.5 × 10⁻⁵ per hydrogen)',
        'Helium-3 (about 1 × 10⁻⁵ per hydrogen)',
        'Lithium-7 (about 5 × 10⁻¹⁰ per hydrogen)',
      ], 'Nearly every neutron ends up in helium-4; the rest are trace leftovers.'),
    ],
  },
  {
    id: 'cos-u2-2-2',
    title: 'Release the Light',
    intro: 'Hydrogen became neutral, and light decoupled, when the radiation had cooled to about 3000 K. The CMB temperature is T = 2.7255(1 + z) K.',
    rounds: [
      dial({
        prompt: r`Slide the redshift until the radiation is at **3000 K**.`,
        label: 'z', range: [0, 3000], step: 0.1, start: 500,
        value: cmbTemp, target: 3000, tol: 2,
        readout: (x) => `T = ${cmbTemp(x).toFixed(1)} K`,
        reveal: (x) => `You chose z = ${x.toFixed(1)}. The answer is about z = 1100.`,
        why: 'T scales as 1 + z, so 3000/2.7255 − 1 ≈ 1100.',
      }),
      sort('Did each happen before or after recombination (z ≈ 1100)?', ['Before recombination', 'After recombination'], [
        ['Big Bang nucleosynthesis (z ≈ 4 × 10⁸)', 0],
        ['Neutrino decoupling (z ≈ 6 × 10⁹)', 0],
        ['Matter–radiation equality (z ≈ 3400)', 0],
        ['Electron–positron annihilation (z ≈ 2 × 10⁹)', 0],
        ['First stars (z ≈ 20)', 1],
        ['Reionisation (z ≈ 7)', 1],
        ['Peak of cosmic star formation (z ≈ 2)', 1],
        ['Formation of the Sun (z ≈ 0.4)', 1],
      ], 'Higher redshift means earlier: compare each with z ≈ 1100.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cos-u3-3-1',
    title: 'Tune a Blackbody',
    intro: 'A blackbody at temperature T peaks (per unit wavelength) at λ = 2.8978 mm K / T.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the spectrum peaks at **1 mm**.`,
        label: 'T', unit: 'K', range: [1, 10], step: 0.0001, start: 5,
        value: peakMm, target: 1, tol: 0.002,
        readout: (x) => `peak = ${peakMm(x).toFixed(4)} mm`,
        reveal: (x) => `You chose ${x.toFixed(4)} K. The answer is 2.8978 K, just warmer than today’s CMB.`,
        why: 'Wien’s law: a cooler blackbody peaks at longer wavelengths.',
      }),
      order('Put these epochs in order of CMB energy density, highest first.', [
        'Recombination (z = 1100)',
        'First stars (z = 20)',
        'A quasar epoch (z = 6)',
        'Cosmic noon (z = 2)',
        'Today (z = 0)',
      ], 'u = aT⁴ grows as (1 + z)⁴ into the past.'),
    ],
  },
  {
    id: 'cos-u3-3-2',
    title: 'Read the Ripples',
    intro: 'A pattern on the sky of angular scale θ corresponds to multipole ℓ ≈ 180°/θ.',
    rounds: [
      dial({
        prompt: r`Slide the angle until it matches **ℓ = 200**, near the first acoustic peak.`,
        label: 'θ', unit: '°', range: [0.1, 5], step: 0.001, start: 2,
        value: multipole, target: 200, tol: 1,
        readout: (x) => `ℓ = ${multipole(x).toFixed(1)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}°. The answer is 0.9°, about twice the Moon’s width.`,
        why: 'Smaller angles mean higher multipoles: ℓ ≈ 180°/θ.',
      }),
      match('Match each CMB feature with what it reveals.', [
        ['The ±3.4 mK dipole', 'Our motion at about 370 km/s'],
        ['The angle of the first peak', 'The flat geometry of space'],
        ['The height of the odd peaks over the even ones', 'The baryon density'],
        ['The damping tail at high ℓ', 'Photon diffusion before recombination'],
        ['The flat plateau at low ℓ', 'The initial nearly scale-invariant fluctuations'],
      ], 'Each part of the power spectrum is sensitive to a different piece of physics.'),
    ],
  },
];
