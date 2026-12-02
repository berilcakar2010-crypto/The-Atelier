import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Neuroscience Units 13–16: dynamical systems, stochastic
 * models, models of learning and network neuroscience.
 * FitzHugh–Nagumo: a = 0.7, b = 0.8, ε = 0.08.
 */
export const cnsD: NoteSpec[] = [
  /* ---------------- Unit 13: Dynamical Systems ---------------- */
  {
    id: 'cns-u13-13-1',
    title: 'Phase Plane, Bifurcations and FitzHugh–Nagumo',
    core: r`The four-dimensional HH model can be reduced to two variables that keep its essence: a fast voltage-like variable $v$ and a slow recovery variable $w$ (*Neuronal Dynamics* ch. 4). Two dimensions can be drawn and understood completely.

**The FitzHugh–Nagumo model** (FitzHugh, 1961; Nagumo, Arimoto and Yoshizawa, 1962):
$$\dot v=v-\frac{v^3}{3}-w+I,\qquad\dot w=\varepsilon(v+a-bw),$$
with $a=0.7$, $b=0.8$, $\varepsilon=0.08$. Small ε makes $w$ slow.

**Phase plane tools.**
- **Nullclines**: curves where one derivative is zero. The $v$-nullcline $w=v-v^3/3+I$ is a cubic; the $w$-nullcline $w=(v+a)/b$ is a line.
- **Fixed points**: where nullclines cross. With $I=0$ there is one, at $v=-1.199$, $w=-0.624$.
- **Stability**: from the **Jacobian** $J=\begin{pmatrix}1-v^2&-1\\\varepsilon&-\varepsilon b\end{pmatrix}$. A fixed point is stable if $\text{tr}J<0$ and $\det J>0$. At rest: $\text{tr}J=-0.503$, $\det J=0.108$, so it is stable.

**Excitability.** A small kick returns straight to rest. A kick past the middle branch of the cubic sends $v$ on a long excursion around the cubic before returning: a spike. The threshold is not a fixed voltage but a curve in the plane.

**Bifurcations.** As $I$ rises, the fixed point moves up the left branch. When it reaches the region where the cubic’s slope makes $\text{tr}J=0$, i.e. $1-v^2=\varepsilon b$, it loses stability in a **Hopf bifurcation** and a limit cycle (repetitive firing) appears. Here this happens at $v=-0.967$, $I\approx0.331$.

**Type I and type II.** A **Hopf** onset (FitzHugh–Nagumo, HH) starts firing at a nonzero frequency: **type II**. A **saddle-node on invariant circle** onset (Izhikevich RS, quadratic IF) starts at zero frequency: **type I**. Cortical pyramidal cells are often type I, many interneurons and the squid axon type II.`,
    terms: [
      ['Nullcline', 'A curve in the phase plane where one variable’s rate of change is zero.'],
      ['Jacobian', 'The matrix of partial derivatives that governs small deviations from a fixed point.'],
      ['Hopf bifurcation', 'Loss of stability of a fixed point as a pair of complex eigenvalues crosses the imaginary axis, creating oscillation.'],
      ['Limit cycle', 'An isolated closed orbit: in a neuron model, repetitive firing.'],
    ],
    math: [
      [r`\dot v=v-v^3/3-w+I,\ \ \dot w=\varepsilon(v+a-bw)`, 'FitzHugh–Nagumo.'],
      [r`\text{tr}J=1-v^2-\varepsilon b,\ \ \det J=\varepsilon\big(1-b(1-v^2)\big)`, 'Stability quantities at a fixed point.'],
      [r`1-v^2=\varepsilon b`, 'Hopf condition.'],
    ],
    example: {
      title: 'Where firing begins',
      q: 'Find the voltage and current at the Hopf bifurcation of the FitzHugh–Nagumo model with the standard parameters.',
      a: r`$v^2=1-\varepsilon b=0.936$, so $v=-0.967$ (left branch). Then $w=(v+a)/b=-0.334$ and $I=w-v+v^3/3=-0.334+0.967-0.302=0.331$.`,
    },
    pitfall: ['A neuron has a fixed voltage threshold.', 'In the phase plane the threshold is a curve that depends on the slow variable. A neuron with a higher recovery variable needs a larger kick, which is one cause of the refractory period and of threshold variability.'],
    extension: ['Why reduce?', 'In HH, m is so fast it can be set to m∞(V), and h and n move roughly together (h ≈ 0.89 − 1.1n). This leaves two variables, V and n, which is FitzHugh’s insight; the cubic nullcline is the shape of the fast I–V curve.'],
    checks: [
      { p: 'Trace of the Jacobian at the FN rest point (v = −1.199)?', hint: r`$1-v^2-\varepsilon b$.`, num: -0.503, tol: 0.003, why: r`$1-1.439-0.064=-0.503$.` },
      { p: 'Determinant at the same point?', hint: r`$\varepsilon(1-b(1-v^2))$.`, num: 0.108, tol: 0.002, why: r`$0.08\times(1+0.8\times0.439)=0.108$.` },
    ],
    qs: [
      nq('application', 'FN rest point with I = 0: the value of w?', -0.624, 0.003, r`$w=(v+a)/b=(-1.199+0.7)/0.8=-0.624$.`, 'Fixed points'),
      nq('application', 'Voltage at the Hopf bifurcation (left branch)?', -0.967, 0.003, r`$-\sqrt{0.936}=-0.967$.`, 'Hopf bifurcation'),
      nq('application', 'Input current at the Hopf bifurcation?', 0.331, 0.003, 'From the worked example.', 'Hopf bifurcation'),
      mc('concept', 'What distinguishes type I from type II excitability?', [
        ['Type I can fire at arbitrarily low rates at onset; type II starts at a finite rate', 'Correct.'],
        ['Type I neurons cannot spike', 'They can.'],
        ['Type II neurons have no threshold', 'They do.'],
        ['Only the spike height', 'It is about the onset frequency.'],
      ], 'Bifurcation type sets the f–I curve onset.', 'Excitability types'),
      mc('transfer', 'An interneuron’s f–I curve jumps from 0 to 30 Hz at threshold. What bifurcation is the likely mechanism?', [
        ['Hopf (type II)', 'Correct.'],
        ['Saddle-node on invariant circle (type I)', 'That gives a continuous onset.'],
        ['No bifurcation', 'Onset of firing is a bifurcation.'],
        ['Pitchfork', 'Not the usual neuronal onset.'],
      ], 'A jump in rate suggests Hopf.', 'Bifurcations'),
      mc('interpretation', 'A brief hyperpolarising pulse makes an FN neuron fire when released (anode break). How does the phase plane explain it?', [
        ['During the pulse w falls; on release the state starts beyond the threshold curve and makes a spike excursion', 'Correct.'],
        ['Hyperpolarisation directly opens Na⁺ channels', 'Not in this reduced picture.'],
        ['It cannot happen in FN', 'It does.'],
        ['The fixed point disappears permanently', 'Only transiently displaced.'],
      ], 'Slow variables shape excitability.', 'Phase plane', 3),
    ],
  },
  {
    id: 'cns-u13-13-2',
    title: 'Oscillations and Synchrony',
    core: r`Brain activity is full of rhythms: theta (4–8 Hz), alpha (8–12 Hz), beta (13–30 Hz), gamma (30–100 Hz). Computational models ask how they arise and what synchrony does.

**Phase oscillators.** If each neuron or population fires periodically, describe it only by its phase $\theta$. Weakly coupled oscillators obey
$$\dot\theta_i=\omega_i+\frac KN\sum_j\sin(\theta_j-\theta_i)$$
(the **Kuramoto model**; Strogatz, 2000, reviews it). For two oscillators the phase difference $\phi=\theta_2-\theta_1$ obeys $\dot\phi=\Delta\omega-K\sin\phi$ (with this two-oscillator scaling). They **phase-lock** if $|\Delta\omega|\le K$, at $\sin\phi^*=\Delta\omega/K$; with $\Delta\omega=0.5$ and $K=1$, $\phi^*=30^\circ$.

**Order parameter.** $Re^{i\psi}=\frac1N\sum_je^{i\theta_j}$. $R=1$ is perfect synchrony, $R\approx0$ incoherence. For two oscillators $R=|\cos(\phi/2)|$. In large populations with spread-out frequencies, synchrony appears suddenly once $K$ exceeds a critical value, a phase transition.

**Mechanisms of network rhythms.**
- **PING** (pyramidal–interneuron gamma): excitatory cells fire, recruit interneurons, which inhibit everyone; when inhibition wears off (time set by GABA-A decay) the cycle repeats. A 25 ms cycle is 40 Hz.
- **ING**: interneurons alone, coupled by inhibition, can synchronise.
- Wilson–Cowan E–I oscillations (Unit 12) are the rate-model version.

**Phase response curves (PRCs).** A PRC measures how much a brief input advances or delays the next spike, depending on when it arrives. Type I neurons have mostly advancing PRCs; type II neurons can be advanced or delayed, which makes synchrony through excitation easier.

**What synchrony may do.** Synchronised inputs sum more effectively; gamma synchrony has been proposed to bind features or route communication between areas. These functional roles are hypotheses with mixed evidence; rhythms may also be by-products of E–I circuits.`,
    terms: [
      ['Phase oscillator', 'A model reducing a periodic system to its phase.'],
      ['Phase locking', 'A constant phase difference maintained between coupled oscillators.'],
      ['Order parameter', 'A measure R between 0 and 1 of how synchronised a population is.'],
      ['Phase response curve', 'The shift in spike timing caused by an input, as a function of the phase at which it arrives.'],
    ],
    math: [
      [r`\dot\theta_i=\omega_i+\tfrac KN\sum_j\sin(\theta_j-\theta_i)`, 'Kuramoto model.'],
      [r`\dot\phi=\Delta\omega-K\sin\phi,\ \ \sin\phi^*=\Delta\omega/K`, 'Two-oscillator locking.'],
      [r`Re^{i\psi}=\tfrac1N\sum_je^{i\theta_j}`, 'Order parameter.'],
    ],
    example: {
      title: 'Two oscillators lock',
      q: 'Two oscillators differ in natural frequency by Δω = 0.5 rad/s, coupled with K = 1 rad/s. Do they lock, at what phase difference, and how synchronised are they?',
      a: r`$|\Delta\omega|<K$, so yes. $\phi^*=\arcsin0.5=30^\circ$. $R=\cos15^\circ=0.966$: nearly synchronous.`,
    },
    pitfall: ['An oscillation in the EEG means individual neurons fire rhythmically at that frequency.', 'Population rhythms can emerge while single neurons fire irregularly and skip most cycles; the rhythm is in the timing of the population, not in each cell.'],
    extension: ['Synchrony and distance', 'Conduction delays between distant areas make zero-lag synchrony harder; yet it is observed. Models show that relay through a third area (such as the thalamus) can synchronise two areas at zero lag.'],
    checks: [
      { p: 'Two oscillators with Δω = 0.5 and K = 1. Locked phase difference (degrees)?', hint: r`$\arcsin(\Delta\omega/K)$.`, num: 30, tol: 0.1, why: r`$\arcsin0.5=30^\circ$.` },
      { p: 'A PING cycle lasts 25 ms. Frequency (Hz)?', hint: 'Invert.', num: 40, tol: 0, why: r`$1/0.025=40$ Hz.` },
    ],
    qs: [
      nq('application', 'Order parameter R for two oscillators with phase difference 60°?', 0.866, 0.002, r`$\cos30^\circ=0.866$.`, 'Order parameter'),
      nq('application', 'Largest frequency difference K = 2 rad/s can lock (rad/s)?', 2, 0, r`Locking needs $|\Delta\omega|\le K$.`, 'Locking'),
      nq('application', 'Locked phase difference with Δω = 1 and K = 2 (degrees)?', 30, 0.1, r`$\arcsin0.5=30^\circ$.`, 'Locking'),
      mc('concept', 'Why can two oscillators fail to lock?', [
        ['Their frequency difference exceeds what the coupling can pull together', 'Correct.'],
        ['They have the same frequency', 'That locks easily.'],
        ['Coupling is too strong', 'Stronger coupling helps.'],
        ['Phases are undefined', 'They are defined.'],
      ], 'Locking needs |Δω| ≤ K.', 'Locking'),
      mc('transfer', 'Slowing GABA-A decay in a PING model, what happens to the gamma frequency?', [
        ['It falls, because each cycle waits longer for inhibition to wear off', 'Correct.'],
        ['It rises', 'Longer inhibition, longer cycle.'],
        ['No change', 'Inhibition decay sets the period.'],
        ['The rhythm becomes alpha only', 'It slows, but not necessarily into alpha.'],
      ], 'Inhibitory kinetics set PING frequency.', 'Gamma'),
      mc('interpretation', 'Gamma power rises when attention is directed to a stimulus. What can be concluded?', [
        ['Gamma correlates with attention; whether it causes better processing needs intervention studies', 'Correct.'],
        ['Gamma is the mechanism of attention', 'Correlation only.'],
        ['Attention has no neural basis', 'It has.'],
        ['Gamma is noise', 'It changes systematically.'],
      ], 'Correlation vs mechanism in oscillation research.', 'Function of rhythms', 3),
    ],
  },

  /* ---------------- Unit 14: Stochastic Models ---------------- */
  {
    id: 'cns-u14-14-1',
    title: 'Poisson Spiking and Fano Factor',
    core: r`Cortical neurons fire irregularly: the same stimulus gives different spike trains on every trial (Softky and Koch, 1993). The **Poisson process** is the simplest model of this variability.

**Homogeneous Poisson process at rate λ.**
- The number of spikes in time $T$ is Poisson with mean $\lambda T$: $P(n)=e^{-\lambda T}(\lambda T)^n/n!$.
- Interspike intervals are exponential with mean $1/\lambda$: $P(\text{ISI}>t)=e^{-\lambda t}$.
- Spikes in different intervals are independent.

**Measures of variability.**
- **Coefficient of variation (CV)** of ISIs: SD/mean. A Poisson process has CV = 1; a clock, CV = 0.
- **Fano factor**: variance/mean of spike counts in a window. Poisson: F = 1.

Cortical neurons in vivo typically show CV and Fano factors near 1, often somewhat above for counts over long windows.

**Refractoriness.** A Poisson process with **dead time** $d$ (no spike for $d$ after each spike) has ISI = $d$ + exponential. Its CV is $(1/\lambda')/(d+1/\lambda')<1$, more regular. With 2 ms dead time and mean ISI 12 ms, CV = 0.833.

**Inhomogeneous Poisson.** Let $\lambda(t)$ vary with the stimulus; counts in $[t_1,t_2]$ are Poisson with mean $\int\lambda\,dt$. This is the “P” in the LNP model.

**Where does irregularity come from?** Softky and Koch argued that integrating many independent inputs should give regular firing, so irregularity was a puzzle. The resolution most models adopt is **balanced excitation and inhibition** (Unit 6): the mean input sits near threshold and fluctuations trigger spikes, giving Poisson-like output (*Neuronal Dynamics* §8.2.2).`,
    terms: [
      ['Poisson process', 'A random spike train with independent spikes at a constant (or given) rate.'],
      ['Coefficient of variation', 'Standard deviation of ISIs divided by their mean.'],
      ['Fano factor', 'Variance of spike counts divided by their mean.'],
      ['Dead time', 'A period after each spike during which no spike can occur.'],
    ],
    math: [
      [r`P(n)=e^{-\lambda T}\frac{(\lambda T)^n}{n!}`, 'Poisson count distribution.'],
      [r`P(\text{ISI}>t)=e^{-\lambda t}`, 'Exponential interval survivor function.'],
      [r`\text{CV}=\frac{\sigma_\text{ISI}}{\mu_\text{ISI}},\ F=\frac{\text{Var}(n)}{\langle n\rangle}`, 'Variability measures.'],
    ],
    example: {
      title: 'A 20 Hz Poisson neuron',
      q: 'A neuron fires as Poisson at 20 Hz. Find the mean count in 0.5 s, the probability of no spike in 0.5 s, and the probability of at least one spike in 10 ms.',
      a: r`Mean $20\times0.5=10$. $P(0)=e^{-10}=4.5\times10^{-5}$. In 10 ms the mean is 0.2, so $P(\ge1)=1-e^{-0.2}=0.181$.`,
    },
    pitfall: ['A Fano factor of 1 proves spikes are generated by a Poisson process.', 'Many non-Poisson processes have F ≈ 1 in some windows; and real neurons have refractory periods, so they cannot be exactly Poisson. F and CV are summaries, not proofs of mechanism.'],
    extension: ['Fano factor across windows', 'For a renewal process the Fano factor in long windows approaches CV². Slow fluctuations in rate (attention, arousal) push Fano factors above 1 in long windows; stimulus onset typically reduces variability across many areas.'],
    checks: [
      { p: 'Probability that an ISI of a 20 Hz Poisson neuron exceeds 100 ms?', hint: r`$e^{-\lambda t}$.`, num: 0.135, tol: 0.002, why: r`$e^{-2}=0.135$.` },
      { p: 'Poisson with 2 ms dead time and mean ISI 12 ms. CV?', hint: 'SD of the exponential part is 10 ms.', num: 0.833, tol: 0.002, why: r`$10/12=0.833$.` },
    ],
    qs: [
      nq('application', 'Probability of at least one spike in 10 ms at 20 Hz (Poisson)?', 0.181, 0.002, r`$1-e^{-0.2}=0.181$.`, 'Poisson process'),
      nq('application', 'Spike counts have mean 10 and variance 15. Fano factor?', 1.5, 0, r`$15/10=1.5$.`, 'Fano factor'),
      nq('application', 'Mean ISI of a 20 Hz Poisson neuron (ms)?', 50, 0, r`$1/20$ s $=50$ ms.`, 'Intervals'),
      mc('concept', 'Why does a refractory period make CV less than 1?', [
        ['It removes very short intervals, making intervals more regular', 'Correct.'],
        ['It increases variance', 'It reduces it relative to the mean.'],
        ['It changes the mean rate to zero', 'Not at all.'],
        ['CV is always 1', 'Only for Poisson.'],
      ], 'Dead time regularises.', 'Refractoriness'),
      mc('transfer', 'A neuron’s ISI histogram is sharply peaked at 25 ms with CV 0.1. Is Poisson a good model?', [
        ['No; it is far more regular, like a pacemaker', 'Correct.'],
        ['Yes, since it fires', 'Firing alone does not mean Poisson.'],
        ['Yes, CV 0.1 means Poisson', 'Poisson has CV 1.'],
        ['Cannot tell from CV', 'CV is informative here.'],
      ], 'Check variability before assuming Poisson.', 'Model choice'),
      mc('interpretation', 'Cortical neurons receiving thousands of inputs still fire with CV near 1. Which explanation do most models favour?', [
        ['Balanced excitation and inhibition keep the mean input near threshold so fluctuations drive spikes', 'Correct.'],
        ['Neurons add random noise internally', 'Intrinsic noise is too small.'],
        ['The inputs are perfectly synchronous', 'Not required.'],
        ['Irregularity is measurement error', 'It is real.'],
      ], 'The balanced-state resolution.', 'Irregular firing', 3),
    ],
  },
  {
    id: 'cns-u14-14-2',
    title: 'Channel Noise and Diffusion Approximations',
    core: r`**Channel noise.** Each channel opens and closes at random (Unit 3). With $N$ independent channels each open with probability $p$, the number open has mean $Np$ and SD $\sqrt{Np(1-p)}$, so its CV is
$$\sqrt{\frac{1-p}{Np}}.$$
With $p=0.2$: CV = 0.2 for 100 channels, 0.02 for 10 000. In large membranes the noise averages out; in thin axons, small dendrites and spines, where only tens of channels act, it can make spike timing and even spike initiation unreliable. White, Rubinstein and Kay (2000) review its effects. Stochastic HH simulations use Markov chains for each channel or Langevin approximations.

**Synaptic bombardment.** A neuron receives thousands of small random inputs. If excitatory inputs arrive as Poisson at total rate ν, each causing a jump $w$, and the membrane leaks with τ, the voltage has (Stein’s model, Campbell’s theorem):
$$\langle V\rangle=w\nu\tau,\qquad\text{Var}(V)=\tfrac12w^2\nu\tau.$$
With $w=0.5$ mV, $\nu=1000$ Hz and τ = 10 ms: mean 5 mV, SD 1.12 mV.

**The diffusion approximation.** When jumps are small and frequent, the input is well approximated by a mean plus white noise, and the voltage obeys an **Ornstein–Uhlenbeck (OU) process**:
$$dV=-\frac{V-\mu}{\tau}dt+\sigma\,dW.$$
Its stationary distribution is Gaussian with SD $\sigma\sqrt{\tau/2}$; with σ = 1 mV/√ms and τ = 10 ms that is 2.24 mV.

**From OU to firing rates.** Adding a threshold turns the OU process into a **noisy LIF**. The firing rate is a first-passage problem; the **Fokker–Planck equation** for the voltage distribution (*Neuronal Dynamics* §8.4 and ch. 13) gives it. Noise smooths the f–I curve: subthreshold mean input now produces some firing (the **fluctuation-driven** regime).

**Validity.** The diffusion approximation fails when individual inputs are large or synchronous, or input rates are low.`,
    terms: [
      ['Channel noise', 'Voltage or current fluctuations from the random gating of a finite number of channels.'],
      ['Ornstein–Uhlenbeck process', 'A leaky random walk; the diffusion limit of a membrane receiving many small random inputs.'],
      ['Diffusion approximation', 'Replacing many small random jumps by a mean drift plus Gaussian white noise.'],
      ['Fluctuation-driven firing', 'Spiking caused by noise when the mean input is below threshold.'],
    ],
    math: [
      [r`\text{CV}_\text{open}=\sqrt{(1-p)/(Np)}`, 'Relative fluctuation of open channels.'],
      [r`\langle V\rangle=w\nu\tau,\ \ \text{Var}V=\tfrac12w^2\nu\tau`, 'Shot-noise moments (Campbell’s theorem).'],
      [r`dV=-\frac{V-\mu}{\tau}dt+\sigma dW,\ \ \sigma_V=\sigma\sqrt{\tau/2}`, 'OU process and its stationary SD.'],
    ],
    example: {
      title: 'A membrane under bombardment',
      q: 'Excitatory inputs arrive at 1000 Hz in total, each a 0.5 mV jump, on a membrane with τ = 10 ms. Find the mean depolarisation and its SD.',
      a: r`Mean: $0.5\times1000\times0.01=5$ mV. Variance: $\tfrac12\times0.25\times1000\times0.01=1.25$ mV², so SD 1.12 mV.`,
    },
    pitfall: ['Channel noise is always negligible.', 'It is negligible for large membranes, but thin unmyelinated axons below about 0.1 μm diameter are predicted to fire spontaneously from channel noise alone, which may set a lower limit to axon size.'],
    extension: ['Noise can help', 'In stochastic resonance a subthreshold periodic signal is detected best at an intermediate noise level: too little and nothing crosses threshold, too much and timing is lost (Neuronal Dynamics §9.4.2).'],
    checks: [
      { p: 'CV of the number of open channels with N = 100 and p = 0.2?', hint: r`$\sqrt{(1-p)/(Np)}$.`, num: 0.2, tol: 0.001, why: r`$\sqrt{0.8/20}=0.2$.` },
      { p: 'OU process with σ = 1 mV/√ms and τ = 10 ms. Stationary SD (mV)?', hint: r`$\sigma\sqrt{\tau/2}$.`, num: 2.236, tol: 0.005, why: r`$\sqrt5=2.236$ mV.` },
    ],
    qs: [
      nq('application', 'CV of open channels with N = 10 000 and p = 0.2?', 0.02, 0.0005, r`$\sqrt{0.8/2000}=0.02$.`, 'Channel noise'),
      nq('application', 'SD of voltage under the bombardment in the example (mV)?', 1.118, 0.003, r`$\sqrt{1.25}=1.118$ mV.`, 'Shot noise'),
      nq('application', 'If the input rate in the example doubles to 2000 Hz, what is the new mean depolarisation (mV)?', 10, 0, r`$0.5\times2000\times0.01=10$ mV.`, 'Shot noise'),
      mc('concept', 'Why does doubling the number of channels halve the variance of the fraction open?', [
        ['Independent fluctuations average, so the fraction’s variance scales as 1/N', 'Correct.'],
        ['Each channel opens less', 'p is unchanged.'],
        ['Channels synchronise', 'They are independent.'],
        ['Variance doesn’t change', 'It does.'],
      ], 'Law of large numbers.', 'Channel noise'),
      mc('transfer', 'Mean input sits 3 mV below threshold, with voltage SD 2 mV. Deterministic LIF predicts silence. What does the noisy LIF predict?', [
        ['Occasional fluctuation-driven spikes', 'Correct.'],
        ['Regular firing', 'Firing will be irregular.'],
        ['Still silence', 'Noise reaches threshold sometimes.'],
        ['Firing at the maximum rate', 'Far from it.'],
      ], 'Noise smooths the f–I curve.', 'Fluctuation-driven firing'),
      mc('interpretation', 'A simulation with the diffusion approximation fails to match a network where inputs arrive in large synchronous volleys. Why?', [
        ['The approximation assumes many small, independent inputs; large correlated jumps violate it', 'Correct.'],
        ['The OU process cannot have a mean', 'It has one.'],
        ['Synchrony reduces variance', 'It increases it.'],
        ['The membrane time constant is wrong', 'Not the main issue.'],
      ], 'Know an approximation’s assumptions.', 'Validity', 3),
    ],
  },

  /* ---------------- Unit 15: Models of Learning ---------------- */
  {
    id: 'cns-u15-15-1',
    title: 'TD Learning and Dopamine',
    core: r`**Reinforcement learning (RL)** studies how an agent learns to act from rewards. Computational neuroscience links it to dopamine.

**Prediction error.** The **Rescorla–Wagner** rule updates the value $V$ of a cue after each trial: $V\leftarrow V+\alpha(r-V)$. It learns *how much* reward to expect but not *when*.

**Temporal-difference (TD) learning (Sutton, 1988).** Value is the expected discounted sum of future rewards: $V(s)=E[r_t+\gamma r_{t+1}+\gamma^2r_{t+2}+\dots]$. After each step,
$$\delta=r+\gamma V(s')-V(s),\qquad V(s)\leftarrow V(s)+\alpha\delta.$$
δ is the **TD error**: better than expected (δ > 0) or worse (δ < 0). A cue $k$ steps before a reward of 1 learns the value $\gamma^k$.

**Dopamine as a TD error.** Midbrain dopamine neurons (Schultz, Dayan and Montague, 1997):
- fire to an unexpected reward;
- after learning, fire to the predictive cue and not to the predicted reward;
- dip below baseline when a predicted reward is omitted.

This is exactly how δ behaves, and optogenetic stimulation of dopamine neurons can act as a teaching signal. Dopamine also signals novelty, salience and movement, so the TD account is strong but not complete.

**Learning to act.**
- **Bandits** (Neuromatch W3D4): choose among options with unknown rewards; balance **exploration** and **exploitation**, for instance with a softmax $P(a)\propto e^{\beta Q(a)}$.
- **Q-learning**: learn action values $Q(s,a)$ with $\delta=r+\gamma\max_{a'}Q(s',a')-Q(s,a)$.
- **Model-based RL**: learn a model of the environment and plan with it. Humans and animals use mixtures of model-free and model-based control.`,
    terms: [
      ['Reward prediction error', 'The difference between received and expected reward (plus future value).'],
      ['TD error δ', 'r + γV(s′) − V(s): the signal that updates value predictions step by step.'],
      ['Discount factor γ', 'How much future rewards count relative to immediate ones (0 to 1).'],
      ['Softmax', 'Choosing actions with probability proportional to exp(βQ); β sets exploration.'],
    ],
    math: [
      [r`\delta=r+\gamma V(s')-V(s)`, 'TD error.'],
      [r`V(s)\leftarrow V(s)+\alpha\delta`, 'TD update.'],
      [r`P(a)=\frac{e^{\beta Q(a)}}{\sum_be^{\beta Q(b)}}`, 'Softmax choice.'],
    ],
    example: {
      title: 'One TD step',
      q: 'V(s) = 0.5, V(s′) = 1, r = 0, γ = 0.9, α = 0.1. Find δ and the new V(s).',
      a: r`$\delta=0+0.9\times1-0.5=0.4$. $V(s)\leftarrow0.5+0.1\times0.4=0.54$. Value flows backwards from states nearer the reward.`,
    },
    pitfall: ['Dopamine is the brain’s pleasure chemical.', 'Dopamine neurons signal prediction errors: a fully expected reward evokes little dopamine response even though it is still enjoyed. Dopamine is about learning and motivation, not hedonic pleasure itself.'],
    extension: ['Distributional codes', 'Different dopamine neurons appear to have different optimism (scaling positive and negative errors differently), so the population may encode a whole distribution of possible rewards, not just the mean, as in distributional RL.'],
    checks: [
      { p: 'A cue 3 steps before a reward of 1, with γ = 0.9. Learned value?', hint: r`$\gamma^k$.`, num: 0.729, tol: 0.001, why: r`$0.9^3=0.729$.` },
      { p: 'Rescorla–Wagner: V = 0, r = 1, α = 0.2. New V after one trial?', hint: r`$V+\alpha(r-V)$.`, num: 0.2, tol: 0, why: r`$0+0.2\times1=0.2$.` },
    ],
    qs: [
      nq('application', 'TD error with r = 0, γ = 0.9, V(s′) = 1, V(s) = 0.5?', 0.4, 0, 'From the example.', 'TD error'),
      nq('application', 'Softmax with Q = (1, 0) and β = 2. Probability of choosing the first action?', 0.881, 0.002, r`$1/(1+e^{-2})=0.881$.`, 'Softmax'),
      nq('application', 'A predicted reward of value 1 is omitted at the final step (V(s) = 1, r = 0, terminal V(s′) = 0). TD error?', -1, 0, r`$0+0-1=-1$: a dip in dopamine.`, 'Omission'),
      mc('concept', 'After learning, why do dopamine neurons fire to the cue but not the reward?', [
        ['The cue is now the first unexpected signal of reward; the reward itself is predicted, so δ ≈ 0', 'Correct.'],
        ['The reward has become unpleasant', 'Not the reason.'],
        ['Dopamine neurons tire', 'Not fatigue.'],
        ['Cues are physically stronger', 'Not relevant.'],
      ], 'Prediction errors move to the earliest predictor.', 'Dopamine'),
      mc('transfer', 'An agent always picks the action with the highest current estimate (β very large). What risk does it run?', [
        ['Never exploring, so it may lock onto a worse option', 'Correct.'],
        ['Exploring too much', 'The opposite.'],
        ['Learning too fast', 'Not the issue.'],
        ['Forgetting values', 'Not caused by greed.'],
      ], 'Exploration vs exploitation.', 'Exploration'),
      mc('interpretation', 'Stimulating dopamine neurons when an animal makes a choice makes it repeat that choice. What does this support?', [
        ['Dopamine can act as a causal teaching signal for value learning', 'Correct.'],
        ['Dopamine encodes only movement', 'Learning effect shown.'],
        ['TD learning is disproved', 'It is supported.'],
        ['The animal liked the light', 'The effect needs dopamine cells.'],
      ], 'Interventions test the TD account.', 'Causal evidence', 3),
    ],
  },
  {
    id: 'cns-u15-15-2',
    title: 'Bayesian Brain and Predictive Coding',
    core: r`**The Bayesian brain hypothesis** says perception combines noisy sensory evidence with prior expectations in a statistically near-optimal way.

**Bayes’ rule.** $P(s\mid x)\propto P(x\mid s)P(s)$. With a Gaussian prior $s\sim N(\mu_0,\sigma_0^2)$ and Gaussian evidence $x\sim N(s,\sigma_x^2)$, the posterior is Gaussian with
$$\mu=\frac{\mu_0/\sigma_0^2+x/\sigma_x^2}{1/\sigma_0^2+1/\sigma_x^2},\qquad\frac1{\sigma^2}=\frac1{\sigma_0^2}+\frac1{\sigma_x^2}.$$
Precisions (inverse variances) add, and the estimate is a precision-weighted average.

**Cue combination.** Two independent cues with SDs $\sigma_1$ and $\sigma_2$ combine with weights $w_1=\frac{1/\sigma_1^2}{1/\sigma_1^2+1/\sigma_2^2}$, giving SD $(1/\sigma_1^2+1/\sigma_2^2)^{-1/2}$, better than either alone. Ernst and Banks (2002) showed that people combine visual and haptic size this way: when vision was blurred, its weight fell as predicted.

**Bayesian decisions** (Neuromatch W3D2) add a loss function: the best action minimises expected loss under the posterior. Sequential evidence leads to the **sequential probability ratio test** and drift–diffusion models (W3D3).

**Predictive coding (Rao and Ballard, 1999).** Higher areas send **predictions** down; lower areas send up only the **prediction error**. Inference adjusts the higher-level representation to reduce error:
$$\hat{\mathbf r}\leftarrow\hat{\mathbf r}+\eta\,U^\top(\mathbf x-U\hat{\mathbf r}).$$
The model explained **end-stopping** in V1: a short bar is poorly predicted and evokes a large error response, a long bar is predicted by context and evokes less.

**Caveats.** “Bayesian” describes *what* is computed (Marr’s computational level); how neurons represent probabilities is unsettled. Many behaviours fit Bayesian models only with fitted priors, which can make the framework hard to falsify.`,
    terms: [
      ['Prior', 'The probability distribution over states before seeing the evidence.'],
      ['Precision', 'Inverse variance; reliable signals have high precision.'],
      ['Cue combination', 'Merging independent sources of evidence weighted by their precisions.'],
      ['Predictive coding', 'A scheme in which feedback carries predictions and feedforward carries prediction errors.'],
    ],
    math: [
      [r`\frac1{\sigma^2}=\frac1{\sigma_0^2}+\frac1{\sigma_x^2}`, 'Precisions add.'],
      [r`w_1=\frac{1/\sigma_1^2}{1/\sigma_1^2+1/\sigma_2^2}`, 'Cue weight.'],
      [r`\hat{\mathbf r}\leftarrow\hat{\mathbf r}+\eta U^\top(\mathbf x-U\hat{\mathbf r})`, 'Predictive-coding update.'],
    ],
    example: {
      title: 'Seeing and feeling an object’s size',
      q: 'Vision estimates size with SD 2 mm, touch with SD 4 mm. What weight does vision get, and what is the SD of the combined estimate?',
      a: r`Precisions 0.25 and 0.0625. Vision’s weight $0.25/0.3125=0.8$. Combined SD $1/\sqrt{0.3125}=1.79$ mm, better than vision alone.`,
    },
    pitfall: ['A Bayesian observer always trusts the prior.', 'The prior’s influence shrinks as evidence becomes more precise. With sharp evidence the posterior follows the data; only with weak evidence does the prior dominate.'],
    extension: ['A prior pulls estimates', r`Prior $N(0,10^2)$ and a measurement $x=5$ with SD 5: weight on the data $=0.04/(0.04+0.01)=0.8$, posterior mean 4, SD 4.47. The estimate is pulled towards 0, a bias that appears in many perceptual tasks (regression to the mean).`],
    checks: [
      { p: 'Combined SD of cues with SDs 2 and 4 (mm)?', hint: 'Add precisions.', num: 1.789, tol: 0.003, why: r`$1/\sqrt{1/4+1/16}=1.789$.` },
      { p: 'Prior N(0, 10²), measurement 5 with SD 5. Posterior mean?', hint: 'Precision-weighted average.', num: 4, tol: 0.001, why: r`$0.8\times5+0.2\times0=4$.` },
    ],
    qs: [
      nq('application', 'Weight on vision when vision SD = 2 and touch SD = 4?', 0.8, 0.001, 'From the example.', 'Cue combination'),
      nq('application', 'Posterior SD for prior SD 10 and measurement SD 5?', 4.47, 0.01, r`$1/\sqrt{0.01+0.04}=4.47$.`, 'Posterior'),
      nq('application', 'Two equally reliable cues each with SD 3. Combined SD?', 2.121, 0.003, r`$3/\sqrt2=2.121$.`, 'Cue combination'),
      mc('concept', 'Why is the combined estimate better than the best single cue?', [
        ['Independent noise partly cancels when precisions are added', 'Correct.'],
        ['The better cue becomes more precise by itself', 'It does not.'],
        ['The worse cue is ignored', 'It still contributes.'],
        ['It is not better', 'It is, for independent cues.'],
      ], 'Precisions add.', 'Optimal integration'),
      mc('transfer', 'Blurring the visual display in a size task should do what to the visual weight, according to the Bayesian model?', [
        ['Lower it, because visual precision falls', 'Correct (Ernst and Banks, 2002).'],
        ['Raise it', 'The opposite.'],
        ['Leave it unchanged', 'Weights track reliability.'],
        ['Make touch irrelevant', 'Touch gains weight.'],
      ], 'Reliability-weighted combination.', 'Cue combination'),
      mc('interpretation', 'In V1, a bar extending beyond a neuron’s receptive field reduces its response. How does predictive coding interpret this?', [
        ['The context predicts the bar, so the prediction error, and hence the response, is smaller', 'Correct (Rao and Ballard, 1999).'],
        ['The neuron is damaged by long bars', 'No.'],
        ['Predictive coding cannot explain it', 'It was a key result.'],
        ['The bar is invisible', 'It is visible.'],
      ], 'Responses as prediction errors.', 'Predictive coding', 3),
    ],
  },

  /* ---------------- Unit 16: Network Neuroscience ---------------- */
  {
    id: 'cns-u16-16-1',
    title: 'Graph Theory of Brain Networks',
    core: r`A brain network is a **graph**: **nodes** (neurons or regions) joined by **edges** (synapses or tracts, or statistical associations). Bullmore and Sporns (2009) review the methods.

**Basic measures.**
- **Degree** $k_i$: number of edges of node $i$. Highly connected nodes are **hubs**.
- **Density**: edges present over edges possible, $E/\binom N2$ for an undirected graph.
- **Clustering coefficient** $C_i$: of the $k_i(k_i-1)/2$ possible links among $i$’s neighbours, the fraction present. High clustering means local cliques.
- **Characteristic path length** $L$: mean shortest number of steps between nodes. Short paths mean efficient global communication.
- **Adjacency matrix** $A$: $A_{ij}=1$ if $i$ and $j$ are connected. $(A^k)_{ij}$ counts walks of length $k$.

**Small-world networks (Watts and Strogatz, 1998).** Start from a ring lattice (high $C$, long $L$) and randomly rewire a few edges. $L$ drops quickly while $C$ stays high. The **small-world index**
$$\sigma=\frac{C/C_\text{rand}}{L/L_\text{rand}}$$
is well above 1 for small-world networks. For a ring of 1000 nodes each with 10 neighbours, $C=3(k-2)/(4(k-1))=0.67$ and $L\approx N/2k=50$; a comparable random graph has $C\approx k/N=0.01$ and $L\approx\ln N/\ln k=3$.

**Modularity and hubs.** Brain networks split into **modules** (dense inside, sparse between) linked by **connector hubs**. Hubs tend to interconnect densely (a **rich club**). This architecture is thought to balance segregation (specialised processing) and integration (global communication) at low wiring cost.

**Cautions.** Measures depend on how nodes are defined (parcellation), how edges are thresholded, and whether edges are structural or functional correlations. Compare networks only with matched density and appropriate null models.`,
    terms: [
      ['Clustering coefficient', 'The fraction of possible connections among a node’s neighbours that exist.'],
      ['Characteristic path length', 'The average shortest path between all pairs of nodes.'],
      ['Small-world network', 'A network with high clustering like a lattice and short paths like a random graph.'],
      ['Hub', 'A node with unusually high degree or centrality.'],
    ],
    math: [
      [r`C_i=\frac{2e_i}{k_i(k_i-1)}`, 'Clustering of node i, with e_i links among its neighbours.'],
      [r`\sigma=\frac{C/C_\text{rand}}{L/L_\text{rand}}`, 'Small-world index.'],
      [r`(A^k)_{ij}`, 'Number of walks of length k from i to j.'],
    ],
    example: {
      title: 'A four-node network',
      q: 'Edges: 1–2, 1–3, 2–3, 3–4. Find the degree and clustering of node 3, and the number of two-step walks from 1 to 2.',
      a: r`Node 3 links to 1, 2 and 4: degree 3. Among those neighbours only 1–2 exists, out of 3 possible: $C_3=1/3$. $(A^2)_{12}=1$ (the walk 1→3→2).`,
    },
    pitfall: ['A brain network with high clustering is a small world.', 'Small-worldness needs high clustering *and* short paths relative to a matched random network. A lattice has high clustering but long paths.'],
    extension: ['Why thresholds matter', 'Functional networks are built by thresholding correlation matrices. A stricter threshold removes edges, lowering density and changing every measure. Reporting results across a range of densities, or using weighted measures, avoids conclusions that come only from the threshold.'],
    checks: [
      { p: 'Clustering of a ring lattice with k = 10 neighbours?', hint: r`$3(k-2)/(4(k-1))$.`, num: 0.667, tol: 0.002, why: r`$24/36=0.667$.` },
      { p: 'C = 0.5, C_rand = 0.05, L = 2.5, L_rand = 2.2. Small-world index σ?', hint: 'Ratio of ratios.', num: 8.8, tol: 0.05, why: r`$10/1.136=8.8$.` },
    ],
    qs: [
      nq('application', 'A network of 20 regions has 150 undirected edges. Density?', 0.789, 0.002, r`$150/190=0.789$.`, 'Density'),
      nq('application', 'Path length of a random graph with N = 1000 and k = 10 (≈ ln N / ln k)?', 3, 0.01, r`$\ln1000/\ln10=3$.`, 'Path length'),
      nq('application', 'Clustering of a random graph with N = 1000 and k = 10 (≈ k/N)?', 0.01, 0.0001, r`$10/1000=0.01$.`, 'Clustering'),
      mc('concept', 'Why does rewiring a few lattice edges shorten path length so much?', [
        ['Each random shortcut links distant parts, cutting many paths at once', 'Correct.'],
        ['It increases clustering', 'Clustering barely changes.'],
        ['It removes nodes', 'Nodes are kept.'],
        ['It doubles the edges', 'Edge count is kept.'],
      ], 'Shortcuts are the small-world mechanism.', 'Small worlds'),
      mc('transfer', 'Damage to a connector hub versus a peripheral node: which usually disrupts global communication more?', [
        ['The connector hub, since many shortest paths pass through it', 'Correct.'],
        ['The peripheral node', 'Few paths use it.'],
        ['Both equally', 'Hubs matter more.'],
        ['Neither', 'Hub damage lengthens paths.'],
      ], 'Hubs are critical for integration.', 'Hubs'),
      mc('interpretation', 'Two groups’ functional networks differ in clustering, but one group’s networks were thresholded at a higher density. What should you conclude?', [
        ['The difference may come from density, not biology; compare at matched density', 'Correct.'],
        ['The groups differ in brain organisation', 'Confounded.'],
        ['Clustering cannot be measured', 'It can, carefully.'],
        ['Higher density always means lower clustering', 'Not a rule.'],
      ], 'Match density before comparing.', 'Methods', 3),
    ],
  },
  {
    id: 'cns-u16-16-2',
    title: 'Connectomics and Structure–Function',
    core: r`A **connectome** is a complete map of a nervous system’s connections.

**Scales.**
- **Microscale (synapses)**: electron microscopy of serial sections. White and colleagues (1986) mapped the nematode *C. elegans*, whose hermaphrodite has 302 neurons. In 2024 Dorkenwald and colleagues (FlyWire) published the wiring diagram of a whole adult fruit-fly brain, with 139,255 neurons and about 5 × 10⁷ chemical synapses (figures from the paper’s abstract). Cubic-millimetre pieces of mouse and human cortex have since been reconstructed.
- **Mesoscale (cell types and projections)**: tracer injections mapping projections between regions in mouse and monkey.
- **Macroscale (regions)**: diffusion MRI tractography in humans, estimating white-matter tracts between parcellated regions.

**From structure to function.** Structure constrains but does not determine function. Measures used:
- **Structural–functional coupling**: correlation between structural connection strength and functional (activity) correlation. It is moderate across the brain and strongest in sensory–motor regions.
- **Communication models**: shortest paths, diffusion (random walks), or communicability (weighted sums of walks of all lengths) predict which regions influence which.
- **Network diffusion**: activity or pathology spreads as $\dot{\mathbf x}=-\beta L\mathbf x$, with the graph Laplacian $L=D-A$. The eigenvectors of $L$ (“network harmonics”) are the patterns that spread independently; the smallest nonzero eigenvalue sets the slowest mixing.

**What a connectome does not give.** Synaptic strengths and signs (partly), neuromodulation, gap junctions in many maps, plasticity over time, and differences between individuals. The *C. elegans* connectome has been known since 1986, yet predicting its behaviour from wiring alone remains hard: the same wiring supports many states depending on neuromodulators.

**Tractography limits.** Diffusion MRI infers fibres from water diffusion; crossing fibres and false-positive tracts are common, so macroscale connectomes are estimates.`,
    terms: [
      ['Connectome', 'A complete map of the connections of a nervous system at some scale.'],
      ['Tractography', 'Reconstructing white-matter pathways from diffusion MRI.'],
      ['Graph Laplacian', 'L = D − A; it governs diffusion on a network.'],
      ['Structure–function coupling', 'How well structural connections predict functional interactions.'],
    ],
    math: [
      [r`L=D-A`, 'Graph Laplacian (D = diagonal degree matrix).'],
      [r`\dot{\mathbf x}=-\beta L\mathbf x\ \Rightarrow\ \mathbf x(t)=e^{-\beta Lt}\mathbf x_0`, 'Network diffusion.'],
    ],
    example: {
      title: 'Diffusion between two connected regions',
      q: 'Two regions joined by one edge (weight 1) exchange a substance by network diffusion with β = 0.1 per year. How fast does a difference between them decay?',
      a: r`$L=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ has eigenvalues 0 and 2. The difference decays as $e^{-2\beta t}=e^{-0.2t}$; it halves in $\ln2/0.2=3.47$ years. The 0 eigenvalue keeps the total constant.`,
    },
    pitfall: ['Once we have the connectome, we know how the brain works.', 'Wiring is necessary but not sufficient. The worm’s connectome has been known for decades, yet its dynamics depend on synaptic signs, strengths, neuromodulation and plasticity not visible in the wiring diagram.'],
    extension: ['Counting possible connections', 'Among 302 neurons there are 302 × 301 = 90 902 possible directed connections, and only a few per cent exist. Real connectomes are sparse, which is what makes them mappable and also what makes their structure informative.'],
    checks: [
      { p: 'Possible directed connections among 302 neurons (no self-connections)?', hint: 'N(N − 1).', num: 90902, tol: 0, why: r`$302\times301=90\,902$.` },
      { p: 'Two-region diffusion with β = 0.1/year: half-life of the difference (years)?', hint: r`Rate $2\beta$.`, num: 3.47, tol: 0.01, why: r`$\ln2/0.2=3.47$.` },
    ],
    qs: [
      nq('application', 'Smallest nonzero Laplacian eigenvalue of the graph with edges 1–2, 1–3, 2–3, 3–4?', 1, 0.001, 'Eigenvalues are 0, 1, 3, 4.', 'Laplacian'),
      nq('application', 'Largest Laplacian eigenvalue of that graph?', 4, 0.001, 'Eigenvalues are 0, 1, 3, 4.', 'Laplacian'),
      nq('application', 'The C. elegans hermaphrodite has how many neurons?', 302, 0, 'White et al. (1986).', 'Connectomes'),
      mc('concept', 'What does the zero eigenvalue of the graph Laplacian represent in network diffusion?', [
        ['The total amount, which diffusion conserves', 'Correct (for a connected graph).'],
        ['The fastest-spreading pattern', 'That is the largest eigenvalue.'],
        ['A disconnected node', 'Extra zeros indicate disconnected components.'],
        ['The hub', 'Not specifically.'],
      ], 'Diffusion redistributes, it does not create.', 'Laplacian'),
      mc('transfer', 'Tractography shows a tract between two regions, but stimulating one never affects the other. What is a plausible explanation?', [
        ['The tract may be a false positive, or the connection is weak, modulated or indirect', 'Correct.'],
        ['Structure always predicts function, so stimulation failed', 'Not always.'],
        ['The regions are the same', 'They are distinct.'],
        ['Tractography sees synapses', 'It does not.'],
      ], 'Macroscale connectomes are estimates.', 'Structure–function'),
      mc('interpretation', 'Structural–functional coupling is high in visual cortex and low in association cortex. What might this suggest?', [
        ['Association areas’ activity depends more on indirect, flexible and modulated interactions', 'Correct as a hypothesis.'],
        ['Association cortex has no connections', 'It is highly connected.'],
        ['Functional MRI fails in association cortex', 'Not the implication.'],
        ['Visual cortex is not functional', 'Opposite.'],
      ], 'Coupling varies across the cortical hierarchy.', 'Structure–function', 3),
    ],
  },
];
