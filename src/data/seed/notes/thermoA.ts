import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Thermodynamics Units 1–2: the laws and entropy.
 * Constants used throughout: R = 8.314 J/(mol·K), T(K) = T(°C) + 273.15,
 * water c = 4186 J/(kg·K), ice L_f = 3.34 × 10⁵ J/kg, water L_v = 2.26 × 10⁶ J/kg.
 */
export const thermoA: NoteSpec[] = [
  {
    id: 'thermo-u1-1-1',
    title: 'Temperature and the Zeroth Law',
    core: r`Two bodies in thermal contact exchange energy until nothing more changes: they are in **thermal equilibrium**. The **zeroth law** says that if A is in equilibrium with C and B is in equilibrium with C, then A and B are in equilibrium with each other. That transitivity is what lets a third body, a thermometer, assign one number, the **temperature**, to everything it agrees with.

**Scales.** The Kelvin scale is absolute: $T(\text{K})=T(^\circ\text{C})+273.15$ and $T(^\circ\text{F})=\tfrac95T(^\circ\text{C})+32$. The two common scales cross at $-40^\circ$.

**The ideal-gas thermometer.** At low pressure every gas obeys $PV=nRT$ with $R=8.314$ J/(mol K). A constant-volume gas thermometer defines
$$T=273.16\ \text{K}\times\frac{P}{P_\text{tp}},$$
where $P_\text{tp}$ is its pressure at the triple point of water. As the pressure is lowered, all gases give the same reading, so the scale depends on no particular substance.

**Mixing.** Two equal masses of the same liquid at 20 °C and 80 °C settle at 50 °C, because the heat lost by one equals the heat gained by the other.

**Example numbers.** One mole of ideal gas at 273.15 K and 101 325 Pa occupies $RT/P\approx22.41$ L.`,
    terms: [
      ['Thermal equilibrium', 'The state in which bodies in contact no longer exchange net energy as heat.'],
      ['Zeroth law', 'Equilibrium with a common third body implies equilibrium with each other.'],
      ['Temperature', 'The property that is equal for bodies in thermal equilibrium.'],
      ['Kelvin scale', 'The absolute scale, with zero at absolute zero and 273.16 K at the triple point of water.'],
      ['Ideal gas', 'A gas obeying PV = nRT, the limit of every real gas at low pressure.'],
    ],
    math: [
      [r`PV=nRT`, 'Ideal-gas equation of state.'],
      [r`T=273.16\ \text{K}\cdot\frac{P}{P_\text{tp}}`, 'Constant-volume gas thermometer.'],
    ],
    example: {
      title: 'Reading a gas thermometer',
      q: r`A constant-volume gas thermometer reads 1.366 times its triple-point pressure. What is the temperature?`,
      a: r`$T=273.16\times1.366\approx373.14$ K, which is about 100 °C.`,
    },
    pitfall: ['“Temperature measures how much heat a body contains.”', 'Bodies do not contain heat. Temperature decides the direction of heat flow; the energy stored is internal energy.'],
    extension: ['Why a triple point?', 'Solid, liquid and vapour coexist at only one pressure and temperature, so the triple point is reproducible anywhere without needing to fix the pressure.'],
    checks: [
      { p: 'What is 25 °C in kelvin? Two decimals.', hint: 'Add 273.15.', num: 298.15, tol: 0.01, why: '25 + 273.15 = 298.15 K.' },
      { p: 'A gas thermometer reads 1.366 times its triple-point pressure. What is T in kelvin? Two decimals.', hint: r`$T=273.16\,P/P_\text{tp}$.`, num: 373.14, tol: 0.01, why: '273.16 × 1.366 ≈ 373.14 K.' },
    ],
    qs: [
      nq('application', 'At what temperature in °C do the Celsius and Fahrenheit scales read the same number?', -40, 0, r`$x=\tfrac95x+32$ gives $x=-40$.`, 'Temperature scales'),
      nq('application', 'What volume in litres does 1 mol of ideal gas occupy at 273.15 K and 101 325 Pa? Two decimals.', 22.41, 0.01, r`$V=RT/P=8.314\times273.15/101325\approx0.02241$ m³.`, 'Ideal-gas law'),
      nq('application', 'Equal masses of water at 20 °C and 80 °C are mixed in an insulated cup. What is the final temperature in °C?', 50, 0, r`$mc(T-20)=mc(80-T)$ gives $T=50$.`, 'Thermal equilibrium'),
      mc('concept', 'What does the zeroth law make possible?', [
        ['Using a thermometer to compare bodies that never touch', 'Correct.'],
        ['Converting heat fully into work', 'That is forbidden by the second law.'],
        ['Reaching absolute zero', 'The third law says this cannot be done in finitely many steps.'],
        ['Defining internal energy', 'That comes from the first law.'],
      ], 'Transitivity lets a third body stand for all bodies it agrees with.', 'Zeroth law'),
      mc('transfer', 'A cold thermometer is dipped into a small drop of hot water. Why may its reading be lower than the drop’s original temperature?', [
        ['The thermometer takes heat from the drop, so they settle at a temperature in between', 'Correct.'],
        ['Thermometers always read low', 'A good thermometer reads its own temperature correctly.'],
        ['The zeroth law fails for small drops', 'It holds; the drop simply cools.'],
        ['Water has no temperature until it boils', 'Every body in equilibrium has a temperature.'],
      ], 'The thermometer reads the shared equilibrium temperature, not the drop’s earlier one.', 'Thermal contact'),
      mc('interpretation', 'Gas thermometers filled with different gases disagree slightly at high pressure but agree as the pressure tends to zero. What does this show?', [
        ['All gases approach ideal behaviour at low pressure, so the limit defines a substance-independent scale', 'Correct.'],
        ['The thermometers are broken at high pressure', 'They work; real gases simply deviate from PV = nRT.'],
        ['Temperature depends on the gas used', 'The limit is the same for every gas.'],
        ['Pressure and temperature are unrelated', 'At fixed volume P is proportional to T in the limit.'],
      ], 'The ideal-gas limit is universal.', 'Ideal-gas temperature'),
    ],
  },
  {
    id: 'thermo-u1-1-2',
    title: 'First Law, Work and Heat',
    core: r`Energy is conserved, and for a closed system it changes in two ways: by **heat** $Q$ flowing in and by **work** $W$ done by the system on its surroundings:
$$\Delta U=Q-W .$$
The **internal energy** $U$ is a state function: it depends only on the state. Heat and work are not; they depend on the path.

**Work on a P–V diagram.** A gas expanding against pressure $P$ does $W=\int P\,dV$, the area under the path.
- *Isobaric:* $W=P\Delta V$.
- *Isochoric:* $W=0$, so $Q=\Delta U$.
- *Isothermal ideal gas:* $\Delta U=0$ and $W=Q=nRT\ln(V_2/V_1)$.
- *Adiabatic:* $Q=0$, so $W=-\Delta U$.

**Ideal-gas internal energy.** $U$ depends on $T$ alone: $\Delta U=nC_V\Delta T$, with $C_V=\tfrac32R$ for a monatomic gas and $C_P=C_V+R$.

**Example numbers.** One mole at 300 K doubling its volume isothermally does $8.314\times300\ln2\approx1729$ J of work and absorbs the same heat.`,
    terms: [
      ['Internal energy', 'The energy stored in a system’s microscopic motions and interactions; a state function.'],
      ['Heat', 'Energy transferred because of a temperature difference.'],
      ['Work', 'Energy transferred by a macroscopic force through a displacement, such as a moving piston.'],
      ['State function', 'A quantity fixed by the state alone, independent of how the state was reached.'],
      ['Adiabatic process', 'A process with no heat exchange, Q = 0.'],
    ],
    math: [
      [r`\Delta U=Q-W,\qquad W=\int_{V_1}^{V_2}P\,dV`, 'First law with work done by the system.'],
      [r`W_\text{iso}=nRT\ln\frac{V_2}{V_1}`, 'Isothermal work of an ideal gas.'],
    ],
    example: {
      title: 'Heating at constant volume',
      q: r`How much heat raises 2 mol of a monatomic ideal gas by 10 K at constant volume?`,
      a: r`$Q=\Delta U=nC_V\Delta T=2\times1.5\times8.314\times10\approx249.4$ J.`,
    },
    pitfall: ['“An isothermal process involves no heat.”', 'An isothermal ideal gas has ΔU = 0, so all the work it does is supplied as heat. No heat is the adiabatic case.'],
    extension: ['Sign conventions', 'Chemists often write ΔU = Q + W with W the work done on the system. The physics is the same; only the sign of W flips.'],
    checks: [
      { p: 'A gas absorbs 500 J of heat and does 200 J of work. What is ΔU in joules?', hint: r`$\Delta U=Q-W$.`, num: 300, tol: 0, why: '500 − 200 = 300 J.' },
      { p: 'One mole of ideal gas at 300 K doubles its volume isothermally. How much work does it do, in joules? Nearest joule.', hint: r`$nRT\ln2$.`, num: 1729, tol: 1, why: '8.314 × 300 × ln 2 ≈ 1729 J.' },
    ],
    qs: [
      nq('application', 'A gas at a constant 2 × 10⁵ Pa expands by 0.003 m³. How much work does it do, in joules?', 600, 0, r`$W=P\Delta V=600$ J.`, 'Isobaric work'),
      nq('application', 'How much heat in joules raises 2 mol of monatomic ideal gas by 10 K at constant volume? One decimal.', 249.4, 0.1, r`$Q=nC_V\Delta T=2\times1.5R\times10\approx249.4$ J.`, 'Heat capacity'),
      nq('application', 'One mole of monatomic ideal gas is compressed adiabatically with 1000 J of work done on it. By how many kelvin does it warm? Two decimals.', 80.19, 0.01, r`$\Delta U=1000$ J $=\tfrac32R\Delta T$, so $\Delta T\approx80.19$ K.`, 'Adiabatic process'),
      mc('concept', 'Why is U a state function while Q and W are not?', [
        ['The same change of state can be reached by paths that split the energy differently between heat and work', 'Correct.'],
        ['U is always zero', 'Only its changes matter, but it is not zero.'],
        ['Q and W are measured in different units', 'Both are in joules.'],
        ['Heat is not a form of energy transfer', 'It is.'],
      ], 'Only the sum Q − W is fixed by the end states.', 'State functions'),
      mc('transfer', 'An ideal gas expands into a vacuum inside an insulated box. What happens to its temperature?', [
        ['It stays the same, because Q = 0 and W = 0, so ΔU = 0', 'Correct.'],
        ['It falls, because the gas does work', 'Against a vacuum no work is done.'],
        ['It rises, because the volume grows', 'Volume alone does not set U for an ideal gas.'],
        ['It falls to absolute zero', 'Nothing removes energy.'],
      ], 'Free expansion leaves the internal energy, and so an ideal gas’s temperature, unchanged.', 'Free expansion'),
      mc('interpretation', 'Two paths join the same states on a P–V diagram, and path A encloses more area beneath it. What can you conclude?', [
        ['The gas does more work and absorbs more heat along path A, by the same extra amount', 'Correct.'],
        ['ΔU is larger along A', 'ΔU is the same for both.'],
        ['Path A must be adiabatic', 'Nothing says so.'],
        ['The paths cannot both exist', 'Many paths join two states.'],
      ], 'W is the area under the path, and Q = ΔU + W.', 'Path dependence'),
    ],
  },
  {
    id: 'thermo-u1-1-3',
    title: 'Second Law',
    core: r`The first law allows any process that conserves energy. The **second law** says which of them actually happen.

**Kelvin–Planck statement.** No cycle can take heat from a single reservoir and turn it entirely into work. Every engine must reject some heat $Q_c$ to a colder reservoir.

**Clausius statement.** No cycle can move heat from a colder body to a hotter one with no other effect. A refrigerator needs work.

The two statements are equivalent: a device breaking one could be combined with an ordinary engine or refrigerator to break the other.

**Efficiency.** An engine taking $Q_h$ from a hot reservoir and rejecting $Q_c$ does $W=Q_h-Q_c$, with
$$e=\frac{W}{Q_h}=1-\frac{Q_c}{Q_h}\le1-\frac{T_c}{T_h}.$$
The bound, the **Carnot efficiency**, is reached only by a reversible engine, and depends only on the two temperatures.

**Example numbers.** Between 100 °C and 0 °C no engine can beat $1-273.15/373.15\approx0.268$.`,
    terms: [
      ['Heat reservoir', 'A body so large that heat flowing in or out does not change its temperature.'],
      ['Kelvin–Planck statement', 'No cycle turns heat from one reservoir entirely into work.'],
      ['Clausius statement', 'Heat does not flow from cold to hot unaided.'],
      ['Thermal efficiency', 'Work out divided by heat taken in, W/Q_h.'],
      ['Carnot efficiency', 'The largest possible efficiency, 1 − T_c/T_h.'],
    ],
    math: [
      [r`e=\frac{W}{Q_h}=1-\frac{Q_c}{Q_h}`, 'Efficiency of any engine.'],
      [r`e\le e_C=1-\frac{T_c}{T_h}`, 'Carnot bound, temperatures in kelvin.'],
    ],
    example: {
      title: 'Checking a claim',
      q: r`An inventor claims an engine with efficiency 0.6 running between 500 K and 300 K. Is it possible?`,
      a: r`The Carnot limit is $1-300/500=0.4$. The claim exceeds it, so the engine would break the second law.`,
    },
    pitfall: ['“Better engineering could reach 100 % efficiency.”', 'The Carnot bound is set by the reservoir temperatures, not by friction. Even a perfect engine must reject heat.'],
    extension: ['Why kelvin?', 'The ratio Q_c/Q_h of a reversible engine defines the thermodynamic temperature scale; it agrees with the ideal-gas scale, which is why only kelvin works in 1 − T_c/T_h.'],
    checks: [
      { p: 'An engine takes in 1000 J and rejects 600 J per cycle. What is its efficiency?', hint: r`$e=1-Q_c/Q_h$.`, num: 0.4, tol: 0.001, why: '1 − 600/1000 = 0.4.' },
      { p: 'What is the Carnot efficiency between 600 K and 300 K?', hint: r`$1-T_c/T_h$.`, num: 0.5, tol: 0.001, why: '1 − 300/600 = 0.5.' },
    ],
    qs: [
      nq('application', 'What is the largest possible efficiency of an engine between 500 K and 300 K?', 0.4, 0.001, r`$1-300/500=0.4$.`, 'Carnot bound'),
      nq('application', 'An engine of efficiency 0.3 does 600 J of work per cycle. How much heat in joules does it reject per cycle?', 1400, 0, r`$Q_h=600/0.3=2000$ J, so $Q_c=1400$ J.`, 'Energy balance'),
      nq('application', 'What is the Carnot efficiency between 100 °C and 0 °C? Four decimals.', 0.268, 0.0005, r`$1-273.15/373.15\approx0.2680$.`, 'Carnot bound'),
      mc('concept', 'What does the Kelvin–Planck statement forbid?', [
        ['A cycle whose only effect is to turn heat from one reservoir entirely into work', 'Correct.'],
        ['Turning work entirely into heat', 'Friction does that easily.'],
        ['Any engine with efficiency above 0.5', 'The limit depends on the temperatures.'],
        ['Heat flowing from hot to cold', 'That happens spontaneously.'],
      ], 'Some heat must always be rejected.', 'Kelvin–Planck statement'),
      mc('transfer', 'Suppose a device moved heat from cold to hot with no work. Why would that let you break the Kelvin–Planck statement too?', [
        ['Run an ordinary engine and let the device return its rejected heat to the hot reservoir, so the net effect is heat from one reservoir turned into work', 'Correct.'],
        ['It would not; the statements are independent', 'They are equivalent.'],
        ['It would cool the universe to absolute zero', 'Nothing in the argument requires that.'],
        ['It would make the engine’s work negative', 'The work is unchanged.'],
      ], 'The two statements stand or fall together.', 'Equivalence of statements'),
      mc('interpretation', 'Power plants raise boiler temperatures as high as materials allow. Why?', [
        ['A higher T_h raises the Carnot limit 1 − T_c/T_h', 'Correct.'],
        ['Hot steam weighs less', 'Weight is not the issue.'],
        ['It lowers the cold reservoir temperature', 'The cold side is set by the river or air.'],
        ['The first law requires it', 'The first law allows any temperatures.'],
      ], 'Efficiency is bounded by the temperature ratio.', 'Efficiency and temperature'),
    ],
  },
  {
    id: 'thermo-u1-1-4',
    title: 'Third Law',
    core: r`The **third law** (Nernst’s heat theorem, in Planck’s form) says that the entropy of a perfect crystal tends to zero as $T\to0$, and more generally that entropy changes in any isothermal process vanish there.

**Consequences.**
- *Heat capacities vanish.* Since $S(T)=\int_0^TC(T')\,dT'/T'$ must stay finite, $C\to0$ as $T\to0$. For insulating solids the Debye law gives $C=aT^3$ at low temperature, and then $S=aT^3/3=C/3$.
- *Unattainability.* No finite sequence of processes reaches $T=0$; each step of cooling achieves less as the entropy curves close together.
- *Absolute entropies.* With $S(0)=0$, measured heat capacities and latent heats give absolute entropies of substances.

**Residual entropy.** Crystals that freeze in disorder keep some entropy at 0 K. Carbon monoxide molecules can point either way, so a mole of randomly oriented molecules keeps $R\ln2\approx5.76$ J/(mol K).

**Example numbers.** If $C=0.5$ J/(mol K) at 10 K under the Debye law, then at 5 K it is $0.5/8=0.0625$ J/(mol K).`,
    terms: [
      ['Third law', 'Entropy changes vanish, and a perfect crystal’s entropy tends to zero, as T → 0.'],
      ['Nernst heat theorem', 'The original form: isothermal entropy changes tend to zero at absolute zero.'],
      ['Debye T³ law', 'The low-temperature heat capacity of an insulating solid, C = aT³.'],
      ['Unattainability', 'Absolute zero cannot be reached in finitely many steps.'],
      ['Residual entropy', 'Entropy remaining at 0 K in a crystal frozen with disorder.'],
    ],
    math: [
      [r`S(T)=\int_0^T\frac{C(T')}{T'}\,dT'`, 'Absolute entropy from the heat capacity.'],
      [r`C=aT^3\ \Rightarrow\ S=\frac{aT^3}{3}`, 'Debye law and its entropy.'],
    ],
    example: {
      title: 'Entropy from the Debye law',
      q: r`A solid has $C=aT^3$ with $a=2\times10^{-4}$ J/(mol K⁴). What is its entropy at 15 K?`,
      a: r`$S=aT^3/3=2\times10^{-4}\times3375/3=0.225$ J/(mol K).`,
    },
    pitfall: ['“The third law says nothing can be cold.”', 'It says absolute zero cannot be reached in finitely many steps; laboratories reach microkelvin and below.'],
    extension: ['Glasses', 'A glass is frozen disorder, so like CO it keeps residual entropy; the third law in Planck’s form applies only to substances in internal equilibrium.'],
    checks: [
      { p: 'Under the Debye law C = 0.5 J/(mol K) at 10 K. What is C at 5 K?', hint: 'C scales as T³.', num: 0.0625, tol: 0.0001, why: '0.5 × (1/2)³ = 0.0625.' },
      { p: 'With C = 0.5 J/(mol K) at 10 K on the Debye law, what is S at 10 K? Three decimals.', hint: 'S = C/3.', num: 0.167, tol: 0.001, why: '0.5/3 ≈ 0.167 J/(mol K).' },
    ],
    qs: [
      nq('application', 'What residual entropy in J/(mol K) has a mole of molecules each frozen at random in one of two orientations? Two decimals.', 5.76, 0.01, r`$R\ln2\approx5.76$.`, 'Residual entropy'),
      nq('application', 'Under the Debye law, by what factor does the heat capacity grow from 10 K to 20 K?', 8, 0, r`$(20/10)^3=8$.`, 'Debye law'),
      nq('application', 'A solid has C = aT³ with a = 2 × 10⁻⁴ J/(mol K⁴). What is its entropy at 15 K in J/(mol K)? Three decimals.', 0.225, 0.001, r`$S=aT^3/3=0.225$.`, 'Absolute entropy'),
      mc('concept', 'Why must heat capacities tend to zero as T → 0?', [
        ['Otherwise the integral of C/T from 0 would diverge and the entropy would be infinite', 'Correct.'],
        ['Because atoms stop existing at 0 K', 'They remain, in their ground state.'],
        ['Because the first law requires it', 'The first law says nothing about C at low T.'],
        ['Because heat flows only from cold to hot there', 'Heat still flows from hot to cold.'],
      ], 'A finite S(T) needs C/T integrable at 0.', 'Vanishing heat capacity'),
      mc('transfer', 'A cooling method removes a fixed fraction of the remaining entropy difference at each step. What does the third law suggest?', [
        ['Each step lowers T less, so infinitely many steps would be needed to reach 0 K', 'Correct.'],
        ['Zero is reached after a few steps', 'That contradicts unattainability.'],
        ['The temperature rises after enough steps', 'It keeps falling.'],
        ['The method fails at once', 'It works, ever more slowly.'],
      ], 'The entropy curves meet at T = 0, so the steps shrink.', 'Unattainability'),
      mc('interpretation', 'Measured entropy of solid CO comes out about R ln 2 lower than the value from spectroscopy. What does that indicate?', [
        ['The crystal froze with random molecular orientations that calorimetry cannot see', 'Correct.'],
        ['The third law is false', 'It holds for crystals in internal equilibrium.'],
        ['The calorimeter is broken', 'The difference has a clear physical cause.'],
        ['CO has no entropy', 'It has plenty at room temperature.'],
      ], 'Residual entropy is disorder locked in at low temperature.', 'Residual entropy'),
    ],
  },
  {
    id: 'thermo-u2-2-1',
    title: 'Clausius Definition',
    core: r`For a reversible process Clausius defined the change in **entropy**
$$dS=\frac{\delta Q_\text{rev}}{T}.$$
Because $\oint\delta Q_\text{rev}/T=0$ around every reversible cycle, $S$ is a state function.

**Clausius inequality.** For any cycle, $\oint\delta Q/T\le0$, with equality only when it is reversible. An engine taking 1000 J at 500 K and rejecting 700 J at 300 K has $\oint\delta Q/T=2-2.333=-0.333$ J/K: allowed, and irreversible.

**Using the definition.** To find $\Delta S$ between two states, invent any *reversible* path between them and integrate $\delta Q_\text{rev}/T$ along it, even if the real process was irreversible.
- A reservoir at $T$ receiving $Q$: $\Delta S=Q/T$.
- Melting 1 kg of ice at 273.15 K: $3.34\times10^5/273.15\approx1223$ J/K.
- An ideal gas expanding isothermally: $\Delta S=nR\ln(V_2/V_1)$.

For any process $dS\ge\delta Q/T$, so an isolated system’s entropy can only stay the same or increase.`,
    terms: [
      ['Entropy', 'The state function with dS = δQ_rev/T.'],
      ['Reversible process', 'An idealised process that can be run backwards, leaving no change anywhere.'],
      ['Clausius inequality', '∮δQ/T ≤ 0 for any cycle.'],
      ['Latent heat', 'Heat absorbed at constant temperature during a phase change.'],
      ['Isolated system', 'A system exchanging neither energy nor matter with its surroundings.'],
    ],
    math: [
      [r`\Delta S=\int\frac{\delta Q_\text{rev}}{T}`, 'Entropy change along a reversible path.'],
      [r`\oint\frac{\delta Q}{T}\le0`, 'Clausius inequality.'],
    ],
    example: {
      title: 'Boiling water',
      q: r`What is the entropy change when 1 kg of water boils at 373.15 K? ($L_v=2.26\times10^6$ J/kg.)`,
      a: r`The heat enters at constant temperature: $\Delta S=2.26\times10^6/373.15\approx6057$ J/K.`,
    },
    pitfall: ['“For an irreversible process, use the actual heat to find ΔS.”', 'ΔS uses a reversible path between the same end states. The actual Q/T underestimates it.'],
    extension: ['Entropy as a coordinate', 'Since S is a state function, any state can be labelled by (T, S); a reversible cycle is then a closed loop on a T–S diagram whose area is the net heat.'],
    checks: [
      { p: 'A reservoir at 250 K receives 1000 J. What is its entropy change, in J/K?', hint: r`$Q/T$.`, num: 4, tol: 0.001, why: '1000/250 = 4 J/K.' },
      { p: 'What is the entropy change when 1 kg of ice melts at 273.15 K, in J/K? One decimal.', hint: r`$L_f/T$ with $L_f=3.34\times10^5$ J/kg.`, num: 1222.8, tol: 0.1, why: '3.34 × 10⁵/273.15 ≈ 1222.8 J/K.' },
    ],
    qs: [
      nq('application', 'What is the entropy change in J/K when 1 kg of water boils at 373.15 K (L_v = 2.26 × 10⁶ J/kg)? Nearest whole number.', 6057, 1, r`$2.26\times10^6/373.15\approx6057$ J/K.`, 'Entropy of a phase change'),
      nq('application', 'An engine takes 1000 J at 500 K and rejects 700 J at 300 K each cycle. What is ∮δQ/T in J/K? Three decimals.', -0.333, 0.001, r`$1000/500-700/300\approx-0.333$.`, 'Clausius inequality'),
      nq('application', 'What is ΔS in J/K when 1 mol of ideal gas doubles its volume isothermally? Three decimals.', 5.763, 0.001, r`$R\ln2\approx5.763$.`, 'Isothermal expansion'),
      mc('concept', 'Why must ΔS be computed along a reversible path?', [
        ['dS = δQ/T holds with equality only for reversible heat; S itself depends only on the end states', 'Correct.'],
        ['Irreversible processes have no entropy', 'They generate entropy.'],
        ['Reversible paths are the only real ones', 'Real processes are irreversible.'],
        ['Because heat is a state function', 'Heat depends on the path.'],
      ], 'Any reversible path between the same states gives the same ΔS.', 'Reversible path'),
      mc('transfer', 'A gas expands freely into a vacuum, doubling its volume at constant temperature. What is its ΔS?', [
        ['nR ln 2, the same as the reversible isothermal expansion between the same states', 'Correct.'],
        ['Zero, since no heat flowed', 'Q = 0 here, but ΔS is not Q/T for an irreversible process.'],
        ['Negative, since the gas does no work', 'Entropy rises.'],
        ['Infinite', 'It is finite.'],
      ], 'Same end states, same ΔS.', 'State function'),
      mc('interpretation', 'Someone measures ∮δQ/T = +0.2 J/K for an engine cycle. What do you conclude?', [
        ['The measurement is wrong or the device is not a closed cycle, because the Clausius inequality forbids a positive value', 'Correct.'],
        ['The engine is very efficient', 'It would beat the Carnot limit.'],
        ['The engine is reversible', 'Reversible gives exactly zero.'],
        ['The temperatures were in Celsius', 'That is a possible error, but the conclusion is that the result cannot stand.'],
      ], 'Real cycles give a negative sum; reversible ones give zero.', 'Clausius inequality'),
    ],
  },
  {
    id: 'thermo-u2-2-2',
    title: 'Entropy Changes',
    core: r`Most entropy changes come from a few standard reversible paths.

**Heating at constant pressure or volume.** With $\delta Q=C\,dT$,
$$\Delta S=C\ln\frac{T_2}{T_1}.$$
Heating 1 kg of water from 20 °C to 80 °C gives $4186\ln(353.15/293.15)\approx779.5$ J/K.

**Ideal gas between any two states.**
$$\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}.$$
A reversible adiabatic process has $\Delta S=0$: it is **isentropic**.

**Mixing.** Letting two different ideal gases fill a shared volume raises the entropy by
$$\Delta S_\text{mix}=-nR\sum_ix_i\ln x_i ,$$
which is $2R\ln2\approx11.53$ J/K for one mole of each. Mixing identical gases changes nothing.

**Phase changes.** $\Delta S=L/T$ at the transition temperature.

**On a T–S diagram** the area under a reversible path is the heat absorbed, just as the area under a P–V path is the work.`,
    terms: [
      ['Isentropic', 'At constant entropy; a reversible adiabatic process.'],
      ['Entropy of mixing', 'The entropy gained when different substances mix, −nRΣx ln x for ideal gases.'],
      ['Mole fraction', 'The fraction x_i of the moles that are of species i.'],
      ['Heat capacity', 'The heat needed per kelvin, C = δQ/dT.'],
      ['T–S diagram', 'A plot of temperature against entropy; areas under reversible paths are heats.'],
    ],
    math: [
      [r`\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}`, 'Ideal-gas entropy change.'],
      [r`\Delta S_\text{mix}=-nR\sum_ix_i\ln x_i`, 'Ideal mixing entropy.'],
    ],
    example: {
      title: 'Heating at constant pressure',
      q: r`What is $\Delta S$ when 1 mol of monatomic ideal gas is heated from 300 K to 600 K at constant pressure?`,
      a: r`$C_P=\tfrac52R$, so $\Delta S=\tfrac52R\ln2\approx14.41$ J/K.`,
    },
    pitfall: ['“Entropy always increases when a system is heated, and decreases when it is cooled.”', 'That is true for the system, but in a cycle the system returns to its start; the total change of the universe is what the second law constrains.'],
    extension: ['Gibbs paradox', 'Mixing two samples of the same gas gives no entropy, while mixing slightly different gases gives the full 2R ln 2. The jump is resolved by treating identical particles as indistinguishable.'],
    checks: [
      { p: 'What is ΔS in J/K when 1 kg of water is heated from 20 °C to 80 °C? One decimal.', hint: r`$mc\ln(T_2/T_1)$ with kelvin temperatures.`, num: 779.5, tol: 0.1, why: '4186 ln(353.15/293.15) ≈ 779.5 J/K.' },
      { p: 'What is the entropy of mixing in J/K for 1 mol each of two different ideal gases? Two decimals.', hint: r`$2R\ln2$.`, num: 11.53, tol: 0.01, why: '2 × 8.314 × ln 2 ≈ 11.53 J/K.' },
    ],
    qs: [
      nq('application', 'What is ΔS in J/K when 2 mol of monatomic ideal gas are heated from 300 K to 600 K at constant volume? Two decimals.', 17.29, 0.01, r`$2\times1.5R\ln2\approx17.29$.`, 'Heating at constant volume'),
      nq('application', 'What is ΔS in J/K when 1 mol of monatomic ideal gas is heated from 300 K to 600 K at constant pressure? Two decimals.', 14.41, 0.01, r`$2.5R\ln2\approx14.41$.`, 'Heating at constant pressure'),
      nq('application', 'One mole of ideal gas expands freely to three times its volume at constant temperature. What is ΔS in J/K? Two decimals.', 9.13, 0.01, r`$R\ln3\approx9.13$.`, 'Volume change'),
      mc('concept', 'Why is a reversible adiabatic process isentropic?', [
        ['No heat flows reversibly, so dS = δQ_rev/T = 0 at every step', 'Correct.'],
        ['The temperature stays constant', 'In an adiabat it changes.'],
        ['The volume stays constant', 'It changes.'],
        ['Entropy is never changed by work', 'Irreversible work, such as stirring, raises it.'],
      ], 'Reversible and adiabatic together give ΔS = 0.', 'Isentropic processes'),
      mc('transfer', 'A gas is compressed adiabatically but irreversibly, with friction in the piston. How does its entropy change?', [
        ['It increases, because friction generates entropy inside', 'Correct.'],
        ['It stays the same, as for any adiabatic process', 'That holds only when reversible.'],
        ['It decreases, because the volume falls', 'The heating from friction outweighs that.'],
        ['It cannot be found', 'Pick a reversible path to the same end state.'],
      ], 'Only reversible adiabats are isentropic.', 'Irreversible adiabats'),
      mc('interpretation', 'A cycle drawn on a T–S diagram is a rectangle traversed clockwise. What does its area represent?', [
        ['The net heat absorbed, which equals the net work done per cycle', 'Correct.'],
        ['The change in internal energy', 'Around a cycle ΔU = 0.'],
        ['The efficiency', 'Efficiency is a ratio of areas.'],
        ['The entropy generated', 'A reversible cycle generates none.'],
      ], '∮T dS = ∮δQ_rev = W for a cycle.', 'T–S diagrams'),
    ],
  },
  {
    id: 'thermo-u2-2-3',
    title: 'Irreversibility',
    core: r`For an isolated system, or for a system together with its surroundings,
$$\Delta S_\text{univ}=\Delta S_\text{sys}+\Delta S_\text{surr}\ge0,$$
with equality only for reversible processes. The excess $S_\text{gen}=\Delta S_\text{univ}$ is the **entropy generated**.

**Heat across a temperature gap.** When $Q$ flows from $T_h$ to $T_c$,
$$S_\text{gen}=Q\Big(\frac1{T_c}-\frac1{T_h}\Big)>0 .$$
1000 J flowing from 400 K to 300 K generates 0.833 J/K.

**Lost work.** Generated entropy is work forgone: with an environment at $T_0$, the work that could have been extracted but was not is $T_0S_\text{gen}$ (the Gouy–Stodola theorem). At $T_0=300$ K that heat flow wastes 250 J.

**Common sources of irreversibility:** heat flow through finite temperature differences, friction, free expansion, unrestrained mixing, and chemical reactions far from equilibrium.

**Mixing hot and cold water.** 1 kg at 80 °C and 1 kg at 20 °C settle at 50 °C and generate $4186[\ln(323.15/353.15)+\ln(323.15/293.15)]\approx36.2$ J/K.`,
    terms: [
      ['Entropy generation', 'The total entropy created in a process, ΔS of the universe.'],
      ['Irreversible process', 'A process that cannot be undone without leaving changes elsewhere.'],
      ['Lost work', 'Work forgone because of irreversibility, T₀S_gen.'],
      ['Surroundings', 'Everything outside the system that exchanges heat or work with it.'],
      ['Dissipation', 'Conversion of ordered energy, such as work, into heat by friction or resistance.'],
    ],
    math: [
      [r`S_\text{gen}=\Delta S_\text{sys}+\Delta S_\text{surr}\ge0`, 'Second law for system plus surroundings.'],
      [r`W_\text{lost}=T_0S_\text{gen}`, 'Gouy–Stodola lost work.'],
    ],
    example: {
      title: 'Cooling in a lake',
      q: r`0.5 kg of water at 90 °C cools to 10 °C in a large lake at 10 °C. What entropy is generated?`,
      a: r`The water: $0.5\times4186\ln(283.15/363.15)\approx-520.8$ J/K. The lake receives $0.5\times4186\times80=167\,440$ J at 283.15 K: $+591.3$ J/K. Total $\approx70.5$ J/K.`,
    },
    pitfall: ['“Entropy can never decrease anywhere.”', 'A system’s entropy can fall, as the cooling water’s does; the surroundings gain more, so the total rises.'],
    extension: ['Exergy', 'Engineers track exergy, the useful work a stream could deliver relative to the environment; every irreversibility destroys exergy at the rate T₀Ṡ_gen.'],
    checks: [
      { p: '1000 J flows from a reservoir at 400 K to one at 300 K. What entropy is generated, in J/K? Three decimals.', hint: r`$Q(1/T_c-1/T_h)$.`, num: 0.833, tol: 0.001, why: '1000 × (1/300 − 1/400) ≈ 0.833 J/K.' },
      { p: 'With the environment at 300 K, how much work in joules is lost in that heat flow?', hint: r`$T_0S_\text{gen}$.`, num: 250, tol: 0.5, why: '300 × 0.833 ≈ 250 J.' },
    ],
    qs: [
      nq('application', 'Equal 1 kg masses of water at 80 °C and 20 °C are mixed. What entropy in J/K is generated? One decimal.', 36.2, 0.1, r`$4186[\ln(323.15/353.15)+\ln(323.15/293.15)]\approx36.2$.`, 'Mixing hot and cold'),
      nq('application', '0.5 kg of water at 90 °C cools to 10 °C in a lake at 10 °C. What total entropy in J/K is generated? One decimal.', 70.5, 0.1, r`$-520.8+591.3\approx70.5$ J/K.`, 'Heat to a reservoir'),
      nq('application', 'Two moles of ideal gas expand freely to double their volume. With the environment at 300 K, how much work in joules is lost? Nearest whole number.', 3458, 1, r`$S_\text{gen}=2R\ln2\approx11.53$ J/K; $T_0S_\text{gen}\approx3458$ J.`, 'Lost work'),
      mc('concept', 'Why does heat flowing from hot to cold generate entropy?', [
        ['The cold body gains Q/T_c, which is more than the Q/T_h the hot body loses', 'Correct.'],
        ['Heat is destroyed on the way', 'Energy is conserved.'],
        ['Both bodies lose entropy', 'The cold one gains.'],
        ['It does not, if the flow is slow', 'Slowness does not remove a finite temperature gap.'],
      ], 'Dividing the same Q by a smaller T gives a larger entropy.', 'Heat flow'),
      mc('transfer', 'Heat must reach a 300 K process from a 1000 K flame. How could less entropy be generated?', [
        ['Run an engine between the flame and the process, using the gap to make work', 'Correct.'],
        ['Insulate the flame', 'Then no heat reaches the process.'],
        ['Send the heat faster', 'Speed does not change the temperature gap.'],
        ['Nothing helps', 'Using the gap reversibly avoids generating entropy.'],
      ], 'A temperature gap is an opportunity for work.', 'Avoiding lost work'),
      mc('interpretation', 'An audit finds that most of a plant’s entropy generation is in its combustion chamber. What does this tell the engineers?', [
        ['The combustion chamber is where most potential work is being lost', 'Correct.'],
        ['The chamber is the most efficient part', 'Generation marks loss.'],
        ['Entropy should be raised elsewhere', 'Generation is never a goal.'],
        ['Nothing, because entropy cannot be measured', 'It is computed from measured heats and temperatures.'],
      ], 'Lost work is T₀ times the entropy generated.', 'Entropy audits'),
    ],
  },
];
