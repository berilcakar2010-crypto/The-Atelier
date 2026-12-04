import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = 8.314;

/** Temperature (K) read by a gas thermometer at pressure ratio P/P_tp. */
export const gasT = (ratio: number) => 273.16 * ratio;
/** Isothermal work (J) by 1 mol at 300 K expanding from 0.01 m³ to V. */
export const isoWork = (V: number) => R * 300 * Math.log(V / 0.01);
/** Carnot efficiency with the cold reservoir at 300 K and the hot one at T_h. */
export const carnotE = (Th: number) => 1 - 300 / Th;
/** Debye entropy (J/(mol K)) at T for C = 2 × 10⁻⁴ T³. */
export const debyeS = (T: number) => (2e-4 * T ** 3) / 3;
/** Entropy (J/K) gained by m kg of ice melting at 273.15 K. */
export const meltS = (m: number) => (m * 3.34e5) / 273.15;
/** Entropy (J/K) gained by 1 kg of water heated from 293.15 K to T. */
export const heatS = (T: number) => 4186 * Math.log(T / 293.15);
/** Entropy (J/K) generated when 1000 J flows from 500 K to T_c. */
export const sgen = (Tc: number) => 1000 * (1 / Tc - 1 / 500);

/** Thermodynamics benches, units 1–2. */
export const THERMO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'thermo-u1-1-1',
    title: 'Calibrate the Gas Thermometer',
    intro: 'A constant-volume gas thermometer reads T = 273.16 K × P/P_tp.',
    rounds: [
      dial({
        prompt: r`Slide the pressure ratio $P/P_\text{tp}$ until the thermometer reads the normal boiling point of water, **373.15 K**.`,
        label: 'P/P_tp', range: [0.5, 2], step: 0.0001, start: 1,
        value: gasT, target: 373.15, tol: 0.1,
        readout: (x) => `T = ${gasT(x).toFixed(2)} K`,
        reveal: (x) => `You chose P/P_tp = ${x.toFixed(4)}. 373.15/273.16 ≈ 1.3660.`,
        why: 'Solve T = 273.16 K × P/P_tp for the ratio.',
      }),
      match('Match each temperature with the same temperature on another scale.', [
        ['0 °C', '273.15 K'],
        ['100 °C', '212 °F'],
        ['−40 °C', '−40 °F'],
        ['−273.15 °C', '0 K'],
        ['37 °C', '98.6 °F'],
      ], 'T(K) = T(°C) + 273.15 and T(°F) = 1.8 T(°C) + 32.'),
    ],
  },
  {
    id: 'thermo-u1-1-2',
    title: 'Two Kilojoules of Work',
    intro: 'An ideal gas expanding isothermally does W = nRT ln(V₂/V₁).',
    rounds: [
      dial({
        prompt: r`One mole at 300 K starts in 0.01 m³. Slide the final volume until the isothermal expansion does **2000 J** of work.`,
        label: 'V₂ (m³)', range: [0.01, 0.05], step: 0.00001, start: 0.03,
        value: isoWork, target: 2000, tol: 5,
        readout: (V) => `W = ${isoWork(V).toFixed(1)} J`,
        reveal: (V) => `You chose V₂ = ${V.toFixed(5)} m³. V₂ = 0.01 e^(2000/RT) ≈ 0.02230 m³.`,
        why: 'Solve W = RT ln(V₂/V₁) for the final volume.',
      }),
      sort('For an ideal gas, which quantity is zero in each process?', ['Q = 0', 'W = 0', 'ΔU = 0'], [
        ['Gas compressed in an insulated cylinder', 0],
        ['Rapid expansion with no time for heat exchange', 0],
        ['Heating gas in a rigid sealed tank', 1],
        ['Cooling a rigid sealed tank', 1],
        ['Slow expansion in contact with a reservoir', 2],
        ['Slow compression in a water bath at fixed temperature', 2],
      ], 'Adiabatic: Q = 0; isochoric: W = 0; isothermal ideal gas: ΔU = 0.'),
    ],
  },
  {
    id: 'thermo-u1-1-3',
    title: 'Hot Enough for Sixty Per Cent',
    intro: 'No engine beats the Carnot efficiency 1 − T_c/T_h.',
    rounds: [
      dial({
        prompt: r`The cold reservoir is at 300 K. Slide $T_h$ until the Carnot limit is **0.60**.`,
        label: 'T_h (K)', range: [300, 1500], step: 1, start: 500,
        value: carnotE, target: 0.6, tol: 0.005,
        readout: (T) => `e_C = ${carnotE(T).toFixed(4)}`,
        reveal: (T) => `You chose T_h = ${T.toFixed(0)} K. T_h = T_c/(1 − e) = 750 K.`,
        why: 'Solve 1 − T_c/T_h = 0.6 for the hot temperature.',
      }),
      pick('An inventor offers engines running between 500 K and 300 K. Pick every efficiency that is possible.', [
        ['0.25', true],
        ['0.35', true],
        ['0.39', true],
        ['0.45', false],
        ['0.60', false],
        ['1.00', false],
      ], 'The Carnot limit here is 1 − 300/500 = 0.4.'),
    ],
  },
  {
    id: 'thermo-u1-1-4',
    title: 'Entropy Near Zero',
    intro: 'Under the Debye law C = aT³ the entropy is S = aT³/3.',
    rounds: [
      dial({
        prompt: r`A solid has $C=2\times10^{-4}\,T^3$ J/(mol K). Slide the temperature until its entropy is **1 J/(mol K)**.`,
        label: 'T (K)', range: [1, 50], step: 0.01, start: 10,
        value: debyeS, target: 1, tol: 0.01,
        readout: (T) => `S = ${debyeS(T).toFixed(4)} J/(mol K)`,
        reveal: (T) => `You chose T = ${T.toFixed(2)} K. T = (3/a)^(1/3) ≈ 24.66 K.`,
        why: 'Solve aT³/3 = 1 for the temperature.',
      }),
      order('Put these from the coldest to the hottest.', [
        'Liquid helium boiling (4.2 K)',
        'Liquid nitrogen boiling (77 K)',
        'Dry ice subliming (195 K)',
        'Ice melting (273.15 K)',
        'Water boiling (373.15 K)',
      ], 'Read the kelvin values: lower numbers are colder.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'thermo-u2-2-1',
    title: 'Melt Five Hundred',
    intro: 'Heat entering at constant temperature gives ΔS = Q/T.',
    rounds: [
      dial({
        prompt: r`Ice melts at 273.15 K with $L_f=3.34\times10^5$ J/kg. Slide the mass until its entropy rises by **500 J/K**.`,
        label: 'm (kg)', range: [0, 1], step: 0.0001, start: 0.2,
        value: meltS, target: 500, tol: 0.5,
        readout: (m) => `ΔS = ${meltS(m).toFixed(2)} J/K`,
        reveal: (m) => `You chose m = ${m.toFixed(4)} kg. m = 500 × 273.15/3.34 × 10⁵ ≈ 0.4089 kg.`,
        why: 'Solve mL_f/T = 500 for the mass.',
      }),
      sort('How does the entropy of the system change?', ['Increases', 'Decreases', 'Unchanged'], [
        ['Ice melts', 0],
        ['Gas expands isothermally', 0],
        ['Steam condenses', 1],
        ['Gas is compressed isothermally', 1],
        ['Reversible adiabatic expansion', 2],
        ['The working gas over one full engine cycle', 2],
      ], 'dS = δQ_rev/T; S is a state function, so a full cycle returns it.'),
    ],
  },
  {
    id: 'thermo-u2-2-2',
    title: 'Warm the Water',
    intro: 'Heating gives ΔS = mc ln(T₂/T₁).',
    rounds: [
      dial({
        prompt: r`1 kg of water starts at 293.15 K. Slide the final temperature until its entropy has risen by **500 J/K**.`,
        label: 'T₂ (K)', range: [293.15, 400], step: 0.01, start: 360,
        value: heatS, target: 500, tol: 0.5,
        readout: (T) => `ΔS = ${heatS(T).toFixed(2)} J/K`,
        reveal: (T) => `You chose T₂ = ${T.toFixed(2)} K. T₂ = 293.15 e^(500/4186) ≈ 330.34 K.`,
        why: 'Solve mc ln(T₂/T₁) = 500 for the final temperature.',
      }),
      match('Match each reversible process with its entropy change.', [
        ['Heating at constant volume', 'nC_V ln(T₂/T₁)'],
        ['Heating at constant pressure', 'nC_P ln(T₂/T₁)'],
        ['Isothermal ideal-gas expansion', 'nR ln(V₂/V₁)'],
        ['Melting at T_m', 'L/T_m'],
        ['Reversible adiabatic process', '0'],
      ], 'Integrate δQ_rev/T along each path.'),
    ],
  },
  {
    id: 'thermo-u2-2-3',
    title: 'One Joule per Kelvin',
    intro: 'Heat crossing a temperature gap generates Q(1/T_c − 1/T_h).',
    rounds: [
      dial({
        prompt: r`1000 J flows out of a reservoir at 500 K. Slide the cold reservoir’s temperature until **1 J/K** of entropy is generated.`,
        label: 'T_c (K)', range: [200, 500], step: 0.1, start: 450,
        value: sgen, target: 1, tol: 0.01,
        readout: (T) => `S_gen = ${sgen(T).toFixed(4)} J/K`,
        reveal: (T) => `You chose T_c = ${T.toFixed(1)} K. 1/T_c = 1/500 + 0.001, so T_c ≈ 333.3 K.`,
        why: 'Solve Q(1/T_c − 1/T_h) = 1 for the cold temperature.',
      }),
      pick('Pick every process that generates entropy.', [
        ['Friction in a sliding piston', true],
        ['Free expansion into a vacuum', true],
        ['Heat flowing across a finite temperature difference', true],
        ['Two different gases mixing freely', true],
        ['Reversible isothermal expansion', false],
        ['Quasi-static frictionless adiabatic compression', false],
      ], 'Only idealised reversible processes generate no entropy.'),
    ],
  },
];
