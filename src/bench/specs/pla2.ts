import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const QE = 1.602176634e-19;
const ME = 9.1093837e-31;
const MP = 1.6726219e-27;
const EPS0 = 8.8541878e-12;
const MU0 = 4e-7 * Math.PI;

/** Critical density (10¹⁹ m⁻³) for a wave of frequency f (GHz). */
export const critDensity = (f: number) => (EPS0 * ME * (2 * Math.PI * f * 1e9) ** 2) / (QE * QE) / 1e19;
/** Alfvén speed (10⁶ m/s) in a 1 T hydrogen plasma of density n (10²⁰ m⁻³). */
export const alfvenV = (n: number) => 1 / Math.sqrt(MU0 * n * 1e20 * MP) / 1e6;
/** Mean speed (10⁶ m/s) of Maxwellian electrons at temperature T (eV). */
export const meanSpeed = (T: number) => Math.sqrt((8 * T * QE) / (Math.PI * ME)) / 1e6;
/** Landau damping rate γ/ω_pe of a Langmuir wave at kλ_D = k. */
export const landauRate = (k: number) => Math.sqrt(Math.PI / 8) * k ** -3 * Math.exp(-1 / (2 * k * k) - 1.5);
/** Triple product (10²¹ keV s m⁻³) at n = 10²⁰ m⁻³ and T = 15 keV for confinement time τ (s). */
export const tripleProd = (tau: number) => (1e20 * 15 * tau) / 1e21;
/** Cylindrical edge safety factor for a = 2 m, R = 6.2 m, B_T = 5.3 T and plasma current I (MA). */
export const qEdge = (I: number) => (2 * Math.PI * 4 * 5.3) / (6.2 * MU0 * I * 1e6);

/** Plasma Physics benches, units 4–6. */
export const PLA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'pla-u4-4-1',
    title: 'Find the Cutoff Frequency',
    intro: 'A wave of angular frequency ω is reflected where the density reaches n_c = ε₀mₑω²/e².',
    rounds: [
      dial({
        prompt: r`Slide the frequency until the wave is cut off at **10¹⁹ m⁻³**.`,
        label: 'f (GHz)', range: [1, 100], step: 0.01, start: 60,
        value: critDensity, target: 1, tol: 0.005,
        readout: (f) => `n_c = ${critDensity(f).toFixed(4)} × 10¹⁹ m⁻³`,
        reveal: (f) => `You chose f = ${f.toFixed(2)} GHz. 8.98√(10¹⁹) Hz ≈ 28.4 GHz.`,
        why: 'Cutoff happens at f = f_pe, so f = 8.98√n_c Hz.',
      }),
      sort('A plasma layer has f_pe = 9 GHz. Does a wave of each frequency pass through it or is it cut off?', ['Passes through', 'Cut off'], [
        ['9.1 GHz', 0],
        ['10 GHz', 0],
        ['28 GHz', 0],
        ['170 GHz', 0],
        ['2.45 GHz', 1],
        ['5 GHz', 1],
        ['8.9 GHz', 1],
      ], 'Only waves with f above f_pe have a real wavenumber.'),
    ],
  },
  {
    id: 'pla-u4-4-2',
    title: 'Pluck a Field Line',
    intro: 'Alfvén waves run along B at v_A = B/√(μ₀n_im_i). Here B = 1 T in hydrogen.',
    rounds: [
      dial({
        prompt: r`Slide the density until the Alfvén speed is **10⁶ m/s**.`,
        label: 'n (10²⁰ m⁻³)', range: [0.1, 10], step: 0.001, start: 1,
        value: alfvenV, target: 1, tol: 0.005,
        readout: (n) => `v_A = ${alfvenV(n).toFixed(4)} × 10⁶ m/s`,
        reveal: (n) => `You chose n = ${n.toFixed(3)} × 10²⁰ m⁻³. B²/(μ₀m_pv_A²) ≈ 4.76 × 10²⁰ m⁻³.`,
        why: 'v_A ∝ 1/√n, so n = B²/(μ₀m_pv_A²).',
      }),
      order('Put these plasmas in order of Alfvén speed, slowest first.', [
        'Solar wind (5 nT, 5 × 10⁶ protons per m³)',
        'Solar corona (1 mT, 10¹⁵ protons per m³)',
        'Ionosphere (50 μT, 10¹¹ O⁺ ions per m³)',
        'Outer magnetosphere (50 nT, 10⁶ protons per m³)',
        'Deuterium tokamak (1 T, 10²⁰ deuterons per m³)',
      ], 'v_A = B/√(μ₀ρ): about 49, 690, 860, 1090 and 1540 km/s.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'pla-u5-5-1',
    title: 'Warm the Maxwellian',
    intro: 'Maxwellian electrons have mean speed √(8k_BT/πmₑ).',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the mean electron speed is **10⁶ m/s**.`,
        label: 'T (eV)', range: [0.1, 20], step: 0.001, start: 10,
        value: meanSpeed, target: 1, tol: 0.005,
        readout: (t) => `v̄ = ${meanSpeed(t).toFixed(4)} × 10⁶ m/s`,
        reveal: (t) => `You chose T = ${t.toFixed(3)} eV. πmₑv̄²/(8e) ≈ 2.23 eV.`,
        why: 'v̄ ∝ √T, so T = πmₑv̄²/8 in joules.',
      }),
      order('Put these fractions of a Maxwellian in order, smallest first.', [
        'Energy above 5k_BT',
        'Energy above 3k_BT',
        'Energy above 2k_BT',
        'Energy above k_BT',
        'Energy above k_BT/2',
      ], 'P(E > xk_BT) = 2√(x/π)e^(−x) + erfc√x: about 0.019, 0.112, 0.26, 0.57 and 0.80.'),
    ],
  },
  {
    id: 'pla-u5-5-2',
    title: 'Damp the Langmuir Wave',
    intro: 'The small-kλ_D formula for Landau damping of a Langmuir wave: γ/ω_pe ≈ √(π/8)(kλ_D)⁻³ exp(−1/(2k²λ_D²) − 3/2).',
    rounds: [
      dial({
        prompt: r`Slide kλ_D until the damping rate is **γ/ω_pe = 0.01**.`,
        label: 'kλ_D', range: [0.15, 0.45], step: 0.0001, start: 0.4,
        value: landauRate, target: 0.01, tol: 0.0005,
        readout: (k) => `γ/ω_pe = ${landauRate(k).toFixed(5)}`,
        reveal: (k) => `You chose kλ_D = ${k.toFixed(4)}. The formula’s root is near 0.278 (the full Vlasov root is near 0.29): the rate climbs steeply with k.`,
        why: 'The exponential factor makes damping switch on sharply between kλ_D = 0.2 and 0.4.',
      }),
      sort('Is a Langmuir wave with each kλ_D weakly damped (γ/ω_pe < 0.01) or strongly damped?', ['Weakly damped', 'Strongly damped'], [
        ['kλ_D = 0.1', 0],
        ['kλ_D = 0.15', 0],
        ['kλ_D = 0.2', 0],
        ['kλ_D = 0.25', 0],
        ['kλ_D = 0.3', 1],
        ['kλ_D = 0.4', 1],
        ['kλ_D = 0.5', 1],
      ], 'By the formula γ/ω_pe is about 10⁻²⁰, 10⁻⁸, 6.5 × 10⁻⁵, 0.003, 0.020, 0.096 and 0.15; the full Vlasov roots fall on the same sides of 0.01.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'pla-u6-6-1',
    title: 'Reach the Triple Product',
    intro: 'D-T ignition needs nTτ_E ≳ 3 × 10²¹ keV s m⁻³. Here n = 10²⁰ m⁻³ and T = 15 keV.',
    rounds: [
      dial({
        prompt: r`Slide the energy confinement time until the triple product reaches **3 × 10²¹ keV s m⁻³**.`,
        label: 'τ_E (s)', range: [0.1, 5], step: 0.001, start: 0.5,
        value: tripleProd, target: 3, tol: 0.02,
        readout: (t) => `nTτ_E = ${tripleProd(t).toFixed(3)} × 10²¹ keV s m⁻³`,
        reveal: (t) => `You chose τ_E = ${t.toFixed(3)} s. 3 × 10²¹/(10²⁰ × 15) = 2 s.`,
        why: 'τ_E = (nTτ_E)/(nT): the plasma must hold its heat for about 2 s.',
      }),
      order('Put these fusion reactions in order of energy released, smallest first.', [
        'D + D → ³He + n',
        'D + D → T + p',
        'p + ¹¹B → 3 ⁴He',
        'D + T → ⁴He + n',
        'D + ³He → ⁴He + p',
      ], 'From the atomic masses: about 3.27, 4.03, 8.68, 17.59 and 18.35 MeV.'),
    ],
  },
  {
    id: 'pla-u6-6-2',
    title: 'Keep the Tokamak Safe',
    intro: 'The cylindrical safety factor is q = aB_T/(RB_p) with B_p = μ₀I/(2πa). Here a = 2 m, R = 6.2 m and B_T = 5.3 T.',
    rounds: [
      dial({
        prompt: r`Slide the plasma current until the edge safety factor is **q = 3**.`,
        label: 'I (MA)', range: [2, 20], step: 0.001, start: 15,
        value: qEdge, target: 3, tol: 0.01,
        readout: (i) => `q = ${qEdge(i).toFixed(4)}`,
        reveal: (i) => `You chose I = ${i.toFixed(3)} MA. 2πa²B_T/(μ₀Rq) ≈ 5.70 MA.`,
        why: 'q ∝ 1/I, so I = 2πa²B_T/(μ₀Rq).',
      }),
      match('Match each confinement concept with the device that relies on it.', [
        ['Plasma current makes the poloidal twist', 'Tokamak'],
        ['Twisted external coils make the whole field', 'Stellarator'],
        ['Rising field at the ends reflects particles', 'Magnetic mirror'],
        ['Fuel areal density ρR stops the alphas', 'Laser-driven implosion'],
        ['An axial current’s own field squeezes the plasma', 'Z-pinch'],
      ], 'Each design meets the Lawson criterion a different way.'),
    ],
  },
];
