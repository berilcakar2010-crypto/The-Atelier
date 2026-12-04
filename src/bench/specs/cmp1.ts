import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const NA = 6.02214076e23;
const HBAR = 1.054571817e-34;
const ME = 9.1093837015e-31;
const QE = 1.602176634e-19;

/** Density (g/cm³) of fcc copper with lattice constant a (Å). */
export const cuDensity = (a: number) => (4 * 63.546) / (NA * (a * 1e-8) ** 3);
/** Angle 2θ (degrees) of the (110) peak of a bcc crystal of lattice constant a (Å) with 1.5406 Å X-rays. */
export const bccPeak = (a: number) => (2 * Math.asin((1.5406 * Math.SQRT2) / (2 * a)) * 180) / Math.PI;
/** Top frequency (10¹³ rad/s) of a monatomic chain of 10⁻²⁵ kg atoms with springs K (N/m). */
export const chainMax = (K: number) => (2 * Math.sqrt(K / 1e-25)) / 1e13;
/** Einstein heat capacity as a fraction of 3R at temperature T (K) for Θ_E = 240 K. */
export const einsteinC = (T: number) => {
  const x = 240 / T;
  return (x * x * Math.exp(x)) / (Math.exp(x) - 1) ** 2;
};
/** Drude resistivity (10⁻⁸ Ω m) of copper (n = 8.47 × 10²⁸ m⁻³) for relaxation time τ (10⁻¹⁴ s). */
export const drudeRho = (tau: number) => (ME / (8.47e28 * QE * QE * tau * 1e-14)) / 1e-8;
/** Fermi energy (eV) of free electrons with density n (10²⁸ m⁻³). */
export const fermiE = (n: number) => (HBAR ** 2 * Math.cbrt(3 * Math.PI ** 2 * n * 1e28) ** 2) / (2 * ME) / QE;
/** Free-electron energy (eV) at the zone edge π/a for lattice constant a (Å). */
export const zoneEdgeE = (a: number) => (HBAR ** 2 * (Math.PI / (a * 1e-10)) ** 2) / (2 * ME) / QE;
/** Effective mass (in mₑ) at the bottom of a tight-binding chain band with hopping t (eV) and a = 3 Å. */
export const tbMass = (t: number) => HBAR ** 2 / (2 * t * QE * 9e-20 * ME);

/** Condensed Matter Physics benches, units 1–4. */
export const CMP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cmp-u1-1-1',
    title: 'Size a Copper Cell',
    intro: 'An fcc cell of side a holds 4 atoms, so the density is 4M/(N_A a³).',
    rounds: [
      dial({
        prompt: r`Slide the lattice constant until fcc copper has its measured density, **8.96 g/cm³**.`,
        label: 'a (Å)', range: [3, 4.5], step: 0.0001, start: 4.2,
        value: cuDensity, target: 8.96, tol: 0.02,
        readout: (a) => `ρ = ${cuDensity(a).toFixed(3)} g/cm³`,
        reveal: (a) => `You chose a = ${a.toFixed(4)} Å. (4 × 63.546/(N_A × 8.96))^(1/3) ≈ 3.612 Å; X-rays give 3.615 Å.`,
        why: 'a = (4M/(N_A ρ))^(1/3).',
      }),
      match('Match each structure with the fraction of space its touching atoms fill.', [
        ['Simple cubic', '0.524'],
        ['Body-centred cubic', '0.680'],
        ['Face-centred cubic', '0.740'],
        ['Diamond', '0.340'],
      ], 'Divide the volume of the spheres in a cell by a³.'),
    ],
  },
  {
    id: 'cmp-u1-1-2',
    title: 'Index Iron’s First Peak',
    intro: 'Bcc iron’s first X-ray peak is (110), with d = a/√2 and 2d sin θ = λ for λ = 1.5406 Å.',
    rounds: [
      dial({
        prompt: r`Slide the lattice constant until the (110) peak sits at $2\theta=$ **44.67°**.`,
        label: 'a (Å)', range: [2.2, 4], step: 0.0001, start: 3.5,
        value: bccPeak, target: 44.67, tol: 0.02,
        readout: (a) => `2θ = ${bccPeak(a).toFixed(3)}°`,
        reveal: (a) => `You chose a = ${a.toFixed(4)} Å. √2 × 1.5406/(2 sin 22.335°) ≈ 2.867 Å.`,
        why: 'a = √2 λ/(2 sin θ).',
      }),
      sort('Does an fcc crystal give a diffraction peak for each set of planes?', ['Peak', 'No peak'], [
        ['(111)', 0],
        ['(200)', 0],
        ['(220)', 0],
        ['(311)', 0],
        ['(100)', 1],
        ['(110)', 1],
        ['(210)', 1],
      ], 'Fcc needs h, k and l all even or all odd.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cmp-u2-2-1',
    title: 'Tune the Springs',
    intro: 'A chain of atoms of mass 10⁻²⁵ kg joined by springs K vibrates at frequencies up to 2√(K/m).',
    rounds: [
      dial({
        prompt: r`Slide the spring constant until the highest frequency is **2.00 × 10¹³ rad/s**.`,
        label: 'K (N/m)', range: [1, 40], step: 0.01, start: 30,
        value: chainMax, target: 2, tol: 0.005,
        readout: (k) => `ω_max = ${chainMax(k).toFixed(4)} × 10¹³ rad/s`,
        reveal: (k) => `You chose K = ${k.toFixed(2)} N/m. m(ω_max/2)² = 10⁻²⁵ × 10²⁶ = 10 N/m.`,
        why: 'K = m(ω_max/2)².',
      }),
      order('A diatomic chain has K = 10 N/m, m = 2 × 10⁻²⁶ kg and M = 6 × 10⁻²⁶ kg. Put these modes in order of frequency, lowest first.', ['Acoustic at k = 0', 'Acoustic at k = π/2a', 'Acoustic at the zone edge', 'Optical at the zone edge', 'Optical at k = 0'], 'ω (10¹³ rad/s): 0, 1.18, 1.83, 3.16 and 3.65.'),
    ],
  },
  {
    id: 'cmp-u2-2-2',
    title: 'Freeze Out the Modes',
    intro: 'An Einstein solid with Θ_E = 240 K has C/3R = x²eˣ/(eˣ − 1)² with x = Θ_E/T.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the heat capacity is **half** the Dulong–Petit value.`,
        label: 'T (K)', range: [5, 400], step: 0.01, start: 300,
        value: einsteinC, target: 0.5, tol: 0.005,
        readout: (t) => `C/3R = ${einsteinC(t).toFixed(4)}`,
        reveal: (t) => `You chose ${t.toFixed(2)} K. The Einstein curve passes 0.5 near 80.5 K, a third of Θ_E.`,
        why: 'Solve x²eˣ/(eˣ − 1)² = 0.5.',
      }),
      order('Put these solids in order of their Debye heat capacity at 100 K, lowest first.', ['Diamond (Θ_D = 2230 K)', 'Iron (Θ_D = 470 K)', 'Copper (Θ_D = 343 K)', 'Sodium (Θ_D = 158 K)', 'Lead (Θ_D = 105 K)'], 'A higher Θ_D leaves more modes frozen at a given temperature.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cmp-u3-3-1',
    title: 'Time Copper’s Collisions',
    intro: 'In the Drude model ρ = m/(ne²τ), with n = 8.47 × 10²⁸ m⁻³ for copper.',
    rounds: [
      dial({
        prompt: r`Slide the relaxation time until copper has its room-temperature resistivity, **1.68 × 10⁻⁸ Ω m**.`,
        label: 'τ (10⁻¹⁴ s)', range: [0.5, 10], step: 0.001, start: 8,
        value: drudeRho, target: 1.68, tol: 0.005,
        readout: (t) => `ρ = ${drudeRho(t).toFixed(4)} × 10⁻⁸ Ω m`,
        reveal: (t) => `You chose τ = ${t.toFixed(3)} × 10⁻¹⁴ s. m/(ρne²) ≈ 2.49 × 10⁻¹⁴ s.`,
        why: 'τ = m/(ρne²).',
      }),
      match('Match each Drude quantity with its formula.', [
        ['Conductivity', 'ne²τ/m'],
        ['Mobility', 'eτ/m'],
        ['Hall coefficient', '1/(nq)'],
        ['Drift velocity', 'eτE/m'],
        ['Lorenz number', 'π²k_B²/3e²'],
      ], 'The relaxation time τ sets every transport property.'),
    ],
  },
  {
    id: 'cmp-u3-3-2',
    title: 'Fill the Fermi Sphere',
    intro: 'Free electrons of density n fill a sphere up to k_F = (3π²n)^(1/3), with E_F = ħ²k_F²/2m.',
    rounds: [
      dial({
        prompt: r`Slide the electron density until the Fermi energy is **5.00 eV**.`,
        label: 'n (10²⁸ m⁻³)', range: [0.5, 20], step: 0.001, start: 15,
        value: fermiE, target: 5, tol: 0.005,
        readout: (n) => `E_F = ${fermiE(n).toFixed(4)} eV`,
        reveal: (n) => `You chose ${n.toFixed(3)} × 10²⁸ m⁻³. (2mE_F)^(3/2)/(3π²ħ³) ≈ 5.08 × 10²⁸ m⁻³.`,
        why: 'n = (2mE_F)^(3/2)/(3π²ħ³).',
      }),
      order('Put these metals in order of free-electron Fermi energy, lowest first.', ['Caesium (n = 0.91 × 10²⁸ m⁻³)', 'Potassium (n = 1.40 × 10²⁸ m⁻³)', 'Sodium (n = 2.65 × 10²⁸ m⁻³)', 'Copper (n = 8.47 × 10²⁸ m⁻³)', 'Aluminium (n = 18.1 × 10²⁸ m⁻³)'], 'E_F grows as n^(2/3): about 1.6, 2.1, 3.2, 7.0 and 11.7 eV.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cmp-u4-4-1',
    title: 'Place the Zone Edge',
    intro: 'Free electrons reach the zone edge π/a at energy ħ²π²/2ma², where the first gap opens.',
    rounds: [
      dial({
        prompt: r`Slide the lattice constant until the zone-edge energy is **3.00 eV**.`,
        label: 'a (Å)', range: [1.5, 6], step: 0.0001, start: 2,
        value: zoneEdgeE, target: 3, tol: 0.005,
        readout: (a) => `E₀ = ${zoneEdgeE(a).toFixed(4)} eV`,
        reveal: (a) => `You chose a = ${a.toFixed(4)} Å. πħ/√(2m × 3 eV) ≈ 3.540 Å.`,
        why: 'a = πħ/√(2mE₀).',
      }),
      sort('By simple band counting (no overlapping bands), is each crystal a metal or an insulator?', ['Metal', 'Insulator'], [
        ['Sodium (1 valence electron per primitive cell)', 0],
        ['Potassium (1 per cell)', 0],
        ['Copper (1 per cell)', 0],
        ['Aluminium (3 per cell)', 0],
        ['Diamond (8 per cell)', 1],
        ['Silicon (8 per cell)', 1],
        ['Solid argon (8 per cell)', 1],
      ], 'Each band holds 2 electrons per cell, so an odd count leaves a band partly filled.'),
    ],
  },
  {
    id: 'cmp-u4-4-2',
    title: 'Weigh a Band Electron',
    intro: 'A tight-binding chain with a = 3 Å has E = ε₀ − 2t cos ka and m* = ħ²/(2ta²) at the bottom.',
    rounds: [
      dial({
        prompt: r`Slide the hopping energy until the effective mass equals the free-electron mass (**m*/mₑ = 1.000**).`,
        label: 't (eV)', range: [0.05, 3], step: 0.0001, start: 2,
        value: tbMass, target: 1, tol: 0.005,
        readout: (t) => `m*/mₑ = ${tbMass(t).toFixed(4)}`,
        reveal: (t) => `You chose t = ${t.toFixed(4)} eV. ħ²/(2mₑa²) ≈ 0.423 eV.`,
        why: 't = ħ²/(2m*a²).',
      }),
      match('Match each wavevector with the band energy E − ε₀.', [
        ['k = 0', '−2t'],
        ['k = π/3a', '−t'],
        ['k = π/2a', '0'],
        ['k = 2π/3a', '+t'],
        ['k = π/a', '+2t'],
      ], 'E − ε₀ = −2t cos ka.'),
    ],
  },
];
