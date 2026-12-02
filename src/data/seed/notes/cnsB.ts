import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Neuroscience Units 5–8: integrate-and-fire models, synaptic
 * transmission, short-term plasticity and the Tsodyks–Markram model.
 * LIF example: EL = reset = −70 mV, θ = −50 mV, τ = 10 ms, R = 10 MΩ.
 */
export const cnsB: NoteSpec[] = [
  /* ---------------- Unit 5: Integrate-and-Fire ---------------- */
  {
    id: 'cns-u5-5-1',
    title: 'LIF and the f–I Curve',
    core: r`The **leaky integrate-and-fire (LIF)** model keeps the RC membrane of Unit 2 and replaces the spike mechanism with a rule. It goes back to **Lapicque (1907)**.

**The model.**
$$\tau_m\frac{dV}{dt}=-(V-E_L)+RI;\qquad\text{if }V\ge\theta:\ \text{spike, then }V\leftarrow V_\text{reset}.$$
An optional **refractory period** $t_\text{ref}$ holds $V$ at reset after each spike.

**Rheobase.** With constant input $V$ approaches $E_L+RI$. If that stays below θ the neuron never fires. The smallest current that fires is the **rheobase** $I_\text{rh}=(\theta-E_L)/R$. With $\theta-E_L=20$ mV and $R=10$ MΩ, $I_\text{rh}=2$ nA.

**The f–I curve.** Above rheobase, solving the linear equation from reset to threshold gives the interspike interval
$$T=t_\text{ref}+\tau_m\ln\frac{RI-(V_\text{reset}-E_L)}{RI-(\theta-E_L)}.$$
With reset at $E_L$, τ = 10 ms and $RI=30$ mV: $T=10\ln3=10.99$ ms, so 91 Hz (77 Hz with a 2 ms refractory period). The curve rises steeply from zero at rheobase (the logarithm diverges, so any small rate is possible: **type I** behaviour) and is capped near $1/t_\text{ref}$ at high currents.

**What it captures and what it does not.**
- It captures integration, threshold, and the f–I relation, at very low cost, so networks of millions can be simulated.
- It has no spike shape, a fixed threshold, no adaptation and no dendrites. Section 1.4 of *Neuronal Dynamics* lists these limits: adaptation, bursting, inhibitory rebound, shunting, conductance changes after a spike and spatial structure.

Despite this, LIF and its relatives predict the spike times of many real neurons surprisingly well when their parameters are fitted (Unit 20).`,
    terms: [
      ['Leaky integrate-and-fire', 'An RC membrane plus a threshold-and-reset rule for spikes.'],
      ['Rheobase', 'The smallest constant current that makes a neuron fire.'],
      ['f–I curve', 'Firing rate as a function of injected current.'],
      ['Type I excitability', 'Firing that can start at an arbitrarily low rate as current crosses threshold.'],
    ],
    math: [
      [r`\tau_m\dot V=-(V-E_L)+RI,\ V\ge\theta\Rightarrow V\leftarrow V_r`, 'The LIF model.'],
      [r`I_\text{rh}=(\theta-E_L)/R`, 'Rheobase.'],
      [r`T=t_\text{ref}+\tau_m\ln\frac{RI-(V_r-E_L)}{RI-(\theta-E_L)}`, 'Interspike interval under constant current.'],
    ],
    example: {
      title: 'Reading off an f–I curve',
      q: 'LIF: $E_L=V_r=-70$ mV, θ = −50 mV, τ = 10 ms, R = 10 MΩ, no refractory period. Find the firing rate at 3 nA and at 4 nA.',
      a: r`3 nA: $RI=30$ mV, $T=10\ln(30/10)=10.99$ ms, so 91.0 Hz. 4 nA: $T=10\ln(40/20)=6.93$ ms, so 144.3 Hz. A third more current gives more than half again the rate: the curve is concave near rheobase.`,
    },
    pitfall: ['A current just below rheobase gives a slow firing rate.', 'Below rheobase an LIF neuron never fires at all: the voltage settles below threshold. Noise can make it fire occasionally (Unit 14), but the deterministic model is silent.'],
    extension: ['The high-current limit', r`For large $I$ the logarithm is about $(\theta-V_r)/(RI)$, so $f\approx RI/(\tau_m(\theta-V_r))$: the rate becomes linear in current, then saturates at $1/t_\text{ref}$ if there is a refractory period.`],
    checks: [
      { p: 'Rheobase of the example neuron (nA)?', hint: r`$(\theta-E_L)/R$.`, num: 2, tol: 0, why: r`$20\ \text{mV}/10\ \text{M}\Omega=2$ nA.` },
      { p: 'Firing rate at 3 nA with a 2 ms refractory period (Hz)?', hint: 'Add 2 ms to the interval.', num: 77.0, tol: 0.1, why: r`$1/(12.99\ \text{ms})=77.0$ Hz.` },
    ],
    qs: [
      nq('application', 'What current gives 50 Hz in the example neuron with no refractory period (nA)?', 2.313, 0.005, r`Need $T=20$ ms: $\ln\frac{RI}{RI-20}=2$, so $RI=20e^2/(e^2-1)=23.13$ mV, $I=2.313$ nA.`, 'f–I curve'),
      nq('application', 'What current gives 100 Hz with a 2 ms refractory period (nA)?', 3.632, 0.005, r`Need $10\ln\frac{RI}{RI-20}=8$ ms, so $RI=20/(1-e^{-0.8})=36.32$ mV.`, 'f–I curve'),
      nq('application', 'Interspike interval at 4 nA (ms)?', 6.93, 0.01, r`$10\ln2=6.93$ ms.`, 'Interspike interval'),
      mc('concept', 'Why can the LIF fire at arbitrarily low rates just above rheobase?', [
        ['The voltage approaches threshold ever more slowly as the steady state nears θ, so the interval grows without bound', 'Correct: the logarithm diverges.'],
        ['Because of noise', 'This is deterministic.'],
        ['The refractory period lengthens', 'It is fixed.'],
        ['The threshold drops', 'It is fixed in LIF.'],
      ], 'This is type I behaviour.', 'f–I curve'),
      mc('transfer', 'A neuron shows a strong slowdown of firing during a long current step. Which LIF extension is needed?', [
        ['An adaptation current that grows with each spike', 'Correct (Unit 5.2).'],
        ['A larger capacitance', 'That changes τ, not adaptation.'],
        ['A higher threshold', 'Fixed thresholds do not slow over time.'],
        ['No extension; LIF already adapts', 'It does not.'],
      ], 'Adaptation is a missing ingredient of plain LIF.', 'Model limits'),
      mc('interpretation', 'A fitted LIF predicts 85% of a cortical neuron’s spike times to within 4 ms. What can be concluded?', [
        ['For this input, the integration and threshold captured by LIF dominate spike timing', 'Correct; this says nothing about spike shape or dendrites.'],
        ['The neuron has no ion channels', 'LIF summarises them.'],
        ['The HH model is unnecessary for anything', 'It is needed for mechanism.'],
        ['The fit proves the threshold is fixed', 'A fit does not prove mechanism.'],
      ], 'Good prediction is not full explanation.', 'Model validity', 3),
    ],
  },
  {
    id: 'cns-u5-5-2',
    title: 'Exponential, Adaptive and Izhikevich Models',
    core: r`Plain LIF fires at a sharp, fixed threshold and has no memory of past spikes. Three extensions fix this cheaply.

**Exponential IF (EIF; Fourcaud-Trocmé et al., 2003).** Add an exponential spike-initiation term:
$$\tau_m\dot V=-(V-E_L)+\Delta_Te^{(V-V_T)/\Delta_T}+RI.$$
Near $V_T$ the exponential takes over and $V$ runs away: a smooth threshold. $\Delta_T$ (1–3 mV) sets its sharpness and can be measured from data. With $E_L=-65$, $V_T=-50$ and $\Delta_T=2$ mV, the rheobase is $RI=V_T-E_L-\Delta_T=13$ mV, lower than the 15 mV a hard threshold at $V_T$ would need.

**Adaptive exponential IF (AdEx; Brette and Gerstner, 2005).** Add an adaptation current $w$:
$$\tau_w\dot w=a(V-E_L)-w,\qquad\text{after a spike }w\leftarrow w+b.$$
$w$ subtracts from the input. $a$ gives subthreshold adaptation; $b$ gives spike-triggered adaptation. With only $b$, at a steady rate $f$ the average adaptation current is $\bar w=b\,\tau_wf$. Varying $(a,b,\tau_w,V_r)$ gives adapting, bursting, initial-burst, delayed and fast-spiking patterns.

**Izhikevich model (2003).**
$$\dot v=0.04v^2+5v+140-u+I,\quad\dot u=a(bv-u),\quad v\ge30\Rightarrow v\leftarrow c,\ u\leftarrow u+d.$$
The quadratic term is the normal form of a saddle-node bifurcation, so the model fires like a type I neuron. With the regular-spiking values $a=0.02$, $b=0.2$, $c=-65$, $d=8$ the rest point is at −70 mV (the other fixed point, a saddle, at −50 mV); they merge at $I=4$, the rheobase. Four numbers give about twenty firing patterns.

**When reduced models are enough.** Use them when spike times and rates matter more than spike shape or channel identity: large networks, fitting to many recordings. Use conductance-based models when you need mechanisms, drugs or channel mutations.`,
    terms: [
      ['Exponential integrate-and-fire', 'An IF model with an exponential term that gives a smooth, realistic spike onset.'],
      ['AdEx', 'EIF plus an adaptation variable w with subthreshold (a) and spike-triggered (b) parts.'],
      ['Izhikevich model', 'A two-variable quadratic model with reset that reproduces many firing patterns.'],
      ['Spike-triggered adaptation', 'An outward current that grows by a fixed step after each spike and decays between them.'],
    ],
    math: [
      [r`\tau_m\dot V=-(V-E_L)+\Delta_Te^{(V-V_T)/\Delta_T}-Rw+RI`, 'AdEx voltage equation.'],
      [r`\dot v=0.04v^2+5v+140-u+I`, 'Izhikevich voltage equation (mV, ms).'],
      [r`\bar w=b\,\tau_w\,f`, 'Mean spike-triggered adaptation at rate f.'],
    ],
    example: {
      title: 'Where the Izhikevich neuron rests',
      q: 'With b = 0.2 and I = 0, find the fixed points of the Izhikevich model, and the current at which they merge.',
      a: r`At a fixed point $u=0.2v$, so $0.04v^2+4.8v+140+I=0$. With $I=0$: $v=(-4.8\pm0.8)/0.08$, i.e. −70 mV (stable rest) and −50 mV (saddle). They merge when the discriminant vanishes: $4.8^2=0.16(140+I)$, $I=4$, at $v=-60$ mV.`,
    },
    pitfall: ['The Izhikevich parameters are measured properties of real neurons.', 'They are chosen to reproduce firing patterns. The model’s variables are abstract: u is not a particular current and the 30 mV peak is a reset level, not a measured spike height.'],
    extension: ['Fitting thresholds from data', 'Badel and colleagues showed that the EIF nonlinearity can be read directly from recordings, by plotting the current needed to hold each voltage. Neuronal Dynamics §5.2.1, “Extracting the nonlinearity from data”, describes this. It is a rare case of a reduced model whose parameters are directly measurable.'],
    checks: [
      { p: 'EIF with EL = −65 mV, VT = −50 mV, ΔT = 2 mV. Rheobase RI (mV)?', hint: r`The fixed point vanishes where $e^{(V-V_T)/\Delta_T}=1$.`, num: 13, tol: 0, why: r`$V_T-E_L-\Delta_T=15-2=13$ mV.` },
      { p: 'Izhikevich RS neuron: rheobase current I?', hint: 'Set the discriminant to zero.', num: 4, tol: 0, why: r`$23.04=0.16(140+I)\Rightarrow I=4$.` },
    ],
    qs: [
      nq('application', 'Spike-triggered adaptation b = 0.05 nA, τw = 100 ms, firing at 20 Hz. Mean adaptation current (nA)?', 0.1, 0.001, r`$0.05\times0.1\times20=0.1$ nA.`, 'Adaptation'),
      nq('application', 'At what voltage do the two Izhikevich fixed points merge (mV)?', -60, 0, r`$v=-4.8/0.08=-60$ mV.`, 'Saddle-node'),
      nq('application', 'Izhikevich RS with I = 0: the saddle (unstable fixed point) sits at what voltage (mV)?', -50, 0, r`The larger root, −50 mV.`, 'Fixed points'),
      mc('concept', 'What does the exponential term in EIF add to LIF?', [
        ['A smooth, voltage-dependent spike onset in place of a hard threshold', 'Correct.'],
        ['Adaptation', 'That is AdEx’s w.'],
        ['Dendrites', 'It is still a point neuron.'],
        ['Noise', 'It is deterministic.'],
      ], 'EIF captures how Na⁺ activation starts the spike.', 'EIF'),
      mc('transfer', 'You must simulate a million-neuron network for an hour of model time on a laptop. Which model is a sensible start?', [
        ['A reduced model such as LIF, EIF or Izhikevich', 'Correct: cheap per neuron.'],
        ['Full multicompartment HH for every cell', 'Far too costly.'],
        ['A Markov model of every channel', 'Even costlier.'],
        ['No model can do this', 'Reduced models can.'],
      ], 'Match model detail to question and budget.', 'Choosing models'),
      mc('interpretation', 'An AdEx fitted to one neuron reproduces its spike times but uses a reset 10 mV above the measured trough. What is the fairest reading?', [
        ['The model is a useful predictor, but its reset is an effective parameter, not a measurement', 'Correct.'],
        ['The neuron’s recording is wrong', 'The model abstracts.'],
        ['The model must be rejected', 'It predicts well.'],
        ['AdEx always matches the true trough', 'It need not.'],
      ], 'Effective parameters need not match physiology.', 'Parameters', 3),
    ],
  },

  /* ---------------- Unit 6: Synaptic Transmission ---------------- */
  {
    id: 'cns-u6-6-1',
    title: 'Synaptic Conductance Models',
    core: r`A chemical synapse turns a presynaptic spike into a brief **conductance** change in the postsynaptic membrane.

**Quantal release.** Transmitter comes in vesicles. In the **binomial model** a synapse has $n$ release sites, each releasing with probability $p$, and each vesicle gives a response of size $q$. The mean response is $npq$, and the coefficient of variation is $\sqrt{(1-p)/(np)}$, so trial-to-trial variability falls as $n$ and $p$ grow. With $n=10$, $p=0.3$, $q=0.5$ mV the mean is 1.5 mV with CV 0.48.

**Conductance, not current.** The synaptic current is
$$I_\text{syn}(t)=g_\text{syn}(t)\,(V-E_\text{syn}),$$
so its size depends on the postsynaptic voltage. Common shapes for $g_\text{syn}(t)$ after a spike at $t=0$:
- **Single exponential**: $\bar g\,e^{-t/\tau}$, instantaneous rise.
- **Alpha function**: $\bar g\,(t/\tau)e^{1-t/\tau}$, peaking at $t=\tau$.
- **Difference of exponentials**: $\propto e^{-t/\tau_d}-e^{-t/\tau_r}$, peaking at $t^*=\frac{\tau_r\tau_d}{\tau_d-\tau_r}\ln\frac{\tau_d}{\tau_r}$.

**Efficient simulation.** In a network each synapse type can share one variable per neuron: every incoming spike adds a jump and the sum decays. Destexhe, Mainen and Sejnowski (1994) showed how to derive such cheap kinetic schemes from receptor binding.

**Current-based shortcut.** Many network models use $I_\text{syn}$ directly, ignoring the voltage dependence. This is simpler but misses shunting and saturation at the reversal potential.`,
    terms: [
      ['Quantal size q', 'The postsynaptic response to one vesicle.'],
      ['Release probability p', 'The chance that a release site releases a vesicle on a given spike.'],
      ['Synaptic reversal potential', 'The voltage at which the synaptic current reverses; 0 mV for AMPA, about −70 to −80 mV for GABA-A.'],
      ['Alpha function', 'A conductance time course (t/τ)e^(1−t/τ) that rises and falls smoothly, peaking at τ.'],
    ],
    math: [
      [r`I_\text{syn}=g_\text{syn}(t)(V-E_\text{syn})`, 'Conductance-based synaptic current.'],
      [r`t^*=\frac{\tau_r\tau_d}{\tau_d-\tau_r}\ln\frac{\tau_d}{\tau_r}`, 'Peak time of a difference of exponentials.'],
      [r`\text{mean}=npq,\quad \text{CV}=\sqrt{(1-p)/(np)}`, 'Binomial release.'],
    ],
    example: {
      title: 'When does an AMPA conductance peak?',
      q: 'An AMPA conductance is modelled as a difference of exponentials with $\\tau_r=0.5$ ms and $\\tau_d=5$ ms. When does it peak?',
      a: r`$t^*=\dfrac{0.5\times5}{4.5}\ln10=0.556\times2.303=1.28$ ms.`,
    },
    pitfall: ['A synapse always injects the same current.', r`Its conductance may be the same, but the current is $g(V-E_\text{syn})$. An excitatory synapse on an already depolarised cell injects less current; at 0 mV it injects none.`],
    extension: ['Charge per event', r`The charge carried by an exponential conductance is $\bar g\tau(V-E)$. With 2 nS, 5 ms and a 70 mV driving force: $2\times10^{-9}\times5\times10^{-3}\times0.07=0.7$ pC. Charge, not peak conductance, decides how far a slow membrane moves.`],
    checks: [
      { p: 'A 1 nS excitatory conductance (Esyn = 0 mV) at V = −70 mV. Current (pA)? (Inward negative.)', hint: r`$I=g(V-E)$.`, num: -70, tol: 0, why: r`$1\ \text{nS}\times(-70\ \text{mV})=-70$ pA.` },
      { p: 'Binomial synapse with n = 10, p = 0.3, q = 0.5 mV. Mean response (mV)?', hint: 'npq.', num: 1.5, tol: 0, why: r`$10\times0.3\times0.5=1.5$ mV.` },
    ],
    qs: [
      nq('application', 'CV of the response of the synapse above (n 10, p 0.3)?', 0.483, 0.003, r`$\sqrt{0.7/3}=0.483$.`, 'Binomial release'),
      nq('application', 'Charge from an exponential conductance of 2 nS, τ = 5 ms, driving force 70 mV (pC)?', 0.7, 0.001, r`$2\times10^{-9}\times5\times10^{-3}\times0.07=7\times10^{-13}$ C.`, 'Synaptic charge'),
      nq('application', 'An alpha-function conductance with τ = 2 ms peaks at what time (ms)?', 2, 0, 'An alpha function peaks at t = τ.', 'Alpha function'),
      mc('concept', 'Why do conductance-based synapses saturate as the cell depolarises?', [
        ['The driving force V − Esyn shrinks as V approaches the reversal potential', 'Correct.'],
        ['Transmitter runs out', 'That is depression, a separate effect.'],
        ['The receptors desensitise instantly', 'Not the main reason.'],
        ['The membrane capacitance rises', 'It does not.'],
      ], 'Current = conductance × driving force.', 'Conductance synapses'),
      mc('transfer', 'A model network shows unrealistic runaway excitation with current-based synapses but not with conductance-based ones. Why might that be?', [
        ['Conductance-based excitation weakens as cells depolarise, a built-in brake that current synapses lack', 'Correct.'],
        ['Conductance synapses are always smaller', 'Not necessarily.'],
        ['Current synapses are inhibitory', 'They can be either.'],
        ['It must be a coding error', 'This is a known modelling difference.'],
      ], 'The synapse model changes network dynamics.', 'Model choice'),
      mc('interpretation', 'Fluctuations in EPSP size fall into peaks spaced by about 0.4 mV. What does this support?', [
        ['Release in discrete quanta of about 0.4 mV each', 'Correct: the classic quantal analysis.'],
        ['A continuous release process', 'Peaks argue against it.'],
        ['Electrode noise', 'Noise would not give equal spacing.'],
        ['Release probability of 1', 'Then there would be no fluctuation.'],
      ], 'Quantal peaks reveal the packet size.', 'Quantal analysis', 3),
    ],
  },
  {
    id: 'cns-u6-6-2',
    title: 'Excitation, Inhibition and Receptor Kinetics',
    core: r`**Excitation and inhibition** are defined by the reversal potential, not the transmitter. A synapse is excitatory if its reversal is above threshold (AMPA, NMDA at 0 mV) and inhibitory if it is below (GABA-A, about −70 to −80 mV).

**Combining conductances.** With leak, excitatory and inhibitory conductances in parallel, the steady voltage is the conductance-weighted average
$$V=\frac{g_LE_L+g_EE_E+g_IE_I}{g_L+g_E+g_I}.$$

**Shunting inhibition.** If $E_I$ equals the resting potential, opening $g_I$ causes no voltage change alone, yet it divides excitatory responses. With $g_L=10$, $g_E=2$ nS ($E_L=E_I=-70$, $E_E=0$) the depolarisation is 11.7 mV; adding $g_I=10$ nS cuts it to 6.4 mV. Inhibition can thus act like division (gain control), not only subtraction.

**Receptor kinetics.** The simplest scheme is closed ⇌ open, with opening rate $\alpha[T]$ and closing rate $\beta$:
$$\frac{dr}{dt}=\alpha[T](1-r)-\beta r.$$
During a transmitter pulse $r$ approaches $\alpha[T]/(\alpha[T]+\beta)$ with time constant $1/(\alpha[T]+\beta)$; afterwards it decays with $1/\beta$. Richer schemes add binding of two molecules and desensitised states.

**NMDA receptors.** They need both glutamate and depolarisation, because Mg²⁺ blocks the pore at negative voltages. A common description (Jahr and Stevens, 1990) is
$$B(V)=\Big(1+\frac{[\text{Mg}^{2+}]}{3.57}e^{-0.062V}\Big)^{-1}.$$
With 1 mM Mg²⁺, $B=0.044$ at −70 mV and 0.51 at −20 mV. NMDA receptors are thus **coincidence detectors** of pre- and postsynaptic activity, which is central to plasticity (Unit 9).

**Balance.** In cortex, excitation and inhibition often rise and fall together (**E/I balance**), keeping the mean input near threshold and spiking irregular (Unit 14).`,
    terms: [
      ['Shunting inhibition', 'Inhibition with reversal near rest; it divides other responses rather than hyperpolarising.'],
      ['Desensitisation', 'A receptor state that is bound but closed, reducing responses to prolonged transmitter.'],
      ['Mg²⁺ block', 'Voltage-dependent plugging of the NMDA pore by magnesium.'],
      ['E/I balance', 'Co-varying excitatory and inhibitory input that keeps a neuron near threshold.'],
    ],
    math: [
      [r`V_\infty=\frac{\sum_Xg_XE_X}{\sum_Xg_X}`, 'Steady voltage with several conductances.'],
      [r`r_\infty=\frac{\alpha[T]}{\alpha[T]+\beta},\ \tau=\frac1{\alpha[T]+\beta}`, 'Two-state receptor kinetics.'],
      [r`B(V)=\big(1+\tfrac{[\text{Mg}]}{3.57}e^{-0.062V}\big)^{-1}`, 'NMDA magnesium unblock.'],
    ],
    example: {
      title: 'Dividing an EPSP',
      q: 'gL = 10 nS at −70 mV, gE = 2 nS at 0 mV. Find the steady depolarisation, then add gI = 10 nS with EI = −70 mV.',
      a: r`Without inhibition $V=(-700)/12=-58.3$ mV, a depolarisation of 11.7 mV. With it $V=(-1400)/22=-63.6$ mV, a depolarisation of 6.4 mV: the same excitation, roughly halved.`,
    },
    pitfall: ['Inhibition always hyperpolarises.', 'Shunting inhibition can leave the voltage unchanged or even depolarise slightly (if EI is a little above rest) while still preventing spikes, because it adds conductance that short-circuits excitation.'],
    extension: ['Receptor timing', r`With $\alpha=1$ mM⁻¹ms⁻¹, $\beta=0.2$ ms⁻¹ and a 1 mM pulse, the receptor opens to 0.83 with τ = 0.83 ms; after the pulse it closes with τ = 5 ms. The decay of the synaptic current reflects channel closing, not transmitter clearance, which is much faster.`],
    checks: [
      { p: 'gE = gI with EE = 0 mV and EI = −80 mV and no leak. Steady V (mV)?', hint: 'Equal weights.', num: -40, tol: 0, why: r`$(0-80)/2=-40$ mV.` },
      { p: 'NMDA unblock B at −20 mV with 1 mM Mg²⁺?', hint: r`$B=1/(1+e^{1.24}/3.57)$.`, num: 0.508, tol: 0.003, why: r`$e^{1.24}=3.456$; $1/(1+0.968)=0.508$.` },
    ],
    qs: [
      nq('application', 'NMDA unblock B at −70 mV with 1 mM Mg²⁺?', 0.0445, 0.0005, r`$1/(1+e^{4.34}/3.57)=0.0445$.`, 'NMDA receptors'),
      nq('application', 'In the example, what shunting gI (nS) halves the 11.7 mV depolarisation?', 12, 0.05, r`Depolarisation $=140/(12+g_I)$; half is 5.83 mV when $g_I=12$ nS.`, 'Shunting inhibition'),
      nq('application', 'Two-state receptor with α = 1 mM⁻¹ms⁻¹, β = 0.2 ms⁻¹ and 1 mM transmitter. Steady open fraction?', 0.833, 0.002, r`$1/1.2=0.833$.`, 'Receptor kinetics'),
      mc('concept', 'Why is the NMDA receptor called a coincidence detector?', [
        ['It passes current only when glutamate is bound and the membrane is depolarised to relieve Mg²⁺ block', 'Correct.'],
        ['It opens only when two spikes coincide in one axon', 'It reads pre- and postsynaptic conditions.'],
        ['It needs two transmitters at once', 'Glutamate plus glycine co-agonist, but the key is voltage.'],
        ['It times the arrival of action potentials', 'Not directly.'],
      ], 'Ligand plus voltage = Hebbian coincidence.', 'NMDA receptors'),
      mc('transfer', 'A model neuron’s f–I curve is divided by 2 rather than shifted when inhibition is added. What kind of inhibition is likely modelled?', [
        ['Shunting (conductance) inhibition acting as gain control', 'Correct, though in spiking neurons the effect can be partly subtractive.'],
        ['Current-based hyperpolarising inhibition', 'That usually shifts the curve.'],
        ['Excitation', 'Excitation would raise rates.'],
        ['Synaptic depression', 'A different mechanism.'],
      ], 'Divisive vs subtractive inhibition.', 'Gain control'),
      mc('interpretation', 'A cortical neuron receives large excitatory and inhibitory inputs that track each other, and fires irregularly. What does this suggest?', [
        ['Balanced excitation and inhibition keep the mean near threshold so fluctuations trigger spikes', 'Correct.'],
        ['The neuron is silent', 'It fires.'],
        ['Inhibition is absent', 'It is large.'],
        ['The neuron fires regularly like a clock', 'Balance gives irregular firing.'],
      ], 'E/I balance explains irregular cortical firing.', 'E/I balance', 3),
    ],
  },

  /* ---------------- Unit 7: Short-Term Plasticity ---------------- */
  {
    id: 'cns-u7-7-1',
    title: 'Facilitation and Depression',
    core: r`Synaptic strength changes from spike to spike over tens to thousands of milliseconds. Zucker and Regehr (2002) reviewed this **short-term plasticity**.

**Facilitation.** A second spike soon after the first releases more transmitter. The main cause is **residual Ca²⁺**: Ca²⁺ left in the terminal adds to the next influx. Release rises steeply with Ca²⁺, roughly as its fourth power (Dodge and Rahamimoff, 1967), so a 10% rise in Ca²⁺ gives about $1.1^4=1.46$ times the release. Facilitation decays with τ of tens of milliseconds; **augmentation** and **post-tetanic potentiation** last seconds to minutes.

**Depression.** A second spike releases less. The main cause is **depletion** of the readily releasable vesicle pool; receptor desensitisation and release-site refractoriness can add to it. Recovery takes hundreds of milliseconds to seconds.

**Paired-pulse ratio (PPR).** $\text{PPR}=A_2/A_1$. PPR > 1 means facilitation, < 1 depression. As a rule of thumb, synapses with **high** release probability depress (they use up vesicles fast) and those with **low** release probability facilitate (residual Ca²⁺ has room to help).

**Same axon, different targets.** In neocortex one pyramidal axon can make depressing synapses onto other pyramidal cells and facilitating synapses onto some interneurons (Markram, Wang and Tsodyks, 1998). Short-term dynamics belong to the synapse, not only to the neuron.

**Why it matters.** Depressing synapses respond to *changes* in rate; facilitating synapses respond to sustained high-frequency bursts. They are filters on spike trains (Unit 8).`,
    terms: [
      ['Paired-pulse ratio', 'The second response divided by the first; above 1 facilitation, below 1 depression.'],
      ['Residual calcium', 'Ca²⁺ remaining in the terminal after a spike, which enhances the next release.'],
      ['Vesicle depletion', 'Fewer releasable vesicles after a spike, causing depression.'],
      ['Readily releasable pool', 'Docked, primed vesicles available for immediate release.'],
    ],
    math: [
      [r`\text{release}\propto[\text{Ca}^{2+}]^4`, 'The steep calcium dependence of release.'],
      [r`F(\Delta t)=1+F_0e^{-\Delta t/\tau_F}`, 'A simple facilitation decay.'],
      [r`\text{PPR}=A_2/A_1`, 'Paired-pulse ratio.'],
    ],
    example: {
      title: 'Facilitation from residual calcium',
      q: 'Residual Ca²⁺ raises the effective Ca²⁺ during the second spike by 10%. If release goes as Ca⁴, what is the PPR?',
      a: r`$1.1^4=1.46$. A small change in Ca²⁺ becomes a large change in release.`,
    },
    pitfall: ['A synapse that depresses must have a small vesicle pool.', 'Depression depends on the fraction used per spike (release probability) as much as on pool size, and desensitisation can contribute. A large pool with high p can still depress strongly.'],
    extension: ['Changing p changes PPR', 'Lowering external Ca²⁺ reduces release probability. At a depressing synapse this often turns depression into facilitation. Experimenters use changes in PPR as a clue that a manipulation acted presynaptically.'],
    checks: [
      { p: 'Facilitation F(Δt) = 1 + 0.5e^(−Δt/50 ms). Value at 20 ms?', hint: 'Exponentiate −0.4.', num: 1.335, tol: 0.002, why: r`$1+0.5e^{-0.4}=1.335$.` },
      { p: 'A synapse releases U = 0.5 of its pool, which recovers with τ = 800 ms. PPR at 50 ms (pure depletion)?', hint: r`Pool before spike 2: $1-0.5e^{-50/800}$.`, num: 0.530, tol: 0.002, why: r`$1-0.5\times0.939=0.530$.` },
    ],
    qs: [
      nq('application', 'If Ca²⁺ were 20% higher on the second spike and release ∝ Ca⁴, what PPR results?', 2.07, 0.01, r`$1.2^4=2.07$.`, 'Calcium dependence'),
      nq('application', 'With the same depleting synapse (U 0.5, τ 800 ms), what is the PPR at 400 ms?', 0.697, 0.002, r`$1-0.5e^{-0.5}=0.697$.`, 'Recovery from depression'),
      nq('application', 'Responses are 2.0 mV then 1.3 mV. PPR?', 0.65, 0, r`$1.3/2.0=0.65$: depression.`, 'Paired-pulse ratio'),
      mc('concept', 'Why do high-release-probability synapses tend to depress?', [
        ['Each spike uses a large share of the releasable vesicles, leaving fewer for the next', 'Correct.'],
        ['They lack calcium channels', 'They have them.'],
        ['High p synapses have no vesicles', 'They do.'],
        ['Because of postsynaptic spikes', 'Mainly presynaptic.'],
      ], 'Use-dependent depletion.', 'Depression'),
      mc('transfer', 'A drug raises PPR at a synapse without changing quantal size. Where did it most likely act?', [
        ['Presynaptically, lowering release probability', 'Correct.'],
        ['Postsynaptically, on receptor number', 'That would change quantal size.'],
        ['On the axon’s conduction speed', 'Speed does not change PPR.'],
        ['On the membrane time constant', 'Unrelated to release.'],
      ], 'PPR changes point to presynaptic sites.', 'Locus of change'),
      mc('interpretation', 'One axon’s synapses onto pyramidal cells depress while those onto some interneurons facilitate. What does this show?', [
        ['Short-term dynamics are set at each synapse, partly by the target cell', 'Correct (Markram et al., 1998).'],
        ['The axon fires differently at each branch', 'The same spikes arrive at both.'],
        ['One recording must be wrong', 'This is a robust finding.'],
        ['Interneurons have no synapses', 'They do.'],
      ], 'Synapse-specific dynamics.', 'Target specificity', 3),
    ],
  },
  {
    id: 'cns-u7-7-2',
    title: 'Resource Depletion and the Evidence',
    core: r`Depression is modelled by a **resource** $x$, the fraction of releasable vesicles available (1 = full).

**The depletion model.** Each spike releases a fraction $U$ of what is available: response $\propto Ux$, then $x\leftarrow x(1-U)$. Between spikes the pool refills:
$$\frac{dx}{dt}=\frac{1-x}{\tau_\text{rec}}.$$

**Steady state in a regular train.** At rate $f$ (interval $T=1/f$), the resource before each spike settles to
$$x_\text{ss}=\frac{1-e^{-T/\tau_\text{rec}}}{1-(1-U)e^{-T/\tau_\text{rec}}}.$$
With $U=0.5$ and $\tau_\text{rec}=800$ ms: $x_\text{ss}=0.362$ at 5 Hz and 0.114 at 20 Hz.

**Rate–response relation.** The steady response per spike is $Ux_\text{ss}$, and the transmitter released per second is $Ux_\text{ss}f$. At high rates $x_\text{ss}\approx T/(U\tau_\text{rec})$, so $Ux_\text{ss}f\to1/\tau_\text{rec}$: the total output **saturates**, independent of rate. The response per spike falls roughly as $1/f$.

**Gain control (Abbott et al., 1997).** Because steady responses scale as $1/f$, a step from 10 to 20 Hz and a step from 40 to 80 Hz give similar transient responses: depressing synapses signal *relative* changes in rate, like Weber’s law.

**Evidence for the model.**
- Recovery after a train follows roughly an exponential, as the model predicts, though some synapses show two time constants or Ca²⁺-dependent faster recovery.
- Capacitance measurements and imaging of vesicle fusion show pool depletion directly.
- Lowering $p$ reduces depression, as predicted.
- Deviations: desensitisation, multiple pools, and use-dependent changes in $U$ (facilitation) all need extra terms. The pure depletion model is a first approximation.`,
    terms: [
      ['Resource variable x', 'The available fraction of releasable transmitter, between 0 and 1.'],
      ['Recovery time constant', 'The time constant τrec with which the pool refills.'],
      ['Steady-state depression', 'The constant response reached during a long regular train.'],
      ['Synaptic gain control', 'Depression making responses proportional to relative, not absolute, changes in rate.'],
    ],
    math: [
      [r`x\leftarrow x(1-U)\ \text{at a spike},\quad \dot x=(1-x)/\tau_\text{rec}`, 'Depletion and recovery.'],
      [r`x_\text{ss}=\frac{1-e^{-T/\tau}}{1-(1-U)e^{-T/\tau}}`, 'Steady state for interval T.'],
      [r`Ux_\text{ss}f\xrightarrow{f\to\infty}1/\tau_\text{rec}`, 'Saturation of release rate.'],
    ],
    example: {
      title: 'Steady state at 20 Hz',
      q: 'U = 0.5, τrec = 800 ms, 20 Hz train. Find $x_\\text{ss}$ and the steady response relative to the first.',
      a: r`$T=50$ ms, $e^{-T/\tau}=0.939$. $x_\text{ss}=0.0606/(1-0.5\times0.939)=0.114$. The first response is $U\times1=0.5$; steady state is $0.5\times0.114=0.057$, about 11% of the first.`,
    },
    pitfall: ['Faster firing always transmits more through a depressing synapse.', r`Total release per second saturates at $1/\tau_\text{rec}$. Beyond a few hertz, raising the rate adds little: release per second is 0.91 at 5 Hz and 1.14 at 20 Hz (in units of U × pool).`],
    extension: ['Where depression halves the pool', r`With U = 0.5 and τrec = 800 ms, $x_\text{ss}=0.5$ at about 3.1 Hz. Above that the synapse spends most of its time depleted; so a depressing synapse is sensitive mainly to low rates and to sudden changes.`],
    checks: [
      { p: 'Steady-state x at 5 Hz (U 0.5, τ 800 ms)?', hint: r`$T=200$ ms.`, num: 0.362, tol: 0.002, why: r`$(1-e^{-0.25})/(1-0.5e^{-0.25})=0.362$.` },
      { p: 'Saturation level of Ux·f for τrec = 800 ms (per second)?', hint: r`$1/\tau_\text{rec}$.`, num: 1.25, tol: 0, why: r`$1/0.8=1.25$ s⁻¹.` },
    ],
    qs: [
      nq('application', 'Transmitter released per second Ux·f at 20 Hz (U 0.5, τ 800 ms)?', 1.143, 0.003, r`$0.5\times0.114\times20=1.14$.`, 'Release rate'),
      nq('application', 'Transmitter released per second at 5 Hz?', 0.906, 0.003, r`$0.5\times0.362\times5=0.906$.`, 'Release rate'),
      nq('application', 'At what rate does x_ss fall to 0.5 (Hz)? (Same synapse.)', 3.08, 0.02, 'Solving numerically gives 3.08 Hz.', 'Steady state'),
      mc('concept', 'Why does the total release rate of a depressing synapse saturate at high firing rates?', [
        ['Release is limited by how fast the pool refills, 1/τrec', 'Correct.'],
        ['The presynaptic cell stops firing', 'It keeps firing.'],
        ['Receptors saturate', 'This is a presynaptic limit.'],
        ['U falls to zero', 'U is fixed here.'],
      ], 'Supply-limited release.', 'Saturation'),
      mc('transfer', 'A rate step from 10 to 20 Hz and one from 40 to 80 Hz produce similar transient responses through a depressing synapse. Which principle does this illustrate?', [
        ['Gain control: the synapse reports relative changes in rate', 'Correct (Abbott et al., 1997).'],
        ['Linear summation', 'Linear synapses would respond to absolute changes.'],
        ['Facilitation', 'Not here.'],
        ['Spike-timing-dependent plasticity', 'That is long-term.'],
      ], 'Depression implements a Weber-like law.', 'Gain control'),
      mc('interpretation', 'After a train, recovery from depression shows a fast and a slow component. What does this imply for the single-τ model?', [
        ['It is a simplification; more pools or Ca²⁺-dependent recovery are needed for this synapse', 'Correct.'],
        ['The data must be wrong', 'Two components are common.'],
        ['Depression is not caused by depletion at all', 'Depletion can still dominate.'],
        ['τrec equals the average of the two', 'An average misdescribes both.'],
      ], 'Models are first approximations; data shows where to extend them.', 'Model limits', 3),
    ],
  },

  /* ---------------- Unit 8: Tsodyks–Markram Model ---------------- */
  {
    id: 'cns-u8-8-1',
    title: 'The TM Equations',
    core: r`The **Tsodyks–Markram (TM) model** (Tsodyks and Markram, 1997; Markram, Wang and Tsodyks, 1998) combines depletion and facilitation in two variables:
- $x$: the fraction of resources available (depression);
- $u$: the fraction of available resources used by a spike (release probability, which facilitates).

**Between spikes** (one common form):
$$\frac{dx}{dt}=\frac{1-x}{\tau_D},\qquad\frac{du}{dt}=-\frac{u}{\tau_F}.$$
**At each spike**, in order: $u\leftarrow u+U(1-u)$; the response is $A\,u\,x$; then $x\leftarrow x-ux$.

$U$ is the baseline release probability, $\tau_D$ the recovery time, $\tau_F$ the facilitation time, and $A$ the absolute strength. Conventions differ between papers (some update $u$ after release); always check which one a paper uses before comparing parameter values.

**Two regimes.**
- **Depressing** (high $U$, $\tau_D\gg\tau_F$): the first spike uses much of $x$, so responses fall.
- **Facilitating** (low $U$, $\tau_F\gg\tau_D$): $u$ builds up from spike to spike faster than $x$ runs down, so responses grow.

**A facilitating example.** $U=0.1$, $\tau_F=500$ ms, $\tau_D=100$ ms, spikes every 50 ms. Responses (in units of $A$): 0.100, 0.170, 0.213, 0.237, 0.251, growing towards a plateau.

**What the model gives.** It captures most paired-pulse and train responses of cortical synapses with three parameters, and runs fast enough for large networks. It is phenomenological: $x$ and $u$ summarise vesicle pools and Ca²⁺ but do not model them.`,
    terms: [
      ['TM model', 'A two-variable model of short-term synaptic plasticity with depression (x) and facilitation (u).'],
      ['U', 'Baseline utilisation (release probability) of the TM model.'],
      ['τD and τF', 'Time constants of recovery from depression and decay of facilitation.'],
      ['Phenomenological model', 'A model that reproduces behaviour without modelling the underlying mechanism in detail.'],
    ],
    math: [
      [r`\dot x=(1-x)/\tau_D,\quad \dot u=-u/\tau_F`, 'Between spikes.'],
      [r`u\leftarrow u+U(1-u);\ \ \text{EPSC}=A\,ux;\ \ x\leftarrow x-ux`, 'At each spike.'],
    ],
    example: {
      title: 'The first two responses of a facilitating synapse',
      q: 'U = 0.1, τF = 500 ms, τD = 100 ms; spikes at 0 and 50 ms. Compute the two responses.',
      a: r`Spike 1: $u=0.1$, response 0.1, then $x=0.9$. Before spike 2: $u=0.1e^{-0.1}=0.0905$, $x=1-0.1e^{-0.5}=0.939$. Update $u=0.0905+0.1(0.9095)=0.181$. Response $0.181\times0.939=0.170$: a PPR of 1.70.`,
    },
    pitfall: ['A synapse with τF > 0 always facilitates.', 'Whether a synapse facilitates depends on U, τF and τD together. With U = 0.5, even a modest τF is overwhelmed by depletion and the synapse depresses.'],
    extension: ['The depressing case', r`With U = 0.5, τD = 800 ms and τF = 20 ms, spikes every 50 ms give 0.500, 0.276, 0.156: a PPR of 0.55, slightly above the pure-depletion 0.530 because a little facilitation remains after 50 ms.`],
    checks: [
      { p: 'In the facilitating example, the third response?', hint: 'Iterate once more with the same rules.', num: 0.213, tol: 0.002, why: 'Iteration gives 0.213.' },
      { p: 'Depressing example (U 0.5, τD 800, τF 20 ms, 50 ms apart): second response?', hint: 'Remember u decays almost to zero in 50 ms.', num: 0.276, tol: 0.002, why: r`$u=0.041+0.5\times0.959=0.520$, $x=0.530$; $0.520\times0.530=0.276$.` },
    ],
    qs: [
      nq('application', 'Facilitating example: the fifth response?', 0.251, 0.002, 'Iterating gives 0.100, 0.170, 0.213, 0.237, 0.251.', 'TM iteration'),
      nq('application', 'Depressing example: the third response?', 0.156, 0.002, 'Iterating gives 0.500, 0.276, 0.156.', 'TM iteration'),
      nq('application', 'Facilitating example: what is the paired-pulse ratio?', 1.70, 0.01, r`$0.170/0.100=1.70$.`, 'PPR'),
      mc('concept', 'In the TM model, which variable carries facilitation?', [
        ['u, the utilisation, which jumps at each spike and decays with τF', 'Correct.'],
        ['x, the resources', 'x carries depression.'],
        ['A, the absolute strength', 'Fixed.'],
        ['τD', 'A parameter, not a variable.'],
      ], 'u facilitates, x depresses.', 'TM variables'),
      mc('transfer', 'You fit TM to a synapse and find U = 0.05 and τF = 1000 ms. What response to a 20 Hz burst do you expect?', [
        ['Responses grow over the first several spikes', 'Correct: a facilitating synapse.'],
        ['Responses fall from the first spike', 'That needs high U.'],
        ['Constant responses', 'u builds up.'],
        ['No responses at all', 'U is small but nonzero.'],
      ], 'Low U and long τF mean facilitation.', 'Regimes'),
      mc('interpretation', 'Two papers report very different U for similar synapses. One updates u before release, one after. What should you do before comparing them?', [
        ['Convert both to the same update convention', 'Correct: the parameter meanings differ.'],
        ['Average them', 'Averaging values with different meanings is meaningless.'],
        ['Trust the newer paper', 'Recency is not correctness.'],
        ['Conclude the synapses differ', 'The difference may be notational.'],
      ], 'Read the convention before the number.', 'Conventions', 3),
    ],
  },
  {
    id: 'cns-u8-8-2',
    title: 'Synapses as Filters and Fitting',
    core: r`**Synapses as filters.** Because response size depends on the recent spike history, a dynamic synapse transforms spike trains.
- A **depressing** synapse acts like a **high-pass** (change) filter: it responds strongly to the onset of activity and to sudden rate increases, weakly to steady high rates.
- A **facilitating** synapse acts like a **low-pass / burst** detector: isolated spikes do little, high-frequency bursts drive it strongly.
- Synapses with both can be **band-pass**, responding best at an intermediate rate.

Tsodyks and Markram (1997) argued that at depressing cortical synapses the steady response becomes nearly independent of rate above a limiting frequency, so such synapses transmit rate *changes* (or spike timing) rather than absolute rate.

**Fitting the model.** The parameters ($U$, $\tau_D$, $\tau_F$, $A$) are fitted to recorded responses:
1. **Protocol.** Record trains at several frequencies plus a **recovery test** (a probe spike at different delays after the train). One frequency alone cannot separate $U$ from $\tau_D$.
2. **Loss.** Minimise squared error between model and measured response amplitudes, normalised by trial variability.
3. **Identifiability.** Check whether different parameter sets fit equally well. Profile likelihood or bootstrapping shows which parameters are well constrained.
4. **Validation.** Test on a protocol not used in fitting, for example irregular Poisson trains.

**A quick estimate.** For a purely depressing synapse with known $\tau_D$, the PPR is $1-Ue^{-\Delta t/\tau_D}$. A PPR of 0.60 at 50 ms with $\tau_D=800$ ms gives $U=0.4/0.939=0.426$.

**Assumptions and validity.** TM assumes a single pool, a constant $\tau_D$ and deterministic release. Real synapses release stochastically, have several pools and Ca²⁺-dependent recovery. The model fits average responses well over physiological rates; for single trials or very long trains it needs extensions.`,
    terms: [
      ['High-pass synapse', 'A synapse (typically depressing) that transmits changes better than steady activity.'],
      ['Recovery test', 'A probe spike at variable delay after a train, used to measure τD.'],
      ['Identifiability', 'Whether a model’s parameters can be uniquely determined from the available data.'],
      ['Limiting frequency', 'The rate above which a depressing synapse’s steady output stops growing with rate.'],
    ],
    math: [
      [r`\text{PPR}=1-Ue^{-\Delta t/\tau_D}`, 'Paired-pulse ratio of a purely depressing TM synapse.'],
      [r`L(\theta)=\sum_k\frac{(A_k^\text{data}-A_k^\text{model}(\theta))^2}{\sigma_k^2}`, 'Weighted least-squares loss for fitting.'],
    ],
    example: {
      title: 'Estimating U from paired pulses',
      q: 'A depressing synapse with τD = 800 ms (from a recovery test) has PPR 0.60 at 50 ms. Estimate U.',
      a: r`$0.60=1-Ue^{-50/800}$, so $U=0.40/0.939=0.426$.`,
    },
    pitfall: ['A model that fits one train frequency well is validated.', 'U and τD trade off against each other at a single frequency: many pairs fit. You need several frequencies, a recovery test, and ideally a held-out irregular train.'],
    extension: ['Poisson trains for validation', 'Natural spike trains are irregular. Driving the synapse with a Poisson train and comparing each response with the model’s prediction tests the model in the regime it will be used in, and exposes missing slow processes.'],
    checks: [
      { p: 'Purely depressing synapse with U = 0.4 and τD = 500 ms. PPR at 100 ms?', hint: r`$1-Ue^{-\Delta t/\tau_D}$.`, num: 0.673, tol: 0.002, why: r`$1-0.4e^{-0.2}=0.673$.` },
      { p: 'A depressing synapse (U 0.5, τD 800 ms) at 20 Hz has steady response 0.057; the first response is 0.5. What fraction of the first is the steady response?', hint: 'Divide.', num: 0.114, tol: 0.002, why: r`$0.057/0.5=0.114=x_\text{ss}$.` },
    ],
    qs: [
      nq('application', 'Estimate U from PPR 0.75 at 100 ms with τD = 600 ms.', 0.295, 0.002, r`$U=0.25/e^{-1/6}=0.25/0.846=0.295$.`, 'Parameter estimation'),
      nq('application', 'Fitting U on a grid of 50 values, τD on 40 and τF on 30. How many parameter sets are checked?', 60000, 0, r`$50\times40\times30=60\,000$.`, 'Fitting'),
      nq('application', 'Purely depressing synapse with U = 0.426 and τD = 800 ms. PPR at 200 ms?', 0.668, 0.002, r`$1-0.426e^{-0.25}=0.668$.`, 'Prediction'),
      mc('concept', 'Why does a depressing synapse act as a high-pass filter?', [
        ['It responds strongly after quiet periods and weakly during sustained activity, so it signals change', 'Correct.'],
        ['It blocks low-frequency spikes entirely', 'It transmits them well.'],
        ['It amplifies high frequencies', 'Facilitating synapses do that more.'],
        ['It has no dynamics', 'It does.'],
      ], 'Depression emphasises onsets.', 'Filtering'),
      mc('transfer', 'You need to tell whether a neuron fires an isolated spike or a burst. Which synapse type would best detect bursts?', [
        ['Facilitating', 'Correct: later spikes in a burst release more.'],
        ['Strongly depressing', 'It responds mainly to the first spike.'],
        ['A static synapse', 'Responds the same to each spike.'],
        ['None can', 'Facilitating ones can.'],
      ], 'Facilitation as burst detection.', 'Filtering'),
      mc('interpretation', 'A fit gives U = 0.3 ± 0.25 and τD = 400 ± 380 ms with a strong negative correlation between them. What does this indicate?', [
        ['The protocol does not identify U and τD separately; add frequencies or a recovery test', 'Correct.'],
        ['The synapse has no depression', 'The fit shows depression but cannot pin it down.'],
        ['The best estimates are exact', 'The uncertainties are huge.'],
        ['The model is proven wrong', 'It is under-constrained, not refuted.'],
      ], 'Correlated, wide uncertainties signal poor identifiability.', 'Identifiability', 3),
    ],
  },
];
