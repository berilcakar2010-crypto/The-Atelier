import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const QE = 1.602176634e-19;
const ME = 9.1093837e-31;
const EPS0 = 8.8541878e-12;
const MU0 = 4e-7 * Math.PI;

/** Debye length (μm) at T_e = 10 eV for density n (10¹⁸ m⁻³). */
export const debyeLen = (n: number) => Math.sqrt((EPS0 * 10) / (n * 1e18 * QE)) * 1e6;
/** Electron plasma frequency (GHz) for density n (10¹⁸ m⁻³). */
export const plasmaF = (n: number) => Math.sqrt((n * 1e18 * QE * QE) / (EPS0 * ME)) / (2 * Math.PI) / 1e9;
/** Electron cyclotron frequency (GHz) in field B (T). */
export const cycloF = (B: number) => (QE * B) / (2 * Math.PI * ME) / 1e9;
/** E × B drift speed (m/s) in B = 0.5 T for field E (V/m). */
export const exbDrift = (E: number) => E / 0.5;
/** Loss-cone half-angle (degrees) for mirror ratio R. */
export const lossCone = (R: number) => (Math.asin(1 / Math.sqrt(R)) * 180) / Math.PI;
/** Pressure (atm) of a plasma with n = 10²⁰ m⁻³ and T_e = T_i = T (keV). */
export const plasmaAtm = (T: number) => (2e20 * T * 1e3 * QE) / 101325;
/** Plasma beta of a 320.4 kPa plasma in field B (T). */
export const betaAt = (B: number) => 3.204e5 / ((B * B) / (2 * MU0));

/** Plasma Physics benches, units 1–3. */
export const PLA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'pla-u1-1-1',
    title: 'Shrink the Debye Sphere',
    intro: 'The Debye length λ_D = √(ε₀k_BT_e/ne²) falls as the density rises. Here T_e = 10 eV.',
    rounds: [
      dial({
        prompt: r`Slide the density until the Debye length is **10 μm**.`,
        label: 'n (10¹⁸ m⁻³)', range: [0.5, 20], step: 0.001, start: 1,
        value: debyeLen, target: 10, tol: 0.05,
        readout: (n) => `λ_D = ${debyeLen(n).toFixed(3)} μm`,
        reveal: (n) => `You chose n = ${n.toFixed(3)} × 10¹⁸ m⁻³. ε₀T/(eλ_D²) = 5.53 × 10¹⁸ m⁻³ gives exactly 10 μm.`,
        why: 'n = ε₀k_BT_e/(e²λ_D²), so a tenfold drop in λ_D needs a hundredfold rise in n.',
      }),
      order('Put these plasmas in order of Debye length, shortest first.', [
        'Solar core (10³² m⁻³, 1 keV)',
        'Laboratory discharge (10¹⁸ m⁻³, 10 eV)',
        'Fusion plasma (10²⁰ m⁻³, 10 keV)',
        'Ionosphere (10¹² m⁻³, 0.1 eV)',
        'Solar corona (10¹⁴ m⁻³, 100 eV)',
        'Solar wind (10⁶ m⁻³, 10 eV)',
      ], 'λ_D = √(ε₀T/ne): about 2.4 × 10⁻¹¹ m, 23.5 μm, 74 μm, 2.4 mm, 7.4 mm and 23.5 m.'),
    ],
  },
  {
    id: 'pla-u1-1-2',
    title: 'Tune to the Plasma Frequency',
    intro: 'Electrons oscillate at f_pe = √(ne²/ε₀mₑ)/2π, about 8.98√n Hz with n in m⁻³.',
    rounds: [
      dial({
        prompt: r`Slide the density until the plasma frequency is **10 GHz**.`,
        label: 'n (10¹⁸ m⁻³)', range: [0.1, 5], step: 0.001, start: 3,
        value: plasmaF, target: 10, tol: 0.02,
        readout: (n) => `f_pe = ${plasmaF(n).toFixed(3)} GHz`,
        reveal: (n) => `You chose n = ${n.toFixed(3)} × 10¹⁸ m⁻³. (10/8.98)² × 10¹⁸ ≈ 1.24 × 10¹⁸ m⁻³.`,
        why: 'f_pe grows as √n, so n = ε₀mₑ(2πf)²/e².',
      }),
      match('Match each plasma with its electron plasma frequency.', [
        ['Ionosphere (10¹² m⁻³)', '8.98 MHz'],
        ['Solar corona (10¹⁴ m⁻³)', '89.8 MHz'],
        ['Laboratory discharge (10¹⁸ m⁻³)', '8.98 GHz'],
        ['Tokamak (10²⁰ m⁻³)', '89.8 GHz'],
        ['Conduction electrons in a metal (10²⁹ m⁻³)', '2.84 × 10¹⁵ Hz'],
      ], 'f_pe ≈ 8.98√n Hz: each hundredfold rise in density multiplies it by ten.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'pla-u2-2-1',
    title: 'Set the Gyrotron Field',
    intro: 'Electrons gyrate at f_ce = eB/(2πmₑ), 27.99 GHz per tesla, whatever their speed.',
    rounds: [
      dial({
        prompt: r`Slide the field until the electron cyclotron frequency matches a **170 GHz** gyrotron.`,
        label: 'B (T)', range: [1, 10], step: 0.001, start: 3,
        value: cycloF, target: 170, tol: 0.2,
        readout: (b) => `f_ce = ${cycloF(b).toFixed(2)} GHz`,
        reveal: (b) => `You chose B = ${b.toFixed(3)} T. 170/27.99 ≈ 6.07 T, the resonance field for ITER’s gyrotrons.`,
        why: 'Resonance heating needs f = f_ce = eB/(2πmₑ), so B = 2πmₑf/e.',
      }),
      order('Put these particles in order of Larmor radius at the same kinetic energy and field, smallest first.', [
        'Electron',
        'Helion (³He²⁺)',
        'Proton',
        'Deuteron',
        'Triton',
      ], 'r_L = √(2mW)/(qB) ∝ √m/q: about 0.023, 0.87, 1, 1.41 and 1.73 in proton units.'),
    ],
  },
  {
    id: 'pla-u2-2-2',
    title: 'Drift Across Crossed Fields',
    intro: 'In crossed fields every charge drifts at v = E/B, perpendicular to both. Here B = 0.5 T.',
    rounds: [
      dial({
        prompt: r`Slide the electric field until the plasma drifts at **10⁴ m/s**.`,
        label: 'E (V/m)', range: [0, 20000], step: 1, start: 1000,
        value: exbDrift, target: 10000, tol: 20,
        readout: (e) => `v_E = ${exbDrift(e).toFixed(0)} m/s`,
        reveal: (e) => `You chose E = ${e.toFixed(0)} V/m. E = vB = 10⁴ × 0.5 = 5000 V/m.`,
        why: 'v_E = E/B for every particle, so E = vB.',
      }),
      sort('Do ions and electrons drift the same way, or in opposite directions?', ['Same direction', 'Opposite directions'], [
        ['E × B drift', 0],
        ['Grad-B drift', 1],
        ['Curvature drift', 1],
        ['Gravitational drift', 1],
        ['Diamagnetic drift', 1],
      ], 'v = F × B/(qB²): only when F itself is proportional to q does the sign of the charge cancel.'),
    ],
  },
  {
    id: 'pla-u2-2-3',
    title: 'Close the Loss Cone',
    intro: 'A mirror with ratio R_m = B_max/B_min loses particles whose midplane pitch angle has sin²θ < 1/R_m.',
    rounds: [
      dial({
        prompt: r`Slide the mirror ratio until the loss cone has a half-angle of **20°**.`,
        label: 'R_m', range: [1.5, 20], step: 0.001, start: 4,
        value: lossCone, target: 20, tol: 0.05,
        readout: (m) => `θ_loss = ${lossCone(m).toFixed(3)}°`,
        reveal: (m) => `You chose R_m = ${m.toFixed(3)}. 1/sin²20° ≈ 8.55.`,
        why: 'sin θ_loss = 1/√R_m, so R_m = 1/sin²θ.',
      }),
      sort('In a mirror with R_m = 4, is a particle with each midplane pitch angle lost or trapped?', ['Lost', 'Trapped'], [
        ['10°', 0],
        ['20°', 0],
        ['25°', 0],
        ['35°', 1],
        ['45°', 1],
        ['60°', 1],
        ['90°', 1],
      ], 'The loss cone of R_m = 4 has sin θ = 1/2, so everything below 30° escapes.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'pla-u3-3-1',
    title: 'Pressurise the Plasma',
    intro: 'A plasma with n_e = n_i = n and T_e = T_i = T has pressure p = 2nk_BT. Here n = 10²⁰ m⁻³.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the plasma pressure is **1 atmosphere**.`,
        label: 'T (keV)', range: [0.1, 10], step: 0.001, start: 5,
        value: plasmaAtm, target: 1, tol: 0.005,
        readout: (t) => `p = ${plasmaAtm(t).toFixed(4)} atm`,
        reveal: (t) => `You chose T = ${t.toFixed(3)} keV. 101 325/(2 × 10²⁰ × 1.602 × 10⁻¹⁹) ≈ 3.16 keV.`,
        why: 'p = 2nk_BT, so T = p/(2n) in joules, then divided by e for eV.',
      }),
      match('Match each term of the two-fluid momentum equation with what it describes.', [
        ['mn du/dt', 'Inertia of the fluid element'],
        ['qnE', 'Electric force on the charge density'],
        ['qn u × B', 'Magnetic force on the flowing charges'],
        ['−∇p', 'Push from the pressure gradient'],
        ['Friction term', 'Momentum exchanged by collisions with the other species'],
      ], 'Each term is a force per unit volume acting on one species.'),
    ],
  },
  {
    id: 'pla-u3-3-2',
    title: 'Hold the Pressure',
    intro: 'Plasma beta compares plasma pressure with magnetic pressure: β = 2μ₀p/B². Here p = 320.4 kPa.',
    rounds: [
      dial({
        prompt: r`Slide the field until **β = 0.05**.`,
        label: 'B (T)', range: [1, 10], step: 0.001, start: 5,
        value: betaAt, target: 0.05, tol: 0.0005,
        readout: (b) => `β = ${betaAt(b).toFixed(5)}`,
        reveal: (b) => `You chose B = ${b.toFixed(3)} T. √(2μ₀p/β) = √(16.1) ≈ 4.01 T.`,
        why: 'β = 2μ₀p/B², so B = √(2μ₀p/β).',
      }),
      order('Put these plasmas in order of β = 2μ₀p/B² (with T_e = T_i), smallest first.', [
        'Linear laboratory device (10¹⁸ m⁻³, 5 eV, 0.1 T)',
        'Magnetotail lobe (10⁴ m⁻³, 100 eV, 20 nT)',
        'Large tokamak (10²⁰ m⁻³, 10 keV, 5.3 T)',
        'Spherical tokamak (10²⁰ m⁻³, 1 keV, 0.5 T)',
        'Solar wind (5 × 10⁶ m⁻³, 10 eV, 5 nT)',
      ], 'β is about 0.0004, 0.002, 0.029, 0.32 and 1.6.'),
    ],
  },
];
