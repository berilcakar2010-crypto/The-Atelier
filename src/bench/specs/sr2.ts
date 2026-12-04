import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;
const C = 2.998e8;
const gamma = (b: number) => 1 / Math.sqrt(1 - b * b);
export const ME = 0.511;

/** Observed wavelength (nm) of 650 nm light from a source approaching at β. */
export const dopplerNm = (b: number) => 650 * Math.sqrt((1 - b) / (1 + b));
/** Kinetic energy (MeV) of an electron at β. */
export const electronK = (b: number) => (gamma(b) - 1) * ME;
/** Rest energy (units of 10¹³ J) of m grams. */
export const restEnergy = (g: number) => (g * 1e-3 * C ** 2) / 1e13;
/** Invariant mass (MeV/c²) of two 100 MeV photons at opening angle θ (degrees). */
export const pairMass = (t: number) => Math.sqrt(2 * 100 * 100 * (1 - Math.cos((t * Math.PI) / 180)));
/** x′⁰ of x^μ = (10, 6, 0, 0) after a boost with speed β along x. */
export const boostT = (b: number) => gamma(b) * (10 - 6 * b);
/** A·A for A^μ = (a, 3, 4, 0), signature (+, −, −, −). */
export const normSq = (a: number) => a * a - 9 - 16;
/** E′_y (V/m) seen at speed β along x from a pure field E_y = 1000 V/m. */
export const eBoost = (b: number) => gamma(b) * 1000;

/** Special Relativity benches, units 3–4. */
export const SR_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'sr-u3-3-1',
    title: 'Turn Red into Cyan',
    intro: 'A source approaching at β is seen at λ√((1 − β)/(1 + β)).',
    rounds: [
      dial({
        prompt: r`A lamp emits 650 nm red light. Slide its approach speed until you see **500 nm**.`,
        label: 'β', range: [0, 0.9], step: 0.0001, start: 0.05,
        value: dopplerNm, target: 500, tol: 0.5,
        readout: (b) => `λ_obs = ${dopplerNm(b).toFixed(2)} nm`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. With ρ = (500/650)², β = (1 − ρ)/(1 + ρ) ≈ 0.2565.`,
        why: 'Solve √((1 − β)/(1 + β)) = 500/650.',
      }),
      sort('Does each set of four numbers transform as a four-vector?', ['Four-vector', 'Not a four-vector'], [
        ['(ct, x, y, z)', 0],
        ['(E/c, p_x, p_y, p_z)', 0],
        ['(ω/c, k_x, k_y, k_z)', 0],
        ['γ(c, v_x, v_y, v_z)', 0],
        ['(c, v_x, v_y, v_z)', 1],
        ['(m, v_x, v_y, v_z)', 1],
      ], 'Four-vectors transform like (ct, x); without the factor γ, velocity does not.'),
    ],
  },
  {
    id: 'sr-u3-3-2',
    title: 'Give an Electron 2 MeV',
    intro: 'Kinetic energy is K = (γ − 1)mc², with mc² = 0.511 MeV for the electron.',
    rounds: [
      dial({
        prompt: r`Slide the electron’s speed until its kinetic energy is **2.000 MeV**.`,
        label: 'β', range: [0.9, 0.999], step: 0.00001, start: 0.95,
        value: electronK, target: 2, tol: 0.005,
        readout: (b) => `K = ${electronK(b).toFixed(4)} MeV`,
        reveal: (b) => `You chose β = ${b.toFixed(5)}. γ = 1 + 2/0.511 ≈ 4.914 gives β ≈ 0.97908.`,
        why: 'Find γ from K, then β = √(1 − 1/γ²).',
      }),
      match('Match each particle with its rest energy.', [
        ['Electron', '0.511 MeV'],
        ['Muon', '105.66 MeV'],
        ['Charged pion', '139.57 MeV'],
        ['Proton', '938.27 MeV'],
        ['Photon', 'Zero'],
      ], 'These are the rest energies used throughout the course.'),
    ],
  },
  {
    id: 'sr-u3-3-3',
    title: 'Weigh 10¹⁴ Joules',
    intro: 'Rest energy is E = mc².',
    rounds: [
      dial({
        prompt: r`Slide the mass until its rest energy is **$1.000\times10^{14}$ J**.`,
        label: 'm (g)', range: [0.1, 5], step: 0.0001, start: 3,
        value: restEnergy, target: 10, tol: 0.01,
        readout: (g) => `E = ${restEnergy(g).toFixed(4)} × 10¹³ J`,
        reveal: (g) => `You chose m = ${g.toFixed(4)} g. m = 10¹⁴/c² ≈ 1.1126 g.`,
        why: 'Divide the energy by c²: m = E/c².',
      }),
      pick('Pick every change that raises the mass of a closed box.', [
        ['Heating its contents with energy sent in from outside', true],
        ['Compressing a spring inside it with an outside lever', true],
        ['Charging a battery inside it from an outside supply', true],
        ['Letting light escape from it', false],
        ['Letting the heat of a chemical reaction inside it escape', false],
        ['Leaving it untouched while it sits still', false],
      ], 'Mass changes by ΔE/c²: energy in raises it, energy out lowers it.'),
    ],
  },
  {
    id: 'sr-u3-3-4',
    title: 'Rebuild a Neutral Pion',
    intro: 'Two photons of energies E₁, E₂ at angle θ have M²c⁴ = 2E₁E₂(1 − cos θ).',
    rounds: [
      dial({
        prompt: r`Two 100 MeV photons leave a vertex. Slide their opening angle until their invariant mass is the π⁰ mass, **134.98 MeV/c²**.`,
        label: 'θ (°)', range: [10, 180], step: 0.01, start: 150,
        value: pairMass, target: 134.98, tol: 0.1,
        readout: (t) => `M = ${pairMass(t).toFixed(3)} MeV/c²`,
        reveal: (t) => `You chose θ = ${t.toFixed(2)}°. cos θ = 1 − 134.98²/20000 gives θ ≈ 84.89°.`,
        why: 'Solve 2E²(1 − cos θ) = M² for θ.',
      }),
      pick('Pick every quantity conserved in every relativistic collision.', [
        ['Total energy', true],
        ['Total momentum', true],
        ['Electric charge', true],
        ['The invariant mass of the whole system', true],
        ['Total kinetic energy', false],
        ['The sum of the rest masses', false],
      ], 'Four-momentum is conserved, so its invariant is too; kinetic energy and rest masses can convert.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sr-u4-4-1',
    title: 'Boost an Event',
    intro: 'A boost along x acts as x′⁰ = γ(x⁰ − βx¹).',
    rounds: [
      dial({
        prompt: r`The event $x^\mu=(10,6,0,0)$ is boosted along $x$. Slide $\beta$ until $x'^0=$ **9.000**.`,
        label: 'β', range: [0, 0.6], step: 0.0001, start: 0.5,
        value: boostT, target: 9, tol: 0.01,
        readout: (b) => `x′⁰ = ${boostT(b).toFixed(4)}`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. Squaring γ(10 − 6β) = 9 gives 117β² − 120β + 19 = 0, so β ≈ 0.1957.`,
        why: 'Solve γ(10 − 6β) = 9 on 0 ≤ β ≤ 0.6.',
      }),
      match('Match each expression with what it is.', [
        ['A_μB^μ', 'A Lorentz scalar'],
        ['T^μ_ν A^ν', 'A four-vector with an upper index'],
        ['F^{μν}', 'An antisymmetric rank-2 tensor'],
        ['δ^μ_μ', 'The number 4'],
        ['∂_μφ', 'A four-vector with a lower index'],
      ], 'Count the free indices and where they sit.'),
    ],
  },
  {
    id: 'sr-u4-4-2',
    title: 'Set the Norm',
    intro: 'With η = diag(1, −1, −1, −1), A·A = (A⁰)² − (A¹)² − (A²)² − (A³)².',
    rounds: [
      dial({
        prompt: r`For $A^\mu=(a,3,4,0)$, slide $a$ until $A_\mu A^\mu=$ **11**.`,
        label: 'a', range: [3, 9], step: 0.0005, start: 4,
        value: normSq, target: 11, tol: 0.02,
        readout: (a) => `A·A = ${normSq(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(4)}. a² = 11 + 25 = 36 gives a = 6.`,
        why: 'Solve a² − 25 = 11.',
      }),
      sort('Classify each four-vector A^μ by the sign of A_μA^μ.', ['Timelike', 'Null', 'Spacelike'], [
        ['(6, 3, 4, 0)', 0],
        ['(2, 1, 1, 1)', 0],
        ['(5, 3, 4, 0)', 1],
        ['(1, 0, 0, 1)', 1],
        ['(4, 3, 4, 0)', 2],
        ['(0, 1, 0, 0)', 2],
      ], 'Compute (A⁰)² − |A|²: positive, zero or negative.'),
    ],
  },
  {
    id: 'sr-u4-4-3',
    title: 'Grow the Field to 1500 V/m',
    intro: 'Boosting across a field gives E′_⊥ = γ(E + v × B)_⊥.',
    rounds: [
      dial({
        prompt: r`Frame S has only $E_y=1000$ V/m. Slide the speed of a frame moving along $x$ until it measures $E'_y=$ **1500 V/m**.`,
        label: 'β', range: [0, 0.95], step: 0.0001, start: 0.3,
        value: eBoost, target: 1500, tol: 1,
        readout: (b) => `E′_y = ${eBoost(b).toFixed(2)} V/m`,
        reveal: (b) => `You chose β = ${b.toFixed(4)}. γ = 1.5 gives β = √5/3 ≈ 0.7454.`,
        why: 'E′_y = γE_y, so γ = 1.5.',
      }),
      pick('Pick every quantity all inertial observers agree on.', [
        ['E² − c²B²', true],
        ['E·B', true],
        ['The electric charge of a particle', true],
        ['Whether a wave has E = cB', true],
        ['The electric field vector E', false],
        ['The magnetic field vector B', false],
      ], 'The field invariants and charge are frame-independent; E and B separately mix under boosts.'),
    ],
  },
];
