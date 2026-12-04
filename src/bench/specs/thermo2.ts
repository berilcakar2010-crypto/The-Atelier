import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = 8.314;
const LV = 40700;

/** ΔG (J/mol) of melting ice at T, with ΔH = 6010 J/mol and ΔS = 22.0 J/(mol K). */
export const iceG = (T: number) => 6010 - T * 22.0;
/** Internal pressure a/V_m² (Pa) of carbon dioxide, a = 0.364 Pa m⁶/mol². */
export const internalP = (Vm: number) => 0.364 / (Vm * Vm);
/** Equilibrium constant at 298.15 K for ΔG° in kJ/mol. */
export const eqK = (dG: number) => Math.exp((-dG * 1000) / (R * 298.15));
/** Carnot work (J) per cycle for 1 mol between 600 K and 300 K at isothermal volume ratio ρ. */
export const carnotW = (rho: number) => 0.5 * R * 600 * Math.log(rho);
/** Carnot heat-pump COP delivering heat at 293 K from outside air at T_c. */
export const copHP = (Tc: number) => 293 / (293 - Tc);
/** Ideal Otto efficiency at compression ratio r with γ = 1.4. */
export const otto = (ratio: number) => 1 - ratio ** -0.4;
/** Vapour fraction of water at 100 °C with specific volume v (m³/kg). */
export const quality = (v: number) => (v - 0.001) / 1.672;
/** Boiling point (°C) of water at pressure P (kPa) by the Clausius–Clapeyron equation. */
export const boilT = (P: number) => 1 / (1 / 373.15 - (R * Math.log(P / 101.325)) / LV) - 273.15;

/** Thermodynamics benches, units 3–5. */
export const THERMO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'thermo-u3-3-1',
    title: 'Where Ice Gives Way',
    intro: 'A phase change is spontaneous where ΔG = ΔH − TΔS is negative.',
    rounds: [
      dial({
        prompt: r`Melting ice has $\Delta H=6010$ J/mol and $\Delta S=22.0$ J/(mol K). Slide $T$ until $\Delta G=0$.`,
        label: 'T (K)', range: [250, 300], step: 0.01, start: 260,
        value: iceG, target: 0, tol: 1,
        readout: (T) => `ΔG = ${iceG(T).toFixed(2)} J/mol`,
        reveal: (T) => `You chose T = ${T.toFixed(2)} K. T = ΔH/ΔS ≈ 273.18 K.`,
        why: 'At the melting point the two phases have equal Gibbs energy.',
      }),
      sort('When is each process spontaneous at constant pressure?', ['At all temperatures', 'Only at high temperature', 'Only at low temperature', 'Never'], [
        ['ΔH = −50 kJ, ΔS = +0.1 kJ/K', 0],
        ['ΔH = +40 kJ, ΔS = +0.12 kJ/K', 1],
        ['Ice melting', 1],
        ['ΔH = −90 kJ, ΔS = −0.2 kJ/K', 2],
        ['Water freezing', 2],
        ['ΔH = +30 kJ, ΔS = −0.05 kJ/K', 3],
      ], 'The sign of ΔH − TΔS decides; T matters only when ΔH and ΔS share a sign.'),
    ],
  },
  {
    id: 'thermo-u3-3-2',
    title: 'Squeeze the Gas',
    intro: 'For a van der Waals gas the internal pressure is a/V_m².',
    rounds: [
      dial({
        prompt: r`Carbon dioxide has $a=0.364$ Pa m⁶/mol². Slide the molar volume until the internal pressure $(\partial U/\partial V)_T$ is **1000 Pa**.`,
        label: 'V_m (m³/mol)', range: [0.005, 0.05], step: 0.000001, start: 0.0224,
        value: internalP, target: 1000, tol: 2,
        readout: (V) => `a/V_m² = ${internalP(V).toFixed(1)} Pa`,
        reveal: (V) => `You chose V_m = ${V.toFixed(6)} m³/mol. V_m = √(a/1000) ≈ 0.019079 m³/mol.`,
        why: 'The energy equation gives T(∂P/∂T)_V − P = a/V_m².',
      }),
      match('Match each derivative with its Maxwell partner.', [
        ['(∂S/∂V)_T', '(∂P/∂T)_V'],
        ['(∂S/∂P)_T', '−(∂V/∂T)_P'],
        ['(∂T/∂V)_S', '−(∂P/∂S)_V'],
        ['(∂T/∂P)_S', '(∂V/∂S)_P'],
      ], 'Mixed second derivatives of F, G, U and H.'),
    ],
  },
  {
    id: 'thermo-u3-3-3',
    title: 'Set the Equilibrium',
    intro: 'ΔG° = −RT ln K fixes how far a reaction goes.',
    rounds: [
      dial({
        prompt: r`At 298.15 K, slide the standard Gibbs energy until the equilibrium constant is **K = 1000**.`,
        label: 'ΔG° (kJ/mol)', range: [-30, 10], step: 0.001, start: -10,
        value: eqK, target: 1000, tol: 10,
        readout: (g) => `K = ${eqK(g).toFixed(1)}`,
        reveal: (g) => `You chose ΔG° = ${g.toFixed(3)} kJ/mol. ΔG° = −RT ln 1000 ≈ −17.123 kJ/mol.`,
        why: 'Solve −RT ln K = ΔG° for the given K.',
      }),
      pick('A substance can move between regions A and B at the same temperature. Pick every case where it moves from A to B.', [
        ['μ_A = −230 kJ/mol and μ_B = −235 kJ/mol', true],
        ['μ_A = 10 J/mol and μ_B = 2 J/mol', true],
        ['Ideal solutions at equal pressure, with its mole fraction lower in B', true],
        ['μ_A = −240 kJ/mol and μ_B = −235 kJ/mol', false],
        ['μ_A = μ_B', false],
        ['Ideal gas at a higher pressure in B', false],
      ], 'Particles flow from high chemical potential to low.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'thermo-u4-4-1',
    title: 'Run the Carnot Cycle',
    intro: 'A Carnot engine’s work is e_C times the heat on the hot isotherm.',
    rounds: [
      dial({
        prompt: r`One mole runs between 600 K and 300 K. Slide the isothermal volume ratio $V_b/V_a$ until the work per cycle is **2000 J**.`,
        label: 'V_b/V_a', range: [1, 4], step: 0.0001, start: 1.5,
        value: carnotW, target: 2000, tol: 5,
        readout: (x) => `W = ${carnotW(x).toFixed(1)} J`,
        reveal: (x) => `You chose ${x.toFixed(4)}. ln ρ = 2000/(0.5 × R × 600), so ρ ≈ 2.2297.`,
        why: 'W = e_C Q_h = (1 − T_c/T_h) nRT_h ln(V_b/V_a).',
      }),
      order('Put the Carnot engine’s strokes in order, starting from the hot isotherm.', [
        'Isothermal expansion at T_h',
        'Adiabatic expansion to T_c',
        'Isothermal compression at T_c',
        'Adiabatic compression to T_h',
      ], 'Heat enters at T_h, leaves at T_c, and the adiabats link the isotherms.'),
    ],
  },
  {
    id: 'thermo-u4-4-2',
    title: 'How Cold Outside?',
    intro: 'A Carnot heat pump has COP T_h/(T_h − T_c).',
    rounds: [
      dial({
        prompt: r`A heat pump keeps a house at 293 K. Slide the outside temperature until the best possible COP is **5**.`,
        label: 'T_c (K)', range: [200, 290], step: 0.1, start: 270,
        value: copHP, target: 5, tol: 0.05,
        readout: (T) => `COP = ${copHP(T).toFixed(3)}`,
        reveal: (T) => `You chose T_c = ${T.toFixed(1)} K. T_c = 293 − 293/5 = 234.4 K.`,
        why: 'Solve T_h/(T_h − T_c) = 5 for the outside temperature.',
      }),
      sort('What does each device do?', ['Refrigerator', 'Heat pump', 'Engine'], [
        ['A freezer', 0],
        ['An air conditioner cooling a room', 0],
        ['Ground-source heating of a house', 1],
        ['A heat-pump water heater', 1],
        ['A steam turbine in a power plant', 2],
        ['A petrol car engine', 2],
      ], 'Refrigerators and heat pumps use work to move heat; engines make work from heat.'),
    ],
  },
  {
    id: 'thermo-u4-4-3',
    title: 'Choose the Compression Ratio',
    intro: 'The ideal Otto efficiency is 1 − r^(1−γ).',
    rounds: [
      dial({
        prompt: r`With air ($\gamma=1.4$), slide the compression ratio until the ideal Otto efficiency is **0.55**.`,
        label: 'r', range: [1, 20], step: 0.01, start: 4,
        value: otto, target: 0.55, tol: 0.005,
        readout: (x) => `e = ${otto(x).toFixed(4)}`,
        reveal: (x) => `You chose r = ${x.toFixed(2)}. r = 0.45^(−2.5) ≈ 7.36.`,
        why: 'Solve 1 − r^(−0.4) = 0.55 for the compression ratio.',
      }),
      match('Match each ideal cycle with the machine it describes.', [
        ['Otto', 'Petrol engine'],
        ['Diesel', 'Compression-ignition engine'],
        ['Brayton', 'Gas turbine'],
        ['Rankine', 'Steam power plant'],
        ['Stirling', 'Regenerative external-combustion engine'],
      ], 'Each cycle idealises one family of engines.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'thermo-u5-5-1',
    title: 'Three Quarters Steam',
    intro: 'In the two-phase region the lever rule gives the vapour fraction.',
    rounds: [
      dial({
        prompt: r`Water at 100 °C has $v_f=0.001$ and $v_g=1.673$ m³/kg. Slide the specific volume until the mixture is **75 %** vapour.`,
        label: 'v (m³/kg)', range: [0.001, 1.673], step: 0.001, start: 0.5,
        value: quality, target: 0.75, tol: 0.005,
        readout: (v) => `x = ${quality(v).toFixed(4)}`,
        reveal: (v) => `You chose v = ${v.toFixed(3)} m³/kg. v = v_f + 0.75(v_g − v_f) = 1.255 m³/kg.`,
        why: 'Solve x = (v − v_f)/(v_g − v_f) for v.',
      }),
      sort('Where on a one-substance phase diagram does each state sit?', ['Region (F = 2)', 'Line (F = 1)', 'Point (F = 0)'], [
        ['Liquid water alone', 0],
        ['Steam alone', 0],
        ['Boiling water', 1],
        ['Ice melting in water', 1],
        ['Solid CO₂ in equilibrium with its vapour', 1],
        ['Ice, water and vapour together', 2],
      ], 'Gibbs phase rule: F = 1 − P + 2.'),
    ],
  },
  {
    id: 'thermo-u5-5-2',
    title: 'Pressure-Cooker Boil',
    intro: 'The Clausius–Clapeyron equation ties boiling point to pressure.',
    rounds: [
      dial({
        prompt: r`With $L=40.7$ kJ/mol and boiling at 100 °C under 101.325 kPa, slide the pressure until water boils at **120 °C**.`,
        label: 'P (kPa)', range: [20, 300], step: 0.01, start: 100,
        value: boilT, target: 120, tol: 0.1,
        readout: (P) => `T_b = ${boilT(P).toFixed(3)} °C`,
        reveal: (P) => `You chose P = ${P.toFixed(2)} kPa. Inverting the equation gives about 197.5 kPa.`,
        why: 'ln(P/P₀) = −(L/R)(1/T − 1/T₀) solved for P at T = 393.15 K.',
      }),
      order('Put these places in order of the boiling point of water, lowest first.', [
        'Summit of a very high mountain (about 34 kPa)',
        'High plateau (about 70 kPa)',
        'Sea level (101 kPa)',
        'Pressure cooker (about 200 kPa)',
        'Industrial boiler (1 MPa)',
      ], 'Higher pressure means a higher boiling point.'),
    ],
  },
];
