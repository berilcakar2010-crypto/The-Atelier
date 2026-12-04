import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Thermodynamics Units 3–5: free energy, heat engines and phase equilibria.
 * Constants used throughout: R = 8.314 J/(mol·K), T(K) = T(°C) + 273.15,
 * water L_v = 40.7 kJ/mol at 373.15 K, ice L_f = 3.34 × 10⁵ J/kg,
 * densities 1000 kg/m³ (water) and 917 kg/m³ (ice).
 */
export const thermoB: NoteSpec[] = [
  {
    id: 'thermo-u3-3-1',
    title: 'Helmholtz and Gibbs Free Energy',
    core: r`Most processes happen at fixed temperature, in contact with surroundings. Two **free energies** fold the surroundings’ entropy into a property of the system alone:
$$F=U-TS\quad\text{(Helmholtz)},\qquad G=H-TS=U+PV-TS\quad\text{(Gibbs)}.$$

**Their differentials.** From $dU=T\,dS-P\,dV$:
$$dF=-S\,dT-P\,dV,\qquad dG=-S\,dT+V\,dP .$$

**Direction of change.** At fixed $T$ and $V$ a system moves to lower $F$; at fixed $T$ and $P$ it moves to lower $G$. Equilibrium is the minimum. This is the second law rewritten: $\Delta G=-T\,S_\text{gen}$ for the combined system.

**Maximum work.** At constant $T$ the most work a system can deliver is $-\Delta F$; at constant $T$ and $P$ the most non-expansion work is $-\Delta G$.

**Enthalpy against entropy.** $\Delta G=\Delta H-T\Delta S$. If $\Delta H$ and $\Delta S$ have the same sign, temperature decides: a reaction with $\Delta H=-100$ kJ and $\Delta S=-0.2$ kJ/K is spontaneous below $T=\Delta H/\Delta S=500$ K and not above.

**Ideal gas at constant T:** $\Delta G=nRT\ln(P_2/P_1)$, and $-\Delta F=nRT\ln(V_2/V_1)$ is the isothermal work.`,
    terms: [
      ['Helmholtz free energy', 'F = U − TS; minimised at fixed T and V.'],
      ['Gibbs free energy', 'G = H − TS; minimised at fixed T and P.'],
      ['Enthalpy', 'H = U + PV; the heat absorbed at constant pressure.'],
      ['Spontaneous process', 'One that proceeds without outside work at the given constraints.'],
      ['Maximum work', 'The most work obtainable at constant T, equal to −ΔF.'],
    ],
    math: [
      [r`dF=-S\,dT-P\,dV,\qquad dG=-S\,dT+V\,dP`, 'Differentials of the free energies.'],
      [r`\Delta G=\Delta H-T\Delta S`, 'Gibbs energy change at constant T.'],
    ],
    example: {
      title: 'Ice below its melting point',
      q: r`For melting ice $\Delta H=6010$ J/mol and $\Delta S=22.0$ J/(mol K). What is $\Delta G$ at 263.15 K?`,
      a: r`$\Delta G=6010-263.15\times22.0\approx+220.7$ J/mol. It is positive, so ice does not melt at −10 °C.`,
    },
    pitfall: ['“A negative ΔG means the reaction is fast.”', 'ΔG gives the direction, not the rate. Diamond turning into graphite has ΔG < 0 and is immeasurably slow.'],
    extension: ['Legendre transforms', 'F and G are Legendre transforms of U that swap S for T and V for P as natural variables, so that the controlled quantities become the variables.'],
    checks: [
      { p: 'A reaction has ΔH = −100 kJ and ΔS = −0.2 kJ/K. What is ΔG in kJ at 298 K? One decimal.', hint: r`$\Delta H-T\Delta S$.`, num: -40.4, tol: 0.1, why: '−100 + 298 × 0.2 = −40.4 kJ.' },
      { p: 'Above what temperature in kelvin does that reaction stop being spontaneous?', hint: r`$\Delta G=0$ at $T=\Delta H/\Delta S$.`, num: 500, tol: 0.5, why: '−100/−0.2 = 500 K.' },
    ],
    qs: [
      nq('application', 'Melting ice has ΔH = 6010 J/mol and ΔS = 22.0 J/(mol K). What is ΔG in J/mol at 263.15 K? One decimal.', 220.7, 0.1, r`$6010-263.15\times22.0\approx220.7$.`, 'Gibbs energy and temperature'),
      nq('application', 'One mole of ideal gas at 300 K is compressed isothermally to double its pressure. What is ΔG in joules? Nearest whole number.', 1729, 1, r`$RT\ln2\approx1729$ J.`, 'Gibbs energy of a gas'),
      nq('application', 'What is the most work in joules that 1 mol of ideal gas at 300 K can do expanding isothermally to ten times its volume? Nearest whole number.', 5743, 1, r`$-\Delta F=RT\ln10\approx5743$ J.`, 'Maximum work'),
      mc('concept', 'Why is G, rather than S, the useful criterion for a reaction in an open beaker?', [
        ['At fixed T and P, minimising G is equivalent to maximising the entropy of system plus surroundings', 'Correct.'],
        ['G is easier to spell', 'The reason is physical.'],
        ['Entropy does not apply to chemistry', 'It does, through G.'],
        ['G is always negative', 'It can have either sign.'],
      ], 'ΔG = −T S_gen at constant T and P.', 'Spontaneity'),
      mc('transfer', 'A process has ΔH > 0 and ΔS > 0. When is it spontaneous at constant pressure?', [
        ['Only above T = ΔH/ΔS', 'Correct.'],
        ['Only below T = ΔH/ΔS', 'That is the case where both are negative.'],
        ['At every temperature', 'At low T the enthalpy term wins.'],
        ['Never', 'Melting is an example that happens.'],
      ], 'The −TΔS term grows with temperature.', 'Enthalpy against entropy'),
      mc('interpretation', 'A battery reaction has ΔG = −200 kJ per mole. What is the most electrical work per mole it can deliver?', [
        ['200 kJ', 'Correct.'],
        ['More than 200 kJ if the battery is efficient', '−ΔG is the upper bound.'],
        ['Exactly ΔH', 'Some energy must go as heat when ΔS ≠ 0.'],
        ['Zero, since ΔG is negative', 'Negative ΔG means work is available.'],
      ], 'Maximum non-expansion work is −ΔG.', 'Maximum work'),
    ],
  },
  {
    id: 'thermo-u3-3-2',
    title: 'Maxwell Relations',
    core: r`Each thermodynamic potential is an exact differential, so its mixed second derivatives are equal. That gives four **Maxwell relations**:
$$\Big(\frac{\partial T}{\partial V}\Big)_S=-\Big(\frac{\partial P}{\partial S}\Big)_V,\quad \Big(\frac{\partial T}{\partial P}\Big)_S=\Big(\frac{\partial V}{\partial S}\Big)_P,$$
$$\Big(\frac{\partial S}{\partial V}\Big)_T=\Big(\frac{\partial P}{\partial T}\Big)_V,\quad \Big(\frac{\partial S}{\partial P}\Big)_T=-\Big(\frac{\partial V}{\partial T}\Big)_P .$$
The last two, from $F$ and $G$, are the workhorses: they turn entropy derivatives, which cannot be measured directly, into equation-of-state derivatives that can.

**Isothermal compression.** For an ideal gas $(\partial V/\partial T)_P=nR/P$, so $\Delta S=-nR\ln(P_2/P_1)$. For a liquid with expansion coefficient $\alpha$, $(\partial S/\partial P)_T=-\alpha V$, which is tiny: water barely changes entropy under pressure.

**Energy equation.** $(\partial U/\partial V)_T=T(\partial P/\partial T)_V-P$. For an ideal gas this is zero, so $U$ depends on $T$ only. For a van der Waals gas $(P+an^2/V^2)(V-nb)=nRT$ it gives the **internal pressure** $an^2/V^2$, the attraction between molecules.`,
    terms: [
      ['Maxwell relation', 'An equality of mixed partial derivatives of a thermodynamic potential.'],
      ['Exact differential', 'A differential of a state function, whose integral depends only on the end points.'],
      ['Expansion coefficient', 'α = (1/V)(∂V/∂T)_P, the fractional change of volume per kelvin.'],
      ['Internal pressure', '(∂U/∂V)_T, the change of internal energy with volume at fixed temperature.'],
      ['Van der Waals gas', 'A model gas with attraction a and excluded volume b.'],
    ],
    math: [
      [r`\Big(\frac{\partial S}{\partial V}\Big)_T=\Big(\frac{\partial P}{\partial T}\Big)_V`, 'From the Helmholtz energy.'],
      [r`\Big(\frac{\partial U}{\partial V}\Big)_T=T\Big(\frac{\partial P}{\partial T}\Big)_V-P`, 'The energy equation.'],
    ],
    example: {
      title: 'Compressing a gas isothermally',
      q: r`What is $\Delta S$ when 1 mol of ideal gas is compressed isothermally from 1 bar to 5 bar?`,
      a: r`$(\partial S/\partial P)_T=-(\partial V/\partial T)_P=-R/P$, so $\Delta S=-R\ln5\approx-13.38$ J/K.`,
    },
    pitfall: ['“Partial derivatives can be taken without saying what is held fixed.”', 'In thermodynamics (∂S/∂V)_T and (∂S/∂V)_P are different quantities; the subscript is part of the meaning.'],
    extension: ['The thermodynamic square', 'A mnemonic square with V, F, T, G, P, H, S, U around its edges reproduces all four Maxwell relations and the natural variables of each potential.'],
    checks: [
      { p: 'For 1 mol of ideal gas in 0.025 m³, what is (∂S/∂V)_T in J/(K m³)? Two decimals.', hint: r`$(\partial P/\partial T)_V=nR/V$.`, num: 332.56, tol: 0.01, why: '8.314/0.025 = 332.56.' },
      { p: 'For nitrogen a = 0.137 Pa m⁶/mol². What is the internal pressure a/V_m² in Pa at V_m = 0.0224 m³/mol? One decimal.', hint: r`$a/V_m^2$.`, num: 273.0, tol: 0.1, why: '0.137/0.0224² ≈ 273.0 Pa.' },
    ],
    qs: [
      nq('application', 'What is ΔS in J/K when 1 mol of ideal gas is compressed isothermally from 1 bar to 5 bar? Two decimals.', -13.38, 0.01, r`$-R\ln5\approx-13.38$.`, 'Maxwell relation for S(P)'),
      nq('application', 'Water has α = 2.1 × 10⁻⁴ K⁻¹ and V_m = 1.8 × 10⁻⁵ m³/mol. What is ΔS in J/(mol K) when its pressure rises by 10⁷ Pa at constant temperature? Four decimals.', -0.0378, 0.0001, r`$\Delta S=-\alpha V_m\Delta P=-0.0378$.`, 'Entropy of a liquid'),
      nq('application', 'For carbon dioxide a = 0.364 Pa m⁶/mol². What is the internal pressure in Pa at V_m = 0.0224 m³/mol? One decimal.', 725.4, 0.1, r`$0.364/0.0224^2\approx725.4$ Pa.`, 'Internal pressure'),
      mc('concept', 'Why do Maxwell relations hold?', [
        ['Mixed second partial derivatives of a state function are equal', 'Correct.'],
        ['They are measured experimentally', 'They follow from mathematics.'],
        ['They hold only for ideal gases', 'They hold for any substance.'],
        ['They follow from the zeroth law', 'They follow from potentials being exact differentials.'],
      ], 'Exactness of dU, dH, dF and dG.', 'Exact differentials'),
      mc('transfer', 'Water between 0 °C and 4 °C has α < 0. What happens to its temperature when compressed adiabatically and reversibly there?', [
        ['It falls slightly, since (∂T/∂P)_S = Tα V/C_P is negative', 'Correct.'],
        ['It rises, as for every substance', 'The sign follows α.'],
        ['It is unchanged, since water is incompressible', 'It is nearly, not exactly, incompressible.'],
        ['It boils', 'Pressure raises the boiling point.'],
      ], 'The Maxwell relation ties the adiabatic temperature change to α.', 'Using a Maxwell relation'),
      mc('interpretation', 'Measurements show (∂U/∂V)_T > 0 for a real gas. What does this tell you about its molecules?', [
        ['They attract one another, so pulling them apart stores energy', 'Correct.'],
        ['They repel at all distances', 'Repulsion would give the opposite sign.'],
        ['The gas is ideal', 'An ideal gas gives zero.'],
        ['The temperature is negative', 'Nothing points to that.'],
      ], 'Internal pressure measures molecular attraction.', 'Internal pressure'),
    ],
  },
  {
    id: 'thermo-u3-3-3',
    title: 'Chemical Potential',
    core: r`When particles can move between parts of a system, or react, the Gibbs energy also depends on the amounts $n_i$:
$$dG=-S\,dT+V\,dP+\sum_i\mu_i\,dn_i,\qquad \mu_i=\Big(\frac{\partial G}{\partial n_i}\Big)_{T,P,n_{j\ne i}} .$$
The **chemical potential** $\mu$ plays the role for particles that temperature plays for heat: particles flow from high $\mu$ to low $\mu$, and at equilibrium $\mu$ is equal wherever a species can go.

**Ideal gas.** $\mu=\mu^\circ+RT\ln(P/P^\circ)$. Raising the pressure tenfold at 298.15 K raises $\mu$ by $RT\ln10\approx5708$ J/mol.

**Ideal mixtures.** $\mu_i=\mu_i^\circ+RT\ln x_i$, which is lower than for the pure substance; this is why mixing is spontaneous.

**Phase equilibrium.** Two phases of one substance coexist where $\mu_\text{liquid}=\mu_\text{vapour}$.

**Reaction equilibrium.** A reaction stops where $\sum\nu_i\mu_i=0$, giving
$$\Delta G^\circ=-RT\ln K .$$
At 298.15 K a reaction with $\Delta G^\circ=-10$ kJ/mol has $K=e^{4.034}\approx56.5$.`,
    terms: [
      ['Chemical potential', 'μ = (∂G/∂n) at fixed T, P and other amounts; the Gibbs energy per added mole.'],
      ['Standard state', 'A reference state, such as 1 bar, at which μ = μ°.'],
      ['Equilibrium constant', 'K = exp(−ΔG°/RT), fixing the equilibrium composition.'],
      ['Mole fraction', 'The fraction x_i of the moles that are of species i.'],
      ['Diffusive equilibrium', 'Equality of chemical potential across a boundary particles can cross.'],
    ],
    math: [
      [r`\mu=\mu^\circ+RT\ln\frac{P}{P^\circ}`, 'Ideal-gas chemical potential.'],
      [r`\Delta G^\circ=-RT\ln K`, 'Standard Gibbs energy and the equilibrium constant.'],
    ],
    example: {
      title: 'An equilibrium constant',
      q: r`A reaction has $K=100$ at 298.15 K. What is $\Delta G^\circ$?`,
      a: r`$\Delta G^\circ=-RT\ln100=-8.314\times298.15\times4.605\approx-11.42$ kJ/mol.`,
    },
    pitfall: ['“Particles always move from high concentration to low concentration.”', 'They move from high chemical potential to low. Usually that is high to low concentration, but fields, phases and interactions can reverse it.'],
    extension: ['Batteries and membranes', 'For charged particles the electrochemical potential μ + zFφ is what equalises, which gives membrane potentials and cell voltages.'],
    checks: [
      { p: 'By how much in J/mol does an ideal gas’s μ rise when its pressure goes from 1 bar to 10 bar at 298.15 K? Nearest whole number.', hint: r`$RT\ln10$.`, num: 5708, tol: 1, why: '8.314 × 298.15 × ln 10 ≈ 5708 J/mol.' },
      { p: 'What is K at 298.15 K for ΔG° = −10 kJ/mol? One decimal.', hint: r`$K=e^{-\Delta G^\circ/RT}$.`, num: 56.5, tol: 0.1, why: 'exp(10000/(8.314 × 298.15)) ≈ 56.5.' },
    ],
    qs: [
      nq('application', 'In an ideal mixture at 300 K, what is μ − μ° in J/mol for a species with mole fraction 0.5? Nearest whole number.', -1729, 1, r`$RT\ln0.5\approx-1729$.`, 'Ideal mixtures'),
      nq('application', 'What is ΔG° in kJ/mol at 298.15 K for a reaction with K = 100? Two decimals.', -11.42, 0.01, r`$-RT\ln100\approx-11.42$ kJ/mol.`, 'Equilibrium constant'),
      nq('application', 'Two moles of ideal gas expand isothermally at 300 K from 2 bar to 1 bar. What is ΔG in joules? Nearest whole number.', -3458, 1, r`$2RT\ln(1/2)\approx-3458$ J.`, 'Gibbs energy and pressure'),
      mc('concept', 'Two phases of water are in equilibrium. Which quantity must be equal in them?', [
        ['The chemical potential (with T and P)', 'Correct.'],
        ['The density', 'Liquid and vapour differ greatly.'],
        ['The entropy per mole', 'They differ by L/T.'],
        ['The internal energy per mole', 'They differ by about the latent heat.'],
      ], 'Equal μ means no net transfer of molecules.', 'Phase equilibrium'),
      mc('transfer', 'Salt is dissolved in water on one side of a membrane that only water can cross. Which way does water flow?', [
        ['Into the salty side, where the water’s chemical potential is lower', 'Correct.'],
        ['Out of the salty side', 'That would raise the difference.'],
        ['Neither way', 'The μ difference drives osmosis.'],
        ['Towards the side with more salt and out again', 'There is a single direction until pressure balances.'],
      ], 'x_water < 1 lowers μ_water by RT ln x.', 'Osmosis'),
      mc('interpretation', 'A reaction has ΔG° > 0. Does that mean no products form?', [
        ['No: K = e^{−ΔG°/RT} is small but positive, so some products form at equilibrium', 'Correct.'],
        ['Yes, the reaction cannot go at all', 'Equilibrium includes some products.'],
        ['Yes, unless a catalyst is added', 'A catalyst does not change K.'],
        ['No, it goes to completion', 'K < 1 favours reactants.'],
      ], 'ΔG° sets K, not whether any reaction occurs.', 'Standard Gibbs energy'),
    ],
  },
  {
    id: 'thermo-u4-4-1',
    title: 'Carnot Cycle',
    core: r`The **Carnot cycle** is the reversible engine that reaches the second-law limit. For an ideal gas it has four strokes:
1. **Isothermal expansion** at $T_h$ from $V_a$ to $V_b$, absorbing $Q_h=nRT_h\ln(V_b/V_a)$.
2. **Adiabatic expansion** from $T_h$ to $T_c$, with $TV^{\gamma-1}$ constant.
3. **Isothermal compression** at $T_c$ from $V_c$ to $V_d$, rejecting $Q_c=nRT_c\ln(V_c/V_d)$.
4. **Adiabatic compression** back to $T_h$.

The two adiabats force $V_b/V_a=V_c/V_d$, so
$$\frac{Q_c}{Q_h}=\frac{T_c}{T_h},\qquad e_C=1-\frac{T_c}{T_h}.$$

**Example numbers.** One mole between 600 K and 300 K with $V_b/V_a=2$ absorbs $R\cdot600\ln2\approx3458$ J per cycle and does half of it, 1729 J, as work. A monatomic gas ($\gamma=5/3$) needs a volume ratio $(600/300)^{3/2}\approx2.83$ along each adiabat.

**On a T–S diagram** the Carnot cycle is a rectangle; its efficiency is the ratio of the rectangle’s area to the area under its top edge.

**Run backwards** it is an ideal refrigerator or heat pump.`,
    terms: [
      ['Carnot cycle', 'Two isotherms joined by two adiabats, run reversibly.'],
      ['Isotherm', 'A path at constant temperature.'],
      ['Adiabat', 'A path with no heat exchange; for an ideal gas TV^(γ−1) is constant.'],
      ['Adiabatic index', 'γ = C_P/C_V; 5/3 for a monatomic ideal gas, 1.4 for air.'],
      ['Reversible engine', 'An engine that can be run backwards as a refrigerator with the same heats and work.'],
    ],
    math: [
      [r`Q_h=nRT_h\ln\frac{V_b}{V_a},\qquad Q_c=nRT_c\ln\frac{V_c}{V_d}`, 'Heats on the two isotherms.'],
      [r`T_hV_b^{\gamma-1}=T_cV_c^{\gamma-1}`, 'Adiabat linking the isotherms.'],
    ],
    example: {
      title: 'Work per cycle',
      q: r`One mole runs a Carnot cycle between 600 K and 300 K with $V_b/V_a=2$. What work does it do per cycle?`,
      a: r`$Q_h=R\times600\ln2\approx3458$ J and $e=0.5$, so $W\approx1729$ J.`,
    },
    pitfall: ['“The Carnot efficiency depends on the working gas.”', 'It depends only on the two temperatures; any reversible engine between them has the same efficiency.'],
    extension: ['Power', 'A truly reversible Carnot engine runs infinitely slowly and so delivers no power; real engines trade efficiency for speed (see Real Cycles).'],
    checks: [
      { p: 'One mole runs a Carnot cycle between 600 K and 300 K with V_b/V_a = 2. What is Q_h in joules? Nearest whole number.', hint: r`$RT_h\ln2$.`, num: 3458, tol: 1, why: '8.314 × 600 × ln 2 ≈ 3458 J.' },
      { p: 'What work in joules does it do per cycle? Nearest whole number.', hint: r`$W=e\,Q_h$ with $e=0.5$.`, num: 1729, tol: 1, why: '0.5 × 3458 ≈ 1729 J.' },
    ],
    qs: [
      nq('application', 'A monatomic ideal gas (γ = 5/3) expands adiabatically from 600 K to 300 K. By what factor does its volume grow? Three decimals.', 2.828, 0.001, r`$V_c/V_b=(T_h/T_c)^{1/(\gamma-1)}=2^{1.5}\approx2.828$.`, 'Adiabats'),
      nq('application', 'What is the efficiency of a Carnot engine between 500 K and 350 K?', 0.3, 0.001, r`$1-350/500=0.3$.`, 'Carnot efficiency'),
      nq('application', 'A Carnot engine between 800 K and 300 K absorbs 2000 J per cycle. How much heat does it reject, in joules?', 750, 0.5, r`$Q_c=Q_hT_c/T_h=750$ J.`, 'Heat ratio'),
      mc('concept', 'Why do the two adiabats make V_b/V_a equal V_c/V_d?', [
        ['Each adiabat links the same two temperatures, so T V^(γ−1) gives the same volume ratio for both', 'Correct.'],
        ['Because the gas is compressed by the same amount it expands in every process', 'That is the result, not the reason.'],
        ['Because no work is done on the adiabats', 'Work is done on them.'],
        ['By choice of the experimenter', 'It is forced by closing the cycle.'],
      ], 'Dividing the two adiabat conditions gives the equal ratios.', 'Closing the cycle'),
      mc('transfer', 'A Carnot engine uses a photon gas instead of an ideal gas. What is its efficiency between 600 K and 300 K?', [
        ['0.5, because every reversible engine between two temperatures has the same efficiency', 'Correct.'],
        ['Higher, because photons have no mass', 'The working substance does not matter.'],
        ['Lower, because photons cannot be compressed', 'A photon gas can be.'],
        ['It cannot be found', 'Carnot’s theorem fixes it.'],
      ], 'Carnot’s theorem.', 'Carnot’s theorem'),
      mc('interpretation', 'On a T–S diagram a Carnot cycle is a rectangle between T_c and T_h. What is its efficiency in terms of areas?', [
        ['The rectangle’s area divided by the area under its top edge', 'Correct.'],
        ['The area under the bottom edge divided by the rectangle', 'That is Q_c/W.'],
        ['The rectangle’s width', 'That is ΔS.'],
        ['One, since a rectangle is reversible', 'Q_c is not zero.'],
      ], 'W/Q_h = (T_h − T_c)ΔS/(T_hΔS).', 'T–S diagrams'),
    ],
  },
  {
    id: 'thermo-u4-4-2',
    title: 'Refrigerators and Heat Pumps',
    core: r`Run an engine backwards and work moves heat from cold to hot. What you want decides how performance is measured.

**Refrigerator.** It removes $Q_c$ from the cold space using work $W$ and dumps $Q_h=Q_c+W$ outside:
$$\text{COP}_R=\frac{Q_c}{W}\le\frac{T_c}{T_h-T_c}.$$

**Heat pump.** It delivers $Q_h$ to a warm building:
$$\text{COP}_{HP}=\frac{Q_h}{W}\le\frac{T_h}{T_h-T_c}=\text{COP}_R+1 .$$

Both bounds come from the second law and are reached only by a reversible (Carnot) device. Both fall as the temperature gap grows.

**Example numbers.** A fridge at 275 K in a 300 K kitchen has a Carnot COP of $275/25=11$. A heat pump keeping a house at 293 K when the ground is at 273 K could deliver up to $293/20\approx14.65$ joules of heat per joule of work. Real devices reach perhaps a third to a half of these.

**Why heat pumps beat heaters.** An electric heater turns 1 J of work into 1 J of heat. A heat pump turns 1 J of work into several joules of heat, because most of the heat is moved, not made.`,
    terms: [
      ['Refrigerator', 'A device using work to remove heat from a cold space.'],
      ['Heat pump', 'A device using work to deliver heat to a warm space.'],
      ['Coefficient of performance', 'Desired heat divided by work input.'],
      ['Carnot refrigerator', 'A reversible refrigerator with the largest possible COP.'],
      ['Temperature lift', 'The difference T_h − T_c across which heat is pumped.'],
    ],
    math: [
      [r`\text{COP}_R=\frac{Q_c}{W}\le\frac{T_c}{T_h-T_c}`, 'Refrigerator bound.'],
      [r`\text{COP}_{HP}=\frac{Q_h}{W}\le\frac{T_h}{T_h-T_c}`, 'Heat-pump bound.'],
    ],
    example: {
      title: 'Running a fridge',
      q: r`A fridge with COP 4 removes 800 J from its interior. How much work does it need, and how much heat goes into the kitchen?`,
      a: r`$W=800/4=200$ J and $Q_h=800+200=1000$ J.`,
    },
    pitfall: ['“Leaving the fridge door open cools the kitchen.”', 'The fridge dumps Q_c + W into the room, which is more than it removes, so the kitchen warms.'],
    extension: ['Vapour compression', 'Real fridges evaporate a refrigerant at low pressure to absorb heat and condense it at high pressure to release it; the latent heat carries the energy.'],
    checks: [
      { p: 'What is the Carnot COP of a fridge at 275 K in a 300 K room?', hint: r`$T_c/(T_h-T_c)$.`, num: 11, tol: 0.01, why: '275/25 = 11.' },
      { p: 'What is the Carnot COP of a heat pump keeping 293 K with the outside at 273 K? Two decimals.', hint: r`$T_h/(T_h-T_c)$.`, num: 14.65, tol: 0.01, why: '293/20 = 14.65.' },
    ],
    qs: [
      nq('application', 'A fridge with COP 4 removes 800 J. How much heat in joules goes into the kitchen?', 1000, 0, r`$W=200$ J, so $Q_h=1000$ J.`, 'Energy balance'),
      nq('application', 'What is the Carnot COP of a heat pump keeping a house at 295 K when outside is 265 K? Three decimals.', 9.833, 0.001, r`$295/30\approx9.833$.`, 'Heat-pump bound'),
      nq('application', 'What is the Carnot COP of a freezer at 255 K in a 300 K room? Three decimals.', 5.667, 0.001, r`$255/45\approx5.667$.`, 'Refrigerator bound'),
      mc('concept', 'Why is COP_HP always COP_R + 1 for the same device?', [
        ['Q_h = Q_c + W, so Q_h/W = Q_c/W + 1', 'Correct.'],
        ['Heat pumps are better engineered', 'It is an identity, not engineering.'],
        ['Because the outside is colder', 'The identity holds at any temperatures.'],
        ['Because work becomes heat twice', 'It enters once.'],
      ], 'Energy conservation.', 'Coefficients of performance'),
      mc('transfer', 'As winter deepens and the outside temperature falls, what happens to a heat pump’s best possible COP?', [
        ['It falls, because the temperature lift grows', 'Correct.'],
        ['It rises, because there is more heat to move', 'The bound T_h/(T_h − T_c) falls.'],
        ['It stays the same', 'It depends on T_c.'],
        ['It becomes infinite', 'Only at zero lift.'],
      ], 'A larger gap costs more work per joule.', 'Temperature lift'),
      mc('interpretation', 'A heat pump’s COP is 3 when an electric heater’s is 1. What does that mean for a house needing 30 kWh of heat?', [
        ['The heat pump needs about 10 kWh of electricity, the heater 30 kWh', 'Correct.'],
        ['Both need 30 kWh', 'The heat pump moves most of the heat.'],
        ['The heat pump breaks energy conservation', 'The extra heat comes from outside.'],
        ['The heat pump needs 90 kWh', 'That inverts the COP.'],
      ], 'W = Q_h/COP.', 'Heat pumps'),
    ],
  },
  {
    id: 'thermo-u4-4-3',
    title: 'Real Cycles',
    core: r`Practical engines follow cycles that are not Carnot cycles, and are less efficient even when idealised.

**Otto cycle** (petrol engines): adiabatic compression, heat added at constant volume, adiabatic expansion, heat rejected at constant volume. With compression ratio $r=V_\text{max}/V_\text{min}$,
$$e_\text{Otto}=1-r^{1-\gamma}.$$
With air ($\gamma=1.4$) and $r=8$ this is $1-8^{-0.4}\approx0.565$.

**Brayton cycle** (gas turbines): adiabatic compression, heat added at constant pressure, adiabatic expansion, heat rejected at constant pressure. With pressure ratio $r_p$,
$$e_\text{Brayton}=1-r_p^{(1-\gamma)/\gamma}.$$

**Other cycles.** The Diesel cycle adds heat at constant pressure; the Rankine cycle in steam plants boils and condenses water; the Stirling cycle uses a regenerator to approach Carnot efficiency.

**Efficiency at maximum power.** An engine that must deliver power cannot be reversible. If its only losses are finite-rate heat transfer, its efficiency at maximum power is the **Curzon–Ahlborn** value
$$e_{CA}=1-\sqrt{T_c/T_h},$$
which is $1-\sqrt{1/2}\approx0.293$ between 600 K and 300 K, compared with the Carnot 0.5. Measured efficiencies of many power plants lie near this value.`,
    terms: [
      ['Otto cycle', 'Two adiabats and two constant-volume heat exchanges; the ideal petrol engine.'],
      ['Compression ratio', 'The ratio of largest to smallest cylinder volume.'],
      ['Brayton cycle', 'Two adiabats and two constant-pressure heat exchanges; the ideal gas turbine.'],
      ['Air-standard analysis', 'Treating the working fluid as air with fixed γ, ignoring combustion chemistry.'],
      ['Curzon–Ahlborn efficiency', 'The efficiency at maximum power, 1 − √(T_c/T_h).'],
    ],
    math: [
      [r`e_\text{Otto}=1-r^{1-\gamma}`, 'Ideal Otto efficiency.'],
      [r`e_{CA}=1-\sqrt{T_c/T_h}`, 'Efficiency at maximum power.'],
    ],
    example: {
      title: 'A gas turbine',
      q: r`An ideal Brayton cycle with air has pressure ratio 10. What is its efficiency?`,
      a: r`$1-10^{-0.4/1.4}=1-10^{-0.2857}\approx0.482$.`,
    },
    pitfall: ['“The Otto cycle is less efficient than Carnot because of friction.”', 'Even the ideal Otto cycle loses, because heat enters over a range of temperatures below the peak, not all at the hottest temperature.'],
    extension: ['Knock', 'Raising r raises the Otto efficiency, but too high a compression ignites the fuel early (knock); this, not thermodynamics, limits petrol engines to r near 10.'],
    checks: [
      { p: 'What is the ideal Otto efficiency with r = 8 and γ = 1.4? Four decimals.', hint: r`$1-r^{1-\gamma}$.`, num: 0.5647, tol: 0.0005, why: '1 − 8^(−0.4) ≈ 0.5647.' },
      { p: 'What is the Curzon–Ahlborn efficiency between 600 K and 300 K? Four decimals.', hint: r`$1-\sqrt{T_c/T_h}$.`, num: 0.2929, tol: 0.0005, why: '1 − √0.5 ≈ 0.2929.' },
    ],
    qs: [
      nq('application', 'What is the ideal Brayton efficiency with pressure ratio 10 and γ = 1.4? Four decimals.', 0.4821, 0.0005, r`$1-10^{-0.2857}\approx0.4821$.`, 'Brayton cycle'),
      nq('application', 'What is the ideal Otto efficiency with r = 10 and γ = 1.4? Four decimals.', 0.6019, 0.0005, r`$1-10^{-0.4}\approx0.6019$.`, 'Otto cycle'),
      nq('application', 'What is the Curzon–Ahlborn efficiency between 900 K and 300 K? Four decimals.', 0.4226, 0.0005, r`$1-\sqrt{1/3}\approx0.4226$.`, 'Efficiency at maximum power'),
      mc('concept', 'Why does the ideal Otto cycle fall short of Carnot between the same extreme temperatures?', [
        ['Heat enters and leaves over a range of temperatures, not only at the extremes', 'Correct.'],
        ['Because of friction', 'The ideal cycle has none.'],
        ['Because petrol has low energy content', 'Fuel does not enter the ideal analysis.'],
        ['It does not fall short', 'It does.'],
      ], 'Only heat exchanged at the extremes gives Carnot efficiency.', 'Real cycles'),
      mc('transfer', 'Why does a Stirling engine with a perfect regenerator reach the Carnot efficiency?', [
        ['The regenerator stores and returns the constant-volume heats internally, so external heat enters only at T_h and leaves only at T_c', 'Correct.'],
        ['It uses no working gas', 'It does.'],
        ['It runs infinitely fast', 'Speed lowers efficiency.'],
        ['It breaks the second law', 'It meets the bound.'],
      ], 'Internal regeneration makes the external heat exchange isothermal.', 'Regeneration'),
      mc('interpretation', 'A power plant between 840 K and 300 K reports 40 % efficiency. How should it be judged?', [
        ['Below the Carnot 64 % but close to the Curzon–Ahlborn 40 %, so reasonable for a plant delivering power', 'Correct.'],
        ['Impossible, as it beats the Carnot limit', 'Carnot gives about 64 %.'],
        ['Very poor, since 100 % is possible', 'The second law forbids it.'],
        ['Exactly Carnot', 'It is well below Carnot.'],
      ], 'Carnot is the reversible bound; Curzon–Ahlborn is the maximum-power benchmark.', 'Benchmarks'),
    ],
  },
  {
    id: 'thermo-u5-5-1',
    title: 'Phase Diagrams',
    core: r`A **phase diagram** maps which phase has the lowest chemical potential at each pressure and temperature. Lines are **coexistence curves**, where two phases have equal $\mu$.

**Special points for water.**
- **Triple point:** 273.16 K and 611.657 Pa, where solid, liquid and vapour coexist.
- **Critical point:** about 647.1 K and 22.06 MPa, where the liquid–vapour line ends; above it there is no distinction between liquid and gas.
- The melting line of water slopes slightly *backwards*, because ice is less dense than liquid water.

**Gibbs phase rule.** For $C$ components in $P$ phases in equilibrium, the number of intensive variables that can be changed freely is
$$F=C-P+2 .$$
One substance: one phase gives a region ($F=2$), two phases a line ($F=1$), three phases a point ($F=0$).

**Lever rule.** Inside a two-phase region the overall state splits between the two phases. For water at 100 °C with specific volume $v$, the vapour fraction (the **quality**) is
$$x=\frac{v-v_f}{v_g-v_f},$$
with $v_f=0.001$ and $v_g=1.673$ m³/kg; at $v=0.5$ m³/kg, $x\approx0.298$.`,
    terms: [
      ['Phase diagram', 'A map of the stable phase against pressure and temperature.'],
      ['Triple point', 'The single state where three phases coexist.'],
      ['Critical point', 'The end of the liquid–vapour line, beyond which the phases merge.'],
      ['Gibbs phase rule', 'F = C − P + 2 degrees of freedom.'],
      ['Lever rule', 'The fractions of two coexisting phases from the overall and phase compositions.'],
    ],
    math: [
      [r`F=C-P+2`, 'Gibbs phase rule.'],
      [r`x=\frac{v-v_f}{v_g-v_f}`, 'Lever rule for the vapour fraction.'],
    ],
    example: {
      title: 'A two-component mixture',
      q: r`A binary mixture with overall composition 0.4 splits into liquid at 0.2 and vapour at 0.7. What fraction is vapour?`,
      a: r`Lever rule: $(0.4-0.2)/(0.7-0.2)=0.4$.`,
    },
    pitfall: ['“At the triple point you can choose the temperature.”', 'For one substance F = 1 − 3 + 2 = 0: the triple point is a single fixed state.'],
    extension: ['Supercritical fluids', 'Above the critical point carbon dioxide dissolves oils like a liquid but flows like a gas, which is used to decaffeinate coffee.'],
    checks: [
      { p: 'How many degrees of freedom has a single substance with three phases in equilibrium?', hint: r`$F=C-P+2$.`, num: 0, tol: 0, why: '1 − 3 + 2 = 0.' },
      { p: 'How many degrees of freedom has a two-component system with two phases?', hint: r`$F=C-P+2$.`, num: 2, tol: 0, why: '2 − 2 + 2 = 2.' },
    ],
    qs: [
      nq('application', 'How many degrees of freedom has one substance in two-phase equilibrium?', 1, 0, r`$1-2+2=1$: a line.`, 'Phase rule'),
      nq('application', 'A binary mixture of overall composition 0.4 splits into liquid at 0.2 and vapour at 0.7. What fraction is vapour?', 0.4, 0.001, r`$(0.4-0.2)/(0.7-0.2)=0.4$.`, 'Lever rule'),
      nq('application', 'Water at 100 °C has v_f = 0.001 and v_g = 1.673 m³/kg. What is the vapour fraction at v = 0.5 m³/kg? Three decimals.', 0.298, 0.001, r`$(0.5-0.001)/1.672\approx0.298$.`, 'Quality'),
      mc('concept', 'What does a coexistence line on a P–T diagram represent?', [
        ['States where two phases have equal chemical potential', 'Correct.'],
        ['States where the substance is unstable', 'Both phases are stable there.'],
        ['The path of a heating experiment', 'It is a property of the substance.'],
        ['States of equal density', 'Densities differ across it.'],
      ], 'Equal μ allows coexistence.', 'Coexistence curves'),
      mc('transfer', 'Why does pressing on ice near 0 °C tend to melt it?', [
        ['Ice is less dense, so the melting line slopes backwards and higher pressure lowers the melting temperature', 'Correct.'],
        ['Pressure always raises melting points', 'Not for water.'],
        ['Pressing adds heat by friction only', 'The phase diagram gives a direct effect.'],
        ['Ice has no melting line', 'It does.'],
      ], 'The sign of the slope follows the sign of Δv.', 'Water anomaly'),
      mc('interpretation', 'A sealed tube of liquid and vapour is heated past the critical point. What is seen?', [
        ['The meniscus fades and vanishes as the two phases become one fluid', 'Correct.'],
        ['The liquid boils violently and stops', 'Above the critical point there is no boiling.'],
        ['The tube fills with solid', 'Heating does not freeze it.'],
        ['Nothing changes', 'The interface disappears.'],
      ], 'Above T_c liquid and vapour are indistinguishable.', 'Critical point'),
    ],
  },
  {
    id: 'thermo-u5-5-2',
    title: 'Clausius–Clapeyron Equation',
    core: r`Along a coexistence curve $\mu_1=\mu_2$, and moving along it keeps them equal: $-s_1\,dT+v_1\,dP=-s_2\,dT+v_2\,dP$. With $s_2-s_1=L/T$ this gives the **Clapeyron equation**
$$\frac{dP}{dT}=\frac{L}{T\,\Delta v}.$$

**Vapour pressure.** For liquid to vapour, neglect the liquid’s volume and treat the vapour as ideal ($\Delta v\approx RT/P$ per mole):
$$\frac{d\ln P}{dT}=\frac{L}{RT^2},\qquad \ln\frac{P_2}{P_1}=-\frac{L}{R}\Big(\frac1{T_2}-\frac1{T_1}\Big).$$
This is the **Clausius–Clapeyron equation**. With $L=40.7$ kJ/mol and 101 325 Pa at 373.15 K, water’s vapour pressure at 90 °C comes out near 70.6 kPa (the measured value is about 70.1 kPa; $L$ is not quite constant).

**Boiling on a mountain.** Inverting, water boils at about 89.8 °C where the pressure is 70 kPa.

**Melting.** For ice, $\Delta v=1/1000-1/917<0$ per kg, so
$$\frac{dP}{dT}=\frac{3.34\times10^5}{273.15\times(-9.05\times10^{-5})}\approx-13.5\ \text{MPa/K}:$$
about 133 atmospheres lower the melting point by one kelvin.

**Finding L from data.** A straight-line fit of $\ln P$ against $1/T$ has slope $-L/R$.`,
    terms: [
      ['Clapeyron equation', 'dP/dT = L/(TΔv) along any coexistence curve.'],
      ['Clausius–Clapeyron equation', 'The vapour-pressure form d ln P/dT = L/(RT²).'],
      ['Vapour pressure', 'The pressure of vapour in equilibrium with its liquid.'],
      ['Latent heat', 'Heat absorbed per mole or kilogram at a phase change.'],
      ['Normal boiling point', 'The temperature at which the vapour pressure equals 101 325 Pa.'],
    ],
    math: [
      [r`\frac{dP}{dT}=\frac{L}{T\,\Delta v}`, 'Clapeyron equation.'],
      [r`\ln\frac{P_2}{P_1}=-\frac{L}{R}\Big(\frac1{T_2}-\frac1{T_1}\Big)`, 'Integrated Clausius–Clapeyron equation.'],
    ],
    example: {
      title: 'Latent heat from two points',
      q: r`Water’s vapour pressure is 47.4 kPa at 80 °C and 101.325 kPa at 100 °C. Estimate $L$.`,
      a: r`$L=R\ln(101.325/47.4)/(1/353.15-1/373.15)\approx41.6$ kJ/mol, close to the tabulated value.`,
    },
    pitfall: ['“The Clausius–Clapeyron equation works for melting.”', 'Its ideal-gas step assumes a vapour. For melting use the full Clapeyron equation with the measured Δv.'],
    extension: ['Weather', 'The same equation says saturated vapour pressure grows about 6 to 7 % per kelvin at everyday temperatures, which is why warmer air can hold much more water.'],
    checks: [
      { p: 'Using L = 40.7 kJ/mol and 101 325 Pa at 373.15 K, what is water’s vapour pressure at 363.15 K, in kPa? One decimal.', hint: 'Integrated Clausius–Clapeyron.', num: 70.6, tol: 0.1, why: '101.325 × exp(−(40700/8.314)(1/363.15 − 1/373.15)) ≈ 70.6 kPa.' },
      { p: 'With the same data, what is dP/dT at 373.15 K in Pa/K? Nearest whole number.', hint: r`$dP/dT=LP/(RT^2)$.`, num: 3562, tol: 1, why: '40700 × 101325/(8.314 × 373.15²) ≈ 3562 Pa/K.' },
    ],
    qs: [
      nq('application', 'Using L = 40.7 kJ/mol and boiling at 373.15 K under 101 325 Pa, at what temperature in °C does water boil under 70 kPa? One decimal.', 89.8, 0.1, r`$1/T=1/373.15-R\ln(70000/101325)/L$ gives $T\approx362.9$ K.`, 'Boiling point and pressure'),
      nq('application', 'Water’s vapour pressure is 47.4 kPa at 80 °C and 101.325 kPa at 100 °C. Estimate L in kJ/mol. One decimal.', 41.6, 0.1, r`$R\ln(101.325/47.4)/(1/353.15-1/373.15)\approx41.6$ kJ/mol.`, 'Latent heat from data'),
      nq('application', 'Using L_f = 3.34 × 10⁵ J/kg and densities 1000 (water) and 917 kg/m³ (ice), what is dP/dT on ice’s melting line at 273.15 K, in MPa/K? Two decimals.', -13.51, 0.01, r`$\Delta v=1/1000-1/917\approx-9.05\times10^{-5}$; $L/(T\Delta v)\approx-13.51$ MPa/K.`, 'Clapeyron equation'),
      mc('concept', 'Where does the Clapeyron equation come from?', [
        ['Keeping the two phases’ chemical potentials equal as one moves along the coexistence curve', 'Correct.'],
        ['From the ideal-gas law alone', 'The ideal gas enters only in the vapour form.'],
        ['From the first law alone', 'It needs μ and entropy.'],
        ['From measuring many boiling points', 'It is derived, then tested.'],
      ], 'dμ₁ = dμ₂ along the line.', 'Derivation'),
      mc('transfer', 'A pressure cooker raises the pressure to about 2 atm. What happens to the boiling point, and why?', [
        ['It rises to about 120 °C, because vapour pressure must reach the higher pressure', 'Correct.'],
        ['It falls, since pressure squeezes molecules out', 'Higher pressure raises the boiling point.'],
        ['It stays at 100 °C', 'The boiling point depends on pressure.'],
        ['Water cannot boil above 1 atm', 'It boils when P_vap equals the pressure.'],
      ], 'The vapour-pressure curve rises with T.', 'Boiling under pressure'),
      mc('interpretation', 'A plot of ln P against 1/T for a liquid is a straight line of slope −5000 K. What does it tell you?', [
        ['L ≈ 5000 R ≈ 41.6 kJ/mol, roughly constant over the range', 'Correct.'],
        ['The liquid is an ideal gas', 'The vapour is treated as ideal.'],
        ['L is negative', 'The slope is −L/R, so L is positive.'],
        ['The data are wrong, since the line should curve', 'A straight line is expected when L is nearly constant.'],
      ], 'Slope = −L/R.', 'Reading data'),
    ],
  },
];
