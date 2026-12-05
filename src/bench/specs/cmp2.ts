import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const KB_EV = 1.380649e-23 / 1.602176634e-19;
const MU_B = 9.2740100783e-24;
const KB = 1.380649e-23;

/** log₁₀ of silicon’s intrinsic carrier density (cm⁻³) at T (K), with √(N_cN_v) ∝ T^(3/2). */
export const siLogNi = (T: number) => Math.log10(Math.sqrt(2.8e19 * 1.04e19) * (T / 300) ** 1.5 * Math.exp(-1.12 / (2 * KB_EV * T)));
/** Built-in voltage (V) of a symmetric silicon junction with N_A = N_D = 10^x cm⁻³ at 300 K. */
export const builtIn = (x: number) => 0.025852 * Math.log((10 ** x) ** 2 / 1e20);
/** Spin-½ magnetisation as a fraction of saturation at 2 K in field B (T). */
export const spinPolar = (B: number) => Math.tanh((MU_B * B) / (KB * 2));
/** Mean-field magnetisation at T/T_c = t, the positive root of m = tanh(m/t). */
export const meanFieldM = (t: number) => {
  if (t >= 1) return 0;
  let lo = 1e-9;
  let hi = 1;
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (m - Math.tanh(m / t) < 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};
/** Critical field (mT) of lead at temperature T (K): 80.3[1 − (T/7.19)²]. */
export const leadBc = (T: number) => 80.3 * (1 - (T / 7.19) ** 2);
/** AC Josephson frequency (GHz) at voltage V (μV). */
export const josephsonGHz = (V: number) => (2 * 1.602176634e-19 * V * 1e-6) / 6.62607015e-34 / 1e9;

/** Condensed Matter Physics benches, units 5–7. */
export const CMP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cmp-u5-5-1',
    title: 'Warm Up Silicon',
    intro: 'Pure silicon has n_i = √(N_cN_v)(T/300 K)^(3/2) e^(−E_g/2k_BT), with E_g = 1.12 eV and √(N_cN_v) = 1.71 × 10¹⁹ cm⁻³ at 300 K.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until pure silicon has **10¹² carriers per cm³** (log₁₀ n_i = 12).`,
        label: 'T (K)', range: [250, 700], step: 0.01, start: 650,
        value: siLogNi, target: 12, tol: 0.01,
        readout: (t) => `log₁₀ n_i = ${siLogNi(t).toFixed(4)}`,
        reveal: (t) => `You chose ${t.toFixed(2)} K. Solving the formula gives about 382 K: a hundred times more carriers for 80 K of warming.`,
        why: 'n_i rises as e^(−E_g/2k_BT).',
      }),
      sort('Is each impurity in silicon a donor or an acceptor?', ['Donor (n-type)', 'Acceptor (p-type)'], [
        ['Phosphorus', 0],
        ['Arsenic', 0],
        ['Antimony', 0],
        ['Boron', 1],
        ['Aluminium', 1],
        ['Gallium', 1],
      ], 'Group-V atoms have one electron more than silicon; group-III atoms one fewer.'),
    ],
  },
  {
    id: 'cmp-u5-5-2',
    title: 'Raise the Barrier',
    intro: 'A symmetric junction with N_A = N_D = N in silicon (n_i = 10¹⁰ cm⁻³) has V_bi = (k_BT/e) ln(N²/n_i²).',
    rounds: [
      dial({
        prompt: r`Slide the doping until the built-in voltage is **0.800 V** at 300 K.`,
        label: 'log₁₀ N (cm⁻³)', range: [14, 19], step: 0.0001, start: 18.5,
        value: builtIn, target: 0.8, tol: 0.002,
        readout: (x) => `V_bi = ${builtIn(x).toFixed(4)} V`,
        reveal: (x) => `You chose N = 10^${x.toFixed(4)} cm⁻³. n_i e^(V/2k_BT) ≈ 5.2 × 10¹⁶ cm⁻³.`,
        why: 'N = n_i exp(eV_bi/2k_BT).',
      }),
      order('Put these LEDs in order of emitted wavelength, shortest first.', ['GaN (E_g = 3.4 eV)', 'GaP (E_g = 2.26 eV)', 'GaAs (E_g = 1.42 eV)', 'InP (E_g = 1.34 eV)'], 'λ ≈ hc/E_g: about 365, 549, 873 and 925 nm.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cmp-u6-6-1',
    title: 'Half-Align the Spins',
    intro: 'Spin-½ moments at 2 K reach M/M_sat = tanh(μ_BB/k_BT).',
    rounds: [
      dial({
        prompt: r`Slide the field until the spins are **half** aligned at 2 K.`,
        label: 'B (T)', range: [0, 10], step: 0.0001, start: 8,
        value: spinPolar, target: 0.5, tol: 0.005,
        readout: (b) => `M/M_sat = ${spinPolar(b).toFixed(4)}`,
        reveal: (b) => `You chose ${b.toFixed(4)} T. artanh(0.5) k_BT/μ_B ≈ 1.636 T.`,
        why: 'B = (k_BT/μ_B) artanh(M/M_sat).',
      }),
      sort('Is each free ion diamagnetic or paramagnetic?', ['Paramagnetic', 'Diamagnetic'], [
        ['Gd³⁺ (4f⁷)', 0],
        ['Fe³⁺ (3d⁵)', 0],
        ['Mn²⁺ (3d⁵)', 0],
        ['Cu²⁺ (3d⁹)', 0],
        ['Zn²⁺ (3d¹⁰)', 1],
        ['Cu⁺ (3d¹⁰)', 1],
        ['Na⁺ (2p⁶)', 1],
      ], 'Unpaired electrons give a permanent moment; filled shells leave only diamagnetism.'),
    ],
  },
  {
    id: 'cmp-u6-6-2',
    title: 'Melt the Magnet',
    intro: 'In mean-field theory the magnetisation obeys m = tanh(m T_c/T).',
    rounds: [
      dial({
        prompt: r`Slide the temperature until the mean-field magnetisation is **m = 0.500**.`,
        label: 'T/T_c', range: [0.3, 1.2], step: 0.0001, start: 0.5,
        value: meanFieldM, target: 0.5, tol: 0.005,
        readout: (t) => `m = ${meanFieldM(t).toFixed(4)}`,
        reveal: (t) => `You chose T/T_c = ${t.toFixed(4)}. 0.5/artanh(0.5) ≈ 0.910.`,
        why: 'Setting m = 0.5 gives T/T_c = m/artanh m.',
      }),
      match('Match each lattice with its mean-field k_BT_c/J for the Ising model.', [
        ['Honeycomb', '3'],
        ['Square', '4'],
        ['Simple cubic', '6'],
        ['Body-centred cubic', '8'],
        ['Face-centred cubic', '12'],
      ], 'Mean field gives k_BT_c = zJ, with z nearest neighbours.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'cmp-u7-7-1',
    title: 'Quench Lead',
    intro: 'Lead superconducts below 7.19 K, up to B_c(T) = 80.3[1 − (T/7.19 K)²] mT.',
    rounds: [
      dial({
        prompt: r`Slide the temperature until lead’s critical field is **40.0 mT**.`,
        label: 'T (K)', range: [0, 7.19], step: 0.0001, start: 1,
        value: leadBc, target: 40, tol: 0.1,
        readout: (t) => `B_c = ${leadBc(t).toFixed(3)} mT`,
        reveal: (t) => `You chose ${t.toFixed(4)} K. 7.19√(1 − 40/80.3) ≈ 5.094 K.`,
        why: 'T = T_c√(1 − B/B_c(0)).',
      }),
      sort('Is each superconductor type I or type II?', ['Type I', 'Type II'], [
        ['Lead', 0],
        ['Mercury', 0],
        ['Aluminium', 0],
        ['Niobium', 1],
        ['Niobium–titanium', 1],
        ['YBa₂Cu₃O₇', 1],
      ], 'Type II materials let field in as vortices and survive far higher fields.'),
    ],
  },
  {
    id: 'cmp-u7-7-2',
    title: 'Clock a Josephson Junction',
    intro: 'A voltage V across a Josephson junction makes its current oscillate at f = 2eV/h.',
    rounds: [
      dial({
        prompt: r`Slide the voltage until the junction oscillates at **10.00 GHz**.`,
        label: 'V (μV)', range: [0, 100], step: 0.001, start: 80,
        value: josephsonGHz, target: 10, tol: 0.01,
        readout: (v) => `f = ${josephsonGHz(v).toFixed(4)} GHz`,
        reveal: (v) => `You chose ${v.toFixed(3)} μV. h × 10 GHz/2e ≈ 20.68 μV.`,
        why: 'Invert f = 2eV/h: V = hf/2e.',
      }),
      order('Put these superconductors in order of their BCS gap estimate Δ = 1.764k_BT_c, smallest first.', ['Aluminium (T_c = 1.18 K)', 'Mercury (T_c = 4.15 K)', 'Lead (T_c = 7.19 K)', 'Niobium (T_c = 9.25 K)', 'MgB₂ (T_c = 39 K)'], 'Δ ∝ T_c: about 0.18, 0.63, 1.09, 1.41 and 5.9 meV.'),
    ],
  },
];
