import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Neuroscience Units 9–12: long-term plasticity, neural coding,
 * population coding and network models.
 */
export const cnsC: NoteSpec[] = [
  /* ---------------- Unit 9: Long-Term Plasticity ---------------- */
  {
    id: 'cns-u9-9-1',
    title: 'Hebbian Learning and Oja’s Rule',
    core: r`**Hebb’s postulate (1949).** When one cell repeatedly helps fire another, the connection between them strengthens: “cells that fire together wire together”. The biological counterpart is **long-term potentiation (LTP)**, and its opposite **long-term depression (LTD)**. At many synapses both depend on Ca²⁺ entry through NMDA receptors: a large, fast rise gives LTP; a modest, prolonged rise gives LTD.

**The plain Hebb rule.** For a linear neuron $y=\mathbf w\cdot\mathbf x$,
$$\Delta\mathbf w=\eta\,y\,\mathbf x.$$
Averaged over inputs with zero mean and covariance $C$, $\dot{\mathbf w}=\eta C\mathbf w$. The weights grow along the **leading eigenvector** of $C$, but **without bound**: the rule is unstable.

**Oja’s rule (1982).** Add a decay that keeps the weight vector at unit length:
$$\Delta\mathbf w=\eta\,y\,(\mathbf x-y\,\mathbf w).$$
It converges to the unit-length leading eigenvector of $C$: the neuron becomes a **principal component analyser**. For $C=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ the eigenvalues are 3 and 1, and $\mathbf w\to(0.707,0.707)$.

**Covariance and BCM rules.** Subtracting mean rates (the covariance rule) allows depression as well as potentiation. The **BCM rule** (Bienenstock, Cooper and Munro, 1982) uses
$$\Delta w=\eta\,x\,y\,(y-\theta_M),$$
with a **sliding threshold** $\theta_M$ that rises with the neuron’s recent average activity. Strong postsynaptic activity potentiates, weak activity depresses, and the moving threshold stabilises learning and produces selectivity.

**Mechanisms in brief.** LTP needs NMDA receptor activation and Ca²⁺; it is expressed by inserting more AMPA receptors (and sometimes by presynaptic changes). Late LTP needs protein synthesis. Models abstract all this into a rule for $\Delta w$.`,
    terms: [
      ['Hebbian plasticity', 'Strengthening of a synapse when pre- and postsynaptic activity coincide.'],
      ['Oja’s rule', 'A normalised Hebbian rule that extracts the first principal component of the inputs.'],
      ['BCM rule', 'A rule with a sliding threshold: postsynaptic activity above it potentiates, below it depresses.'],
      ['LTP and LTD', 'Long-lasting increases and decreases in synaptic strength.'],
    ],
    math: [
      [r`\Delta\mathbf w=\eta y\mathbf x`, 'Plain Hebb rule.'],
      [r`\Delta\mathbf w=\eta y(\mathbf x-y\mathbf w)`, 'Oja’s rule.'],
      [r`\Delta w=\eta xy(y-\theta_M)`, 'BCM rule.'],
    ],
    example: {
      title: 'One Oja step',
      q: 'w = (0.6, 0.8), x = (1, 0), η = 0.1. Compute y and Δw.',
      a: r`$y=0.6$. $\Delta\mathbf w=0.1\times0.6\times[(1,0)-0.6(0.6,0.8)]=0.06\times(0.64,-0.48)=(0.0384,-0.0288)$. The weight turns towards the input while its length stays near 1.`,
    },
    pitfall: ['A Hebbian rule alone gives stable learning.', 'Plain Hebbian learning is positive feedback: stronger weights give more activity, which strengthens weights. A normalisation, decay, sliding threshold or homeostatic process is needed to keep it bounded.'],
    extension: ['Why PCA?', 'The leading principal component is the direction of greatest input variance. A neuron that projects onto it keeps the most information a single linear output can carry about Gaussian input. Oja’s rule shows that a local, biologically plausible rule can find it.'],
    checks: [
      { p: 'With $\\dot{\\mathbf w}=\\eta C\\mathbf w$, η = 0.01 and leading eigenvalue 3, how many time units for weights to double?', hint: r`Growth rate $3\eta$.`, num: 23.1, tol: 0.1, why: r`$\ln2/0.03=23.1$.` },
      { p: 'Plain Hebb: η = 0.01, x = (1, 0.5), y = 0.4. What is Δw₁?', hint: r`$\eta yx_1$.`, num: 0.004, tol: 0, why: r`$0.01\times0.4\times1=0.004$.` },
    ],
    qs: [
      nq('application', 'Largest eigenvalue of C = [[2, 1], [1, 2]]?', 3, 0, r`Eigenvalues are 2 ± 1.`, 'PCA'),
      nq('application', 'Oja’s rule on that C converges to which first weight component (positive sign)?', 0.707, 0.002, r`The unit eigenvector $(1,1)/\sqrt2$.`, 'Oja’s rule'),
      nq('application', 'BCM: η = 0.01, x = 1, y = 2, θM = 3. Δw?', -0.02, 0, r`$0.01\times1\times2\times(2-3)=-0.02$: depression, since $y<\theta_M$.`, 'BCM'),
      mc('concept', 'What makes Oja’s rule stable where plain Hebb is not?', [
        ['A term −ηy²w that shrinks weights as they grow, holding their length near 1', 'Correct.'],
        ['A smaller learning rate', 'Any positive rate still diverges with plain Hebb.'],
        ['Negative inputs', 'Not the reason.'],
        ['It turns learning off after a while', 'It does not.'],
      ], 'Normalisation keeps Hebbian growth bounded.', 'Stability'),
      mc('transfer', 'In BCM, what happens to the threshold after a neuron has been very active for a long time?', [
        ['It rises, so potentiation becomes harder and depression easier', 'Correct.'],
        ['It falls', 'The opposite.'],
        ['It stays fixed', 'It slides.'],
        ['It becomes negative', 'It tracks activity, which is positive.'],
      ], 'The sliding threshold stabilises activity.', 'BCM'),
      mc('interpretation', 'Blocking NMDA receptors prevents LTP but not normal synaptic transmission. What does this support?', [
        ['NMDA receptors are needed to induce LTP but not to carry ordinary transmission', 'Correct.'],
        ['NMDA receptors carry all synaptic current', 'AMPA receptors carry most fast current.'],
        ['LTP does not exist', 'It is blocked, not absent.'],
        ['Synapses do not need glutamate', 'They do.'],
      ], 'Induction and expression can be separated.', 'LTP mechanism', 3),
    ],
  },
  {
    id: 'cns-u9-9-2',
    title: 'STDP and Homeostatic Plasticity',
    core: r`**Spike-timing-dependent plasticity (STDP).** In many synapses the sign of change depends on the order of pre- and postsynaptic spikes within tens of milliseconds (Bi and Poo, 1998). With $\Delta t=t_\text{post}-t_\text{pre}$:
$$\Delta w=\begin{cases}A_+e^{-\Delta t/\tau_+}&\Delta t>0\ (\text{pre before post: LTP})\\-A_-e^{\Delta t/\tau_-}&\Delta t<0\ (\text{post before pre: LTD})\end{cases}$$
Typical windows: $\tau_\pm\approx20$ ms. Pre-before-post is **causal**: the input may have helped cause the spike.

**Competition.** Song, Miller and Abbott (2000) showed that STDP with slightly more depression than potentiation ($A_-\tau_->A_+\tau_+$) makes synapses **compete**: inputs that reliably arrive just before the output spike grow, uncorrelated inputs shrink. Random inputs then produce a net weakening, and only predictive inputs survive.

**Pair rules and their limits.** The simple pair rule misses effects of rate (at high rates LTP dominates regardless of order), of triplets of spikes, and of dendritic location. Triplet and voltage-based rules fix some of this.

**Homeostatic plasticity.** Hebbian learning is positive feedback; something must hold activity in range. **Synaptic scaling** (Turrigiano et al., 1998): when cortical neurons are silenced for days, all their excitatory synapses scale up multiplicatively; when overactive, they scale down. Because scaling is multiplicative, the *relative* strengths (and so stored information) are kept. It is slow, acting over hours to days, while Hebbian changes act in minutes.

**Other homeostatic mechanisms** include intrinsic plasticity (changing channel densities) and BCM-like sliding thresholds.`,
    terms: [
      ['STDP', 'Plasticity whose sign and size depend on the relative timing of pre- and postsynaptic spikes.'],
      ['STDP window', 'The function Δw(Δt) giving weight change against spike timing.'],
      ['Synaptic scaling', 'Slow multiplicative adjustment of all of a neuron’s synapses to keep its firing near a set point.'],
      ['Synaptic competition', 'When some inputs strengthen at the expense of others.'],
    ],
    math: [
      [r`\Delta w=A_+e^{-\Delta t/\tau_+}\ (\Delta t>0),\quad -A_-e^{\Delta t/\tau_-}\ (\Delta t<0)`, 'Pair-based STDP.'],
      [r`\int\Delta w\,d(\Delta t)=A_+\tau_+-A_-\tau_-`, 'Net effect for uncorrelated spikes.'],
      [r`w_i\leftarrow w_i\cdot r_\text{target}/r`, 'Multiplicative scaling (idealised).'],
    ],
    example: {
      title: 'Two pairings',
      q: 'A₊ = 0.01, A₋ = 0.0105, τ± = 20 ms. Find Δw for Δt = +10 ms and Δt = −10 ms.',
      a: r`$+10$: $0.01e^{-0.5}=+0.00607$. $-10$: $-0.0105e^{-0.5}=-0.00637$. Equal and opposite timings nearly cancel, with a slight bias to depression.`,
    },
    pitfall: ['STDP means a synapse strengthens whenever the presynaptic cell fires before the postsynaptic one.', 'Only within the window of tens of milliseconds, and only at synapses that follow this rule; some synapses show reversed or symmetric windows, and rate, dendritic location and neuromodulators all change the outcome.'],
    extension: ['Why net depression?', r`For uncorrelated spikes every Δt is equally likely, so the net drift is the integral of the window: $0.01\times20-0.0105\times20=-0.01$ per unit rate product. Only inputs whose spikes are correlated with, and lead, the output escape this drift.`],
    checks: [
      { p: 'Integral of the potentiation lobe A₊τ₊ (A₊ 0.01, τ₊ 20 ms)?', hint: 'Multiply.', num: 0.2, tol: 0, why: r`$0.01\times20=0.2$ (ms units).` },
      { p: 'A neuron fires at 5 Hz but its set point is 10 Hz. With idealised linear scaling, by what factor do its synapses scale?', hint: 'Target over current.', num: 2, tol: 0, why: r`$10/5=2$.` },
    ],
    qs: [
      nq('application', 'STDP Δw for Δt = +20 ms (A₊ 0.01, τ₊ 20 ms)?', 0.00368, 0.00002, r`$0.01e^{-1}=0.00368$.`, 'STDP window'),
      nq('application', 'Integral of the depression lobe A₋τ₋ (A₋ 0.0105, τ₋ 20 ms)?', 0.21, 0, r`$0.0105\times20=0.21$.`, 'STDP balance'),
      nq('application', 'Synapses of 0.3, 0.6 and 0.9 nS are scaled by 1.5. What is the new largest synapse (nS)?', 1.35, 0, r`$0.9\times1.5=1.35$; ratios are kept.`, 'Synaptic scaling'),
      mc('concept', 'Why does multiplicative scaling preserve stored information?', [
        ['It keeps the ratios between synaptic weights, which encode learned patterns', 'Correct.'],
        ['It changes only the strongest synapse', 'All are scaled.'],
        ['It resets all weights to equal', 'That would erase information.'],
        ['It is too slow to matter', 'Speed is not the point.'],
      ], 'Relative weights carry the learning.', 'Homeostasis'),
      mc('transfer', 'An input’s spikes consistently arrive 5 ms after the output spike. Under classic STDP what happens to it?', [
        ['It weakens, since post-before-pre gives LTD', 'Correct.'],
        ['It strengthens', 'Order is reversed.'],
        ['Nothing', 'It is inside the window.'],
        ['It becomes inhibitory', 'Sign of synapse type does not change.'],
      ], 'Causality matters.', 'STDP'),
      mc('interpretation', 'Silencing a culture with TTX for two days makes miniature EPSCs larger across all synapses by a similar factor. What does this show?', [
        ['Homeostatic synaptic scaling compensates for reduced activity', 'Correct (Turrigiano et al., 1998).'],
        ['Hebbian LTP happened at all synapses', 'There was no activity to drive LTP.'],
        ['TTX increases receptor number directly', 'The effect follows activity loss.'],
        ['Synapses are not plastic', 'They changed.'],
      ], 'Activity deprivation triggers compensatory scaling.', 'Synaptic scaling', 3),
    ],
  },

  /* ---------------- Unit 10: Neural Coding ---------------- */
  {
    id: 'cns-u10-10-1',
    title: 'Rate Codes, Tuning Curves and the STA',
    core: r`Neural coding asks how stimuli are represented in spikes (encoding) and how they can be read out (decoding).

**Rates.** Three different averages are all called “rate” (*Neuronal Dynamics* §7.2):
- **spike count** over a window in one trial;
- **spike density (PSTH)**: averaged over repeated trials, as a function of time;
- **population activity**: averaged over many similar neurons at one moment.

**Tuning curves.** A tuning curve $f(s)$ gives mean rate as a function of a stimulus feature. Common shapes:
- **Gaussian**: $f(s)=r_\text{max}e^{-(s-s_\text{pref})^2/2\sigma^2}$ (orientation, place).
- **Cosine**: $f(s)=r_0+r_1\cos(s-s_\text{pref})$ (arm movement direction in motor cortex).
- **Sigmoid**: monotonic (contrast, intensity).

**The spike-triggered average (STA).** Present a random (white-noise) stimulus and average the stimulus segments preceding each spike:
$$\text{STA}(\tau)=\frac1N\sum_{i=1}^Ns(t_i-\tau).$$
For a **linear–nonlinear–Poisson (LNP)** neuron driven by Gaussian white noise, the STA is proportional to the linear filter: it shows which stimulus feature the neuron responds to. Retinal ganglion cells and V1 simple cells have been characterised this way.

**Rate or timing?** Rate codes are robust but slow (you need many spikes to estimate a rate). **Temporal codes** use precise spike times, the time of the first spike after a stimulus, or the phase relative to an oscillation. Fast sensory decisions and the precision of auditory timing argue that timing carries information in some systems; the question is answered system by system, not globally.`,
    terms: [
      ['Tuning curve', 'Mean firing rate as a function of a stimulus variable.'],
      ['PSTH', 'Peri-stimulus time histogram: spike rate over time, averaged across repeated trials.'],
      ['Spike-triggered average', 'The average stimulus preceding a spike; estimates the linear filter of an LNP neuron.'],
      ['LNP model', 'A linear filter followed by a static nonlinearity that sets the rate of Poisson spiking.'],
    ],
    math: [
      [r`f(s)=r_\text{max}e^{-(s-s_p)^2/2\sigma^2}`, 'Gaussian tuning.'],
      [r`f(s)=r_0+r_1\cos(s-s_p)`, 'Cosine tuning.'],
      [r`\text{STA}(\tau)=\tfrac1N\sum_is(t_i-\tau)`, 'Spike-triggered average.'],
    ],
    example: {
      title: 'Reading a tuning curve',
      q: 'An orientation-tuned cell has $r_\\text{max}=50$ Hz, preferred 0° and σ = 20°. What rate does it give at 30°, and how many spikes in 0.5 s at its peak?',
      a: r`$50e^{-900/800}=50e^{-1.125}=16.2$ Hz. At the peak, $50\times0.5=25$ spikes on average.`,
    },
    pitfall: ['The peak of a tuning curve is where the neuron best discriminates stimuli.', 'Discrimination depends on the slope: at the peak the rate barely changes with a small change in the stimulus. The flanks, where the slope is steep, carry the most information about small differences (Unit 11).'],
    extension: ['Beyond the STA', 'If a neuron responds to two features, or symmetrically to a feature and its opposite (like a complex cell), the STA can be zero. Spike-triggered covariance and GLMs (Unit 18) recover such features.'],
    checks: [
      { p: 'Cosine tuning r = 20 + 15 cos(θ − θp). Rate 60° from preferred (Hz)?', hint: 'cos 60° = 0.5.', num: 27.5, tol: 0, why: r`$20+7.5=27.5$ Hz.` },
      { p: 'A neuron fires at 20 Hz for 500 ms. Expected spike count?', hint: 'Rate × time.', num: 10, tol: 0, why: r`$20\times0.5=10$.` },
    ],
    qs: [
      nq('application', 'Gaussian tuning with rmax 50 Hz and σ 20°: rate at 15° from preferred (Hz)?', 37.7, 0.1, r`$50e^{-225/800}=37.7$ Hz.`, 'Tuning curves'),
      nq('application', 'If spike counts are Poisson with mean 10, what is their standard deviation?', 3.16, 0.01, r`$\sqrt{10}=3.16$.`, 'Count variability'),
      nq('application', 'A cell responds with 40 spikes in a 200 ms window over 5 trials in total. Mean rate (Hz)?', 40, 0, r`$40/(5\times0.2)=40$ Hz.`, 'Rates'),
      mc('concept', 'Why is white noise used to measure an STA?', [
        ['It contains all features equally, so the average before spikes reflects only what the neuron prefers', 'Correct.'],
        ['It makes neurons fire faster', 'Not the reason.'],
        ['It is easy to generate', 'True but not why it works.'],
        ['Neurons do not respond to natural stimuli', 'They do.'],
      ], 'An unbiased stimulus gives an unbiased filter estimate.', 'STA'),
      mc('transfer', 'A complex cell fires equally to a light bar and a dark bar at the same place. What will its STA look like?', [
        ['Close to zero, because the two features cancel', 'Correct; covariance methods are needed.'],
        ['A clear light bar', 'The dark bar cancels it.'],
        ['A clear dark bar', 'The light bar cancels it.'],
        ['A random image', 'It averages to flat.'],
      ], 'STA fails for symmetric nonlinearities.', 'STA limits'),
      mc('interpretation', 'Monkeys make a visual decision in 150 ms, when most neurons have fired only one or two spikes. What does this suggest?', [
        ['Information must be read from few spikes across many neurons or from spike timing, not from long single-neuron rates', 'Correct.'],
        ['Neurons are irrelevant to decisions', 'Clearly not.'],
        ['Rate codes need no time', 'Estimating rates takes time.'],
        ['The monkeys are guessing', 'They perform well.'],
      ], 'Speed constrains the code.', 'Rate vs timing', 3),
    ],
  },
  {
    id: 'cns-u10-10-2',
    title: 'Information Theory for Spikes',
    core: r`**Shannon (1948)** defined how much information a signal can carry, independent of what it means.

**Entropy.** For a variable with probabilities $p_i$,
$$H=-\sum_ip_i\log_2p_i\ \text{bits}.$$
Four equally likely stimuli carry $\log_24=2$ bits. A time bin with spike probability 0.1 has $H=0.469$ bits.

**Mutual information.** How much the response $R$ tells about the stimulus $S$:
$$I(S;R)=H(R)-H(R\mid S).$$
$H(R)$ is the total variability of responses; $H(R\mid S)$ is the **noise entropy**, the variability left when the stimulus is fixed. Only the difference is information.

**Examples.**
- Two equally likely stimuli, each always giving a different response: 1 bit.
- A binary response that is flipped by noise 10% of the time (two equiprobable stimuli): $1-H(0.1)=0.531$ bits.
- A Gaussian channel with signal-to-noise ratio SNR: $\tfrac12\log_2(1+\text{SNR})$ bits per sample; SNR 3 gives 1 bit.

**Information rates in spike trains.** Divide time into bins of width Δt. If each bin holds a spike or not with probability $p$, the maximum entropy rate is $H(p)/\Delta t$. With 2 ms bins and $p=0.5$ this is 500 bits/s; with $p=0.1$, 234 bits/s. Real information rates are lower, because some of the variability is noise. Experiments in fly and frog sensory neurons reported rates of tens to a few hundred bits per second, often several bits per spike.

**Cautions.** Estimating entropy from limited data is **biased downward** for $H$ and so **upward** for $I$; bias corrections and shuffling controls are essential. Information depends on bin size and on what you call the response (count, timing, pattern). It says how much could be decoded, not that the brain decodes it.`,
    terms: [
      ['Entropy', 'Average uncertainty of a variable, in bits.'],
      ['Mutual information', 'Reduction in uncertainty about one variable from observing another: H(R) − H(R|S).'],
      ['Noise entropy', 'Response variability that remains when the stimulus is fixed.'],
      ['Sampling bias', 'Systematic overestimation of information from finite data.'],
    ],
    math: [
      [r`H=-\sum p_i\log_2p_i`, 'Entropy.'],
      [r`I(S;R)=H(R)-H(R|S)`, 'Mutual information.'],
      [r`C=\tfrac12\log_2(1+\text{SNR})`, 'Gaussian channel capacity per sample.'],
    ],
    example: {
      title: 'Entropy of a sparse spike train',
      q: 'In 2 ms bins a neuron fires with probability 0.1. Find the entropy per bin and the entropy rate.',
      a: r`$H=-0.1\log_20.1-0.9\log_20.9=0.332+0.137=0.469$ bits. Rate: $0.469/0.002=234$ bits/s. This is the most the train could carry with this rate and bin size.`,
    },
    pitfall: ['A neuron with high entropy carries a lot of information about the stimulus.', 'High entropy can be pure noise. Information about the stimulus is total entropy minus noise entropy, which needs repeated presentations of the same stimulus to estimate.'],
    extension: ['Bits per spike', 'Dividing information rate by firing rate gives bits per spike. Values of 1–3 bits per spike in sensory neurons mean each spike is far more than a coin flip about the stimulus.'],
    checks: [
      { p: 'Entropy of eight equally likely stimuli (bits)?', hint: r`$\log_28$.`, num: 3, tol: 0, why: '3 bits.' },
      { p: 'Gaussian channel with SNR = 3. Capacity per sample (bits)?', hint: r`$\tfrac12\log_2(1+\text{SNR})$.`, num: 1, tol: 0, why: r`$\tfrac12\log_24=1$.` },
    ],
    qs: [
      nq('application', 'Binary response, two equiprobable stimuli, 10% of responses flipped by noise. Mutual information (bits)?', 0.531, 0.002, r`$1-H(0.1)=1-0.469=0.531$.`, 'Mutual information'),
      nq('application', 'Maximum entropy rate with 2 ms bins (bits/s)?', 500, 0, r`$H(0.5)=1$ bit per 2 ms bin, so 500 bits/s.`, 'Entropy rate'),
      nq('application', 'Entropy per 2 ms bin with spike probability 0.1, in bits?', 0.469, 0.002, 'From the example.', 'Entropy'),
      mc('concept', 'Why must noise entropy be subtracted to get information?', [
        ['Variability that occurs even with a fixed stimulus cannot tell you about the stimulus', 'Correct.'],
        ['Noise entropy is always zero', 'Real neurons are noisy.'],
        ['Because entropy is negative', 'Entropy is non-negative.'],
        ['To make the number larger', 'It makes it smaller.'],
      ], 'Information = total minus noise.', 'Mutual information'),
      mc('transfer', 'You estimate information from 20 trials and find 2.1 bits; with shuffled stimulus labels you still get 0.8 bits. What is a better estimate?', [
        ['About 1.3 bits, after subtracting the bias shown by the shuffle', 'Correct (as a rough correction).'],
        ['2.1 bits, the raw value', 'It includes bias.'],
        ['0.8 bits', 'That is the bias, not the information.'],
        ['2.9 bits', 'Bias must be subtracted.'],
      ], 'Shuffling estimates sampling bias.', 'Bias correction'),
      mc('interpretation', 'Information about a stimulus is higher when spike timing in 1 ms bins is used than with counts in 100 ms windows. What does this mean?', [
        ['Spike timing carries information beyond the count, at least potentially', 'Correct; whether the brain uses it is a further question.'],
        ['The brain must use a timing code', 'Availability is not use.'],
        ['Counts carry no information', 'They carry some.'],
        ['The finer analysis is always biased and wrong', 'Bias must be checked, not assumed.'],
      ], 'Information bounds what could be decoded.', 'Temporal coding', 3),
    ],
  },

  /* ---------------- Unit 11: Population Coding ---------------- */
  {
    id: 'cns-u11-11-1',
    title: 'Population Vectors and Decoding',
    core: r`Stimuli are represented by many neurons at once. **Decoding** estimates the stimulus from their joint activity.

**The population vector (Georgopoulos et al., 1986).** In motor cortex each neuron is cosine-tuned to movement direction around a **preferred direction** $\mathbf c_i$. Estimate the direction as
$$\mathbf P=\sum_i(r_i-r_0)\,\mathbf c_i,$$
weighting each preferred direction by how much the neuron fires above baseline. With uniformly spread preferred directions it points close to the true direction.

**Decoders, from simple to optimal.**
- **Winner-take-all**: pick the preferred stimulus of the most active neuron. Simple, wasteful.
- **Population vector / linear decoders**: weighted sums; easy for downstream neurons to compute.
- **Maximum likelihood (ML)**: pick the stimulus $s$ that makes the observed counts most probable. For independent Poisson neurons,
$$\log P(\mathbf n\mid s)=\sum_i\big[n_i\log f_i(s)-f_i(s)T\big]+\text{const}.$$
- **Bayesian (MAP)**: multiply the likelihood by a prior over stimuli. It is ML when the prior is flat.

Seung and Sompolinsky (1993) showed that for large populations ML reaches the best accuracy any unbiased decoder can (the Cramér–Rao bound; Unit 11.2), while the population vector generally does not unless tuning is cosine-shaped and uniform.

**Decoding in practice.** Brain–computer interfaces decode intended movement from motor-cortex populations, often with linear or Kalman-filter decoders, to move cursors or robotic arms. Decoding accuracy shows what information is present, not necessarily how the brain itself reads it.`,
    terms: [
      ['Preferred direction', 'The stimulus direction that gives a neuron its highest rate.'],
      ['Population vector', 'Sum of preferred directions weighted by each neuron’s activity above baseline.'],
      ['Maximum likelihood decoding', 'Choosing the stimulus that makes the observed responses most probable.'],
      ['MAP decoding', 'Maximum a posteriori: maximum likelihood weighted by a prior.'],
    ],
    math: [
      [r`\mathbf P=\sum_i(r_i-r_0)\mathbf c_i`, 'Population vector.'],
      [r`\hat s_\text{ML}=\arg\max_s\sum_i[n_i\log f_i(s)-f_i(s)T]`, 'ML for independent Poisson neurons.'],
      [r`P(s|\mathbf n)\propto P(\mathbf n|s)P(s)`, 'Bayes’ rule for decoding.'],
    ],
    example: {
      title: 'Four neurons point the way',
      q: 'Four neurons prefer 0°, 90°, 180° and 270°, with rates $20+10\\cos(\\theta-\\theta_i)$ Hz. The movement is at 30°. Compute the population vector direction.',
      a: r`Rates above baseline: $10\cos30^\circ=8.66$, $10\cos60^\circ=5$, $-8.66$, $-5$. Sum: $x=8.66-(-8.66)=17.3$, $y=5-(-5)=10$. Direction $\arctan(10/17.3)=30^\circ$, exact here because the preferred directions are evenly spaced.`,
    },
    pitfall: ['If a decoder can read a variable from a brain area, that area represents it for the brain.', 'Decoders can exploit any correlate, including signals downstream structures ignore. Showing use needs causal tests, such as perturbing the area.'],
    extension: ['A choice between two stimuli', r`A neuron fires as Poisson with mean 2 spikes for stimulus A and 5 for B. Seeing 3 spikes: $P(3|A)=0.180$, $P(3|B)=0.140$, so ML picks A, by a likelihood ratio of only 1.29. Single neurons decide weakly; populations decide well.`],
    checks: [
      { p: 'In the example, what is the rate of the 0° neuron (Hz)?', hint: r`$20+10\cos30^\circ$.`, num: 28.66, tol: 0.01, why: r`$20+8.66=28.66$ Hz.` },
      { p: 'Poisson with mean 2: probability of exactly 3 spikes?', hint: r`$e^{-\lambda}\lambda^n/n!$.`, num: 0.180, tol: 0.001, why: r`$e^{-2}\times8/6=0.180$.` },
    ],
    qs: [
      nq('application', 'Poisson with mean 5: probability of exactly 3 spikes?', 0.140, 0.001, r`$e^{-5}\times125/6=0.140$.`, 'Likelihood'),
      nq('application', 'Likelihood ratio P(3 | mean 2) / P(3 | mean 5)?', 1.285, 0.005, r`$0.1804/0.1404=1.285$.`, 'ML decoding'),
      nq('application', 'In the example, what is the y-component of the population vector?', 10, 0.01, r`$5-(-5)=10$.`, 'Population vector'),
      mc('concept', 'When is the population vector an optimal decoder?', [
        ['Roughly when tuning is cosine-shaped, preferred directions are uniform and noise is independent', 'Correct; otherwise ML can do better.'],
        ['Always', 'Not in general.'],
        ['Never', 'It can be near-optimal in special cases.'],
        ['Only with one neuron', 'It needs many.'],
      ], 'Simplicity has conditions.', 'Decoder optimality'),
      mc('transfer', 'A BCI decoder is trained on day 1 and performs worse on day 5. A likely reason is:', [
        ['The recorded neurons and their tuning drift, so the decoder needs recalibration', 'Correct.'],
        ['Motor cortex stops coding movement', 'It does not.'],
        ['Decoders cannot be reused', 'They can, with care.'],
        ['The prior is too strong', 'Not the usual cause.'],
      ], 'Neural recordings are non-stationary.', 'BCI decoding'),
      mc('interpretation', 'A decoder reads reward size from visual cortex activity at 70% accuracy. What is the fairest conclusion?', [
        ['Visual cortex activity correlates with reward size; whether it is used for reward needs causal tests', 'Correct.'],
        ['Visual cortex computes reward', 'Not established.'],
        ['The decoder is broken', 'Above-chance accuracy can be real.'],
        ['Reward has no effect on vision', 'The decoding suggests some effect.'],
      ], 'Decodability is not use.', 'Interpreting decoding', 3),
    ],
  },
  {
    id: 'cns-u11-11-2',
    title: 'Fisher Information and Noise Correlations',
    core: r`How precisely *can* a population encode a stimulus? **Fisher information** answers this.

**Definition.** For responses $\mathbf r$ with likelihood $P(\mathbf r\mid s)$,
$$I_F(s)=\Big\langle\Big(\frac{\partial}{\partial s}\log P(\mathbf r\mid s)\Big)^2\Big\rangle.$$
The **Cramér–Rao bound** says any unbiased estimator has variance at least $1/I_F$: the best possible standard deviation is $1/\sqrt{I_F}$.

**Poisson neurons.** For an independent Poisson neuron counting over time $T$ with tuning $f(s)$:
$$I_F(s)=T\,\frac{f'(s)^2}{f(s)}.$$
Information is high where the tuning curve is **steep** and the rate is not too high. It is zero at the peak, where $f'=0$. Independent neurons add their information: $N$ similar neurons give $N$ times the information and $1/\sqrt N$ the error.

**Noise correlations.** Neurons’ trial-to-trial fluctuations are often correlated (typical pairwise correlations in cortex are about 0.1–0.2). If $N$ neurons with variance $\sigma^2$ share correlation $c$, the variance of their average is
$$\frac{\sigma^2}{N}\big(1+(N-1)c\big),$$
which approaches $c\,\sigma^2$, not zero, as $N$ grows. Averaging stops helping.

**Which correlations matter.** Correlations can help or hurt depending on their structure relative to the tuning. Moreno-Bote et al. (2014) showed that the damaging kind are **information-limiting** correlations, which look exactly like a change of stimulus (aligned with $\mathbf f'$). They cap the information of an arbitrarily large population at a finite value, and they arise naturally because the population inherits noise from earlier stages.`,
    terms: [
      ['Fisher information', 'A measure of how sharply the likelihood changes with the stimulus; sets the best achievable precision.'],
      ['Cramér–Rao bound', 'The variance of any unbiased estimator is at least 1/I_F.'],
      ['Noise correlation', 'Correlation between neurons’ trial-to-trial fluctuations for a fixed stimulus.'],
      ['Information-limiting correlations', 'Correlations aligned with the signal direction that cap population information.'],
    ],
    math: [
      [r`I_F=T\frac{f'(s)^2}{f(s)}`, 'Fisher information of a Poisson neuron.'],
      [r`\sigma_{\hat s}\ge1/\sqrt{I_F}`, 'Cramér–Rao bound.'],
      [r`\text{Var}(\bar r)=\frac{\sigma^2}{N}(1+(N-1)c)`, 'Variance of an average of correlated neurons.'],
    ],
    example: {
      title: 'Precision from one neuron and from a hundred',
      q: 'A Poisson neuron has tuning $f(s)=5+20e^{-s^2/(2\\cdot15^2)}$ Hz (s in degrees) and counts for 1 s. Find $I_F$ at s = 15° and the best possible SD; then for 100 independent copies.',
      a: r`$f(15)=5+20e^{-0.5}=17.13$ Hz; $f'(15)=-20\cdot\tfrac{15}{225}e^{-0.5}=-0.809$ Hz/°. $I_F=0.654/17.13=0.0382$ per deg², SD ≥ 5.12°. With 100 neurons: SD ≥ 0.512°.`,
    },
    pitfall: ['Noise correlations always reduce the information in a population.', 'It depends on their direction. Correlations orthogonal to the signal can even increase information; only those aligned with the signal (information-limiting ones) necessarily hurt.'],
    extension: ['The limit of averaging', r`With $c=0.1$ and $N=100$, the average’s variance is $0.109\sigma^2$, an SD of $0.33\sigma$, close to the limit $\sqrt{0.1}=0.316\sigma$. Ten times more neurons would barely help.`],
    checks: [
      { p: 'A Poisson neuron has a linear tuning slope of 2 Hz/deg at a rate of 20 Hz, counted over 0.5 s. Fisher information (per deg²)?', hint: r`$T f'^2/f$.`, num: 0.1, tol: 0.0001, why: r`$0.5\times4/20=0.1$.` },
      { p: 'Same neuron: best possible SD (deg)?', hint: r`$1/\sqrt{I_F}$.`, num: 3.16, tol: 0.01, why: r`$1/\sqrt{0.1}=3.16$°.` },
    ],
    qs: [
      nq('application', 'Variance factor (relative to σ²) of the mean of 100 neurons with correlation 0.1?', 0.109, 0.0005, r`$(1+99\times0.1)/100=0.109$.`, 'Correlated noise'),
      nq('application', 'Limit of the SD of the average (in units of σ) as N grows with c = 0.1?', 0.316, 0.002, r`$\sqrt{0.1}=0.316$.`, 'Correlated noise'),
      nq('application', 'Fisher information is 0.0382 per deg² for one neuron. With 100 independent copies, best SD (deg)?', 0.512, 0.003, r`$1/\sqrt{3.82}=0.512$°.`, 'Population precision'),
      mc('concept', 'Why does a neuron carry no Fisher information at the peak of its tuning curve?', [
        ['The slope is zero there, so small stimulus changes do not change the mean rate', 'Correct.'],
        ['It fires too much', 'Rate alone is not the reason.'],
        ['Poisson noise is zero there', 'It is largest at high rates.'],
        ['The peak is outside the stimulus range', 'It is inside.'],
      ], 'Information lives on the flanks.', 'Fisher information'),
      mc('transfer', 'Doubling the counting window T for independent Poisson neurons changes the best SD by what factor?', [
        ['1/√2', 'Correct: information doubles.'],
        ['1/2', 'Information, not SD, doubles.'],
        ['√2', 'It improves, not worsens.'],
        ['No change', 'I_F is proportional to T.'],
      ], 'I_F ∝ T, so SD ∝ 1/√T.', 'Fisher information'),
      mc('interpretation', 'Behavioural discrimination thresholds are much worse than the Fisher information of the recorded independent neurons would predict. A likely explanation:', [
        ['Information-limiting correlations or suboptimal readout limit what the brain can use', 'Correct.'],
        ['The animals are not using vision', 'Unlikely to be the general explanation.'],
        ['Fisher information overestimates by definition', 'It is a bound for the model assumed.'],
        ['Neurons are noise-free', 'They are not.'],
      ], 'Independence assumptions overstate information.', 'Noise correlations', 3),
    ],
  },

  /* ---------------- Unit 12: Neural Network Models ---------------- */
  {
    id: 'cns-u12-12-1',
    title: 'Firing-Rate and Recurrent Networks',
    core: r`When individual spikes do not matter, a population can be described by its **firing rate** $r(t)$.

**The rate model.**
$$\tau\frac{dr}{dt}=-r+F\Big(\sum_jw_jr_j+I\Big),$$
where $F$ is a gain function (threshold-linear, sigmoid). τ is an effective time constant, often taken as the synaptic or membrane time constant. This is far cheaper than spiking models and can be analysed with the tools of Units 1 and 13.

**Recurrence amplifies and slows.** A single linear population exciting itself with weight $w<1$:
$$\tau\dot r=-r+wr+I\ \Rightarrow\ r_\infty=\frac{I}{1-w},\quad\tau_\text{eff}=\frac{\tau}{1-w}.$$
With $w=0.8$ the input is amplified fivefold and responses slow from 10 to 50 ms. As $w\to1$ the network integrates its input; for $w>1$ activity runs away unless the gain function saturates.

**Excitatory–inhibitory networks.** The **Wilson–Cowan model** (1972) couples an excitatory and an inhibitory population:
$$\tau_E\dot E=-E+F_E(w_{EE}E-w_{EI}I+I_E),\qquad\tau_I\dot I=-I+F_I(w_{IE}E-w_{II}I+I_I).$$
Depending on the weights it shows a stable state, two stable states (bistability), or **oscillations** born when inhibition lags excitation. Linearised around a fixed point, complex eigenvalues mean damped or growing oscillations.

**Recurrent networks in general.** In a network $\tau\dot{\mathbf r}=-\mathbf r+W\mathbf r+\mathbf I$ the eigenvalues of $W$ decide everything: eigenvalues with real part near 1 give slow modes (memory), above 1 instability. Random networks with strong weights can show chaotic activity. Trained recurrent networks are used as models of working memory, timing and motor control.`,
    terms: [
      ['Firing-rate model', 'A model that tracks average activity of a neuron or population rather than individual spikes.'],
      ['Gain function', 'The input–output curve F mapping total input to rate.'],
      ['Recurrent amplification', 'Increase of steady response by self-excitation, by 1/(1 − w) in the linear case.'],
      ['Wilson–Cowan model', 'A rate model of interacting excitatory and inhibitory populations.'],
    ],
    math: [
      [r`\tau\dot r=-r+F(wr+I)`, 'Rate model with self-connection.'],
      [r`r_\infty=\frac{I}{1-w},\quad\tau_\text{eff}=\frac{\tau}{1-w}`, 'Linear recurrent amplification and slowing.'],
      [r`\tau\dot{\mathbf r}=(W-\mathbb 1)\mathbf r+\mathbf I`, 'Linear recurrent network.'],
    ],
    example: {
      title: 'An E–I pair that rings',
      q: 'A linearised E–I network with τ = 10 ms has $\\tau\\dot{\\mathbf x}=A\\mathbf x$ with $A=\\begin{pmatrix}0.5&-1\\\\1&-1\\end{pmatrix}$. What does a small disturbance do?',
      a: r`The eigenvalues are $-0.25\pm0.661i$. The real part is negative, so the disturbance decays, with envelope time constant $\tau/0.25=40$ ms, while it oscillates with period $2\pi\tau/0.661=95$ ms: a damped rhythm.`,
    },
    pitfall: ['A rate model is just a slower spiking model.', 'It assumes that rates summarise the activity well. It cannot capture synchrony between spikes or the precise timing of single spikes, and its time constant is an effective one that may differ from any membrane constant.'],
    extension: ['From spikes to rates', 'Neuronal Dynamics Part III derives population equations from spiking neurons (§12.4, “From microscopic to macroscopic”). The derivation shows when a simple rate equation is accurate (asynchronous firing, slowly varying input) and when it is not.'],
    checks: [
      { p: 'A linear population with τ = 10 ms and self-weight w = 0.8. Effective time constant (ms)?', hint: r`$\tau/(1-w)$.`, num: 50, tol: 0.01, why: r`$10/0.2=50$ ms.` },
      { p: 'Same population: amplification of a constant input?', hint: r`$1/(1-w)$.`, num: 5, tol: 0.001, why: r`$1/0.2=5$.` },
    ],
    qs: [
      nq('application', 'With w = 0.9, what is the amplification factor?', 10, 0.01, r`$1/0.1=10$.`, 'Recurrent amplification'),
      nq('application', 'In the E–I example, the period of the damped oscillation (ms)?', 95.0, 0.3, r`$2\pi\times10/0.661=95.0$ ms.`, 'E–I oscillations'),
      nq('application', 'In the E–I example, the decay time constant of the envelope (ms)?', 40, 0.01, r`$10/0.25=40$ ms.`, 'E–I oscillations'),
      mc('concept', 'Why does a self-exciting population respond more slowly than its time constant?', [
        ['Feedback sustains activity, so it decays at rate (1 − w)/τ rather than 1/τ', 'Correct.'],
        ['Synapses are slow', 'τ already includes that.'],
        ['Inhibition slows it', 'There is no inhibition here.'],
        ['The input is delayed', 'There is no delay.'],
      ], 'Recurrence trades speed for gain.', 'Recurrence'),
      mc('transfer', 'In a linear recurrent network one eigenvalue of W is 1.05. What happens?', [
        ['Activity grows along that mode until a nonlinearity stops it', 'Correct.'],
        ['Activity decays', 'The eigenvalue exceeds 1.'],
        ['Nothing, eigenvalues of W do not matter', 'They decide stability.'],
        ['The network oscillates forever at constant size', 'That needs special structure.'],
      ], 'Stability needs eigenvalues of W below 1 (real part).', 'Stability'),
      mc('interpretation', 'A Wilson–Cowan model oscillates only when inhibition is slower than excitation. What does this suggest about real rhythms?', [
        ['Delayed inhibitory feedback may generate network oscillations', 'Correct: a hypothesis to test, e.g. by speeding inhibition.'],
        ['Real rhythms come from single neurons only', 'Not implied.'],
        ['Inhibition prevents all rhythms', 'It drives them here.'],
        ['The model proves how gamma rhythms arise', 'A model suggests; experiments test.'],
      ], 'Models generate testable mechanisms.', 'Oscillations', 3),
    ],
  },
  {
    id: 'cns-u12-12-2',
    title: 'Attractors and Hopfield Networks',
    core: r`An **attractor** is a state (or set of states) that nearby activity flows towards. Attractor networks are leading models of memory.

**Hopfield networks (1982).** $N$ binary neurons $s_i=\pm1$, symmetric weights $w_{ij}=w_{ji}$, no self-connections. Neurons update one at a time:
$$s_i\leftarrow\text{sign}\Big(\sum_jw_{ij}s_j\Big).$$
With symmetric weights the **energy**
$$E=-\tfrac12\sum_{i\ne j}w_{ij}s_is_j$$
never increases, so the network always settles into a local minimum.

**Storing memories.** To store patterns $\boldsymbol\xi^\mu$ use the Hebbian rule
$$w_{ij}=\frac1N\sum_\mu\xi_i^\mu\xi_j^\mu.$$
Each pattern becomes an energy minimum. Starting from a corrupted version, the network completes it: **content-addressable memory**.

**Capacity.** Amit, Gutfreund and Sompolinsky (1985) showed that for random patterns retrieval breaks down when the number of patterns exceeds about $0.138N$. Beyond that, interference creates **spurious states** (mixtures of patterns) and retrieval collapses.

**Continuous attractors.** If the attractor is a line or ring of states, the network can hold a continuous value: head direction, eye position or a remembered location. A **line attractor** needs recurrent feedback that exactly cancels leak ($w=1$ in Unit 12.1): mistuning makes the memory drift.

**Evidence.** Persistent activity during working-memory delays, head-direction cells whose activity bump moves around a ring (shown directly in the fly’s ellipsoid body), and pattern completion in hippocampal CA3 are consistent with attractor dynamics. Whether particular memories are stored this way remains debated.`,
    terms: [
      ['Attractor', 'A state towards which nearby states evolve.'],
      ['Hopfield network', 'A recurrent network of binary units with symmetric weights and an energy function.'],
      ['Pattern completion', 'Recovery of a stored pattern from a partial or noisy cue.'],
      ['Line attractor', 'A continuous set of stable states that can hold a graded value.'],
    ],
    math: [
      [r`w_{ij}=\frac1N\sum_\mu\xi_i^\mu\xi_j^\mu`, 'Hebbian storage.'],
      [r`E=-\tfrac12\sum_{i\neq j}w_{ij}s_is_j`, 'Energy function.'],
      [r`P_\text{max}\approx0.138N`, 'Capacity for random patterns.'],
    ],
    example: {
      title: 'A three-neuron memory',
      q: 'Store ξ = (1, −1, 1) in a 3-neuron Hopfield network. Find the weights and the energy of the stored state.',
      a: r`$w_{12}=-\tfrac13$, $w_{13}=+\tfrac13$, $w_{23}=-\tfrac13$. $E=-\tfrac12\cdot2(w_{12}s_1s_2+w_{13}s_1s_3+w_{23}s_2s_3)=-(\tfrac13+\tfrac13+\tfrac13)=-1$. Flipping any one neuron raises the energy, so the pattern is a minimum.`,
    },
    pitfall: ['A Hopfield network can store as many patterns as it has neurons.', 'With the Hebbian rule and random patterns, reliable recall fails beyond about 0.138N patterns. Sparse or correlated patterns and other learning rules change the number, but it stays well below N for this rule.'],
    extension: ['Fine tuning', 'A line attractor needs feedback that exactly balances leak. With w = 0.99 instead of 1 and τ = 10 ms, the memory decays with τ/(1 − w) = 1 s. The goldfish eye-position integrator holds its position for tens of seconds, which either needs remarkable tuning or extra mechanisms, an active debate.'],
    checks: [
      { p: 'Capacity of a 1000-neuron Hopfield network for random patterns?', hint: '0.138N.', num: 138, tol: 1, why: r`$0.138\times1000=138$.` },
      { p: 'A leaky integrator with τ = 10 ms and feedback w = 0.99. Memory time constant (s)?', hint: r`$\tau/(1-w)$.`, num: 1, tol: 0.01, why: r`$0.01/0.01=1$ s.` },
    ],
    qs: [
      nq('application', 'Weight w₁₂ for storing (1, −1, 1) in a 3-neuron network?', -0.333, 0.002, r`$\tfrac13\times1\times(-1)$.`, 'Hebbian storage'),
      nq('application', 'Energy of the stored state in that network?', -1, 0, 'From the worked example.', 'Energy'),
      nq('application', 'How many random patterns can a 500-neuron Hopfield network store?', 69, 1, r`$0.138\times500=69$.`, 'Capacity'),
      mc('concept', 'Why does a Hopfield network always settle rather than cycle?', [
        ['With symmetric weights and one-at-a-time updates, each update can only lower or keep the energy', 'Correct.'],
        ['Because it has few neurons', 'Size does not matter.'],
        ['Because weights are learned', 'Settling holds for any symmetric weights.'],
        ['It does cycle', 'Not with asynchronous updates and symmetry.'],
      ], 'An energy function guarantees convergence.', 'Energy'),
      mc('transfer', 'A head-direction network keeps an activity bump at the animal’s heading in darkness but it slowly drifts. What model explains this?', [
        ['A ring attractor that is slightly mistuned or noisy', 'Correct.'],
        ['A Hopfield network with discrete memories', 'Discrete attractors would not drift smoothly.'],
        ['A purely feedforward network', 'It cannot hold activity.'],
        ['Synaptic depression only', 'Not a memory mechanism here.'],
      ], 'Continuous attractors hold continuous variables.', 'Continuous attractors'),
      mc('interpretation', 'Neurons in prefrontal cortex keep firing during a delay and stop when the remembered item is used. What does this support, and what not?', [
        ['It is consistent with attractor-based working memory but does not prove it; activity-silent mechanisms are alternatives', 'Correct.'],
        ['It proves that memories are stored as Hopfield attractors', 'Too strong.'],
        ['It shows memory is impossible without spikes', 'Not shown.'],
        ['It rules out attractors', 'It supports them.'],
      ], 'Consistent evidence is not proof.', 'Evidence', 3),
    ],
  },
];
