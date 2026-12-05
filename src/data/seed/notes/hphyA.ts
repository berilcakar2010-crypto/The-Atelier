import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Human Physiology Units 1–4: homeostasis, the nervous system, muscle
 * and the endocrine system.
 */
export const hphyA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'hphy-u1-1-1',
    title: 'Set Points, Feedback and Loop Gain',
    core: r`**Physiology is control engineering done in water.** Core temperature stays within a degree of 37 °C, arterial pH within 0.04 of 7.40, plasma sodium within a few per cent of 140 mmol/L — while the inputs that would disturb all three vary by orders of magnitude. **Homeostasis** is not the absence of disturbance; it is the presence of a loop that corrects one. Every loop has the same four parts: a sensor that measures the regulated variable, a comparison against a **set point**, a controller that computes a response, and an effector that changes the variable back.

**Negative feedback has a gain, and the gain is measurable.** Suppose a disturbance would, on its own, move the variable by $\Delta_{\text{open}}$ — the shift you would see with the loop cut. With the loop intact, the controller opposes the shift in proportion to the error that remains, and the algebra gives

$$\Delta_{\text{closed}} = \frac{\Delta_{\text{open}}}{1+G}$$

where $G$ is the **loop gain**. A disturbance that would raise core temperature by 4.0 °C leaves only 0.4 °C of error in a loop with $G = 9$, and the loop has corrected $G/(1+G) = 90$ % of it. Two things follow immediately. First, no negative feedback loop ever drives the error to zero: it needs the residual error as its own input. Second, the gain is what a physiologist should quote when asked how well something is regulated — "tightly" is not a measurement.

**Lag is what turns regulation into oscillation.** The sensor, the signal and the effector all take time, so the correction arrives for an error that has already changed. A loop whose round trip takes $\tau$ tends to oscillate with a period near $4\tau$, which is why a thermostat with a slow sensor hunts around its set point and why shivering and sweating alternate near the edge of thermal comfort rather than meeting in the middle. Raising the gain of a laggy loop makes the oscillation worse, not better — the standard trade of control systems everywhere.

**Positive feedback is rare and always terminated.** Where it appears, it is there to drive a process to completion rather than to a steady value: the sodium current of an action potential, the platelet cascade, the oxytocin loop of labour. Each ends by running out of substrate or by an external event. A positive loop that cannot terminate is a pathology, not a design.

**Set points move.** Fever is not a broken thermostat but a thermostat set higher: the sensors, gain and effectors are intact and defend the new value, which is why a febrile person shivers at 38 °C. A regulated variable whose set point is itself regulated is called **allostasis**, and most long-term adaptation — to altitude, to training, to chronic load — works that way.`,
    terms: [
      ['Homeostasis', 'The maintenance of a regulated variable near a set point by active correction.'],
      ['Set point', 'The value the loop defends, which can itself be reset.'],
      ['Negative feedback', 'A response opposing the direction of the change that provoked it.'],
      ['Loop gain', 'The factor by which a loop reduces a disturbance, so that closed-loop error is the open-loop shift divided by one plus the gain.'],
      ['Lag', 'The round-trip delay of a loop, which sets the period it oscillates at if the gain is pushed too high.'],
    ],
    math: [
      [r`\Delta_{\text{closed}}=\frac{\Delta_{\text{open}}}{1+G}`, 'Residual error from a disturbance under loop gain G.'],
      [r`\text{corrected}=\frac{G}{1+G}`, 'Fraction of the disturbance the loop removes.'],
    ],
    example: {
      title: 'What a gain of 9 buys',
      q: 'A disturbance would raise core temperature by 4.0 °C with the loop cut. The loop gain is 9. What error remains, and what fraction was corrected?',
      a: r`$4.0/(1+9) = 0.4$ °C remains, and $9/10 = 90$ % was corrected. The 0.4 °C is not a failure: it is the signal the controller is working from.`,
    },
    pitfall: ['“Good regulation means no error at all.”', 'A negative feedback loop is driven by its error, so a perfectly corrected variable would switch its own controller off. Zero steady-state error needs an integrating controller, and the body uses those sparingly — the kidney’s handling of sodium over days is the closest thing to one.'],
    extension: ['Why raising the gain can make things worse', 'Gain and lag interact. In a loop with round-trip delay τ, the correction for an error arrives about τ later, by which time the variable has moved on. Above a critical gain the correction reinforces the next deviation instead of opposing it, and the variable oscillates with a period near 4τ. Physiological loops are therefore built with modest gains and fast sensors rather than high gains alone.'],
    checks: [
      { p: 'A disturbance would shift core temperature by 4.0 °C open-loop. The loop gain is 9. How many °C of error remain?', hint: 'Divide by one plus the gain.', num: 0.4, tol: 0.01, why: '4.0/(1 + 9) = 0.4 °C.' },
      { p: 'For that same loop, what percentage of the disturbance has been corrected?', hint: 'The gain over one plus the gain.', num: 90, tol: 0.5, why: '9/10 = 90 %.' },
    ],
    qs: [
      nq('application', 'A disturbance would shift a variable by 5.0 units open-loop, and only 0.25 units of error remain. What is the loop gain?', 19, 0.2, r`$5.0/0.25 = 20 = 1+G$, so $G = 19$.`, 'Loop gain'),
      nq('application', 'A loop has a gain of 24. What percentage of any disturbance survives as steady-state error?', 4, 0.1, r`$100/(1+24) = 4$ %.`, 'Negative feedback'),
      nq('application', 'A feedback loop has a round-trip delay of 20 s. Near what period, in seconds, would it oscillate if its gain were pushed too high?', 80, 1, r`A loop with delay $\tau$ oscillates near $4\tau = 80$ s.`, 'Lag'),
      mc('concept', 'Why can a negative feedback loop never remove a disturbance completely?', [
        ['The residual error is what the controller uses as its input', 'Correct — remove the error and the correction stops.'],
        ['Because sensors are always inaccurate', 'A perfect sensor would not change the algebra.'],
        ['Because effectors are always too weak', 'Weak effectors lower the gain but do not create the principle.'],
        ['Because set points drift continuously', 'Set points can be stable and the residual error still exists.'],
      ], 'Proportional control is driven by error, so some error must remain.', 'Negative feedback'),
      mc('transfer', 'A febrile patient shivers at a core temperature of 38.5 °C, well above the usual set point. What does that tell you about the loop?', [
        ['It is intact and defending a raised set point', 'Correct — shivering at 38.5 °C means 38.5 °C is being treated as too cold.'],
        ['The temperature sensors have failed', 'Failed sensors would not produce a coordinated defence of a higher value.'],
        ['Negative feedback has been replaced by positive feedback', 'A positive loop would run away rather than settle.'],
        ['The loop gain has fallen to zero', 'A gain of zero would leave temperature at the mercy of the environment.'],
      ], 'Fever resets the target; the controller does the rest.', 'Set point'),
      mc('interpretation', 'Two loops regulate the same variable: one has gain 9 and a 2 s delay, the other gain 99 and a 40 s delay. Which is the better regulator in practice?', [
        ['The low-gain fast loop, because the high-gain slow loop will oscillate', 'Correct — gain and lag trade against each other, and the slow loop is likely unstable.'],
        ['The high-gain slow loop, because it leaves one per cent of the error', 'Only if it is stable, which 40 s of delay at that gain makes unlikely.'],
        ['They are equivalent, since only the product of gain and delay matters', 'That product is not the figure of merit.'],
        ['Neither, since loop gain cannot be compared across loops', 'Loop gain is exactly what makes them comparable.'],
      ], 'A regulator that oscillates is worse than one that leaves a small steady error.', 'Lag'),
    ],
  },
  {
    id: 'hphy-u1-1-2',
    title: 'Body Fluid Compartments and Osmolarity',
    core: r`**Where the water is.** About 60 % of the body mass of a lean adult is water, so a 70 kg adult carries roughly 42 L. Of that, two thirds is **intracellular fluid** — about 28 L — and one third **extracellular fluid**, about 14 L. The extracellular pool divides again: roughly a quarter of it, 3.5 L, is plasma, and the rest is interstitial fluid. These are not fixed anatomical facts but population averages that shift with adiposity, age and sex; the useful part is the ratio, which lets you say immediately how a given load distributes.

**What divides the compartments.** Cell membranes are freely permeable to water and not to most solutes, so water moves until **osmolarity** is equal across them. Body fluids sit near 290 mOsm/L. Intracellular and extracellular osmolarity are therefore always nearly identical even though their compositions are nothing alike: the extracellular fluid is a sodium-chloride solution and the intracellular fluid a potassium-and-organic-anion solution, maintained against their gradients by the sodium-potassium pump at a cost of a substantial share of resting metabolism.

**Why that makes the arithmetic simple.** The total osmoles in the body change only when solute is gained or lost. Water alone changes the volume it is dissolved in. A 70 kg adult holds $42 \times 290 = 12\,180$ mOsm, so drinking 2 L of pure water gives $12\,180/44 = 277$ mOsm/L, and the fall is shared by every compartment — the cells swell along with the plasma. Add 2 L of isotonic saline instead and osmolarity does not change at all, so no water crosses any membrane and the whole 2 L stays extracellular. That single contrast explains most of what fluid therapy does, and why the tonicity of an infusion matters more than its volume.

**Pressure gradients act only where membranes hold solute back.** Across the capillary wall, which passes small solutes freely but not albumin, it is the colloid osmotic pressure of plasma protein — around 25 mmHg — that opposes the hydrostatic pressure driving filtration. Starling's description of that balance is why a fall in plasma albumin produces oedema while a fall in plasma sodium does not: sodium equilibrates across the capillary wall, albumin does not.

**Measuring a compartment.** Dilution gives the volume of any compartment you have a marker for: inject a known amount of a substance that distributes only there, wait, and divide the dose by the concentration reached. Deuterated water measures total body water, inulin the extracellular fluid, labelled albumin the plasma volume, and intracellular volume is whatever is left over — which is why it carries the errors of both measurements it is derived from.`,
    terms: [
      ['Total body water', 'All the water in the body, about 60 % of lean body mass.'],
      ['Extracellular fluid', 'The water outside cells, about one third of total body water, divided into plasma and interstitial fluid.'],
      ['Intracellular fluid', 'The water inside cells, about two thirds of total body water.'],
      ['Osmolarity', 'Osmoles of solute per litre of solution, near 290 mOsm/L in body fluids and equal across cell membranes.'],
      ['Osmosis', 'The movement of water across a semipermeable membrane down its own concentration gradient.'],
    ],
    math: [
      [r`\text{TBW}=0.60\times\text{mass}`, 'Total body water of a lean adult, in litres per kilogram of body mass.'],
      [r`C_{\text{new}}=\frac{V_{\text{old}}C_{\text{old}}}{V_{\text{old}}+\Delta V}`, 'Osmolarity after adding ΔV of pure water, since osmoles are unchanged.'],
    ],
    example: {
      title: 'Two litres of water against two litres of saline',
      q: 'A 70 kg adult with 42 L of body water at 290 mOsm/L drinks 2 L of pure water. What is the new osmolarity, and where does the water go?',
      a: r`Osmoles are unchanged at $42\times290 = 12\,180$ mOsm, so the new osmolarity is $12\,180/44 = 276.8$ mOsm/L and the water distributes through every compartment in proportion to its volume. Two litres of isotonic saline would have left osmolarity at 290 and stayed entirely extracellular.`,
    },
    pitfall: ['“Fluid compartments are separated by barriers to water.”', 'They are separated by barriers to solute. Water crosses almost everywhere; it is the solute that cannot follow, which is why tonicity rather than volume decides where an infusion ends up.'],
    extension: ['Why the intracellular volume is the least reliable number', 'Total body water and extracellular fluid are each measured by dilution of a marker, with errors of several per cent. Intracellular volume is their difference, so its absolute error is the sum of theirs on a smaller base — a few per cent on each of 42 L and 14 L becomes a larger relative error on the 28 L difference. Conclusions that rest on a small change in intracellular volume should be treated with suspicion.'],
    checks: [
      { p: 'Estimate the total body water, in litres, of a 70 kg lean adult at 60 % of body mass.', hint: 'Sixty per cent of the mass, read as litres.', num: 42, tol: 0.5, why: '0.60 × 70 = 42 L.' },
      { p: 'If the extracellular fluid is 14 L of that, what is the intracellular volume in litres?', hint: 'The rest of the total.', num: 28, tol: 0.5, why: '42 − 14 = 28 L.' },
    ],
    qs: [
      nq('application', 'Plasma is about one quarter of the extracellular fluid. With 14 L of extracellular fluid, what is the plasma volume in litres?', 3.5, 0.1, r`$14/4 = 3.5$ L.`, 'Extracellular fluid'),
      nq('application', 'A 70 kg adult holds 42 L of body water at 290 mOsm/L. How many mOsm of solute is that in total?', 12180, 20, r`$42\times290 = 12\,180$ mOsm.`, 'Osmolarity'),
      nq('application', 'That adult drinks 2 L of pure water. What is the new osmolarity, in mOsm/L?', 276.8, 0.3, r`Osmoles are unchanged, so $12\,180/44 = 276.8$ mOsm/L.`, 'Osmosis'),
      mc('concept', 'Why are intracellular and extracellular osmolarity almost always equal?', [
        ['Cell membranes pass water freely, so water moves until the two are equal', 'Correct — the equality is enforced by water movement, not by matched compositions.'],
        ['Because the two compartments have the same solutes', 'Their compositions are completely different.'],
        ['Because the sodium-potassium pump equalises them', 'The pump creates and maintains the compositional difference.'],
        ['Because capillary walls are impermeable to water', 'They are highly permeable to water.'],
      ], 'Water is the equaliser; solutes are what differ.', 'Osmolarity'),
      mc('transfer', 'Two litres of isotonic saline are infused. Where does the volume end up, and why?', [
        ['Almost entirely extracellular, because osmolarity is unchanged so no water crosses cell membranes', 'Correct — with no osmotic gradient there is no driving force into cells.'],
        ['Two thirds intracellular, following the usual compartment ratio', 'That ratio applies to water added without solute.'],
        ['Entirely in the plasma, because saline cannot leave the vessels', 'Sodium and water cross the capillary wall readily into the interstitium.'],
        ['Entirely intracellular, because sodium is pumped into cells', 'Sodium is pumped out of cells.'],
      ], 'Tonicity, not volume, decides the destination.', 'Osmosis'),
      mc('interpretation', 'A patient’s plasma albumin falls sharply while plasma sodium is unchanged, and oedema develops. What does that point to?', [
        ['The capillary wall holds albumin back but not sodium, so only albumin sets the colloid osmotic pressure opposing filtration', 'Correct — the oedema follows from which solute the barrier retains.'],
        ['Sodium must also have fallen, undetected', 'The measurement says otherwise, and sodium would not produce this effect anyway.'],
        ['Albumin draws water into cells', 'Albumin does not enter cells or cross their membranes.'],
        ['Oedema is unrelated to plasma protein concentration', 'It is one of the classical causes.'],
      ], 'Ask which barrier retains the solute before predicting where water moves.', 'Extracellular fluid'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'hphy-u2-2-1',
    title: 'The Resting Potential and the Action Potential',
    core: r`**A voltage from a gradient and a permeability.** Separate two solutions of different potassium concentration by a membrane permeable only to potassium, and potassium leaves down its gradient until the electrical field it builds stops it. The potential at that balance is the **equilibrium potential**, given by the Nernst equation, which at 37 °C and for a univalent ion reduces to

$$E_{\text{ion}} = \frac{61.5\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}$$

With potassium at 5 mmol/L outside and 140 inside, $E_K = -89$ mV. With sodium at 145 outside and 15 inside, $E_{Na} = +61$ mV. A real membrane is permeable to both, and the **resting membrane potential** sits where the inward and outward currents cancel — near −70 mV, close to $E_K$ because the resting membrane is some fifty times more permeable to potassium than to sodium. The Goldman equation is the weighted version of Nernst that says exactly this: each ion pulls the membrane potential towards its own equilibrium potential in proportion to its permeability.

**The pump is not what holds the voltage.** The sodium-potassium pump maintains the gradients, and its three-for-two exchange contributes a few millivolts directly, but a cell poisoned with ouabain holds a near-normal resting potential for many minutes while its gradients slowly run down. The voltage is a property of gradients plus permeabilities; the pump is the reason the gradients persist.

**The action potential is a permeability change, not a concentration change.** Depolarise past about −55 mV and voltage-gated sodium channels open; sodium entry depolarises further and opens more of them, a positive feedback that drives the potential towards $E_{Na}$ in under a millisecond. Two things then end it: the sodium channels inactivate — a separate, slower gate closes — and voltage-gated potassium channels open, driving the potential back towards $E_K$ and briefly past the resting value. The number of ions involved is tiny: a single action potential changes intracellular sodium by a fraction of a per cent, which is why a neuron can fire thousands of times without the gradients failing.

**Inactivation sets the ceiling on firing rate.** During the absolute **refractory period** no stimulus will fire the cell, because the sodium channels' inactivation gates have not yet reset; a 2 ms absolute refractory period caps firing at 500 Hz. During the relative refractory period a larger stimulus will do, which is how stimulus intensity gets encoded as frequency. Refractoriness also makes conduction one-directional: the patch of membrane an impulse has just left cannot be re-excited by it.

**Speed comes from myelin.** Conduction velocity rises with axon diameter and, far more sharply, with myelination. In a myelinated axon the current jumps from node to node — saltatory conduction — so velocity is the internodal distance divided by the time spent at each node: 1.5 mm per node at 0.03 ms per node is 50 m/s, against about 1 m/s for an unmyelinated axon of similar calibre.`,
    terms: [
      ['Resting membrane potential', 'The steady voltage across an unstimulated membrane, near −70 mV, set by ion gradients weighted by permeabilities.'],
      ['Equilibrium potential', 'The voltage at which an ion’s electrical and chemical driving forces cancel, given by the Nernst equation.'],
      ['Action potential', 'A self-propagating depolarisation produced by voltage-gated sodium entry and terminated by inactivation and potassium efflux.'],
      ['Refractory period', 'The interval after an action potential during which the cell cannot, or cannot easily, fire again.'],
      ['Conduction velocity', 'The speed an impulse travels along an axon, set by diameter and by myelination.'],
    ],
    math: [
      [r`E_{\text{ion}}=\frac{61.5}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}`, 'Nernst equation in millivolts at 37 °C.'],
      [r`f_{\max}=\frac{1}{t_{\text{refractory}}}`, 'Maximum firing rate from the absolute refractory period.'],
    ],
    example: {
      title: 'The potassium equilibrium potential',
      q: 'Potassium is 5 mmol/L outside the cell and 140 mmol/L inside. What is its equilibrium potential at 37 °C?',
      a: r`$61.5\log_{10}(5/140) = 61.5\times(-1.447) = -89$ mV. The resting potential of about −70 mV is close to this, which is the evidence that the resting membrane is mostly potassium-permeable.`,
    },
    pitfall: ['“An action potential moves sodium and potassium in bulk.”', 'It moves almost nothing. The membrane capacitance is small, so swinging the voltage by 100 mV takes a vanishingly small number of ions — a fraction of a per cent of intracellular sodium per spike. The gradients are a battery that the pump recharges slowly; a spike barely draws on it.'],
    extension: ['Why inactivation and not potassium efflux is what limits firing rate', 'Potassium channels close again quickly once the voltage falls, but the sodium inactivation gate resets only after the membrane has been repolarised for some time. That is why the absolute refractory period tracks sodium channel recovery, and why a cell held slightly depolarised — by a raised extracellular potassium, for instance — becomes inexcitable even though its channels are intact: too many are left inactivated.'],
    checks: [
      { p: 'Potassium is 5 mmol/L outside and 140 mmol/L inside. What is its equilibrium potential in mV at 37 °C?', hint: 'Use 61.5 log10(out/in).', num: -89.0, tol: 0.5, why: '61.5 × log10(5/140) = −89.0 mV.' },
      { p: 'Sodium is 145 mmol/L outside and 15 mmol/L inside. What is its equilibrium potential in mV?', hint: 'Same equation, ratio greater than one.', num: 60.6, tol: 0.5, why: '61.5 × log10(145/15) = +60.6 mV.' },
    ],
    qs: [
      nq('application', 'Calcium is 2 mmol/L outside and 0.0001 mmol/L inside, with a charge of +2. What is its equilibrium potential in mV at 37 °C?', 132.3, 1, r`$\frac{61.5}{2}\log_{10}(20\,000) = 30.75\times4.301 = 132.3$ mV.`, 'Equilibrium potential'),
      nq('application', 'Chloride is 110 mmol/L outside and 10 mmol/L inside, with a charge of −1. What is its equilibrium potential in mV?', -64.0, 0.5, r`$\frac{61.5}{-1}\log_{10}(11) = -61.5\times1.041 = -64.0$ mV.`, 'Equilibrium potential'),
      nq('application', 'A neuron has an absolute refractory period of 2 ms. What is its maximum firing rate, in Hz?', 500, 2, r`$1/0.002 = 500$ Hz.`, 'Refractory period'),
      mc('concept', 'Why does the resting potential sit close to the potassium equilibrium potential rather than midway between it and the sodium one?', [
        ['The resting membrane is far more permeable to potassium than to sodium', 'Correct — each ion pulls in proportion to its permeability.'],
        ['Because potassium is more concentrated inside the cell', 'Concentration sets each equilibrium potential, not the weighting between them.'],
        ['Because the pump moves three sodium for two potassium', 'That contributes a few millivolts, not the bulk of the difference.'],
        ['Because sodium channels are absent at rest', 'They are present but mostly closed, and some leak remains.'],
      ], 'Permeability is the weight in the Goldman equation.', 'Resting membrane potential'),
      mc('transfer', 'Extracellular potassium rises from 5 to 8 mmol/L. Predict the effect on excitability and say why.', [
        ['The cell depolarises, and excitability eventually falls because more sodium channels sit inactivated', 'Correct — a less negative potassium equilibrium potential depolarises the membrane, and sustained depolarisation inactivates sodium channels.'],
        ['The cell hyperpolarises and becomes harder to excite', 'A higher outside concentration makes the potassium equilibrium potential less negative, which depolarises.'],
        ['Nothing changes, since potassium is not involved in the action potential’s rising phase', 'It sets the resting potential, which determines how many sodium channels are available.'],
        ['The action potential becomes larger, because the gradient is steeper', 'The potassium gradient is shallower, not steeper.'],
      ], 'Resting potential decides how many sodium channels are ready.', 'Action potential'),
      mc('interpretation', 'A myelinated axon conducts at 50 m/s and an unmyelinated one of similar diameter at 1 m/s. What is the mechanism of the difference?', [
        ['Current jumps between nodes, so the time cost is paid only at the nodes', 'Correct — saltatory conduction replaces continuous regeneration along the whole membrane.'],
        ['Myelin increases the membrane’s sodium channel density everywhere', 'Sodium channels are concentrated at nodes and sparse under myelin.'],
        ['Myelin raises the axon’s internal ion concentrations', 'Concentrations are unchanged.'],
        ['Myelin makes the axoplasm a better conductor', 'The axoplasm is unaltered; the membrane’s capacitance and leak are what change.'],
      ], 'Velocity is internodal distance divided by nodal delay.', 'Conduction velocity'),
    ],
  },
  {
    id: 'hphy-u2-2-2',
    title: 'Synapses, Summation and Reflex Timing',
    core: r`**One synapse is never enough.** A single excitatory postsynaptic potential in a spinal motor neuron is a few tenths of a millivolt, while the gap between the resting potential of −70 mV and threshold near −55 mV is 15 mV. At 0.5 mV per input, reaching threshold takes about thirty of them acting together. That arithmetic is the whole reason a neuron is a computing element rather than a relay: its output depends on how many inputs arrive, from where, and when.

**Two ways of adding.** **Spatial summation** adds inputs arriving at the same time at different synapses; **temporal summation** adds inputs arriving in quick succession at the same synapse, and works only while the previous potential has not yet decayed, which for a membrane time constant of a few milliseconds means within roughly 10–15 ms. Inhibitory inputs subtract: a −2 mV inhibitory postsynaptic potential cancels four excitatory ones of 0.5 mV. Because the trigger zone is at the axon hillock, inputs close to it count for more than inputs out on the dendrites, where the potential decays before arriving — a weighting the neuron applies without any machinery for it.

**Chemical transmission costs time.** Depolarisation of the terminal opens calcium channels, calcium triggers vesicle fusion, transmitter diffuses across a 20 nm cleft and binds. The whole sequence takes about 0.5 ms, and that **synaptic delay** is the slowest step in a fast reflex. It is also the step that allows modulation: the amount of transmitter released per spike depends on recent activity, which is where short-term plasticity lives.

**A reflex is a timed circuit, and the timing is diagnostic.** In the simplest arc — a stretch receptor, one afferent axon, one synapse in the cord, one motor axon, one muscle — the latency is the sum of three terms: conduction in, synaptic delay, conduction out. With 0.8 m of afferent at 60 m/s, 0.5 ms of synaptic delay and 0.8 m of efferent at 50 m/s, the latency is $13.3 + 0.5 + 16 = 29.8$ ms. Measure a latency much longer than that and the extra time has to be explained: slower conduction points at demyelination, while an extra 1–2 ms per synapse points at a polysynaptic route. Clinical nerve conduction studies are exactly this calculation run backwards, and nothing here is advice for any individual.

**Why monosynaptic reflexes are rare.** Most useful behaviour needs more than one synapse, because a single synapse cannot invert a signal, delay it, or gate it on context. The withdrawal reflex involves interneurons that simultaneously excite flexors and inhibit extensors on the same side — reciprocal inhibition — and the price is a few extra milliseconds of latency.`,
    terms: [
      ['Synapse', 'A junction where one neuron influences another, chemically in about 0.5 ms.'],
      ['Spatial summation', 'Adding inputs arriving simultaneously at different synapses on the same cell.'],
      ['Temporal summation', 'Adding inputs arriving in quick succession at the same synapse, before the previous potential decays.'],
      ['Synaptic delay', 'The roughly 0.5 ms a chemical synapse costs, from terminal depolarisation to postsynaptic response.'],
      ['Reflex arc', 'The sensory-to-motor circuit whose latency is conduction in, plus synaptic delay, plus conduction out.'],
    ],
    math: [
      [r`n=\frac{V_{\text{threshold}}-V_{\text{rest}}}{\text{EPSP}}`, 'Simultaneous inputs needed to reach threshold.'],
      [r`t_{\text{reflex}}=\frac{L_{\text{aff}}}{v_{\text{aff}}}+t_{\text{syn}}+\frac{L_{\text{eff}}}{v_{\text{eff}}}`, 'Latency of a monosynaptic reflex.'],
    ],
    example: {
      title: 'How many inputs reach threshold',
      q: 'The resting potential is −70 mV and threshold is −55 mV. Each excitatory input contributes 0.5 mV. How many simultaneous inputs are needed?',
      a: r`$(70-55)/0.5 = 30$. Fewer will do if some arrive close to the axon hillock, where less of the potential is lost on the way.`,
    },
    pitfall: ['“Inhibition works by cancelling excitation millivolt for millivolt.”', 'Often it does something better. A shunting inhibition that opens chloride channels near the soma lowers the membrane resistance, so the same excitatory current produces a smaller voltage change — it divides the excitation rather than subtracting from it, and a simple sum of millivolts underestimates its effect.'],
    extension: ['What a long reflex latency actually tells you', 'The latency is a sum of three terms with very different sensitivities. Adding a synapse costs 1–2 ms; losing myelin can halve conduction velocity and cost tens of milliseconds over a long limb. So a latency that is slightly long points at the circuit, and one that is grossly long points at the axon. This is mechanism, not a diagnosis, and it is not advice for any individual.'],
    checks: [
      { p: 'The resting potential is −70 mV, threshold −55 mV, and each excitatory input gives 0.5 mV. How many simultaneous inputs reach threshold?', hint: 'Divide the gap by the step.', num: 30, tol: 0.5, why: '15/0.5 = 30 inputs.' },
      { p: 'An axon conducts at 50 m/s over a path of 0.9 m. How many milliseconds does conduction take?', hint: 'Distance over speed, converted to milliseconds.', num: 18, tol: 0.2, why: '0.9/50 = 0.018 s = 18 ms.' },
    ],
    qs: [
      nq('application', 'A monosynaptic reflex has 0.8 m of afferent at 60 m/s, a synaptic delay of 0.5 ms, and 0.8 m of efferent at 50 m/s. What is the latency in ms?', 29.833, 0.05, r`$13.333 + 0.5 + 16 = 29.833$ ms.`, 'Reflex arc'),
      nq('application', 'A myelinated axon has internodes 1.5 mm apart and spends 0.03 ms at each node. What is its conduction velocity in m/s?', 50, 0.5, r`$1.5\times10^{-3}/3\times10^{-5} = 50$ m/s.`, 'Synaptic delay'),
      nq('application', 'An inhibitory input of −2 mV arrives. How many 0.5 mV excitatory inputs does it cancel?', 4, 0.1, r`$2/0.5 = 4$ inputs.`, 'Spatial summation'),
      mc('concept', 'What distinguishes spatial from temporal summation?', [
        ['Spatial summation adds simultaneous inputs at different synapses; temporal summation adds successive inputs at one synapse', 'Correct — one is across space, the other across time.'],
        ['Spatial summation is excitatory and temporal summation inhibitory', 'Both can be either.'],
        ['Spatial summation happens in dendrites, temporal summation in the axon', 'Both occur wherever potentials overlap, and both are read at the trigger zone.'],
        ['Only temporal summation can reach threshold', 'Either can, given enough input.'],
      ], 'The names say where the inputs differ, not what they do.', 'Temporal summation'),
      mc('transfer', 'Two identical excitatory synapses fire together, one on a distal dendrite and one on the soma. Which contributes more at the trigger zone, and why?', [
        ['The somatic one, because the distal potential decays as it spreads to the hillock', 'Correct — passive spread attenuates the distal input.'],
        ['The distal one, because dendrites amplify inputs', 'Passive dendrites attenuate; active ones can boost, but that is not the default.'],
        ['They contribute equally, since both are the same size at their own synapse', 'What matters is their size at the trigger zone.'],
        ['Neither, since only temporal summation reaches the trigger zone', 'Spatial summation is read at the trigger zone like any other input.'],
      ], 'Position is a weighting the neuron gets for free.', 'Spatial summation'),
      mc('interpretation', 'A reflex latency is 55 ms where 30 ms is expected. Which explanation fits better, and why?', [
        ['Slowed conduction over the long limb path, since extra synapses would add only a few milliseconds each', 'Correct — the size of the excess points at the axon rather than the circuit.'],
        ['Two extra synapses in the pathway', 'That would add roughly 2–4 ms, not 25.'],
        ['A raised threshold at the motor neuron', 'A raised threshold changes whether the reflex occurs, not its conduction time by tens of milliseconds.'],
        ['A faster afferent axon', 'A faster axon would shorten the latency.'],
      ], 'Match the size of the discrepancy to the size of the candidate term. This is mechanism, not advice for any individual.', 'Reflex arc'),
    ],
  },
];
