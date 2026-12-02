import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Neuroscience Units 1–4: foundations, cellular
 * neurophysiology, membrane biophysics and the Hodgkin–Huxley model.
 * Numbers are recomputed in docs/verification/computational_neuroscience_check.py.
 * Body temperature 37 °C gives RT/F = 26.73 mV; the squid at 6.3 °C, 24.08 mV.
 * HH uses the modern convention (rest −65 mV, mV and ms).
 */
export const cnsA: NoteSpec[] = [
  /* ---------------- Unit 1: Foundations ---------------- */
  {
    id: 'cns-u1-1-1',
    title: 'Neurons as Computing Elements and Levels of Description',
    core: r`Computational neuroscience asks **what** the nervous system computes, **how** it does it, and **why** that way is useful. It uses mathematics and simulation the way physics does: a model states its assumptions exactly, so its predictions can be checked against data.

**The neuron as a computing element.** A neuron collects many inputs on its dendrites, weights them by synaptic strength, sums them in the soma and fires a spike when the sum crosses a threshold. **McCulloch and Pitts (1943)** turned this into the simplest model:
- inputs $x_i\in\{0,1\}$, weights $w_i$, threshold $\theta$;
- output $y=1$ if $\sum_i w_i x_i\ge\theta$, else $0$.

With weights 1 and 1, a threshold of 2 gives AND and a threshold of 1 gives OR. A single threshold unit draws one straight line (a hyperplane) through input space, so it can compute only **linearly separable** functions: 14 of the 16 Boolean functions of two inputs. XOR and XNOR need a second layer.

**Real neurons do more.** Dendrites are not passive wires: they filter, saturate and can spike locally. Spikes have timing, synapses change on every spike, and neuromodulators change the rules. The McCulloch–Pitts unit is a starting point, not a description.

**Marr’s three levels (1982).** A system can be described at three levels, each with its own questions:
- **Computational**: what problem is solved, and why? (For example, estimating depth from two eyes.)
- **Algorithmic / representational**: what representation and procedure? (For example, matching features between the two images.)
- **Implementational**: how is it built physically? (Neurons, synapses, channels.)

The levels constrain each other but are not interchangeable. A model at one level can be right even when it says nothing about another.

**Models as “what”, “how” and “why”.** Neuromatch Academy sorts models in a matching way: **descriptive** models summarise data (“what”), **mechanistic** models explain it from parts (“how”), and **normative** models derive it from a goal (“why”).`,
    terms: [
      ['McCulloch–Pitts unit', 'A binary threshold neuron: it outputs 1 when the weighted sum of binary inputs reaches a threshold.'],
      ['Linearly separable', 'A classification that a single straight line (hyperplane) can make; the only kind one threshold unit can compute.'],
      ['Marr’s levels', 'Computational (what and why), algorithmic (how, as a procedure) and implementational (how, in hardware).'],
      ['Normative model', 'A model derived from what would be optimal for a goal, rather than from the mechanism.'],
    ],
    math: [
      [r`y=H\Big(\sum_i w_ix_i-\theta\Big)`, 'The McCulloch–Pitts unit; H is the step function (1 if the argument is at least 0).'],
      [r`\mathbf w\cdot\mathbf x=\theta`, 'The decision boundary: a straight line for two inputs.'],
    ],
    example: {
      title: 'A unit that computes AND',
      q: 'A unit has weights $w_1=w_2=1$. Which thresholds make it compute AND, and which make it compute OR?',
      a: r`The sums are 0, 1, 1 and 2. AND must fire only for the sum 2, so $1<\theta\le2$. OR must fire for sums 1 and 2, so $0<\theta\le1$. A threshold of 1.5 sits in the middle of the AND range and is the most robust to noise.`,
    },
    pitfall: ['A model that leaves out channels or dendrites is wrong.', 'Every model leaves things out on purpose. The question is whether what is left out matters for the question asked. A model of how a network stores memories can ignore channel kinetics; a model of an epileptic seizure may not.'],
    extension: ['The 100-step argument', 'People recognise a face in about half a second, and a neuron needs about 5 ms to pass on a signal. So the brain can run only about 100 serial steps: whatever it computes must be massively parallel. Arguments like this constrain the algorithmic level from the implementational one.'],
    checks: [
      { p: 'A McCulloch–Pitts unit has weights (0.5, 0.5, 1) and threshold 1. For input (1, 0, 1), what is the weighted sum?', hint: 'Multiply and add.', num: 1.5, tol: 0, why: r`$0.5+0+1=1.5\ge1$, so the unit fires.` },
      { p: 'How many of the 16 Boolean functions of two inputs can one threshold unit compute?', hint: 'Which two are not linearly separable?', num: 14, tol: 0, why: 'All except XOR and XNOR.' },
    ],
    qs: [
      nq('application', 'A unit has weights (2, −1, 0.5), bias −1 and input (1, 1, 2). What is the net input $\\mathbf w\\cdot\\mathbf x+b$?', 1, 0, r`$2-1+1-1=1$.`, 'Threshold units'),
      nq('application', 'Face recognition takes about 500 ms and each neural step about 5 ms. About how many serial steps are possible?', 100, 0, r`$500/5=100$.`, 'Parallel computation'),
      nq('application', 'About 86 billion neurons each make about 7000 synapses. How many synapses is that, in units of $10^{14}$?', 6.02, 0.05, r`$8.6\times10^{10}\times7000=6.02\times10^{14}$.`, 'Scale of the brain'),
      mc('concept', 'Why can one threshold unit not compute XOR?', [
        ['No single straight line separates the inputs that should give 1 from those that should give 0', 'Correct.'],
        ['Its weights cannot be negative', 'Negative weights are allowed and do not help.'],
        ['XOR needs more than two inputs', 'XOR has two inputs.'],
        ['Threshold units cannot output 0', 'They can.'],
      ], 'XOR is not linearly separable; a hidden layer fixes this.', 'Linear separability'),
      mc('transfer', 'A study shows that owls locate sounds by computing the time difference between the ears using delay lines and coincidence detectors. At which of Marr’s levels is “delay lines and coincidence detectors”?', [
        ['Algorithmic: it is the procedure that solves the problem', 'Correct; the neurons that carry it out are the implementation.'],
        ['Computational only', 'The computational level is “estimate direction from timing”.'],
        ['Not at any level', 'It clearly describes a procedure.'],
        ['It is purely physical hardware', 'The idea of a delay line is independent of the material.'],
      ], 'Separate the goal, the procedure and the hardware.', 'Marr’s levels'),
      mc('interpretation', 'A model fits recorded firing rates well with a formula that has no link to any mechanism. What can it claim?', [
        ['It describes the data compactly, but does not by itself explain how neurons produce it', 'Correct: a descriptive (“what”) model.'],
        ['It proves the mechanism behind the data', 'Many mechanisms can produce the same curve.'],
        ['It is useless because it has no mechanism', 'Descriptive models are useful summaries.'],
        ['It shows the behaviour is optimal', 'That would need a normative model.'],
      ], 'Match the claim to the kind of model.', 'Kinds of model', 3),
    ],
  },
  {
    id: 'cns-u1-1-2',
    title: 'What a Model Is, and the Mathematical Toolkit',
    core: r`A **model** is a simplified, explicit description that makes predictions. It is useful when it is simple enough to understand and rich enough to be wrong in an informative way.

**What a model is not.** It is not the system, and fitting data is not the same as being true. Before trusting one, ask:
- What question is it for?
- What does it leave out, and why does that not matter here?
- Which parameters were measured, which fitted, and which guessed?
- What would it predict that we have not yet measured?

**The toolkit this course uses.**
- **Exponential decay.** $\tau\,\dot V=-V$ has solution $V(t)=V_0e^{-t/\tau}$. After one time constant 37% is left; the half-life is $\tau\ln2$.
- **Differential equations and Euler’s method.** To simulate $\dot V=f(V)$, step $V_{n+1}=V_n+\Delta t\,f(V_n)$. The error per step is about $\tfrac12\Delta t^2|\ddot V|$, so smaller steps are more accurate.
- **Linear algebra.** A linear system $\dot{\mathbf x}=A\mathbf x$ decays or grows along the **eigenvectors** of $A$ at rates given by the **eigenvalues**. All negative real parts mean a stable fixed point; the slowest eigenvalue sets how long the system remembers.
- **Probability.** The Gaussian (95% within ±1.96σ), the Poisson distribution for counts, and Bayes’ rule appear throughout.

**A worked loop.** The modelling cycle (as in Neuromatch’s “Modeling Practice” day) is: frame a precise question, list the ingredients, state assumptions as equations, implement, check the implementation, test against data, and publish what failed as well as what worked.`,
    terms: [
      ['Time constant τ', 'The time for an exponential decay to fall to 1/e (37%) of its starting value.'],
      ['Euler method', 'A numerical method that steps a differential equation forward using the current slope.'],
      ['Eigenvalue', 'A number λ with Av = λv; in a linear system it sets the growth or decay rate along eigenvector v.'],
      ['Free parameter', 'A model constant fitted to data rather than measured independently.'],
    ],
    math: [
      [r`V(t)=V_0e^{-t/\tau},\quad t_{1/2}=\tau\ln2`, 'Exponential decay and half-life.'],
      [r`V_{n+1}=V_n+\Delta t\,f(V_n)`, 'One Euler step.'],
      [r`\mathbf x(t)=\sum_k c_k\mathbf v_ke^{\lambda_kt}`, 'Solution of a linear system along its eigenvectors.'],
    ],
    example: {
      title: 'One Euler step against the exact answer',
      q: 'With $\\tau\\dot V=-V$, $\\tau=10$ ms and $V_0=10$ mV, take one Euler step of 1 ms. Compare with the exact value.',
      a: r`Euler: $V_1=10+1\times(-10/10)=9$ mV. Exact: $10e^{-0.1}=9.048$ mV. The error is 0.048 mV. Halving the step quarters the error of each step (it goes as $\Delta t^2$), but twice as many steps are needed, so the error at a fixed time roughly halves: Euler is a first-order method.`,
    },
    pitfall: ['A model with more parameters that fits better is the better model.', 'Extra parameters let a model fit noise. Compare models on data they were not fitted to, or penalise parameters (AIC, BIC, cross-validation; Unit 20).'],
    extension: ['Stiffness', 'When a system has both very fast and very slow time constants, explicit methods like Euler need a step smaller than the fastest one even when you only care about the slow behaviour. Such systems are called stiff; implicit methods handle them (Unit 19).'],
    checks: [
      { p: 'With τ = 20 ms, how long does an exponential decay take to fall to 25% (ms)?', hint: r`Solve $e^{-t/\tau}=0.25$.`, num: 27.73, tol: 0.05, why: r`$t=\tau\ln4=27.73$ ms, two half-lives.` },
      { p: 'The matrix [[−3, 1], [1, −3]] has eigenvalues −2 and −4. What is the time constant of the slowest decay (s)?', hint: 'The smallest rate in magnitude decays slowest.', num: 0.5, tol: 0.001, why: r`$1/2=0.5$ s; the $-4$ mode is gone by then.` },
    ],
    qs: [
      nq('application', 'What is the half-life of a decay with τ = 10 ms (ms)?', 6.93, 0.02, r`$10\ln2=6.93$ ms.`, 'Exponential decay'),
      nq('application', 'Membrane noise is Gaussian with σ = 5 mV. Within how many mV of the mean do 95% of values lie?', 9.8, 0.05, r`$1.96\times5=9.8$ mV.`, 'Gaussian'),
      nq('application', 'In the worked example, what is the error of the single 1 ms Euler step (mV)?', 0.048, 0.002, r`$9.048-9=0.048$ mV.`, 'Euler error'),
      mc('concept', 'Why do modellers test a model on data it was not fitted to?', [
        ['Fit to the training data can come from fitting noise; only new data shows whether the model generalises', 'Correct.'],
        ['Training data is always wrong', 'It is not.'],
        ['It makes the fit look better', 'Usually it looks worse, honestly.'],
        ['Journals forbid fitting', 'They do not.'],
      ], 'Generalisation is the test of a model.', 'Model evaluation'),
      mc('transfer', 'A linear model of two brain areas has eigenvalues −1 and +0.2. What will a small disturbance do?', [
        ['Grow along the eigenvector with eigenvalue +0.2: the state is unstable', 'Correct: any positive real part means instability.'],
        ['Decay, because one eigenvalue is negative', 'Both must be negative for stability.'],
        ['Oscillate forever with constant size', 'That needs purely imaginary eigenvalues.'],
        ['Stay exactly where it is', 'Only at the fixed point itself.'],
      ], 'Stability needs every eigenvalue to have a negative real part.', 'Linear stability'),
      mc('interpretation', 'Two models fit the same data equally well. One has 3 parameters, the other 12. Neither has been tested on new data. What is the fairest conclusion?', [
        ['Prefer the simpler one for now, and test both on held-out data', 'Correct: parsimony plus a real test.'],
        ['The 12-parameter model is more realistic, so it is right', 'Realism is not evidence of fit to new data.'],
        ['They are equally supported, so pick either at random', 'Complexity matters.'],
        ['Neither can be used', 'They can be compared.'],
      ], 'Equal fit with fewer parameters favours the simpler model.', 'Parsimony', 3),
    ],
  },

  /* ---------------- Unit 2: Cellular Neurophysiology ---------------- */
  {
    id: 'cns-u2-2-1',
    title: 'Membrane as an RC Circuit',
    core: r`The cell membrane is a thin insulating lipid bilayer separating two salt solutions. Electrically it is a **capacitor** (charge stored across the thin bilayer) in parallel with a **resistor** (ion channels that leak current).

**Ion concentrations and pumps.** The Na⁺/K⁺ pump uses ATP to move 3 Na⁺ out and 2 K⁺ in, keeping K⁺ high inside and Na⁺ high outside. These gradients are the batteries; the pump is the charger. Over the milliseconds of a spike the gradients barely change, so models usually treat them as fixed.

**Specific properties.** Per unit area the membrane has:
- specific capacitance $c_m\approx1\ \mu\text{F/cm}^2$, nearly the same for every neuron;
- specific resistance $r_m$, often 10–50 kΩ·cm², which depends on how many channels are open.

For a cell of area $A$: $C=c_mA$ and $R=r_m/A$. So the **time constant** $\tau_m=RC=r_mc_m$ does not depend on cell size.

**Passive response.** Injecting a current step $I$ into an RC membrane gives
$$\tau_m\frac{dV}{dt}=-(V-E_L)+RI,$$
so $V$ rises as $E_L+RI(1-e^{-t/\tau_m})$: 63% of the way after one τ, 90% after $\tau\ln10$. When the current stops, $V$ decays back with the same τ. **Input resistance** $R$ sets how big the response is; τ sets how fast.

**Why it matters.** The membrane is a **low-pass filter**: it smooths fast inputs and adds up inputs that arrive within about τ of each other (temporal summation). Every neuron model in this course starts from this equation.`,
    terms: [
      ['Specific capacitance', 'Capacitance per unit membrane area, about 1 μF/cm².'],
      ['Input resistance', 'The steady voltage change per unit injected current; larger for small cells with few open channels.'],
      ['Membrane time constant', 'τm = RC = rm·cm; the time to reach 63% of a step response.'],
      ['Na⁺/K⁺ pump', 'An ATP-driven transporter that moves 3 Na⁺ out and 2 K⁺ in, maintaining the gradients.'],
    ],
    math: [
      [r`\tau_m\frac{dV}{dt}=-(V-E_L)+RI`, 'The passive membrane equation.'],
      [r`V(t)=E_L+RI\,(1-e^{-t/\tau_m})`, 'Response to a current step starting at rest.'],
      [r`C=c_mA,\quad R=r_m/A,\quad \tau_m=r_mc_m`, 'From specific to whole-cell properties.'],
    ],
    example: {
      title: 'A step current into a neuron',
      q: 'A neuron has R = 100 MΩ and C = 100 pF. A 0.1 nA step is injected from rest. Find τ, the final depolarisation, and the depolarisation after 10 ms.',
      a: r`$\tau=10^8\times10^{-10}=10$ ms. Final $\Delta V=RI=10^8\times10^{-10}=10$ mV. After 10 ms: $10(1-e^{-1})=6.32$ mV.`,
    },
    pitfall: ['A bigger neuron has a longer time constant.', 'Size cancels: C grows with area and R shrinks with area, so τ = rm·cm. A bigger cell has a smaller input resistance, so the same current moves it less, but not more slowly.'],
    extension: ['Counting ions', 'Charging 100 pF by 100 mV needs Q = CV = 10 pC, about 6 × 10⁷ monovalent ions. A typical cell holds billions of K⁺ ions, so one spike changes the concentrations by a tiny fraction. That is why the Nernst potentials can be treated as constant during spiking.'],
    checks: [
      { p: 'R = 200 MΩ and C = 50 pF. τ (ms)?', hint: 'τ = RC.', num: 10, tol: 0.01, why: r`$2\times10^8\times5\times10^{-11}=10^{-2}$ s.` },
      { p: 'With τ = 10 ms, how long does a step response take to reach 90% of its final value (ms)?', hint: r`$1-e^{-t/\tau}=0.9$.`, num: 23.03, tol: 0.05, why: r`$t=\tau\ln10=23.03$ ms.` },
    ],
    qs: [
      nq('application', 'A spherical soma has diameter 20 μm and cm = 1 μF/cm². Its capacitance (pF)? (Area of a sphere = πd².)', 12.57, 0.05, r`$A=\pi(20\times10^{-4})^2=1.257\times10^{-5}$ cm², so $C=12.57$ pF.`, 'Capacitance'),
      nq('application', 'The same soma has rm = 10 kΩ·cm². Its input resistance (MΩ)?', 796, 3, r`$R=10^4/1.257\times10^{-5}=7.96\times10^8$ Ω $=796$ MΩ.`, 'Input resistance'),
      nq('application', 'About how many monovalent ions (in millions) must cross to charge 100 pF by 100 mV?', 62.4, 0.5, r`$Q=10$ pC; $10^{-11}/1.602\times10^{-19}=6.24\times10^7$.`, 'Charge and ions'),
      mc('concept', 'Why is τm nearly the same for small and large neurons with the same channel density?', [
        ['Capacitance grows and resistance shrinks in proportion to area, so their product does not change', 'Correct.'],
        ['Large neurons have no capacitance', 'All membrane has capacitance.'],
        ['Pumps adjust τ', 'Pumps set gradients, not τ.'],
        ['Because τ depends only on temperature', 'It depends on rm and cm.'],
      ], 'τm = rm·cm.', 'Time constant'),
      mc('transfer', 'Opening many extra channels halves a neuron’s membrane resistance. What happens to its response to the same small current step?', [
        ['It is half as large and reaches steady state twice as fast', 'Correct: ΔV = RI and τ = RC both halve.'],
        ['It is twice as large and slower', 'The opposite.'],
        ['Only its speed changes', 'Size changes too.'],
        ['Nothing changes', 'R appears in both.'],
      ], 'This is the shunting effect of open channels.', 'Passive response'),
      mc('interpretation', 'Two EPSPs arrive 3 ms apart in a neuron with τ = 20 ms and sum strongly; in a neuron with τ = 2 ms they barely sum. What does this show?', [
        ['τ sets the window for temporal summation', 'Correct.'],
        ['Fast neurons cannot be excited', 'They can; they just integrate briefly.'],
        ['EPSPs are larger in slow neurons', 'Size depends on R, not τ.'],
        ['Summation needs spikes', 'Passive summation needs none.'],
      ], 'A long τ integrates; a short τ detects coincidences.', 'Temporal summation', 3),
    ],
  },
  {
    id: 'cns-u2-2-2',
    title: 'Cable Theory and Dendrites',
    core: r`Dendrites and axons are long thin tubes. Current injected at one point leaks out through the membrane as it flows along the core, so voltage falls with distance. **Cable theory**, worked out for neurons by **Wilfrid Rall**, describes this.

**The cable equation.** For voltage $V(x,t)$ measured from rest,
$$\tau_m\frac{\partial V}{\partial t}=\lambda^2\frac{\partial^2V}{\partial x^2}-V.$$
It balances current along the core against current leaking out through the membrane.

**The length constant.** For a cylinder of diameter $d$ with specific membrane resistance $R_m$ (Ω·cm²) and axial resistivity $R_i$ (Ω·cm):
$$\lambda=\sqrt{\frac{R_m\,d}{4R_i}}.$$
With $R_m=20\,000$ Ω·cm², $R_i=100$ Ω·cm and $d=2\ \mu$m, $\lambda=1$ mm. λ grows only as $\sqrt d$.

**Steady state.** In an infinite cable a constant injected voltage falls as $V(x)=V_0e^{-x/\lambda}$. In a finite cable with a sealed end at electrotonic length $L=\ell/\lambda$, the far end reaches $V_0/\cosh L$, more than in an infinite cable because current cannot escape out of the end.

**Rall’s 3/2 rule.** If at every branch point $d_\text{parent}^{3/2}=\sum d_\text{daughter}^{3/2}$ (and the branches end together electrotonically), the whole tree behaves like one **equivalent cylinder**. Two equal daughters of a 2 μm parent would then be $2/2^{2/3}=1.26\ \mu$m wide.

**Compartmental models.** Real trees branch irregularly and carry active channels. Simulators such as NEURON cut them into short **compartments**, each an RC circuit coupled to its neighbours by axial resistance, which is the cable equation discretised.

**Consequences.** Distant synapses are attenuated and slowed at the soma. Active dendritic channels (Na⁺, Ca²⁺, NMDA) can make local spikes that undo some of this, so a dendrite can compute, not only conduct.`,
    terms: [
      ['Length constant λ', 'The distance over which a steady voltage falls to 1/e in an infinite cable.'],
      ['Electrotonic length', 'Physical length divided by λ.'],
      ['Rall’s 3/2 rule', 'A branching condition under which a dendritic tree is equivalent to a single cylinder.'],
      ['Compartmental model', 'A neuron cut into small isopotential RC compartments joined by axial resistances.'],
    ],
    math: [
      [r`\tau_m\partial_tV=\lambda^2\partial_x^2V-V`, 'The passive cable equation.'],
      [r`\lambda=\sqrt{R_md/(4R_i)}`, 'Length constant of a cylinder.'],
      [r`V(\ell)=V_0/\cosh(\ell/\lambda)`, 'Far end of a sealed finite cable.'],
    ],
    example: {
      title: 'How far does a signal reach?',
      q: 'A dendrite has λ = 1 mm. What fraction of a steady voltage remains 0.5 mm away in an infinite cable, and at the sealed end of a cable 1 mm long?',
      a: r`Infinite: $e^{-0.5}=0.607$. Sealed end, $L=1$: $1/\cosh1=0.648$, larger, because no current leaks out of the sealed tip.`,
    },
    pitfall: ['Doubling a dendrite’s diameter doubles its length constant.', r`$\lambda\propto\sqrt d$, so doubling d multiplies λ by about 1.41. A fourfold increase is needed to double λ.`],
    extension: ['Transient signals attenuate more', 'The length constant describes steady voltages. A brief EPSP is filtered more strongly, because the membrane capacitance shunts fast changes. Its peak falls faster with distance than e^(−x/λ) and its time course broadens.'],
    checks: [
      { p: 'Same membrane as the text (Rm 20 000 Ω·cm², Ri 100 Ω·cm), diameter 8 μm. λ (mm)?', hint: r`λ grows as $\sqrt d$.`, num: 2, tol: 0.01, why: r`$\sqrt{20000\times8\times10^{-4}/400}=0.2$ cm $=2$ mm.` },
      { p: 'In an infinite cable, what fraction of a steady voltage remains at 2λ?', hint: r`$e^{-x/\lambda}$.`, num: 0.135, tol: 0.002, why: r`$e^{-2}=0.135$.` },
    ],
    qs: [
      nq('application', 'Under Rall’s 3/2 rule, two equal daughters of a 2 μm parent have what diameter (μm)?', 1.26, 0.01, r`$2d^{3/2}=2^{3/2}$, so $d=2/2^{2/3}=1.26$ μm.`, 'Rall’s rule'),
      nq('application', 'With λ = 1 mm, how far must a steady voltage travel in an infinite cable to fall to 10% (mm)?', 2.30, 0.01, r`$\lambda\ln10=2.30$ mm.`, 'Attenuation'),
      nq('application', 'A sealed cable has electrotonic length 0.5. What fraction of the voltage reaches its end?', 0.887, 0.002, r`$1/\cosh0.5=0.887$.`, 'Finite cable'),
      mc('concept', 'Why does a sealed-end cable lose less voltage at its tip than an infinite cable at the same distance?', [
        ['No current can leave through the sealed end, so it charges the last segment instead', 'Correct.'],
        ['The membrane is thicker at the end', 'Not assumed.'],
        ['λ is longer at the end', 'λ is set by the cable’s properties.'],
        ['Sealed ends contain active channels', 'This is a passive result.'],
      ], 'Boundary conditions matter.', 'Cable boundary conditions'),
      mc('transfer', 'A neuron has inputs on a distal thin dendrite and on the proximal thick one. With identical synapses, which input is usually smaller and slower at the soma?', [
        ['The distal thin-dendrite input', 'Correct: more electrotonic distance and more filtering.'],
        ['The proximal input', 'It is close to the soma.'],
        ['They are the same', 'Cable filtering differs.'],
        ['Neither reaches the soma', 'Both do, attenuated.'],
      ], 'Without active help, distance costs size and speed.', 'Dendritic filtering'),
      mc('interpretation', 'Some neurons have larger synapses further out on the dendrite. What does this suggest?', [
        ['The cell may compensate for cable attenuation so distant inputs count about as much', 'Correct: this “dendritic democracy” has been reported in hippocampal neurons.'],
        ['Cable theory is wrong', 'It predicts the attenuation being compensated.'],
        ['Distant synapses are more important', 'Scaling equalises rather than favours.'],
        ['Synapse size is random', 'The gradient is systematic.'],
      ], 'Biology can counteract passive physics.', 'Dendritic computation', 3),
    ],
  },

  /* ---------------- Unit 3: Membrane Biophysics ---------------- */
  {
    id: 'cns-u3-3-1',
    title: 'Nernst and GHK Equations',
    core: r`An ion that can cross the membrane flows down its concentration gradient until the electrical force balances it. The voltage at which the two balance is the ion’s **equilibrium (Nernst) potential**:
$$E_X=\frac{RT}{zF}\ln\frac{[X]_\text{out}}{[X]_\text{in}}.$$
At 37 °C, $RT/F=26.73$ mV, so a tenfold gradient is worth 61.5 mV for a monovalent ion. With textbook mammalian values (mM, out/in) K⁺ 5/140, Na⁺ 145/12 and Cl⁻ 110/10:
- $E_K=-89.1$ mV, $E_{Na}=+66.6$ mV, $E_{Cl}=-64.1$ mV.

For the squid axon at 6.3 °C, $RT/F=24.08$ mV.

**Several permeant ions.** The resting membrane lets several ions through at once, so it sits between their Nernst potentials. The **Goldman–Hodgkin–Katz (GHK) voltage equation** gives the potential where the total current is zero:
$$V=\frac{RT}{F}\ln\frac{P_K[K]_o+P_{Na}[Na]_o+P_{Cl}[Cl]_i}{P_K[K]_i+P_{Na}[Na]_i+P_{Cl}[Cl]_o}.$$
Chloride’s inside and outside swap places because it is negative. With $P_K:P_{Na}:P_{Cl}=1:0.04:0.45$ the formula gives −67.3 mV.

**What the equations assume.** GHK assumes ions cross independently through a uniform field in the membrane. It is a good description of many channels, but not all. In conductance-based models the simpler **ohmic** form $I_X=g_X(V-E_X)$ is used instead; it agrees with GHK near $E_X$.

**Driving force.** $V-E_X$ is the **driving force**: its sign says which way the ion flows. At rest Na⁺ has a large inward driving force, about 130 mV, and K⁺ a small outward one.`,
    terms: [
      ['Nernst potential', 'The voltage at which an ion’s electrical and diffusional forces balance.'],
      ['GHK equation', 'The resting potential for several permeant ions, weighted by their permeabilities.'],
      ['Driving force', 'V − E_X; it sets the direction and strength of an ion’s net flow.'],
      ['Permeability ratio', 'The relative ease with which ions cross, e.g. PNa/PK ≈ 0.04 at rest.'],
    ],
    math: [
      [r`E_X=\frac{RT}{zF}\ln\frac{[X]_o}{[X]_i}`, 'Nernst equation.'],
      [r`V=\frac{RT}{F}\ln\frac{P_K[K]_o+P_{Na}[Na]_o+P_{Cl}[Cl]_i}{P_K[K]_i+P_{Na}[Na]_i+P_{Cl}[Cl]_o}`, 'GHK voltage equation.'],
    ],
    example: {
      title: 'Resting potential from permeabilities',
      q: 'Using K⁺ 5/140 and Na⁺ 145/12 mM with $P_{Na}/P_K=0.05$ and no chloride term, find the resting potential at 37 °C.',
      a: r`$V=26.73\ln\dfrac{5+0.05\times145}{140+0.05\times12}=26.73\ln\dfrac{12.25}{140.6}=-65.2$ mV. It lies just above $E_K$ because K⁺ dominates the permeability.`,
    },
    pitfall: ['At the resting potential no ions are moving.', 'Only the net current is zero. Na⁺ leaks in and K⁺ leaks out all the time; the pump undoes the leak. If the pump stops, the gradients run down slowly over minutes to hours.'],
    extension: ['Raising external K⁺', 'The resting potential follows K⁺ closely. Raising [K]o from 5 to 20 mM (with PNa/PK = 0.05) moves it from −65 to −44 mV. This is why high blood potassium makes heart and nerve cells abnormally excitable and then blocks them.'],
    checks: [
      { p: 'ECl at 37 °C for Cl⁻ 110 mM outside and 10 mM inside (mV)?', hint: 'z = −1.', num: -64.1, tol: 0.2, why: r`$-26.73\ln11=-64.1$ mV.` },
      { p: 'Squid axon at 6.3 °C, K⁺ 20 mM outside and 400 mM inside. EK (mV)?', hint: 'RT/F = 24.08 mV here.', num: -72.1, tol: 0.2, why: r`$24.08\ln0.05=-72.1$ mV.` },
    ],
    qs: [
      nq('application', 'ENa at 37 °C with 145 mM outside and 12 mM inside (mV)?', 66.6, 0.2, r`$26.73\ln(145/12)=66.6$ mV.`, 'Nernst equation'),
      nq('application', 'With PNa/PK = 0.05 and no chloride, what is the resting potential if [K]o rises to 20 mM (mV)?', -43.9, 0.3, r`$26.73\ln\dfrac{20+7.25}{140.6}=-43.9$ mV.`, 'GHK equation'),
      nq('application', 'The full GHK with PK:PNa:PCl = 1:0.04:0.45 (K 5/140, Na 145/12, Cl 110/10) gives what potential (mV)?', -67.3, 0.3, r`$26.73\ln\dfrac{5+5.8+4.5}{140+0.48+49.5}=-67.3$ mV.`, 'GHK equation'),
      mc('concept', 'Why does Cl⁻ inside concentration appear in the numerator of the GHK equation?', [
        ['Chloride is negative, so its gradient pushes voltage the opposite way to cations', 'Correct.'],
        ['Chloride is pumped inward', 'Pumps are not in GHK.'],
        ['It is a typo that became tradition', 'It follows from the derivation.'],
        ['Chloride cannot cross the membrane', 'Then it would not appear at all.'],
      ], 'Charge sign flips the ratio.', 'GHK equation'),
      mc('transfer', 'A toxin opens many Na⁺ channels at rest. Where does the resting potential move?', [
        ['Towards ENa, so the cell depolarises', 'Correct: the GHK weights shift to Na⁺.'],
        ['Towards EK', 'Na⁺ permeability rose, not K⁺.'],
        ['It stays put because the pump compensates instantly', 'The pump is too slow to hold voltage.'],
        ['To 0 mV exactly', 'Only if all permeabilities were equal and gradients symmetric.'],
      ], 'Membrane potential follows the dominant permeability.', 'Permeability'),
      mc('interpretation', 'A recorded resting potential is −70 mV while EK = −89 mV. What does the gap mean?', [
        ['Other ions, mainly Na⁺, also permeate at rest and pull the potential up', 'Correct.'],
        ['The Nernst equation is wrong', 'It applies to K⁺ alone.'],
        ['The cell is dying', 'This is normal.'],
        ['The electrode is broken', 'Gaps of this size are expected.'],
      ], 'Rest is a weighted compromise between equilibrium potentials.', 'Resting potential', 3),
    ],
  },
  {
    id: 'cns-u3-3-2',
    title: 'Channel Gating and Conductance-Based Models',
    core: r`Ion channels are proteins that open and close. A **voltage-gated** channel has charged parts (voltage sensors) that move in the field, so its opening probability depends on voltage.

**Two-state gating.** If a channel flips between closed and open with energies that depend linearly on voltage, the open probability follows a **Boltzmann curve**:
$$p_\text{open}(V)=\frac{1}{1+e^{(V_{1/2}-V)/k}}.$$
$V_{1/2}$ is where half are open; the slope $k$ is $RT/(zF)$, so a steep curve means a large gating charge $z$. With $k=6$ mV at 37 °C, $z\approx4.5$ charges.

**Gating kinetics.** Opening and closing happen at voltage-dependent rates $\alpha(V)$ and $\beta(V)$:
$$\frac{dx}{dt}=\alpha(1-x)-\beta x\quad\Longleftrightarrow\quad\tau_x\frac{dx}{dt}=x_\infty-x,$$
with $x_\infty=\alpha/(\alpha+\beta)$ and $\tau_x=1/(\alpha+\beta)$. Hodgkin and Huxley built their model from variables like this.

**Single channels and many channels.** One channel of conductance γ passes $i=\gamma(V-E)$ when open: 20 pS with a 69 mV driving force gives about 1.4 pA. Patch clamp (Neher and Sakmann) sees these steps. A membrane with N channels passes on average $I=N\gamma p_\text{open}(V-E)$: thousands of random channels add up to a smooth current.

**Conductance-based models.** Treat each type of channel as a conductance in series with its battery and add them in parallel:
$$C\frac{dV}{dt}=-\sum_Xg_X(V,t)\,(V-E_X)+I_\text{ext}.$$
At steady state with only leak conductances, $V=\sum g_XE_X/\sum g_X$, a conductance-weighted average. Every detailed neuron model, including Hodgkin–Huxley, has this form.

**The zoo of channels.** Besides fast Na⁺ and delayed-rectifier K⁺ there are A-type K⁺, Ca²⁺ channels, Ca²⁺-activated K⁺ channels, the h-current (opened by hyperpolarisation) and others. They shape adaptation, bursting and rebound firing.`,
    terms: [
      ['Boltzmann curve', 'The sigmoid open probability of a two-state voltage-gated channel.'],
      ['Gating charge', 'The effective charge that moves when a channel opens; it sets the steepness of the Boltzmann curve.'],
      ['Steady-state value x∞', 'The value a gating variable relaxes to at a fixed voltage.'],
      ['Conductance-based model', 'A neuron model in which currents are conductances times driving forces, summed in parallel.'],
    ],
    math: [
      [r`p_\text{open}=\big(1+e^{(V_{1/2}-V)/k}\big)^{-1}`, 'Boltzmann activation.'],
      [r`x_\infty=\frac{\alpha}{\alpha+\beta},\quad \tau_x=\frac1{\alpha+\beta}`, 'Steady state and time constant of a gate.'],
      [r`C\dot V=-\sum_Xg_X(V-E_X)+I`, 'The conductance-based membrane equation.'],
    ],
    example: {
      title: 'How many channels are open?',
      q: 'A K⁺ channel type has $V_{1/2}=-40$ mV and $k=6$ mV. What fraction is open at −28 mV? If 1000 such 20 pS channels sit in a patch, what mean current flows at −20 mV with $E_K=-89.1$ mV and $p=0.3$?',
      a: r`$p=1/(1+e^{-12/6})=1/(1+e^{-2})=0.881$. Current: $1000\times20\ \text{pS}\times0.3\times69.1\ \text{mV}=414$ pA, outward.`,
    },
    pitfall: ['A channel with open probability 0.3 is “30% open”.', 'Each channel is either fully open or fully shut. p = 0.3 means it spends 30% of the time open, or that 30% of a large population is open at any moment.'],
    extension: ['From many to few channels', 'With thousands of channels the current is smooth and deterministic. In a small axon or a dendritic spine there may be only tens, and the random openings make spike timing noisy (channel noise; Unit 14).'],
    checks: [
      { p: 'Same channel type ($V_{1/2}$ −40 mV, k 6 mV). At what voltage are 90% open (mV)?', hint: r`Solve $e^{(V_{1/2}-V)/k}=1/9$.`, num: -26.8, tol: 0.1, why: r`$V=-40+6\ln9=-26.8$ mV.` },
      { p: 'A 10 nS Na⁺ conductance at −60 mV with ENa = +66.6 mV. Current (pA)? (Inward is negative.)', hint: r`$I=g(V-E)$.`, num: -1266, tol: 2, why: r`$10\ \text{nS}\times(-126.6\ \text{mV})=-1266$ pA.` },
    ],
    qs: [
      nq('application', 'A single 20 pS K⁺ channel is open at −20 mV with EK = −89.1 mV. Its current (pA)?', 1.38, 0.02, r`$20\ \text{pS}\times69.1\ \text{mV}=1.38$ pA.`, 'Single channels'),
      nq('application', 'A Boltzmann slope of k = 6 mV at 37 °C corresponds to what effective gating charge z? (k = 26.73/z mV)', 4.45, 0.02, r`$z=26.73/6=4.45$.`, 'Gating charge'),
      nq('application', 'A membrane has gK = 10 nS (EK −89.1 mV) and gNa = 0.5 nS (ENa +66.6 mV). Steady potential (mV)?', -81.6, 0.2, r`$(10(-89.06)+0.5(66.60))/10.5=-81.6$ mV.`, 'Parallel conductances'),
      mc('concept', 'What does a steep Boltzmann curve (small k) tell you about a channel?', [
        ['A large gating charge moves when it opens, so voltage controls it sharply', 'Correct.'],
        ['It conducts a large current', 'Conductance is separate.'],
        ['It opens slowly', 'Steepness is about voltage, not time.'],
        ['It is not voltage-gated', 'The opposite.'],
      ], 'k = RT/(zF).', 'Gating'),
      mc('transfer', 'A mutation shifts a Na⁺ channel’s V½ by −10 mV. What happens at the normal resting potential?', [
        ['More channels open at rest, so the neuron becomes more excitable', 'Correct; such shifts cause some inherited epilepsies and pain disorders.'],
        ['Fewer channels open', 'A negative shift opens them at lower voltages.'],
        ['Nothing, because V½ only affects spikes', 'It affects the whole curve.'],
        ['The channel’s conductance doubles', 'Gating, not conductance, changed.'],
      ], 'Shifting the activation curve changes excitability.', 'Channelopathies'),
      mc('interpretation', 'A patch recording shows square current steps of the same size, appearing at random. What does this show?', [
        ['Single channels open and close stochastically, each passing a fixed current', 'Correct.'],
        ['The membrane is breaking down', 'The steps are unitary channel events.'],
        ['The amplifier is faulty', 'These are classic single-channel recordings.'],
        ['Currents are continuous at the molecular level', 'They are quantised.'],
      ], 'Macroscopic smooth currents are averages of random unitary events.', 'Single-channel recording', 3),
    ],
  },

  /* ---------------- Unit 4: Hodgkin–Huxley ---------------- */
  {
    id: 'cns-u4-4-1',
    title: 'HH Equations and Gating Variables',
    core: r`In 1952 **Hodgkin and Huxley** explained the action potential of the squid giant axon with a set of equations fitted to **voltage-clamp** data. Voltage clamp holds the membrane at a chosen voltage and measures the current needed, so currents can be studied one voltage at a time. Replacing Na⁺ outside separated the Na⁺ current from the K⁺ current.

**The four equations.** In the modern convention (rest about −65 mV):
$$C\frac{dV}{dt}=-\bar g_{Na}m^3h(V-E_{Na})-\bar g_Kn^4(V-E_K)-g_L(V-E_L)+I,$$
$$\frac{dx}{dt}=\alpha_x(V)(1-x)-\beta_x(V)x,\qquad x\in\{m,h,n\}.$$
Parameters: $C=1\ \mu$F/cm², $\bar g_{Na}=120$, $\bar g_K=36$, $g_L=0.3$ mS/cm²; $E_{Na}=50$, $E_K=-77$, $E_L=-54.4$ mV.

**The gates.**
- $m$: Na⁺ activation, fast (τ ≈ 0.2–0.4 ms), opens with depolarisation.
- $h$: Na⁺ inactivation, slower (τ several ms), closes with depolarisation.
- $n$: K⁺ activation, slower (τ several ms), opens with depolarisation.

At rest: $n_\infty=0.318$, $m_\infty=0.053$, $h_\infty=0.596$, so $g_K=36n^4=0.37$ mS/cm².

**The spike in four steps.**
1. A depolarisation opens $m$ quickly: Na⁺ rushes in, depolarising further (positive feedback).
2. $V$ heads towards $E_{Na}$.
3. Slower $h$ closes the Na⁺ channels while $n$ opens the K⁺ channels.
4. K⁺ flows out and repolarises the membrane, overshooting towards $E_K$; the **refractory period** lasts while $h$ is low and $n$ high.

**Why the powers?** The K⁺ current rose with an S-shaped delay that $n^4$ fitted, as if four independent particles must all be in place. Hodgkin and Huxley offered this as a description, not a structure; it was later found that K⁺ channels indeed have four voltage-sensing subunits, though they do not move fully independently.`,
    terms: [
      ['Voltage clamp', 'A feedback method that holds membrane voltage fixed and measures the current needed.'],
      ['Gating variable', 'A number between 0 and 1 (m, h or n) giving the fraction of gates in the permissive state.'],
      ['Inactivation', 'Closure of Na⁺ channels by the h gate during maintained depolarisation.'],
      ['Refractory period', 'The time after a spike when a second spike is impossible (absolute) or harder (relative).'],
    ],
    math: [
      [r`I_{Na}=\bar g_{Na}m^3h(V-E_{Na}),\quad I_K=\bar g_Kn^4(V-E_K)`, 'The two voltage-gated currents.'],
      [r`\alpha_n=\frac{0.01(V+55)}{1-e^{-(V+55)/10}},\ \beta_n=0.125e^{-(V+65)/80}`, 'Rate functions for n (per ms, V in mV).'],
      [r`\alpha_m=\frac{0.1(V+40)}{1-e^{-(V+40)/10}},\ \beta_m=4e^{-(V+65)/18}`, 'Rate functions for m.'],
      [r`\alpha_h=0.07e^{-(V+65)/20},\ \beta_h=\frac{1}{1+e^{-(V+35)/10}}`, 'Rate functions for h.'],
    ],
    example: {
      title: 'The K⁺ gate at rest',
      q: 'At V = −65 mV, $\\alpha_n=0.0582$ and $\\beta_n=0.125$ per ms. Find $n_\\infty$, $\\tau_n$ and the K⁺ conductance.',
      a: r`$n_\infty=0.0582/0.1832=0.318$; $\tau_n=1/0.1832=5.46$ ms; $g_K=36\times0.318^4=0.367$ mS/cm².`,
    },
    pitfall: ['The action potential ends because Na⁺ runs out inside the cell.', 'Each spike moves a tiny fraction of the ions (Unit 2). It ends because h inactivates the Na⁺ channels and n opens K⁺ channels.'],
    extension: ['Currents at rest', 'At −65 mV the HH currents nearly cancel: IK ≈ +4.4, INa ≈ −1.2 and IL ≈ −3.2 μA/cm², summing to about zero. EL was chosen to make this true; it is a fitted number, not a measured one.'],
    checks: [
      { p: 'At rest, m∞ = 0.0529 and h∞ = 0.596. Na⁺ conductance $120m^3h$ (mS/cm²)?', hint: 'Cube m first.', num: 0.0106, tol: 0.0003, why: r`$120\times0.0529^3\times0.596=0.0106$ mS/cm², tiny compared with gK.` },
      { p: 'K⁺ current at rest, $g_K(V-E_K)$ with gK = 0.367 mS/cm² (μA/cm²)?', hint: 'V − EK = −65 − (−77).', num: 4.40, tol: 0.03, why: r`$0.367\times12=4.40$ μA/cm², outward.` },
    ],
    qs: [
      nq('application', 'At what voltage is m∞ = 0.5 in the HH model (mV)? (Use the rate functions given.)', -40.0, 0.2, r`Solving $\alpha_m=\beta_m$ numerically gives −40.0 mV.`, 'Gating variables'),
      nq('application', 'At what voltage is n∞ = 0.5 (mV)?', -53.4, 0.3, r`Solving $\alpha_n=\beta_n$ numerically gives −53.4 mV.`, 'Gating variables'),
      nq('application', 'At −20 mV, τm = 0.379 ms and τh = 1.21 ms. How many times slower is h than m?', 3.2, 0.05, r`$1.21/0.379=3.2$.`, 'Gating kinetics'),
      mc('concept', 'Why does a spike need the delay between m opening and h closing?', [
        ['Na⁺ channels must open fast enough to depolarise before inactivation shuts them', 'Correct: if h were as fast as m, no regenerative spike would occur.'],
        ['So that K⁺ can flow in first', 'K⁺ flows out, later.'],
        ['The delay sets the resting potential', 'Rest depends on the leak and K⁺.'],
        ['It has no role', 'It is essential.'],
      ], 'A spike is a race between fast activation and slower inactivation.', 'Spike mechanism'),
      mc('transfer', 'Tetrodotoxin blocks Na⁺ channels. In the HH model, which parameter would you set to zero to mimic it?', [
        ['ḡNa', 'Correct.'],
        ['ḡK', 'That mimics K⁺ blockers such as TEA.'],
        ['C', 'Capacitance cannot be blocked.'],
        ['EL', 'The leak reversal is not a channel.'],
      ], 'Pharmacology maps onto conductances.', 'Model parameters'),
      mc('interpretation', 'The HH model reproduces spike shape and speed in the squid axon but mammalian cortical neurons fire differently. What is the right conclusion?', [
        ['The HH framework holds, but other cells need different channel types and parameters', 'Correct: the method generalises; the numbers do not.'],
        ['HH is wrong', 'It is accurate for what it was fitted to.'],
        ['Mammalian neurons do not use ion channels', 'They do.'],
        ['The parameters are universal constants', 'They are cell-specific.'],
      ], 'Separate a framework from a particular parameter set.', 'Model scope', 3),
    ],
  },
  {
    id: 'cns-u4-4-2',
    title: 'Simulating HH: Numerics, Assumptions and Limits',
    core: r`The HH equations have no closed-form solution; they are solved numerically.

**Integrating the equations.**
- **Forward Euler**: $V\leftarrow V+\Delta t\,\dot V$. Simple, but needs a step well below the fastest time constant ($\tau_m\approx0.24$ ms at rest), so $\Delta t=0.01$–$0.025$ ms is typical.
- **Exponential Euler** for the gates: at fixed $V$ each gate relaxes exactly as $x\leftarrow x_\infty+(x-x_\infty)e^{-\Delta t/\tau_x}$. This is stable for any step and is used by many simulators.
- **Higher-order methods** (Runge–Kutta, adaptive steps) give more accuracy per step (Unit 19).

For a linear decay with time constant τ, forward Euler multiplies the error by $1-\Delta t/\tau$ each step. It **oscillates** for $\Delta t>\tau$ and **blows up** for $\Delta t>2\tau$.

**Temperature.** Gating rates speed up about threefold per 10 °C ($Q_{10}\approx3$). HH fitted at 6.3 °C; at temperature $T$ rates are multiplied by $\phi=3^{(T-6.3)/10}$. At 18.5 °C, φ ≈ 3.8.

**What HH explains well.** Spike shape, threshold, refractory period, conduction velocity (from the cable equation added), and anode-break excitation.

**Assumptions and limits.**
- Gates are **independent** and act like particles; real channels have coupled states (Markov models describe them better).
- Na⁺ inactivation is not independent of activation in real channels.
- Ion concentrations are fixed; this fails in long bursts or in small spaces.
- It is **deterministic**: it ignores channel noise.
- It is fitted to one preparation. Its squid axon lacks the A-current, Ca²⁺ channels and the h-current, so it cannot show adaptation or bursting.
- HH shows a **type II** onset: firing starts abruptly at a nonzero rate. Many cortical neurons are type I and can fire arbitrarily slowly (Unit 13).`,
    terms: [
      ['Exponential Euler', 'An update that integrates each gate exactly over one step while voltage is held fixed.'],
      ['Q₁₀', 'The factor by which a rate changes for a 10 °C rise.'],
      ['Numerical stability', 'Whether errors shrink or grow from step to step.'],
      ['Markov channel model', 'A model with explicit closed, open and inactivated states and transition rates between them.'],
    ],
    math: [
      [r`x_{n+1}=x_\infty+(x_n-x_\infty)e^{-\Delta t/\tau_x}`, 'Exponential Euler for a gate.'],
      [r`\phi=Q_{10}^{(T-6.3)/10}`, 'Temperature scaling of rates.'],
      [r`|1-\Delta t/\tau|<1\iff\Delta t<2\tau`, 'Stability of forward Euler on a decay.'],
    ],
    example: {
      title: 'A voltage step and the K⁺ gate',
      q: 'From rest ($n=0.318$) the voltage is clamped to −20 mV, where $n_\\infty=0.835$ and $\\tau_n=2.31$ ms. Using exponential Euler, what is $n$ after 1 ms?',
      a: r`$n=0.835+(0.318-0.835)e^{-1/2.31}=0.835-0.517\times0.649=0.499$. The K⁺ conductance $36n^4$ has risen from 0.37 to 2.24 mS/cm².`,
    },
    pitfall: ['If a simulation looks smooth, the step size was fine.', 'A step that is too big can give a smooth but wrong answer (a missed spike, a shifted threshold). Always check that halving Δt does not change the result.'],
    extension: ['Running HH warmer', 'At mammalian temperatures, gates in a squid-parameter model move so fast that spikes shorten and, above about 30 °C, may fail. Real mammalian channels are different proteins tuned to body temperature. Scaling rates by Q₁₀ is an approximation that holds only over a modest range.'],
    checks: [
      { p: 'Rates were fitted at 6.3 °C with Q₁₀ = 3. By what factor are they multiplied at 26.3 °C?', hint: 'Two steps of 10 °C.', num: 9, tol: 0, why: r`$3^2=9$.` },
      { p: 'How many steps of 0.01 ms does a 100 ms HH simulation take?', hint: 'Divide.', num: 10000, tol: 0, why: r`$100/0.01=10\,000$.` },
    ],
    qs: [
      nq('application', 'φ at 18.5 °C with Q₁₀ = 3 and reference 6.3 °C?', 3.82, 0.02, r`$3^{1.22}=3.82$.`, 'Temperature'),
      nq('application', 'A gate has τ = 0.25 ms. Above what step does forward Euler become unstable for it (ms)?', 0.5, 0.001, r`$2\tau=0.5$ ms.`, 'Stability'),
      nq('application', 'In the worked example, what is the K⁺ conductance $36n^4$ after 1 ms (mS/cm²)?', 2.24, 0.03, r`$36\times0.499^4=2.24$ mS/cm².`, 'Exponential Euler'),
      mc('concept', 'Why is exponential Euler stable for the gates at any step size?', [
        ['It uses the exact exponential solution at fixed voltage, so a gate can never overshoot its steady state', 'Correct.'],
        ['It uses a tiny hidden step', 'It does not.'],
        ['Gates are always slow', 'm is fast.'],
        ['It ignores the gates', 'It integrates them.'],
      ], 'Exact sub-solutions avoid instability.', 'Numerical methods'),
      mc('transfer', 'A student runs an HH model at 37 °C with squid parameters scaled by Q₁₀ and sees no spikes. What is a reasonable first explanation?', [
        ['At high temperature the scaled gates are so fast that Na⁺ inactivation and K⁺ activation cut the spike off', 'Correct.'],
        ['HH cannot be simulated', 'It can.'],
        ['Q₁₀ should be 1', 'Rates do depend on temperature.'],
        ['The capacitance changes with temperature', 'It barely does.'],
      ], 'Temperature scaling has limits; real mammalian channels differ.', 'Temperature'),
      mc('interpretation', 'Halving the step changes the simulated spike time by 2 ms in a 20 ms run. What should you conclude?', [
        ['The result is not converged; reduce the step further until it stops changing', 'Correct.'],
        ['Biological variability explains it', 'The equations are deterministic.'],
        ['The finer step is less accurate', 'Usually the reverse.'],
        ['2 ms is small enough to ignore', 'It is 10% of the run.'],
      ], 'Convergence tests are part of every simulation.', 'Convergence', 3),
    ],
  },
];
