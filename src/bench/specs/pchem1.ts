import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

const R = 8.314;

/** Work done, in J, by one mole of ideal gas expanding reversibly and isothermally at 298 K from 10.0 L to v2. */
export const revWork = (v2: number) => R * 298 * Math.log(v2 / 10);
/** Entropy change, in J/K, of one mole with Cp = 75.3 J K⁻¹ mol⁻¹ warmed from 298 K to t. */
export const entropyHeat = (t: number) => 75.3 * Math.log(t / 298);
/** ln K at 298 K from a standard reaction Gibbs energy in kJ/mol. */
export const lnKfromDg = (dg: number) => (-dg * 1000) / (R * 298);
/** Vapour pressure, in bar, at temperature t, from 1.000 bar at 373.15 K with ΔH_vap = 40.7 kJ/mol. */
export const vapPressure = (t: number) => Math.exp(-(40700 / R) * (1 / t - 1 / 373.15));
/** Half-life, in s, of a first-order reaction whose rate constant is k × 10⁻³ s⁻¹. */
export const halfLife = (kMilli: number) => Math.LN2 / (kMilli * 1e-3);
/** Activation energy, in kJ/mol, implied by a rate constant rising by this factor between 298 K and 308 K. */
export const activationE = (factor: number) => (R * Math.log(factor)) / (1 / 298 - 1 / 308) / 1000;

export const PCHEM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'pchem-u1-1-1',
    title: 'What a Reversible Expansion Is Worth',
    intro: 'The same state change gives different amounts of work depending on the path, and the reversible path is the bound.',
    rounds: [
      dial({
        prompt: r`One mole of ideal gas expands reversibly and isothermally at 298 K from 10.0 L, doing $w = nRT\ln(V_2/V_1)$ of work. Slide the final volume until the work reaches **1717 J**.`,
        label: 'final volume (L)', range: [11, 40], step: 0.01, start: 35,
        value: revWork, target: 1717.3220464, tol: 6,
        readout: (x) => `${revWork(x).toFixed(0)} J of work done by the gas`,
        reveal: (x) => `You chose ${x.toFixed(2)} L. The answer is 20.00 L, a doubling.`,
        why: 'Doubling the volume gives nRT ln 2 = 1717 J. The same expansion against a constant 1.00 bar yields only 1000 J, because the external pressure no longer tracks the internal one. Reversible work is the maximum available from a state change, and it is logarithmic in the volume ratio — tripling the volume gives only 1.58 times the work of doubling it.',
      }),
      sort('Sort these quantities by whether they depend on the path taken between two states.', ['Path-dependent', 'State function'], [
        ['The work done by an expanding gas', 0],
        ['The heat absorbed during an expansion', 0],
        ['The heat capacity measured along a particular process', 0],
        ['The change in internal energy', 1],
        ['The change in enthalpy', 1],
        ['The change in entropy', 1],
      ], 'Work and heat are ways energy crosses a boundary, so they depend on how the crossing happens. U, H and S are properties of the state, so their changes are fixed by the endpoints alone. The first law is precisely the claim that the path-dependent q and w add to a path-independent ΔU.'),
    ],
  },
  {
    id: 'pchem-u1-1-2',
    title: 'Entropy Is Logarithmic in Temperature',
    intro: 'Heating raises entropy, but by less and less as the temperature climbs.',
    rounds: [
      dial({
        prompt: r`One mole with $C_p = 75.3$ J K⁻¹ mol⁻¹ is warmed from 298 K, giving $\Delta S = C_p\ln(T_2/T_1)$. Slide the final temperature until the entropy change reaches **16.91 J/K**.`,
        label: 'final temperature (K)', range: [300, 500], step: 0.1, start: 450,
        value: entropyHeat, target: 16.9037155, tol: 0.1,
        readout: (x) => `ΔS = ${entropyHeat(x).toFixed(3)} J/K`,
        reveal: (x) => `You chose ${x.toFixed(1)} K. The answer is 373.0 K, the boiling point of water.`,
        why: 'Cp ln(373/298) = 16.91 J/K. Because the dependence is logarithmic, the same 75 K rise from 373 K to 448 K is worth only 13.8 J/K: a given quantity of heat disorders a cold system more than a hot one, which is the content of dS = dq/T.',
      }),
      match('Match each process to the expression that gives its entropy change.', [
        ['Isothermal expansion of an ideal gas', 'nR ln(V₂/V₁)'],
        ['Heating at constant pressure with constant Cp', 'Cp ln(T₂/T₁)'],
        ['Melting at the melting point', 'ΔH_fus/T_fus'],
        ['An irreversible free expansion into a vacuum', 'The same as the reversible expansion between those states'],
        ['Any reversible adiabatic process', 'Zero'],
      ], 'Each expression is the integral of dq_rev/T along a route suited to that change. The free expansion is the important case: the system’s entropy change is identical to the reversible one, because entropy is a state function, and only the surroundings differ.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'pchem-u2-2-1',
    title: 'From Kilojoules to an Equilibrium Constant',
    intro: 'A standard Gibbs energy fixes an equilibrium constant exactly, and the conversion is a logarithm.',
    rounds: [
      dial({
        prompt: r`At 298 K, $\Delta_r G^\circ = -RT\ln K$. Slide the standard reaction Gibbs energy until $\ln K$ reaches **13.30**.`,
        label: 'Δ_rG° (kJ/mol)', range: [-60, 0], step: 0.01, start: -10,
        value: lnKfromDg, target: 13.303, tol: 0.03,
        readout: (x) => `ln K = ${lnKfromDg(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} kJ/mol. The answer is −32.96 kJ/mol.`,
        why: 'ln K = 32960/(8.314 × 298) = 13.30, so K ≈ 6 × 10⁵. The scale to remember is that 5.7 kJ/mol is one power of ten in K at 298 K: a difference smaller than a hydrogen bond moves an equilibrium constant by an order of magnitude.',
      }),
      order('Put these steps in order, from thermodynamic tables to a predicted composition.', [
        'Look up the standard Gibbs energy of formation of every species in the balanced equation',
        'Combine them as products minus reactants to get Δ_rG° at 298 K',
        'Convert to an equilibrium constant with Δ_rG° = −RT ln K',
        'Correct K to the working temperature with the van ’t Hoff equation',
        'Solve the mass-balance equations at that K for the equilibrium composition',
      ], 'The chain runs from tabulated formation data to a composition without any kinetic information entering. Each step is exact given the one before; the only approximation is treating ΔH° as constant in the van ’t Hoff step, and writing K in concentrations rather than activities.'),
    ],
  },
  {
    id: 'pchem-u2-2-2',
    title: 'Why Water Boils on a Mountain',
    intro: 'Vapour pressure depends exponentially on the reciprocal of temperature, which is why altitude changes a boiling point.',
    rounds: [
      dial({
        prompt: r`Water has $\Delta H_{\text{vap}} = 40.7$ kJ/mol and a vapour pressure of 1.000 bar at 373.15 K. Slide the temperature until the vapour pressure falls to **0.476 bar**.`,
        label: 'temperature (K)', range: [330, 373], step: 0.01, start: 340,
        value: vapPressure, target: 0.4756986, tol: 0.004,
        readout: (x) => `${vapPressure(x).toFixed(4)} bar`,
        reveal: (x) => `You chose ${x.toFixed(2)} K. The answer is 353.15 K, which is 80 °C.`,
        why: 'The Clausius–Clapeyron equation gives ln(p₂/p₁) = −(ΔH/R)(1/T₂ − 1/T₁) = −0.743, so p = 0.476 bar. Read the other way: where the ambient pressure is 0.476 bar, about 6 km above sea level, water boils at 80 °C, and food that needs 100 °C cannot be cooked by boiling at all.',
      }),
      sort('Sort these properties by whether they depend on the identity of the solute or only on how many particles it supplies.', ['Depends on identity', 'Colligative'], [
        ['The colour of the solution', 0],
        ['The enthalpy of dissolution', 0],
        ['Whether the solution conducts electricity', 0],
        ['The freezing-point depression', 1],
        ['The osmotic pressure', 1],
        ['The boiling-point elevation', 1],
      ], 'Colligative properties come from the solute lowering the solvent’s chemical potential, which to first order depends only on the solute’s number density. An electrolyte is not an exception: it simply supplies more particles per formula unit, which the van ’t Hoff factor counts.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'pchem-u3-3-1',
    title: 'A Half-Life That Does Not Care How Much You Have',
    intro: 'For a first-order reaction the half-life is fixed by the rate constant alone.',
    rounds: [
      dial({
        prompt: r`A first-order reaction has $t_{1/2} = \ln 2/k$. Slide the rate constant until the half-life reaches **277 s**.`,
        label: 'rate constant (10⁻³ s⁻¹)', range: [0.5, 10], step: 0.01, start: 8,
        value: halfLife, target: 277.26, tol: 3,
        readout: (x) => `half-life ${halfLife(x).toFixed(1)} s`,
        reveal: (x) => `You chose ${x.toFixed(2)} × 10⁻³ s⁻¹. The answer is 2.50 × 10⁻³ s⁻¹.`,
        why: 'ln 2/(2.50 × 10⁻³) = 277 s, and that figure holds whether you start from 1 M or 1 µM. The same reaction reaches 90 % conversion at ln 10/k = 921 s, which is 3.32 half-lives rather than the nine a linear intuition suggests.',
      }),
      match('Match each diagnostic to the order it establishes.', [
        ['The half-life is unchanged when the starting concentration is halved', 'First order'],
        ['The half-life doubles when the starting concentration is halved', 'Second order'],
        ['The half-life halves when the starting concentration is halved', 'Zero order'],
        ['A plot of 1/[A] against time is straight', 'Second order, again'],
        ['The rate is unchanged over a tenfold concentration range', 'Zero order, with something saturated'],
      ], 'Timing one half-life at two starting concentrations settles the order without any graph or any value of k. The integrated plots are the same information in another form, and the saturation case is the one that signals a bottleneck elsewhere in the system.'),
    ],
  },
  {
    id: 'pchem-u3-3-2',
    title: 'Where the Ten-Degree Rule Comes From',
    intro: 'Rates roughly double for a 10 K rise only for barriers of a particular size.',
    rounds: [
      dial({
        prompt: r`A rate constant rises by some factor between 298 K and 308 K. Slide that factor until the implied activation energy reaches **52.9 kJ/mol**.`,
        label: 'factor by which k rises over 10 K', range: [1.1, 10], step: 0.001, start: 6,
        value: activationE, target: 52.89, tol: 0.2,
        readout: (x) => `Eₐ = ${activationE(x).toFixed(1)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 2.000 — the familiar doubling.`,
        why: 'Ea = R ln 2/(1/298 − 1/308) = 52.9 kJ/mol. So the rule of thumb is a statement about barriers near 50 kJ/mol; a 100 kJ/mol barrier rises by a factor of 3.8 over the same 10 K, and a 25 kJ/mol barrier by only 1.4. The rule is a useful anchor and a poor law.',
      }),
      order('Put these steps of the Lindemann mechanism in order.', [
        'Two molecules of A collide and one is left vibrationally excited',
        'The excited molecule either collides again and is deactivated, or goes on to react',
        'Set the net rate of change of the excited species to zero, the steady-state assumption',
        'Solve for its concentration and substitute into the rate of product formation',
        'Take the high- and low-pressure limits, which give first- and second-order kinetics',
      ], 'The mechanism is the standard demonstration that one mechanism can give two apparent orders. At high pressure deactivation dominates the denominator and the rate is first order in A; at low pressure reaction dominates and the rate is second order. The change of order with pressure is the observable signature.'),
    ],
  },
];
