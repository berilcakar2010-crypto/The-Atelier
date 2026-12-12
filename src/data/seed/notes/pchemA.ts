import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Physical Chemistry Units 1–3: thermodynamics, equilibrium and kinetics. */
export const pchemA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'pchem-u1-1-1',
    title: 'Work, Heat and the First Law',
    core: r`**Energy is a state function; work and heat are not.** The first law says $\Delta U = q + w$, where $U$ depends only on where the system is and $q$ and $w$ depend on how it got there. That asymmetry is the whole content of the law, and it is testable: take one mole of gas from 10 L to 20 L at 298 K twice, once reversibly and once against a constant external pressure, and $\Delta U$ comes out the same while $q$ and $w$ do not.

**Pressure–volume work is an integral, not a product.** For an expansion against an external pressure,

$$w = -\int_{V_1}^{V_2} p_{\text{ext}}\,\mathrm{d}V$$

and everything depends on what $p_{\text{ext}}$ is doing. A **reversible** expansion keeps $p_{\text{ext}}$ infinitesimally below the gas pressure throughout, so $p_{\text{ext}} = nRT/V$ and $w = -nRT\ln(V_2/V_1)$. One mole doubling its volume at 298 K does $8.314 \times 298 \times \ln 2 = 1717$ J of work. The same expansion against a fixed 1.00 bar does only $p_{\text{ext}}\Delta V = 10^5 \times 0.0100 = 1000$ J. Reversible work is the maximum the system can deliver, and it is a limit rather than a procedure: a truly reversible expansion takes infinite time.

**For an ideal gas at constant temperature, $\Delta U = 0$, so $q = -w$ exactly.** The internal energy of an ideal gas depends on temperature alone, because there are no intermolecular forces whose energy could change with separation. So the reversible isothermal expansion above absorbs exactly 1717 J of heat from its surroundings while doing 1717 J of work, and the irreversible one absorbs 1000 J. The gas ends in the same state both times.

**An adiabatic expansion cools the gas, by an amount you can compute.** With $q = 0$, $\Delta U = w$, and the gas pays for its work out of its own thermal energy. For a reversible adiabatic expansion of an ideal gas,

$$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{R/C_{V,m}}$$

so two moles of a monatomic gas ($C_{V,m} = \tfrac32 R$) starting at 300 K and doubling their volume end at $300 \times 2^{-2/3} = 189$ K. This is why a gas cylinder gets cold as it empties, and the arithmetic is the same arithmetic.

**Enthalpy exists because most chemistry happens at constant pressure.** Define $H = U + pV$; then at constant pressure $\Delta H = q_p$, which is what a calorimeter open to the atmosphere measures. **Heat capacity** is a path function in the same way work is: $C_V = (\partial U/\partial T)_V$ and $C_p = (\partial H/\partial T)_p$ differ by $R$ per mole for an ideal gas, because at constant pressure some of the heat goes into expansion work rather than into temperature.

**The ideal-gas assumption is doing real work in every number above.** A real gas has $\Delta U \neq 0$ on isothermal expansion, because separating molecules against attraction costs energy; that is the Joule–Thomson effect, and it is why a real gas expanding through a throttle changes temperature while an ideal one does not.`,
    terms: [
      ['State function', 'A property whose change depends only on the initial and final states, not on the path: U, H, S and G are state functions; q and w are not.'],
      ['Reversible expansion', 'An expansion in which the external pressure differs infinitesimally from the internal pressure throughout, which delivers the maximum possible work.'],
      ['Enthalpy', 'H = U + pV, whose change equals the heat absorbed at constant pressure.'],
      ['Heat capacity', 'The heat required per unit temperature rise, which differs at constant volume and constant pressure by the expansion work done.'],
      ['Adiabatic process', 'A process in which no heat crosses the boundary, so that all work is paid for out of internal energy.'],
    ],
    math: [
      [r`w = -\int_{V_1}^{V_2} p_{\text{ext}}\,\mathrm{d}V`, 'Pressure–volume work as a path integral.'],
      [r`T_2 = T_1\left(\frac{V_1}{V_2}\right)^{R/C_{V,m}}`, 'Temperature after a reversible adiabatic expansion of an ideal gas.'],
    ],
    example: {
      title: 'Two paths, one state change',
      q: 'One mole of ideal gas goes from 10.0 L to 20.0 L at 298 K, reversibly and then against a constant 1.00 bar. Compare w, q and ΔU.',
      a: r`Reversibly, $w = -nRT\ln 2 = -1717$ J and $q = +1717$ J. Against 1.00 bar, $w = -10^5\times0.0100 = -1000$ J and $q = +1000$ J. Both have $\Delta U = 0$, because the temperature and the substance are unchanged. The reversible path delivers 72 % more work from the same state change.`,
    },
    pitfall: ['“Work done against a larger external pressure must be larger work.”', 'It is the opposite. The external pressure sets how much the system has to push against per unit volume, but it also limits how far the system can expand before the pressures equalise; for a fixed volume change, the most work comes out when the external pressure tracks the internal one as closely as possible. That is the reversible limit, and 1717 J against 1000 J is what the difference costs in this example. The common error is to treat w = −p_ext ΔV as general; it holds only when p_ext is constant.'],
    extension: ['Why reversible work is a limit rather than a procedure', 'A reversible expansion requires the external pressure to stay infinitesimally below the internal one at every instant, which means the gas is never out of mechanical equilibrium — and a system in equilibrium does not move. The reversible path is therefore the limit of a sequence of slower and slower expansions, and the work rises towards 1717 J without ever reaching it. The same structure appears throughout thermodynamics: the Carnot efficiency, the reversible heat and the maximum non-expansion work from a reaction are all unattainable bounds. Their value is that they are computable from state functions alone, so they tell you the best any engineering can do before the engineering is designed.'],
    checks: [
      { p: 'One mole of ideal gas expands reversibly and isothermally at 298 K from 10.0 L to 20.0 L. How much work does the gas do, in J? Use R = 8.314 J mol⁻¹ K⁻¹.', hint: 'nRT ln(V₂/V₁).', num: 1717.5, tol: 2, why: '1 × 8.314 × 298 × ln 2 = 1717 J, the maximum available from this state change.' },
      { p: 'The same expansion is carried out against a constant external pressure of 1.00 bar. How much work does the gas do, in J?', hint: 'A constant pressure times a volume change.', num: 1000, tol: 2, why: '10⁵ Pa × 0.0100 m³ = 1000 J, well short of the reversible 1717 J.' },
    ],
    qs: [
      nq('application', 'What is ΔU, in J, for either of those isothermal expansions of an ideal gas?', 0, 0.5, r`The internal energy of an ideal gas depends only on temperature, which is unchanged, so $\Delta U = 0$.`, 'State function'),
      nq('application', 'How much heat, in J, does the gas absorb in the reversible isothermal expansion?', 1717.5, 2, r`$\Delta U = 0$, so $q = -w = +1717$ J.`, 'Reversible expansion'),
      nq('application', 'Two moles of a monatomic ideal gas at 300 K expand reversibly and adiabatically to twice their volume. What is the final temperature, in K?', 188.99, 0.2, r`$T_2 = 300\times2^{-R/C_{V,m}} = 300\times2^{-2/3} = 189.0$ K. The result does not depend on the amount of gas.`, 'Adiabatic process'),
      mc('concept', 'Why is heat not a state function?', [
        ['Because the same change of state can be made with different amounts of heat, depending on how much work is done', 'Correct — q and w trade off against each other at fixed ΔU.'],
        ['Because heat is a form of energy and energy is always conserved', 'Conservation is what makes U a state function; it says nothing about q alone.'],
        ['Because heat cannot be measured as precisely as temperature', 'This is about definition, not measurement precision.'],
        ['Because heat flows only from hot to cold', 'That is the second law, and a separate matter.'],
      ], 'Compare the two expansions in this note.', 'State function'),
      mc('transfer', 'A gas expands isothermally and its internal energy falls measurably. What does that tell you?', [
        ['That the gas is not ideal, so separating its molecules costs energy', 'Correct — this is the basis of the Joule–Thomson effect.'],
        ['That the expansion was irreversible', 'Irreversibility changes q and w but not ΔU at fixed temperature.'],
        ['That heat leaked out of the system', 'Heat flow is accounted for separately; ΔU is fixed by the state.'],
        ['That the measurement is in error, since isothermal means ΔU = 0', 'That holds for an ideal gas only.'],
      ], 'What assumption gives ΔU = 0 isothermally?', 'State function'),
      mc('interpretation', 'A manufacturer claims a compressed-air device recovers 95 % of the reversible work on expansion. How should you read that figure?', [
        ['As a claim measured against a computable upper bound, which is the useful way to quote it', 'Correct — the reversible work is the right denominator.'],
        ['As impossible, since no real process can approach the reversible limit', 'Real processes come close; the limit is unattainable but not distant.'],
        ['As meaningless, since reversible work cannot be calculated for a real device', 'It can, from the initial and final states.'],
        ['As a claim about efficiency in the Carnot sense', 'Carnot efficiency concerns heat engines between reservoirs, not this.'],
      ], 'What is the denominator in such a claim?', 'Reversible expansion'),
    ],
  },
  {
    id: 'pchem-u1-1-2',
    title: 'Entropy, Gibbs Energy and the Maxwell Relations',
    core: r`**Entropy is defined by a reversible path, whatever path the system actually takes.** $\mathrm{d}S = \mathrm{d}q_{\text{rev}}/T$ defines a state function, so to compute $\Delta S$ for an irreversible process you invent a reversible route between the same two states and integrate along that. One mole of ideal gas doubling its volume isothermally has $\Delta S = nR\ln 2 = 5.76$ J K⁻¹ whether it expanded reversibly or burst into a vacuum; only the entropy change of the surroundings differs.

**Heating changes entropy logarithmically.** With $C_p$ constant, $\Delta S = C_p \ln(T_2/T_1)$. Warming one mole of water from 298 K to 373 K, with $C_{p,m} = 75.3$ J K⁻¹ mol⁻¹, gives $75.3 \times \ln(373/298) = 16.9$ J K⁻¹. A phase change at its transition temperature is simpler still: $\Delta S = \Delta H/T$, so melting ice costs $6010/273.15 = 22.0$ J K⁻¹ mol⁻¹.

**The second law is a statement about the universe, which is why Gibbs energy exists.** Spontaneity requires $\Delta S_{\text{univ}} > 0$, and the surroundings are inconvenient to track. At constant temperature and pressure, dividing through by $-T$ turns that condition into a property of the system alone:

$$\Delta G = \Delta H - T\Delta S < 0$$

**Gibbs energy** is therefore not a new law but a bookkeeping change, and it is the single most used quantity in chemistry. Ammonia synthesis has $\Delta H^\circ = -92.2$ kJ mol⁻¹ and $\Delta S^\circ = -198.8$ J K⁻¹ mol⁻¹, so at 298 K $\Delta G^\circ = -92.2 + 59.2 = -33.0$ kJ mol⁻¹ — favourable, but only until $T = \Delta H/\Delta S = 464$ K, above which the entropy term wins and the reaction turns around.

**The Maxwell relations convert derivatives you cannot measure into ones you can.** Because $\mathrm{d}G = -S\,\mathrm{d}T + V\,\mathrm{d}p$ is an exact differential, its second cross-derivatives commute:

$$\left(\frac{\partial S}{\partial p}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_p$$

No one can put a probe on entropy, but thermal expansion is routine, and this identity says the two carry the same information. The **Gibbs–Helmholtz equation**, $(\partial(G/T)/\partial T)_p = -H/T^2$, does the same job for temperature dependence and leads directly to the van ’t Hoff equation in the next unit.

**A negative ΔG says nothing at all about rate.** Diamond converting to graphite has $\Delta G^\circ = -2.9$ kJ mol⁻¹ and takes geological time. Thermodynamics fixes the destination; kinetics fixes the journey, and the two are independent.`,
    terms: [
      ['Entropy', 'A state function whose change is the integral of dq_rev/T along any reversible path between the same two states.'],
      ['Second law', 'The requirement that the total entropy of system and surroundings never decreases in a spontaneous process.'],
      ['Gibbs energy', 'G = H − TS, whose decrease at constant temperature and pressure is equivalent to an increase in the entropy of the universe.'],
      ['Maxwell relation', 'An identity between partial derivatives that follows from a thermodynamic potential being an exact differential.'],
      ['Gibbs–Helmholtz equation', 'The relation giving the temperature dependence of G/T in terms of the enthalpy.'],
    ],
    math: [
      [r`\Delta S = \int \frac{\mathrm{d}q_{\text{rev}}}{T},\qquad \Delta G = \Delta H - T\Delta S`, 'Entropy from a reversible path, and the spontaneity criterion it implies.'],
      [r`\left(\frac{\partial S}{\partial p}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_p`, 'A Maxwell relation from dG being an exact differential.'],
    ],
    example: {
      title: 'Where a reaction turns around',
      q: 'Ammonia synthesis has ΔH° = −92.2 kJ/mol and ΔS° = −198.8 J K⁻¹ mol⁻¹. Above what temperature is it no longer favourable?',
      a: r`$\Delta G^\circ = 0$ when $T = \Delta H^\circ/\Delta S^\circ = 92200/198.8 = 464$ K. Below that the enthalpy term dominates and $\Delta G^\circ < 0$; above it the $-T\Delta S$ term, positive here, takes over. At 298 K, $\Delta G^\circ = -33.0$ kJ/mol.`,
    },
    pitfall: ['“An irreversible process has a different entropy change from a reversible one between the same states.”', 'The system’s entropy change is identical, because entropy is a state function. What differs is the surroundings: in a reversible isothermal expansion the surroundings lose exactly the entropy the system gains, so ΔS_univ = 0, while a free expansion into a vacuum changes the surroundings not at all, so ΔS_univ = +5.76 J K⁻¹. The irreversibility lives in the universe’s total, not in the system’s own value.'],
    extension: ['Why the Maxwell relations are the most practical result in classical thermodynamics', 'Four thermodynamic potentials give four such identities, and between them they let any derivative of a state function be rewritten in terms of p, V, T, C_p and the thermal expansion and compressibility coefficients — all of which can be measured in an afternoon. The relation (∂S/∂p)_T = −(∂V/∂T)_p is how the entropy of compression is obtained without any calorimetry at all, and (∂U/∂V)_T = T(∂p/∂T)_V − p is how the internal pressure of a liquid is extracted from its equation of state. This is why thermodynamic tables can list entropies and Gibbs energies of formation for thousands of substances: almost none of those numbers was measured directly.'],
    checks: [
      { p: 'One mole of ideal gas expands isothermally to twice its volume. What is ΔS for the gas, in J/K? Use R = 8.314.', hint: 'nR ln(V₂/V₁).', num: 5.763, tol: 0.01, why: '8.314 × ln 2 = 5.76 J/K, whether the expansion is reversible or not.' },
      { p: 'One mole of water with Cp = 75.3 J K⁻¹ mol⁻¹ is warmed from 298 K to 373 K. What is ΔS, in J/K?', hint: 'Cp ln(T₂/T₁).', num: 16.909, tol: 0.02, why: '75.3 × ln(373/298) = 16.9 J/K — logarithmic in temperature, not linear.' },
    ],
    qs: [
      nq('application', 'A reaction has ΔH° = −92.2 kJ/mol and ΔS° = −198.8 J K⁻¹ mol⁻¹. What is ΔG° at 298 K, in kJ/mol?', -32.96, 0.05, r`$-92.2 - 298\times(-0.1988) = -92.2 + 59.24 = -32.96$ kJ/mol.`, 'Gibbs energy'),
      nq('application', 'Above what temperature, in K, does that reaction cease to be favourable?', 463.78, 0.5, r`$T = \Delta H^\circ/\Delta S^\circ = 92200/198.8 = 463.8$ K, where $\Delta G^\circ = 0$.`, 'Gibbs energy'),
      nq('application', 'Ice melts at 273.15 K with ΔH_fus = 6.01 kJ/mol. What is the entropy of fusion, in J K⁻¹ mol⁻¹?', 22.0, 0.05, r`$\Delta S = \Delta H/T = 6010/273.15 = 22.0$ J K⁻¹ mol⁻¹.`, 'Entropy'),
      mc('concept', 'Why is Gibbs energy useful if the second law is already a complete criterion for spontaneity?', [
        ['Because it expresses the same criterion using properties of the system alone, with no need to track the surroundings', 'Correct — it is a change of variables, not a new law.'],
        ['Because entropy cannot be measured but Gibbs energy can', 'Both are obtained indirectly; neither has a direct probe.'],
        ['Because the second law applies only to isolated systems and most chemistry is not isolated', 'The second law applies to system plus surroundings, which is always available in principle.'],
        ['Because Gibbs energy also predicts the rate of the process', 'It predicts nothing about rate.'],
      ], 'What is inconvenient about ΔS_univ in practice?', 'Gibbs energy'),
      mc('transfer', 'You need the entropy change of a liquid on compression, and you have no calorimeter. What measurement will do?', [
        ['Its thermal expansion, since (∂S/∂p)_T = −(∂V/∂T)_p', 'Correct — the Maxwell relation converts one into the other.'],
        ['Its heat capacity at constant pressure over a range of temperatures', 'That gives the temperature dependence of S, not the pressure dependence.'],
        ['Its enthalpy of vaporisation', 'That concerns a phase change, not isothermal compression.'],
        ['Nothing — entropy changes on compression must be measured calorimetrically', 'The Maxwell relations exist precisely to avoid this.'],
      ], 'Which derivative of a measurable quantity equals this one?', 'Maxwell relation'),
      mc('interpretation', 'A reaction has ΔG° = −2.9 kJ/mol but has never been observed to occur in the laboratory. What follows?', [
        ['That its barrier is high; thermodynamics fixes the destination and not the journey', 'Correct — this is diamond to graphite.'],
        ['That the measured ΔG° must be wrong', 'A favourable ΔG° and an immeasurably slow rate are entirely compatible.'],
        ['That the reaction is at equilibrium', 'At equilibrium ΔG, not ΔG°, is zero.'],
        ['That the reaction is favourable only above room temperature', 'Nothing here says that.'],
      ], 'What does ΔG° leave unspecified?', 'Gibbs energy'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'pchem-u2-2-1',
    title: 'Equilibrium Constants and Reaction Gibbs Energy',
    core: r`**Equilibrium is where the Gibbs energy of the mixture is a minimum, not where the reaction stops.** As a reaction proceeds, $G$ falls, passes through a minimum and would rise again; the composition at the minimum is the equilibrium one. The slope there is the **reaction Gibbs energy**, $\Delta_r G = (\partial G/\partial\xi)_{T,p}$, and it is zero at equilibrium. The distinction between $\Delta_r G$ and the standard value $\Delta_r G^\circ$ is the single most common source of confusion in the subject:

$$\Delta_r G = \Delta_r G^\circ + RT\ln Q$$

$\Delta_r G^\circ$ is a fixed number for a reaction at a temperature; $\Delta_r G$ depends on the composition in front of you. Setting $\Delta_r G = 0$ gives

$$\Delta_r G^\circ = -RT\ln K$$

which is the bridge between a table of thermodynamic data and a measured composition.

**An equilibrium constant is a function of temperature only.** It does not depend on pressure, on how much material you started with, or on whether a catalyst is present. A reaction with $\Delta_r G^\circ = -33.0$ kJ mol⁻¹ at 298 K has $\ln K = 33000/2477.6 = 13.3$, so $K \approx 6\times10^5$: the equilibrium lies far to the right, and a tenfold change in starting amounts will not move it.

**Standard Gibbs energies of formation make the whole thing a sum.** $\Delta_r G^\circ = \sum \nu \Delta_f G^\circ(\text{products}) - \sum \nu \Delta_f G^\circ(\text{reactants})$. For $\mathrm{N_2} + 3\mathrm{H_2} \to 2\mathrm{NH_3}$ with $\Delta_f G^\circ(\mathrm{NH_3}) = -16.4$ kJ mol⁻¹, the elements contribute zero by definition and $\Delta_r G^\circ = -32.8$ kJ mol⁻¹.

**Temperature moves K in the direction the enthalpy dictates.** The **van ’t Hoff equation**

$$\ln\frac{K_2}{K_1} = -\frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)$$

follows from Gibbs–Helmholtz. An endothermic reaction with $\Delta_r H^\circ = +50$ kJ mol⁻¹ and $K = 0.0100$ at 298 K has $K = 0.200$ at 350 K — a twentyfold gain from a 52 K rise. Plotting $\ln K$ against $1/T$ gives a straight line whose slope is $-\Delta_r H^\circ/R$, which is how most reaction enthalpies in the tables were actually obtained.

**Everything above is written in activities, and concentrations are a shortcut.** $K$ is strictly a product of **activities**; using concentrations or partial pressures assumes activity coefficients of one. For ions at 0.1 M that assumption is wrong by tens of per cent, which is where the Debye–Hückel theory of the next topic comes in.`,
    terms: [
      ['Reaction Gibbs energy', 'The slope of G against extent of reaction, which is zero at equilibrium and depends on the current composition.'],
      ['Equilibrium constant', 'The value of the reaction quotient at equilibrium, a function of temperature alone.'],
      ['Reaction quotient', 'The same expression as K but evaluated at the composition actually present.'],
      ['van ’t Hoff equation', 'The relation giving the temperature dependence of an equilibrium constant in terms of the reaction enthalpy.'],
      ['Activity', 'The effective concentration or pressure of a species, equal to concentration times an activity coefficient.'],
    ],
    math: [
      [r`\Delta_r G = \Delta_r G^\circ + RT\ln Q,\qquad \Delta_r G^\circ = -RT\ln K`, 'The composition-dependent and standard reaction Gibbs energies.'],
      [r`\ln\frac{K_2}{K_1} = -\frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)`, 'The van ’t Hoff equation.'],
    ],
    example: {
      title: 'Fifty kilojoules and fifty kelvin',
      q: 'A reaction has K = 0.0100 at 298 K and ΔH° = +50.0 kJ/mol. What is K at 350 K?',
      a: r`$\ln(K_2/K_1) = -(50000/8.314)(1/350 - 1/298) = 2.998$, so $K_2 = 0.0100\times e^{2.998} = 0.200$. A 52 K rise multiplies K by twenty, because the exponent depends on the difference of reciprocal temperatures.`,
    },
    pitfall: ['“A catalyst shifts the equilibrium towards the products.”', 'It cannot. K is fixed by ΔG° at that temperature, and a catalyst changes neither the reactants nor the products nor their standard states — it lowers the barrier in both directions by the same amount, so forward and reverse rates rise in step and the equilibrium composition is untouched. What a catalyst changes is how long you wait to reach it, which in industry is often the whole problem but is a kinetic statement.'],
    extension: ['Why a van ’t Hoff plot is how most reaction enthalpies were measured', 'Measuring ΔH° calorimetrically means capturing all the heat of a reaction that may be slow, incomplete or side-reacting. Measuring K at several temperatures needs only a composition analysis — a titration, an absorbance, a gas chromatogram — and the slope of ln K against 1/T gives ΔH° directly, with the intercept giving ΔS°. The method assumes ΔH° is constant over the range, which is good over tens of kelvin and visibly fails over hundreds: the plot curves, and the curvature itself measures ΔC_p. That is why tabulated enthalpies of reaction usually carry a temperature range alongside them.'],
    checks: [
      { p: 'A reaction has ΔG° = −32.96 kJ/mol at 298 K. What is ln K? Use R = 8.314 J mol⁻¹ K⁻¹.', hint: 'ΔG° = −RT ln K.', num: 13.303, tol: 0.02, why: '32960/(8.314 × 298) = 13.30, so K is about 6 × 10⁵.' },
      { p: 'A reaction has K = 1.00 × 10⁻³ at 298 K. What is ΔG°, in kJ/mol?', hint: 'A negative logarithm gives a positive ΔG°.', num: 17.112, tol: 0.05, why: '−8.314 × 298 × ln(10⁻³) = +17.11 kJ/mol: unfavourable, but not impossibly so.' },
    ],
    qs: [
      nq('application', 'A reaction has K = 0.0100 at 298 K and ΔH° = +50.0 kJ/mol. What is K at 350 K?', 0.2004, 0.002, r`$\ln(K_2/K_1) = -(50000/8.314)(1/350-1/298) = 2.998$, so $K_2 = 0.200$.`, 'van ’t Hoff equation'),
      nq('application', 'At 298 K a reaction has ΔG° = 0 and the mixture in front of you has Q = 10.0. What is ΔG, in kJ/mol?', 5.704, 0.02, r`$\Delta_r G = 0 + 8.314\times298\times\ln 10 = +5.70$ kJ/mol, so the reaction runs backwards from here.`, 'Reaction quotient'),
      nq('application', 'For N₂ + 3H₂ → 2NH₃ with ΔfG°(NH₃) = −16.4 kJ/mol, what is ΔrG°, in kJ/mol?', -32.8, 0.05, r`The elements are zero by definition, so $\Delta_r G^\circ = 2\times(-16.4) = -32.8$ kJ/mol.`, 'Reaction Gibbs energy'),
      mc('concept', 'What is the difference between ΔrG and ΔrG° for a reaction?', [
        ['ΔrG° is fixed at a given temperature; ΔrG depends on the composition present and is zero at equilibrium', 'Correct — the two differ by RT ln Q.'],
        ['ΔrG° applies to standard conditions of temperature as well as composition, so it is a single number per reaction', 'ΔrG° is temperature-dependent.'],
        ['ΔrG is the activation barrier and ΔrG° the overall change', 'The activation barrier is a kinetic quantity and neither of these.'],
        ['They are the same quantity written two ways', 'They coincide only when Q = 1.'],
      ], 'Which one is zero at equilibrium?', 'Reaction Gibbs energy'),
      mc('transfer', 'An exothermic reaction gives a poor yield at 500 K. Raising the temperature makes the yield worse but the plant faster. What is happening?', [
        ['K falls with temperature for an exothermic reaction, so the equilibrium yield drops while the rate rises', 'Correct — this is the central compromise of the Haber process.'],
        ['The reaction becomes endothermic above some temperature', 'The sign of ΔH° does not flip like that.'],
        ['The catalyst is being deactivated, lowering K', 'A catalyst does not set K at all.'],
        ['The reaction quotient is rising with temperature', 'Q is set by composition, not by temperature.'],
      ], 'Which way does van ’t Hoff move K when ΔH° is negative?', 'van ’t Hoff equation'),
      mc('interpretation', 'Two laboratories report K for the same reaction at the same temperature as 4.1 × 10⁻³ and 7.8 × 10⁻³, both carefully measured. What is the most likely explanation?', [
        ['They worked at different ionic strengths and reported concentration quotients rather than activity-based constants', 'Correct — this is exactly the size of discrepancy activity coefficients produce.'],
        ['One of them made an arithmetic error', 'Possible, but a systematic cause fits two careful measurements better.'],
        ['K genuinely varies with the amounts of material used', 'It does not.'],
        ['One used a catalyst', 'A catalyst would not change K.'],
      ], 'What assumption is hidden in writing K with concentrations?', 'Activity'),
    ],
  },
  {
    id: 'pchem-u2-2-2',
    title: 'Phase Equilibria and Colligative Properties',
    core: r`**Two phases are in equilibrium when the chemical potential of the substance is equal in both.** That one condition generates every phase boundary on a phase diagram. Along a boundary, equating $\mathrm{d}\mu$ for the two phases gives the Clapeyron equation, and for a vapour taken as ideal with a volume far exceeding the liquid's, it simplifies to the **Clausius–Clapeyron equation**:

$$\ln\frac{p_2}{p_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)$$

Water boils at 373.15 K under 1.000 bar with $\Delta H_{\text{vap}} = 40.7$ kJ mol⁻¹, so at 353.15 K its vapour pressure is $e^{-0.743} = 0.476$ bar. Run the same relation backwards and two vapour pressures give the enthalpy of vaporisation: this is how most such enthalpies are tabulated.

**Colligative properties depend on how many solute particles there are, not on what they are.** Adding a nonvolatile solute lowers the solvent's chemical potential in the liquid, which depresses the freezing point, raises the boiling point and creates an osmotic pressure. To first order in concentration,

$$\Delta T_b = K_b b,\qquad \Delta T_f = -K_f b,\qquad \Pi = cRT$$

Half a mole of any nonelectrolyte per kilogram of water raises the boiling point by $0.512 \times 0.500 = 0.256$ K. A 0.0100 mol L⁻¹ solution at 298 K develops an osmotic pressure of $10.0 \times 8.314 \times 298 = 24.8$ kPa — about a quarter of an atmosphere per hundredth molar, which is why osmotic pressure is the sensitive member of the family and the one used for molar masses of polymers.

**Electrolytes count their ions.** Sodium chloride at 0.100 mol kg⁻¹ gives 0.200 mol kg⁻¹ of particles, so it depresses the freezing point of water by $1.86 \times 0.100 \times 2 = 0.372$ K. The multiplier is the van ’t Hoff factor $i$, and in practice it falls short of the ideal integer because ions associate: measured $i$ for NaCl near 0.1 mol kg⁻¹ is about 1.87, not 2.00.

**The shortfall is not an experimental defect; it is the Debye–Hückel theory's subject.** An ion is surrounded by a diffuse cloud of opposite charge, which lowers its activity. The limiting law $\log\gamma_\pm = -A|z_+z_-|\sqrt{I}$, with $A = 0.509$ for water at 298 K, is quantitative below about $I = 0.01$ mol kg⁻¹ and increasingly wrong above it; at $I = 0.1$ it overestimates the effect by roughly a third. Every colligative calculation in this note assumes activity coefficients of one, and at the concentrations used that assumption is worth a per cent or two for nonelectrolytes and considerably more for salts.`,
    terms: [
      ['Chemical potential', 'The partial molar Gibbs energy, equal in two phases at equilibrium.'],
      ['Clausius–Clapeyron equation', 'The relation between vapour pressure and temperature along a liquid–vapour boundary, assuming an ideal vapour and a negligible liquid volume.'],
      ['Colligative property', 'A property of a solution that depends on the number density of solute particles rather than on their identity.'],
      ['Osmotic pressure', 'The pressure that must be applied to a solution to stop solvent flowing into it through a semipermeable membrane.'],
      ['Debye–Hückel theory', 'The treatment of an ion’s activity coefficient in terms of the diffuse ionic cloud around it, exact only in the limit of low ionic strength.'],
    ],
    math: [
      [r`\ln\frac{p_2}{p_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)`, 'The Clausius–Clapeyron equation.'],
      [r`\Delta T_b = K_b b,\qquad \Pi = cRT`, 'Boiling-point elevation and osmotic pressure, to first order in concentration.'],
    ],
    example: {
      title: 'Why water boils on a mountain',
      q: 'Water has ΔH_vap = 40.7 kJ/mol and boils at 373.15 K under 1.000 bar. What is its vapour pressure at 353.15 K?',
      a: r`$\ln(p_2/p_1) = -(40700/8.314)(1/353.15 - 1/373.15) = -0.743$, so $p_2 = 0.476$ bar. Equivalently, where the pressure is 0.476 bar — about 6 km up — water boils at 80 °C, and rice does not cook.`,
    },
    pitfall: ['“Osmotic pressure is a property of the membrane.”', 'It is a property of the solution. The membrane only makes the effect visible by letting solvent through and holding solute back; Π = cRT contains nothing about the membrane at all. The same solution against a different semipermeable membrane develops the same osmotic pressure, and a solution with no membrane in sight still has one, in the sense that it is the pressure which would have to be applied to stop solvent entering.'],
    extension: ['Why osmotic pressure is the colligative property used for molar masses', 'Compare the sensitivities at 298 K. A 1.00 g L⁻¹ solution of a polymer of molar mass 100 kg mol⁻¹ is 10⁻⁵ mol L⁻¹. Its freezing-point depression is 1.86 × 10⁻⁵ K, which no ordinary thermometer resolves; its osmotic pressure is 10⁻² × 8.314 × 298 = 24.8 Pa, which is 2.5 mm of water in a capillary and perfectly visible. The factor between them is RT/K_f expressed per unit concentration, and it is roughly 10⁴. The cost is that osmometry needs a membrane the solute genuinely cannot cross and equilibration times measured in hours, and that real polymer solutions deviate from Π = cRT quickly enough that the measurement is made at several concentrations and extrapolated to zero.'],
    checks: [
      { p: 'Water boils at 373.15 K under 1.000 bar with ΔH_vap = 40.7 kJ/mol. What is its vapour pressure at 353.15 K, in bar? Use R = 8.314.', hint: 'The Clausius–Clapeyron equation.', num: 0.4758, tol: 0.005, why: 'ln(p₂/p₁) = −0.743, so p₂ = 0.476 bar — which is why water boils below 100 °C at altitude.' },
      { p: '0.500 mol of a nonvolatile nonelectrolyte is dissolved in 1.00 kg of water, for which Kb = 0.512 K kg/mol. What is the boiling-point elevation, in K?', hint: 'Kb times molality.', num: 0.256, tol: 0.002, why: '0.512 × 0.500 = 0.256 K, independent of what the solute is.' },
    ],
    qs: [
      nq('application', 'What is the osmotic pressure, in kPa, of a 0.0100 mol L⁻¹ solution of a nonelectrolyte at 298 K?', 24.776, 0.05, r`$\Pi = cRT = 10.0\times8.314\times298 = 24.8$ kPa — a quarter of an atmosphere from a hundredth-molar solution.`, 'Osmotic pressure'),
      nq('application', '0.100 mol of NaCl is dissolved in 1.00 kg of water, for which Kf = 1.86 K kg/mol. Taking the van ’t Hoff factor as exactly 2, what is the freezing-point depression, in K?', 0.372, 0.002, r`$1.86\times0.100\times2 = 0.372$ K. The measured value is slightly smaller, because the ions are not fully independent.`, 'Colligative property'),
      nq('application', 'A liquid has a vapour pressure of 0.4758 bar at 353.15 K and 1.000 bar at 373.15 K. What is its enthalpy of vaporisation, in kJ/mol?', 40.69, 0.15, r`Rearranging Clausius–Clapeyron, $\Delta H_{\text{vap}} = -R\ln(p_2/p_1)/(1/T_2-1/T_1) = 40.7$ kJ/mol.`, 'Clausius–Clapeyron equation'),
      mc('concept', 'Why does a nonvolatile solute raise the boiling point of a solvent?', [
        ['Because it lowers the chemical potential of the liquid solvent, so a higher temperature is needed to match the vapour', 'Correct — the whole family of colligative effects follows from this.'],
        ['Because the solute particles physically obstruct evaporation at the surface', 'A surface-blocking picture gives the wrong dependence on concentration.'],
        ['Because dissolving the solute releases heat', 'The effect is the same for endothermic dissolution.'],
        ['Because the solution is denser and denser liquids boil higher', 'Density is not the variable here.'],
      ], 'Which phase has its chemical potential changed by the solute?', 'Chemical potential'),
      mc('transfer', 'You must determine the molar mass of a protein from a 1 g L⁻¹ solution. Which colligative measurement is practical?', [
        ['Osmotic pressure, because at these concentrations it is tens of pascals while the freezing-point depression is tens of microkelvin', 'Correct — the sensitivity differs by about four orders of magnitude.'],
        ['Freezing-point depression, because Kf is large for water', 'Kf = 1.86 is far too small at 10⁻⁵ mol L⁻¹.'],
        ['Boiling-point elevation, because proteins are nonvolatile', 'Nonvolatility is necessary but the effect is immeasurably small.'],
        ['Vapour-pressure lowering measured directly', 'That is the least sensitive of all at this concentration.'],
      ], 'Compare the magnitudes at 10⁻⁵ mol L⁻¹.', 'Osmotic pressure'),
      mc('interpretation', 'A freezing-point measurement gives a van ’t Hoff factor of 1.87 for NaCl at 0.1 mol kg⁻¹ rather than 2.00. How should this be read?', [
        ['As the ionic activity coefficient being below one, which is what Debye–Hückel theory is about', 'Correct — the ions are not independent particles at this concentration.'],
        ['As evidence that NaCl is only 93 % dissociated in water', 'Dissociation is essentially complete; the shortfall is in activity, not in speciation.'],
        ['As experimental error in the temperature measurement', '0.13 in i is far above the precision of such a measurement.'],
        ['As the solute being partly volatile', 'NaCl is not.'],
      ], 'What does an ion’s surrounding charge cloud do to its activity?', 'Debye–Hückel theory'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'pchem-u3-3-1',
    title: 'Rate Laws and Integrated Kinetics',
    core: r`**A rate law is measured, not derived from the balanced equation.** The stoichiometry of a reaction places no constraint at all on the exponents in its **rate law**: the orders are experimental facts about the mechanism, and they can be zero, fractional or negative. The only way to establish a rate law is to vary one concentration at a time and watch what the rate does.

**Each order integrates to a different function of time, and that is the test.** For a reactant consumed with rate $-\mathrm{d}[A]/\mathrm{d}t = k[A]^n$:

$$n=0:\ [A] = [A]_0 - kt \qquad n=1:\ \ln[A] = \ln[A]_0 - kt \qquad n=2:\ \frac{1}{[A]} = \frac{1}{[A]_0} + kt$$

So a straight line in $[A]$, in $\ln[A]$ or in $1/[A]$ identifies the order. The half-lives behave quite differently: first order gives $t_{1/2} = \ln 2/k$, independent of concentration, so a reaction with $k = 2.50\times10^{-3}$ s⁻¹ has a half-life of 277 s whatever you start with, and reaches 90 % conversion at $\ln 10/k = 921$ s. Second order gives $t_{1/2} = 1/(k[A]_0)$, which doubles each time the starting concentration halves: with $k = 0.150$ M⁻¹s⁻¹ from 0.200 M the half-life is 33.3 s, and after 100 s the concentration has fallen to 0.0500 M. Zero order is the extreme case, finishing abruptly: 0.500 M at $k = 1.00\times10^{-3}$ M s⁻¹ is gone in exactly 500 s.

**Concentration dependence of the half-life is the quickest diagnostic in kinetics.** Halve the initial concentration and time the first half-life. If it is unchanged the reaction is first order; if it doubles, second order; if it halves, zero order. No graph is required and no rate constant needs to be known.

**Zero order means something is saturated.** A reaction cannot really be independent of its reactant concentration all the way down. What zero order means is that some other step — a catalyst surface, an enzyme, a photon flux — is working flat out and is the bottleneck, so adding more substrate changes nothing until it runs low. Ethanol metabolism in humans is the standard example: it is zero order over most of the relevant range because alcohol dehydrogenase is saturated, which is why blood alcohol falls by a nearly constant amount per hour rather than by a constant fraction. **This is not advice for any individual.**

**Fitting the wrong order can look convincing over a narrow range.** Over the first 20 % of a reaction, first- and second-order plots are both nearly straight, because every smooth function looks linear if you only watch a little of it. A rate law is worth trusting when it has been checked over at least two or three half-lives, or against initial rates at concentrations differing by a factor of ten.`,
    terms: [
      ['Rate law', 'An experimentally determined expression for the rate in terms of concentrations, whose exponents are not fixed by the stoichiometry.'],
      ['Order', 'The exponent of a concentration in the rate law, which may be zero, fractional or negative.'],
      ['Half-life', 'The time for a reactant to fall to half its concentration, independent of concentration only for first order.'],
      ['Integrated rate law', 'The time dependence obtained by integrating the differential rate law, whose linear plot identifies the order.'],
      ['Saturation', 'The condition in which a step other than reactant encounter limits the rate, giving an apparent zero order.'],
    ],
    math: [
      [r`\ln[A] = \ln[A]_0 - kt,\qquad \frac{1}{[A]} = \frac{1}{[A]_0} + kt`, 'Integrated first- and second-order rate laws.'],
      [r`t_{1/2} = \frac{\ln 2}{k}\ (\text{first order}),\qquad t_{1/2} = \frac{1}{k[A]_0}\ (\text{second order})`, 'Half-lives, and their dependence on concentration.'],
    ],
    example: {
      title: 'One measurement that settles the order',
      q: 'A reaction is run from 0.200 M and then from 0.100 M, and its first half-life is 33 s and then 67 s. What is the order?',
      a: r`The half-life doubles when the concentration halves, so $t_{1/2} \propto 1/[A]_0$ and the reaction is second order. From $t_{1/2} = 1/(k[A]_0)$, $k = 1/(33\times0.200) = 0.15$ M⁻¹s⁻¹. A first-order reaction would have given 33 s both times.`,
    },
    pitfall: ['“The reaction 2A → B must be second order in A.”', 'The stoichiometric coefficient and the order are independent. 2A → B can be first order in A if the slow step consumes one A and a fast step consumes the second; it can be second order if the slow step is a collision between two; it can even be zero order on a saturated catalyst. Reading orders off a balanced equation is the single most common error in kinetics, and the balanced equation is the one piece of information that cannot settle the question.'],
    extension: ['Why ethanol clears at a constant rate rather than a constant fraction', 'Most drugs are cleared by first-order kinetics: a fixed fraction leaves per hour, so the plot of concentration against time is exponential and a half-life can be quoted. Ethanol is different because alcohol dehydrogenase is saturated at blood concentrations well below those that cause intoxication — the Michaelis constant is of order 1 mmol L⁻¹ while intoxicating concentrations are tens of mmol L⁻¹. The enzyme therefore works at essentially V_max, and the concentration falls linearly, by roughly 0.1 to 0.2 g L⁻¹ per hour in adults, with wide variation between people. The consequences are mechanical: doubling the dose doubles the time to clear rather than adding one half-life, and there is no quantity that acts as a half-life at all. This is a description of enzyme kinetics and population averages, and is not advice for any individual.'],
    checks: [
      { p: 'A first-order reaction has k = 2.50 × 10⁻³ s⁻¹. What is its half-life, in s?', hint: 'ln 2 over k.', num: 277.26, tol: 0.5, why: '0.6931/2.50 × 10⁻³ = 277 s, whatever concentration you start from.' },
      { p: 'For that same reaction, how long does 90 % conversion take, in s?', hint: 'The concentration falls to a tenth.', num: 921.03, tol: 1, why: 'ln 10/k = 921 s — three and a third half-lives, not nine times the half-life.' },
    ],
    qs: [
      nq('application', 'A second-order reaction has k = 0.150 M⁻¹s⁻¹ and starts at 0.200 M. What is its half-life, in s?', 33.333, 0.1, r`$t_{1/2} = 1/(k[A]_0) = 1/(0.150\times0.200) = 33.3$ s.`, 'Half-life'),
      nq('application', 'What is the concentration of that reactant, in M, after 100 s?', 0.05, 0.0005, r`$1/[A] = 1/0.200 + 0.150\times100 = 20.0$, so $[A] = 0.0500$ M.`, 'Integrated rate law'),
      nq('application', 'A zero-order reaction has k = 1.00 × 10⁻³ M s⁻¹ and starts at 0.500 M. After how many seconds is the reactant exhausted?', 500, 1, r`$[A]_0/k = 0.500/10^{-3} = 500$ s, and the concentration reaches zero abruptly rather than asymptotically.`, 'Order'),
      mc('concept', 'Why does a first-order half-life not depend on the starting concentration?', [
        ['Because the rate is proportional to the concentration, so the time to lose a fixed fraction is the same at every level', 'Correct — this is what makes a half-life a useful summary only for first order.'],
        ['Because first-order reactions are always fast', 'Rate constants for first-order reactions span many orders of magnitude.'],
        ['Because the concentration cancels in the integration for every order', 'It does not; second and zero order both give concentration-dependent half-lives.'],
        ['Because first-order reactions have only one reactant', 'Having one reactant does not make a reaction first order.'],
      ], 'Think about the fractional rate of change.', 'Half-life'),
      mc('transfer', 'A reaction’s rate is found to be independent of its substrate concentration over a tenfold range. What should you suspect?', [
        ['That something else is limiting — a catalyst, a surface or an enzyme working at capacity', 'Correct — apparent zero order means a saturated bottleneck.'],
        ['That the reaction is not happening at all', 'A zero-order reaction proceeds at a constant, measurable rate.'],
        ['That the rate constant is unusually large', 'The magnitude of k is a separate matter from the order.'],
        ['That the measurement is in error, since a rate must depend on concentration', 'Zero order is common and well understood.'],
      ], 'What makes a rate stop responding to more reactant?', 'Saturation'),
      mc('interpretation', 'A paper reports first-order kinetics from data covering the first 15 % of a reaction. How much weight does that deserve?', [
        ['Little on its own, because first- and second-order plots are both nearly straight over so small a range', 'Correct — the orders separate only after a half-life or more.'],
        ['Full weight, since a straight line on a logarithmic plot is decisive', 'It is decisive only over a sufficient range.'],
        ['None, since kinetics cannot be measured from partial conversion', 'Initial-rate methods are legitimate; the issue is the range of the fit.'],
        ['Full weight if the correlation coefficient exceeds 0.99', 'A high correlation over a short range distinguishes nothing.'],
      ], 'How different are ln[A] and 1/[A] over the first 15 %?', 'Integrated rate law'),
    ],
  },
  {
    id: 'pchem-u3-3-2',
    title: 'Mechanisms, Steady State and Temperature Dependence',
    core: r`**A mechanism is a sequence of elementary steps, and a rate law cannot prove one.** Several mechanisms can predict the same rate law, so the rate law rules out candidates rather than selecting one. What settles a mechanism is a converging set of evidence: the rate law, isotope effects, detected intermediates, stereochemistry and the behaviour of the predicted limits.

**The steady-state approximation is the workhorse.** Assume a reactive intermediate is consumed as fast as it is formed, set $\mathrm{d}[\mathrm{I}]/\mathrm{d}t = 0$, solve for $[\mathrm{I}]$ and substitute. Applied to the **Lindemann mechanism** for a unimolecular gas-phase reaction — activation by collision, then either deactivation or reaction — it gives

$$\text{rate} = \frac{k_1k_2[\mathrm{A}]^2}{k_{-1}[\mathrm{A}]+k_2}$$

which is second order at low pressure and first order at high pressure, from one mechanism with no new assumptions. That change of apparent order with pressure is the mechanism's signature, and it is observed.

**The Michaelis–Menten mechanism is the same mathematics in a different field.** Steady state on the enzyme–substrate complex gives $v = V_{\max}[\mathrm{S}]/(K_M+[\mathrm{S}])$, first order in substrate well below $K_M$ and zero order well above. With $V_{\max} = 1.00\times10^{-3}$ M s⁻¹ and $K_M = 5.00\times10^{-5}$ M, a substrate at $2.00\times10^{-5}$ M reacts at $2.86\times10^{-4}$ M s⁻¹ — 29 % of $V_{\max}$, not 40 %, because the saturation curve is a hyperbola and not a straight line.

**Arrhenius separates the barrier from the attempt frequency, empirically.** $k = Ae^{-E_a/RT}$, so $\ln k$ against $1/T$ is a straight line of slope $-E_a/R$. A rate constant that doubles between 298 K and 308 K implies

$$E_a = \frac{R\ln 2}{1/298 - 1/308} = 52.9\ \text{kJ mol}^{-1}$$

which is the origin of the rule of thumb that rates double for a 10 K rise: it is true for barriers near 50 kJ mol⁻¹ and false elsewhere. With that barrier, a rate constant of $1.00\times10^{-3}$ s⁻¹ at 298 K implies $A = 1.87\times10^{6}$ s⁻¹.

**Transition-state theory gives the barrier a thermodynamic structure.** The Eyring equation $k = (k_BT/h)e^{-\Delta G^\ddagger/RT}$ turns a rate constant into a Gibbs energy of activation — for $k = 1.00\times10^{-3}$ s⁻¹ at 298 K, $\Delta G^\ddagger = 90.1$ kJ mol⁻¹ — and splitting that into $\Delta H^\ddagger - T\Delta S^\ddagger$ explains things Arrhenius cannot. A reaction with a large negative $\Delta S^\ddagger$ is one whose transition state is more ordered than its reactants, which is the quantitative signature of an associative step, and a positive $\Delta S^\ddagger$ marks a dissociative one.

**The activation parameters are a model's parameters, not measurements.** Transition-state theory assumes a quasi-equilibrium with the transition state and a transmission coefficient of one. Where tunnelling matters — hydrogen transfers at low temperature — the Arrhenius plot curves and a fitted $E_a$ becomes temperature-dependent, which is itself the evidence.`,
    terms: [
      ['Elementary step', 'A single molecular event whose rate law does follow from its stoichiometry.'],
      ['Steady-state approximation', 'The assumption that a reactive intermediate’s concentration is constant because it is consumed as fast as it is formed.'],
      ['Lindemann mechanism', 'Collisional activation followed by deactivation or reaction, which predicts a change from second- to first-order kinetics as pressure rises.'],
      ['Arrhenius equation', 'The empirical relation k = A exp(−Ea/RT), whose logarithmic plot against 1/T gives the activation energy.'],
      ['Activation entropy', 'The entropy difference between the transition state and the reactants, which distinguishes associative from dissociative steps.'],
    ],
    math: [
      [r`\text{rate} = \frac{k_1k_2[\mathrm{A}]^2}{k_{-1}[\mathrm{A}]+k_2}`, 'The Lindemann rate law from the steady-state approximation.'],
      [r`k = Ae^{-E_a/RT},\qquad k = \frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}`, 'The Arrhenius and Eyring forms of the temperature dependence.'],
    ],
    example: {
      title: 'Where the ten-degree rule comes from',
      q: 'A rate constant doubles between 298 K and 308 K. What activation energy does that imply?',
      a: r`$E_a = R\ln 2/(1/298 - 1/308) = 8.314\times0.6931/1.0895\times10^{-4} = 52.9$ kJ/mol. The familiar claim that rates double for every 10 K is therefore a statement about barriers near 50 kJ/mol; a 100 kJ/mol barrier nearly quadruples over the same interval.`,
    },
    pitfall: ['“The rate law establishes the mechanism.”', 'It eliminates mechanisms. A rate law of k[A][B] is consistent with a bimolecular collision, with a pre-equilibrium followed by a unimolecular step, and with several longer sequences; all of them predict the same expression. The Lindemann mechanism makes this vivid in reverse: one mechanism predicts two different apparent orders depending on pressure. Deciding between mechanisms needs evidence of a different kind — an intermediate trapped, an isotope effect measured, a predicted limit tested.'],
    extension: ['Why activation entropy tells you what the transition state looks like', 'Arrhenius gives one number per reaction and cannot say why two reactions with the same E_a differ in rate by a factor of a thousand. Eyring splits ΔG‡ into ΔH‡ and ΔS‡, and the entropic part is structural information. A bimolecular association brings two particles into one ordered arrangement and typically carries ΔS‡ near −100 J K⁻¹ mol⁻¹, worth a factor of e^12 ≈ 10⁵ against the rate at 298 K. A unimolecular dissociation loosens the molecule and carries a small positive ΔS‡. So a measured ΔS‡ of −120 J K⁻¹ mol⁻¹ for a reaction written as unimolecular is strong evidence that the mechanism is not unimolecular at all — the solvent or a second molecule is in the transition state. The parameters come from the slope and intercept of ln(k/T) against 1/T, so one temperature series yields both.'],
    checks: [
      { p: 'A rate constant doubles between 298 K and 308 K. What is the activation energy, in kJ/mol? Use R = 8.314.', hint: 'R ln 2 over the difference of reciprocal temperatures.', num: 52.89, tol: 0.1, why: '8.314 × 0.6931/(1/298 − 1/308) = 52.9 kJ/mol — the barrier behind the ten-degree rule of thumb.' },
      { p: 'An enzyme has Vmax = 1.00 × 10⁻³ M/s and KM = 5.00 × 10⁻⁵ M. At a substrate concentration of 2.00 × 10⁻⁵ M, what is the rate, as a multiple of 10⁻⁴ M/s?', hint: 'Vmax[S]/(KM + [S]).', num: 2.857, tol: 0.005, why: '10⁻³ × 2 × 10⁻⁵/(7 × 10⁻⁵) = 2.86 × 10⁻⁴ M/s, which is 29 % of Vmax at 40 % of KM.' },
    ],
    qs: [
      nq('application', 'In the low-pressure limit of the Lindemann mechanism, what is the overall order of the reaction in A?', 2, 0.05, r`With $k_{-1}[\mathrm{A}] \ll k_2$ the denominator is constant, so the rate goes as $[\mathrm{A}]^2$: second order.`, 'Lindemann mechanism'),
      nq('application', 'A reaction has k = 1.00 × 10⁻³ s⁻¹ at 298 K with Ea = 52.89 kJ/mol. What is the pre-exponential factor, as a multiple of 10⁶ s⁻¹?', 1.867, 0.02, r`$A = ke^{E_a/RT} = 10^{-3}e^{21.35} = 1.87\times10^{6}$ s⁻¹.`, 'Arrhenius equation'),
      nq('application', 'For that same rate constant at 298 K, what is ΔG‡ in kJ/mol? Use kB = 1.380649 × 10⁻²³ J/K and h = 6.62607 × 10⁻³⁴ J s.', 90.1, 0.15, r`$k_BT/h = 6.21\times10^{12}$ s⁻¹, so $\Delta G^\ddagger = RT\ln(6.21\times10^{12}/10^{-3}) = 90.1$ kJ/mol.`, 'Activation entropy'),
      mc('concept', 'What does the steady-state approximation actually assume?', [
        ['That the intermediate is consumed as fast as it is formed, so its concentration barely changes', 'Correct — it converts a differential equation into an algebraic one.'],
        ['That the intermediate is at equilibrium with the reactants', 'That is the stronger pre-equilibrium assumption, a special case of this.'],
        ['That the first step is rate-determining', 'No step needs to be rate-determining for the approximation to hold.'],
        ['That the intermediate is present in measurable amount', 'The approximation works best when it is not.'],
      ], 'What is set to zero, and what is not?', 'Steady-state approximation'),
      mc('transfer', 'A reaction written as a unimolecular decomposition is found to have ΔS‡ = −120 J K⁻¹ mol⁻¹. What does that suggest?', [
        ['That the transition state is more ordered than the reactant, so something else — a solvent molecule or a second substrate — is involved', 'Correct — a genuine unimolecular step has a small positive ΔS‡.'],
        ['That the reaction has an unusually high enthalpy barrier', 'ΔH‡ is a separate parameter and is not implicated.'],
        ['That the measurement is in error, since ΔS‡ cannot be negative', 'Large negative activation entropies are common for associative steps.'],
        ['That tunnelling is significant', 'Tunnelling shows up as curvature in the Arrhenius plot, not as a negative ΔS‡.'],
      ], 'What has to become more ordered for ΔS‡ to be this negative?', 'Activation entropy'),
      mc('interpretation', 'A gas-phase decomposition is second order at 1 mbar and first order at 1 bar. What is the best reading?', [
        ['One mechanism with collisional activation, whose apparent order changes with pressure exactly as Lindemann predicts', 'Correct — this is the mechanism’s signature, not two mechanisms.'],
        ['Two competing mechanisms, one dominating at each pressure', 'Possible in principle, but the single Lindemann mechanism already predicts both limits.'],
        ['An experimental artefact from pressure-dependent detection', 'The effect is reproducible and quantitatively predicted.'],
        ['A change in the activation energy with pressure', 'Ea is not pressure-dependent in this way.'],
      ], 'Which mechanism predicts two orders in two limits?', 'Lindemann mechanism'),
    ],
  },
];
