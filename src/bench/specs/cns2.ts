import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { log, exp, sqrt, asin, PI } = Math;

/** Poisson probability of n events with mean λ. */
export const poisson = (n: number, lam: number) => {
  let f = 1;
  for (let k = 2; k <= n; k++) f *= k;
  return (exp(-lam) * lam ** n) / f;
};
/** SD (in units of σ) of the mean of N neurons with pairwise correlation c. */
export const corrSd = (N: number, c = 0.1) => sqrt((1 + (N - 1) * c) / N);
/** FitzHugh–Nagumo (a 0.7, b 0.8, ε 0.08): resting v for input I (bisection on the left branch). */
export function fnRest(I: number): number {
  const g = (v: number) => v - v ** 3 / 3 - (v + 0.7) / 0.8 + I;
  let lo = -3;
  let hi = 3;
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2;
    if (g(lo) * g(mid) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}
/** Trace of the FitzHugh–Nagumo Jacobian at its fixed point. */
export const fnTrace = (I: number) => 1 - fnRest(I) ** 2 - 0.08 * 0.8;
/** Locked phase difference (degrees) for Δω and coupling K; 90 if they cannot lock. */
export const lockDeg = (dw: number, K: number) => (Math.abs(dw) <= K ? (asin(dw / K) * 180) / PI : 90);
/** Heun (RK2) one-step error on dy/dt = −y. */
export const heunErr = (h: number) => 1 - h + (h * h) / 2 - exp(-h);

/** Computational Neuroscience benches, units 11–20. */
export const CNS_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 11 ---------------- */
  {
    id: 'cns-u11-11-1',
    title: 'The Most Likely Rate',
    intro: 'Find the Poisson rate that best explains an observed count, then match decoders.',
    rounds: [
      dial({
        prompt: r`A neuron fired **3 spikes** in a trial. Set the mean count λ that makes this observation **most likely**, $P(3\mid\lambda)=e^{-\lambda}\lambda^3/3!$.`,
        label: 'λ', unit: '', range: [0.5, 10], step: 0.01, start: 8,
        value: (l) => poisson(3, l), target: poisson(3, 3), tol: 0.002,
        readout: (l) => `P(3 | λ) = ${fmt(poisson(3, l), 4)}`,
        reveal: (l) => `You chose λ = ${fmt(l, 2)}. The maximum is at λ = 3 (the observed count), where P = 0.224.`,
        plot: { x: [0.5, 10], y: [0, 0.25], xLabel: 'λ', yLabel: 'likelihood', series: () => [curve((l) => poisson(3, l), 0.5, 10)], dots: (l) => [[l, poisson(3, l)]], guides: [poisson(3, 3)] },
        why: 'For a Poisson count the maximum-likelihood rate is the count itself; with many neurons the likelihoods multiply.',
      }),
      match('Match each decoder to its description.', [
        ['Winner-take-all', 'Preferred stimulus of the most active neuron'],
        ['Population vector', 'Preferred directions weighted by activity'],
        ['Maximum likelihood', 'Stimulus making the responses most probable'],
        ['MAP', 'Likelihood times a prior'],
      ], 'From simple to optimal.'),
      pick('Which claims does successful decoding support?', [
        ['The information is present in the recorded activity', true],
        ['The brain reads it out the same way', false],
        ['Downstream areas could in principle use it', true],
        ['The area causes the behaviour', false],
      ], 'Decodability is not use or causation.'),
    ],
  },
  {
    id: 'cns-u11-11-2',
    title: 'The Limit of Averaging',
    intro: 'Find how many correlated neurons reach a target precision, then sort the effects of correlations.',
    rounds: [
      dial({
        prompt: r`Neurons with variance σ² share noise correlation c = 0.1. Averaging N of them gives SD $\sigma\sqrt{(1+(N-1)c)/N}$. Set N so the SD is **0.35σ**.`,
        label: 'N', unit: '', range: [1, 200], step: 1, start: 5,
        value: (N) => corrSd(N), target: 0.35, tol: 0.002,
        readout: (N) => `SD = ${fmt(corrSd(N), 4)} σ`,
        reveal: (N) => `You chose N = ${fmt(N, 0)}. Exactly: 0.9 = 0.0225N, so N = 40. Even infinitely many neurons only reach √0.1 = 0.316σ.`,
        plot: { x: [1, 200], y: [0, 1], xLabel: 'N', yLabel: 'SD (σ)', series: () => [curve((N) => corrSd(N), 1, 200)], dots: (N) => [[N, corrSd(N)]], guides: [0.35, sqrt(0.1)] },
        why: 'Shared noise cannot be averaged away, which caps the precision of a population.',
      }),
      sort('Does each change raise or lower the Fisher information of independent Poisson neurons?', ['Raises', 'Lowers'], [
        ['Steeper tuning-curve slope', 0],
        ['Longer counting window', 0],
        ['Fewer neurons', 1],
        ['Information-limiting correlations', 1],
        ['More neurons', 0],
      ], 'I_F = Σ T f′²/f for independent neurons.'),
      pick('Which are true?', [
        ['A neuron carries no Fisher information at its tuning peak', true],
        ['All noise correlations reduce information', false],
        ['The Cramér–Rao bound limits unbiased estimators', true],
        ['Information-limiting correlations look like stimulus changes', true],
      ], 'Moreno-Bote et al. (2014).'),
    ],
  },
  /* ---------------- Unit 12 ---------------- */
  {
    id: 'cns-u12-12-1',
    title: 'Slowing a Network Down',
    intro: 'Set recurrent excitation for a target time constant, then predict stability.',
    rounds: [
      dial({
        prompt: r`A population with τ = 10 ms excites itself with weight w, giving $\tau_\text{eff}=\tau/(1-w)$. Set w so that **τ_eff = 100 ms**.`,
        label: 'w', unit: '', range: [0, 0.98], step: 0.001, start: 0.5,
        value: (w) => 10 / (1 - w), target: 100, tol: 1,
        readout: (w) => `τ_eff = ${fmt(10 / (1 - w), 2)} ms, gain ${fmt(1 / (1 - w), 2)}`,
        reveal: (w) => `You chose ${fmt(w, 3)}. Exactly: 1 − w = 0.1, w = 0.9, with tenfold amplification.`,
        plot: { x: [0, 0.98], y: [0, 300], xLabel: 'w', yLabel: 'τ_eff (ms)', series: () => [curve((w) => 10 / (1 - w), 0, 0.98)], dots: (w) => [[w, 10 / (1 - w)]], guides: [100] },
        why: 'Recurrence trades speed for gain; near w = 1 the network integrates, and above 1 it runs away.',
      }),
      sort('Is the linear rate network stable? (eigenvalues of W)', ['Stable', 'Unstable'], [
        ['All eigenvalues 0.5', 0],
        ['One eigenvalue 1.2', 1],
        ['Eigenvalues 0.9 and −2', 0],
        ['Eigenvalues 0.95 ± 0.4i', 0],
        ['Eigenvalues 1.01 and 0.3', 1],
      ], 'Stable when every eigenvalue of W has real part below 1.'),
      match('Match each Wilson–Cowan regime to what produces it.', [
        ['Oscillation', 'Inhibition lagging excitation'],
        ['Bistability', 'Strong self-excitation with a saturating gain'],
        ['Single stable state', 'Weak recurrent excitation'],
      ], 'E–I interactions set the dynamics.'),
    ],
  },
  {
    id: 'cns-u12-12-2',
    title: 'Room for Memories',
    intro: 'Size a Hopfield network for a target number of memories, then order recall.',
    rounds: [
      dial({
        prompt: r`A Hopfield network with Hebbian weights stores about 0.138N random patterns. Set N to store **50 patterns**.`,
        label: 'N', unit: ' neurons', range: [50, 1000], step: 1, start: 900,
        value: (N) => 0.138 * N, target: 50, tol: 0.2,
        readout: (N) => `capacity ≈ ${fmt(0.138 * N, 2)} patterns`,
        reveal: (N) => `You chose ${fmt(N, 0)}. Exactly: 50/0.138 = 362 neurons.`,
        plot: { x: [50, 1000], y: [0, 140], xLabel: 'N', yLabel: 'capacity', series: () => [curve((N) => 0.138 * N, 50, 1000)], dots: (N) => [[N, 0.138 * N]], guides: [50] },
        why: 'Capacity grows linearly with N but stays well below N for this rule (Amit, Gutfreund and Sompolinsky, 1985).',
      }),
      order('Order the steps of recall in a Hopfield network.', [
        'Store patterns with the Hebbian rule',
        'Present a corrupted cue',
        'Update neurons one at a time',
        'Energy falls with each change',
        'The network settles in the stored pattern',
      ], 'Content-addressable memory.'),
      pick('Which are true of attractor networks?', [
        ['Symmetric weights give an energy function', true],
        ['A line attractor needs feedback that balances leak', true],
        ['Hopfield networks can store more patterns than neurons with the Hebbian rule', false],
        ['Mistuned continuous attractors drift', true],
      ], 'Fine tuning is the catch.'),
    ],
  },
  /* ---------------- Unit 13 ---------------- */
  {
    id: 'cns-u13-13-1',
    title: 'Crossing the Hopf Point',
    intro: 'Raise the input until the FitzHugh–Nagumo rest loses stability, then classify neurons.',
    rounds: [
      dial({
        prompt: r`In FitzHugh–Nagumo (a 0.7, b 0.8, ε 0.08) the rest point is stable while $\text{tr}J=1-v^2-\varepsilon b<0$. Set the input I at which **tr J = 0**.`,
        label: 'I', unit: '', range: [0, 1], step: 0.001, start: 0.8,
        value: fnTrace, target: 0, tol: 0.005,
        readout: (I) => `fixed point v = ${fmt(fnRest(I), 3)}, tr J = ${fmt(fnTrace(I), 4)}`,
        reveal: (I) => `You chose ${fmt(I, 3)}. The Hopf bifurcation is at v = −0.967, I = 0.331.`,
        plot: { x: [0, 1], y: [-0.6, 1], xLabel: 'I', yLabel: 'tr J', series: () => [curve(fnTrace, 0, 1)], dots: (I) => [[I, fnTrace(I)]], guides: [0] },
        why: 'Past this point the rest state is unstable and a limit cycle (repetitive firing) takes over: a type II onset.',
      }),
      sort('Type I or type II excitability?', ['Type I', 'Type II'], [
        ['Saddle-node on invariant circle', 0],
        ['Hopf bifurcation', 1],
        ['Can fire arbitrarily slowly at onset', 0],
        ['Jumps to a finite rate at onset', 1],
        ['Izhikevich regular-spiking model', 0],
        ['Classic HH squid axon', 1],
      ], 'The bifurcation sets the onset.'),
      match('Match each phase-plane object to its meaning.', [
        ['Cubic v-nullcline', 'Where the fast variable is momentarily still'],
        ['Fixed point', 'Rest state'],
        ['Limit cycle', 'Repetitive firing'],
        ['Middle branch of the cubic', 'Threshold region'],
      ], 'Geometry of excitability.'),
    ],
  },
  {
    id: 'cns-u13-13-2',
    title: 'Locking Two Rhythms',
    intro: 'Set the coupling for a target phase lag, then match rhythm mechanisms.',
    rounds: [
      dial({
        prompt: r`Two oscillators differ by Δω = 0.5 rad/s and lock at $\sin\phi^*=\Delta\omega/K$. Set the coupling K that gives a **30° lag**.`,
        label: 'K', unit: ' rad/s', range: [0.5, 3], step: 0.001, start: 2.5,
        value: (K) => lockDeg(0.5, K), target: 30, tol: 0.2,
        readout: (K) => `locked lag = ${fmt(lockDeg(0.5, K), 2)}°`,
        reveal: (K) => `You chose ${fmt(K, 3)}. Exactly: sin φ* = 0.5, K = 1.`,
        plot: { x: [0.5, 3], y: [0, 90], xLabel: 'K', yLabel: 'lag (°)', series: () => [curve((K) => lockDeg(0.5, K), 0.5, 3)], dots: (K) => [[K, lockDeg(0.5, K)]], guides: [30] },
        why: 'Stronger coupling pulls the oscillators closer to synchrony; below K = Δω they cannot lock.',
      }),
      match('Match each mechanism to the rhythm it is proposed to generate.', [
        ['PING', 'Gamma from pyramidal–interneuron loops'],
        ['ING', 'Gamma from interneurons alone'],
        ['Wilson–Cowan with lagging inhibition', 'Rate-model oscillation'],
      ], 'Inhibition sets the period.'),
      pick('Which are true?', [
        ['R = 1 means perfect synchrony', true],
        ['A population rhythm requires every neuron to fire every cycle', false],
        ['Slower GABA-A decay slows PING', true],
        ['Oscillators lock only if |Δω| ≤ K', true],
      ], 'Rhythms belong to populations.'),
    ],
  },
  /* ---------------- Unit 14 ---------------- */
  {
    id: 'cns-u14-14-1',
    title: 'Regularising a Spike Train',
    intro: 'Add dead time to a Poisson neuron to reach a target CV, then judge variability.',
    rounds: [
      dial({
        prompt: r`A Poisson neuron with dead time d has mean ISI 12 ms and CV $=(12-d)/12$. Set d so that **CV = 0.8**.`,
        label: 'd', unit: ' ms', range: [0, 10], step: 0.01, start: 8,
        value: (d) => (12 - d) / 12, target: 0.8, tol: 0.005,
        readout: (d) => `CV = ${fmt((12 - d) / 12, 4)}`,
        reveal: (d) => `You chose ${fmt(d, 2)} ms. Exactly: d = 12 × 0.2 = 2.4 ms.`,
        plot: { x: [0, 10], y: [0, 1], xLabel: 'dead time (ms)', yLabel: 'CV', series: () => [curve((d) => (12 - d) / 12, 0, 10)], dots: (d) => [[d, (12 - d) / 12]], guides: [0.8] },
        why: 'Refractoriness removes short intervals and makes firing more regular than Poisson.',
      }),
      sort('Is the spike train more or less regular than Poisson?', ['More regular (CV < 1)', 'Less regular (CV > 1)'], [
        ['Pacemaker neuron', 0],
        ['Bursting neuron', 1],
        ['Poisson with dead time', 0],
        ['Rate that switches randomly between high and low', 1],
      ], 'Bursts and slow rate changes add variability.'),
      pick('For a Poisson process, which are true?', [
        ['Fano factor = 1', true],
        ['ISIs are exponential', true],
        ['CV = 0', false],
        ['Counts in separate windows are independent', true],
      ], 'Poisson statistics.'),
    ],
  },
  {
    id: 'cns-u14-14-2',
    title: 'How Many Channels Make It Smooth?',
    intro: 'Find the channel number for a target noise level, then match noise sources.',
    rounds: [
      dial({
        prompt: r`N channels each open with probability 0.2 give a relative fluctuation $\sqrt{0.8/(0.2N)}$. Set N so it is **0.05**.`,
        label: 'N', unit: ' channels', range: [10, 5000], step: 10, start: 100,
        value: (N) => sqrt(0.8 / (0.2 * N)), target: 0.05, tol: 0.001,
        readout: (N) => `CV of open channels = ${fmt(sqrt(0.8 / (0.2 * N)), 4)}`,
        reveal: (N) => `You chose ${fmt(N, 0)}. Exactly: 4/N = 0.0025, N = 1600.`,
        plot: { x: [10, 5000], y: [0, 0.7], xLabel: 'N', yLabel: 'CV', series: () => [curve((N) => sqrt(0.8 / (0.2 * N)), 10, 5000)], dots: (N) => [[N, sqrt(0.8 / (0.2 * N))]], guides: [0.05] },
        why: 'Fluctuations fall as 1/√N: small structures with few channels are noisy.',
      }),
      match('Match each quantity to its formula.', [
        ['Mean shot-noise voltage', 'wντ'],
        ['Shot-noise variance', '½w²ντ'],
        ['OU stationary SD', 'σ√(τ/2)'],
        ['CV of open channels', '√((1 − p)/(Np))'],
      ], 'Campbell’s theorem and the OU process.'),
      pick('When does the diffusion approximation work well?', [
        ['Many small, independent inputs', true],
        ['Large synchronous volleys', false],
        ['High input rates', true],
        ['A few large inputs per second', false],
      ], 'Small, frequent, independent jumps.'),
    ],
  },
  /* ---------------- Unit 15 ---------------- */
  {
    id: 'cns-u15-15-1',
    title: 'How Far Ahead to Look',
    intro: 'Choose a discount factor, then follow the dopamine response through learning.',
    rounds: [
      dial({
        prompt: r`A cue comes 3 steps before a reward of 1 and learns the value $\gamma^3$. Set γ so the cue’s value is **0.5**.`,
        label: 'γ', unit: '', range: [0.5, 1], step: 0.0005, start: 0.95,
        value: (g) => g ** 3, target: 0.5, tol: 0.005,
        readout: (g) => `cue value = ${fmt(g ** 3, 4)}`,
        reveal: (g) => `You chose ${fmt(g, 4)}. Exactly: γ = 0.5^(1/3) = 0.794.`,
        plot: { x: [0.5, 1], y: [0, 1], xLabel: 'γ', yLabel: 'γ³', series: () => [curve((g) => g ** 3, 0.5, 1)], dots: (g) => [[g, g ** 3]], guides: [0.5] },
        why: 'A smaller γ makes distant rewards count less; animals’ choices often fit γ between about 0.8 and 0.99 per step, depending on the task.',
      }),
      order('Order the dopamine responses as a cue–reward pairing is learned.', [
        'Burst to the unexpected reward',
        'Burst shifts earlier, towards the cue',
        'Burst to the cue, none to the predicted reward',
        'Dip if the predicted reward is omitted',
      ], 'The TD error moves to the earliest predictor.'),
      match('Match each RL term to its meaning.', [
        ['δ', 'Prediction error'],
        ['γ', 'Discount factor'],
        ['α', 'Learning rate'],
        ['β', 'Softmax inverse temperature'],
      ], 'The TD vocabulary.'),
    ],
  },
  {
    id: 'cns-u15-15-2',
    title: 'Sharpening Vision',
    intro: 'Find how precise vision must be for a target combined precision, then sort Bayesian predictions.',
    rounds: [
      dial({
        prompt: r`Touch has SD 4 mm. Set the visual SD so that the optimally combined estimate has **SD 1.5 mm**.`,
        label: 'σV', unit: ' mm', range: [0.5, 6], step: 0.001, start: 5,
        value: (s) => 1 / sqrt(1 / (s * s) + 1 / 16), target: 1.5, tol: 0.01,
        readout: (s) => `combined SD = ${fmt(1 / sqrt(1 / (s * s) + 1 / 16), 4)} mm; visual weight ${fmt(1 / (s * s) / (1 / (s * s) + 1 / 16), 3)}`,
        reveal: (s) => `You chose ${fmt(s, 3)} mm. Exactly: 1/σV² = 1/2.25 − 1/16, σV = 1.618 mm.`,
        plot: { x: [0.5, 6], y: [0, 4], xLabel: 'σV (mm)', yLabel: 'combined SD (mm)', series: () => [curve((s) => 1 / sqrt(1 / (s * s) + 1 / 16), 0.5, 6)], dots: (s) => [[s, 1 / sqrt(1 / (s * s) + 1 / 16)]], guides: [1.5] },
        why: 'Precisions add, so the combined estimate is always at least as good as the better cue.',
      }),
      sort('What does the Bayesian observer predict when vision is blurred?', ['Increases', 'Decreases'], [
        ['Weight on touch', 0],
        ['Weight on vision', 1],
        ['Combined SD', 0],
        ['Influence of the prior', 0],
      ], 'Reliability sets weights.'),
      pick('Which are claims of predictive coding (Rao and Ballard, 1999)?', [
        ['Feedback carries predictions', true],
        ['Feedforward carries prediction errors', true],
        ['Well-predicted stimuli evoke larger error responses', false],
        ['It can explain end-stopping', true],
      ], 'Responses as errors.'),
    ],
  },
  /* ---------------- Unit 16 ---------------- */
  {
    id: 'cns-u16-16-1',
    title: 'How Small a World?',
    intro: 'Set clustering for a target small-world index, then sort network types.',
    rounds: [
      dial({
        prompt: r`$C_\text{rand}=0.05$, $L=2.5$, $L_\text{rand}=2.2$. Set the clustering C that gives a small-world index **σ = 5**.`,
        label: 'C', unit: '', range: [0.01, 0.9], step: 0.0005, start: 0.8,
        value: (C) => C / 0.05 / (2.5 / 2.2), target: 5, tol: 0.05,
        readout: (C) => `σ = ${fmt(C / 0.05 / (2.5 / 2.2), 3)}`,
        reveal: (C) => `You chose ${fmt(C, 4)}. Exactly: C = 5 × 0.05 × 2.5/2.2 = 0.284.`,
        plot: { x: [0.01, 0.9], y: [0, 16], xLabel: 'C', yLabel: 'σ', series: () => [curve((C) => C / 0.05 / (2.5 / 2.2), 0.01, 0.9)], dots: (C) => [[C, C / 0.05 / (2.5 / 2.2)]], guides: [5] },
        why: 'σ well above 1 needs clustering far above random while path length stays near random.',
      }),
      sort('Classify each network.', ['Lattice-like', 'Small world', 'Random-like'], [
        ['High C, long L', 0],
        ['High C, short L', 1],
        ['Low C, short L', 2],
        ['Ring with a few random shortcuts', 1],
        ['Ring with no shortcuts', 0],
        ['Every edge rewired at random', 2],
      ], 'Watts and Strogatz (1998).'),
      pick('Which are sound methods for comparing brain networks?', [
        ['Match density across groups', true],
        ['Compare with suitable null models', true],
        ['Use different thresholds per group', false],
        ['Report results across a range of densities', true],
      ], 'Thresholds change every measure.'),
    ],
  },
  {
    id: 'cns-u16-16-2',
    title: 'Diffusion on a Connectome',
    intro: 'Set the diffusion rate for a target half-life between two regions, then match connectome scales.',
    rounds: [
      dial({
        prompt: r`Two regions joined by one edge equalise by network diffusion: their difference decays as $e^{-2\beta t}$. Set β so the difference **halves in 2 years**.`,
        label: 'β', unit: ' /yr', range: [0.02, 1], step: 0.0005, start: 0.05,
        value: (b) => log(2) / (2 * b), target: 2, tol: 0.02,
        readout: (b) => `half-life = ${fmt(log(2) / (2 * b), 3)} years`,
        reveal: (b) => `You chose ${fmt(b, 4)}. Exactly: β = ln 2/4 = 0.173 per year.`,
        plot: { x: [0.02, 1], y: [0, 10], xLabel: 'β (per year)', yLabel: 'half-life (years)', series: () => [curve((b) => log(2) / (2 * b), 0.02, 1)], dots: (b) => [[b, log(2) / (2 * b)]], guides: [2] },
        why: 'The Laplacian’s nonzero eigenvalue (2 here) times β sets how fast differences fade.',
      }),
      match('Match each connectome to its scale and method.', [
        ['C. elegans (302 neurons)', 'Serial-section electron microscopy'],
        ['Human tract maps', 'Diffusion MRI tractography'],
        ['Mouse region-to-region projections', 'Tracer injections'],
      ], 'Micro, macro and meso scales.'),
      pick('What does a wiring diagram alone not tell you?', [
        ['Synaptic strengths and signs (fully)', true],
        ['Neuromodulatory state', true],
        ['Which neurons are connected', false],
        ['How connections change with learning', true],
      ], 'Structure constrains but does not determine function.'),
    ],
  },
  /* ---------------- Unit 17 ---------------- */
  {
    id: 'cns-u17-17-1',
    title: 'The Midpoint of a Logistic Curve',
    intro: 'Set a growth rate for a target midpoint in a teaching model, then sort model claims. This is a model exercise, not a medical tool.',
    rounds: [
      dial({
        prompt: r`In a teaching model, misfolding grows logistically from 1% and reaches 50% at $t=\ln99/r$. Set r so the midpoint is at **10 years**.`,
        label: 'r', unit: ' /yr', range: [0.1, 2], step: 0.0005, start: 1.5,
        value: (k) => log(99) / k, target: 10, tol: 0.05,
        readout: (k) => `midpoint at ${fmt(log(99) / k, 3)} years`,
        reveal: (k) => `You chose ${fmt(k, 4)}. Exactly: r = ln 99/10 = 0.460 per year.`,
        plot: { x: [0.1, 2], y: [0, 30], xLabel: 'r (per year)', yLabel: 'midpoint (years)', series: () => [curve((k) => log(99) / k, 0.1, 2)], dots: (k) => [[k, log(99) / k]], guides: [10] },
        why: 'The parameters are illustrative. Real aggregation adds nucleation and fragmentation, and rates vary between people.',
      }),
      sort('Can a network spreading model fit to group data support each claim?', ['Supported as a research finding', 'Not supported'], [
        ['Atrophy order follows connectivity in this cohort', 0],
        ['This patient will lose this region next year', 1],
        ['Spreading is the only possible mechanism', 1],
        ['Connectivity explains the pattern better than distance alone', 0],
      ], 'Group models are not individual predictions.'),
      match('Match each process to its role in aggregation models.', [
        ['Nucleation', 'Slow formation of first seeds'],
        ['Elongation', 'Growth of existing fibrils'],
        ['Fragmentation', 'Breaking fibrils into new seeds'],
      ], 'Lag then rapid growth.'),
    ],
  },
  {
    id: 'cns-u17-17-2',
    title: 'A Long Silent Phase',
    intro: 'Set a loss rate for a target onset in a toy threshold model, then compare attacks on a network. Parameters are illustrative only.',
    rounds: [
      dial({
        prompt: r`In a toy model cells are lost at k % per year and symptoms appear at 30% loss, at $t=\ln(1/0.7)/k$. Set k so onset is at **25 years**.`,
        label: 'k', unit: ' %/yr', range: [0.5, 8], step: 0.001, start: 5,
        value: (k) => (100 * log(1 / 0.7)) / k, target: 25, tol: 0.1,
        readout: (k) => `onset at ${fmt((100 * log(1 / 0.7)) / k, 2)} years`,
        reveal: (k) => `You chose ${fmt(k, 3)} %/yr. Exactly: k = 100 ln(1/0.7)/25 = 1.43 %/yr.`,
        plot: { x: [0.5, 8], y: [0, 75], xLabel: 'k (%/yr)', yLabel: 'onset (years)', series: () => [curve((k) => (100 * log(1 / 0.7)) / k, 0.5, 8)], dots: (k) => [[k, (100 * log(1 / 0.7)) / k]], guides: [25] },
        why: 'Small changes in a slow rate shift onset by years, which is why such rates are hard to estimate and why toy thresholds are not clinical tools.',
      }),
      order('Order the global efficiency of the network with edges 1–2, 1–3, 2–3, 3–4, from highest to lowest.', [
        'Node 4 removed (the remaining triangle: 1.0)',
        'Intact (0.833)',
        'Node 3 removed (0.333)',
      ], 'Removing a leaf can even raise efficiency; removing the hub breaks the network.'),
      pick('Which are limits of disease models?', [
        ['Many parameters, few data', true],
        ['Patients differ from the group average', true],
        ['They can diagnose individuals', false],
        ['Missing biology such as inflammation', true],
      ], 'State what would refute the model.'),
    ],
  },
  /* ---------------- Unit 18 ---------------- */
  {
    id: 'cns-u18-18-1',
    title: 'Setting the Threshold',
    intro: 'Choose a detection multiple for a target threshold, then order the spike-sorting pipeline.',
    rounds: [
      dial({
        prompt: r`A recording has median |x| = 20 μV, so $\sigma_n=20/0.6745$ μV. Set the multiple k so the threshold $k\sigma_n$ is **100 μV**.`,
        label: 'k', unit: '', range: [1, 8], step: 0.001, start: 6,
        value: (k) => (k * 20) / 0.6745, target: 100, tol: 0.5,
        readout: (k) => `threshold = ${fmt((k * 20) / 0.6745, 2)} μV`,
        reveal: (k) => `You chose ${fmt(k, 3)}. Exactly: k = 100 × 0.6745/20 = 3.37; the common choice k = 4 gives 118.6 μV.`,
        plot: { x: [1, 8], y: [0, 250], xLabel: 'k', yLabel: 'threshold (μV)', series: () => [curve((k) => (k * 20) / 0.6745, 1, 8)], dots: (k) => [[k, (k * 20) / 0.6745]], guides: [100] },
        why: 'Lower thresholds catch more small spikes and more noise; higher ones miss small units.',
      }),
      order('Order the spike-sorting pipeline.', ['Band-pass filter', 'Detect threshold crossings', 'Extract waveform features', 'Cluster the waveforms', 'Check refractory violations and separation'], 'Filter, detect, describe, group, check.'),
      pick('Which sampling statements are true?', [
        ['Sampling at 1 kHz resolves up to 500 Hz', true],
        ['A 2 s window gives 0.5 Hz resolution', true],
        ['Aliasing can be fixed after sampling', false],
        ['Tapers reduce spectral leakage', true],
      ], 'Filter before sampling to prevent aliasing.'),
    ],
  },
  {
    id: 'cns-u18-18-2',
    title: 'Fitting a GLM Weight',
    intro: 'Choose a stimulus weight to hit a target rate, then match analysis methods.',
    rounds: [
      dial({
        prompt: r`A Poisson GLM has rate $10e^{b s}$ Hz. Set the weight b so that at stimulus **s = 2** the rate is **40 Hz**.`,
        label: 'b', unit: '', range: [-1, 2], step: 0.0005, start: 1.5,
        value: (b) => 10 * exp(2 * b), target: 40, tol: 0.2,
        readout: (b) => `rate at s = 2: ${fmt(10 * exp(2 * b), 2)} Hz`,
        reveal: (b) => `You chose ${fmt(b, 4)}. Exactly: e^(2b) = 4, b = ln 2 = 0.693.`,
        plot: { x: [-1, 2], y: [0, 120], xLabel: 'b', yLabel: 'rate (Hz)', series: () => [curve((b) => 10 * exp(2 * b), -1, 2)], dots: (b) => [[b, 10 * exp(2 * b)]], guides: [40] },
        why: 'With an exponential link, weights act multiplicatively: each unit of s multiplies the rate by e^b.',
      }),
      match('Match each method to its purpose.', [
        ['PCA', 'Directions of greatest variance'],
        ['Factor analysis', 'Shared variance separate from private noise'],
        ['GPFA', 'Smooth single-trial trajectories'],
        ['GLM', 'Predict spikes from stimulus and history'],
      ], 'Cunningham and Yu (2014); Pillow et al. (2008).'),
      pick('Which are true of Poisson GLMs with an exponential link?', [
        ['The log-likelihood is concave', true],
        ['Coupling filters prove direct synapses', false],
        ['History filters capture refractoriness', true],
        ['Regularisation is chosen by cross-validation', true],
      ], 'Statistical dependence, not anatomy.'),
    ],
  },
  /* ---------------- Unit 19 ---------------- */
  {
    id: 'cns-u19-19-1',
    title: 'An Error Budget for Heun',
    intro: 'Find the step at which a second-order method meets an error target, then rank methods.',
    rounds: [
      dial({
        prompt: r`One Heun (RK2) step on $\dot y=-y$ gives $1-h+h^2/2$ against the exact $e^{-h}$. Set the step h at which the one-step error is **0.001**.`,
        label: 'h', unit: '', range: [0.01, 1], step: 0.001, start: 0.8,
        value: heunErr, target: 0.001, tol: 0.0001,
        readout: (h) => `one-step error = ${fmt(heunErr(h), 6)}`,
        reveal: (h) => `You chose ${fmt(h, 3)}. Solving numerically gives h = 0.184; the error grows about as h³/6.`,
        plot: { x: [0.01, 1], y: [0, 0.03], xLabel: 'h', yLabel: 'error', series: () => [curve(heunErr, 0.01, 1)], dots: (h) => [[h, heunErr(h)]], guides: [0.001] },
        why: 'Heun’s local error is third order and its global error second order, so it allows larger steps than Euler for the same accuracy.',
      }),
      order('Order one step of h = 0.5 on dy/dt = −y by error, smallest first.', ['RK4 (0.6068)', 'Heun (0.625)', 'Backward Euler (0.667)', 'Forward Euler (0.5)'], 'Exact value 0.6065.'),
      match('Match each problem to a suitable method.', [
        ['Stiff cable equations', 'Implicit (backward Euler, Crank–Nicolson)'],
        ['Smooth non-stiff system, high accuracy', 'RK4'],
        ['Linear subthreshold dynamics', 'Exact integration'],
        ['HH gates', 'Exponential Euler'],
      ], 'Match the method to the problem.'),
    ],
  },
  {
    id: 'cns-u19-19-2',
    title: 'Fitting a Network in Memory',
    intro: 'Size a network to fit a memory budget, then match simulators and reproducibility rules.',
    rounds: [
      dial({
        prompt: r`A network has $10^5$ neurons and stores 8 bytes per synapse. Set the number of synapses per neuron K so the weights take **2 GB**.`,
        label: 'K', unit: '', range: [100, 10000], step: 1, start: 8000,
        value: (K) => (1e5 * K * 8) / 1e9, target: 2, tol: 0.01,
        readout: (K) => `weights = ${fmt((1e5 * K * 8) / 1e9, 3)} GB`,
        reveal: (K) => `You chose ${fmt(K, 0)}. Exactly: K = 2 × 10⁹/(8 × 10⁵) = 2500.`,
        plot: { x: [100, 10000], y: [0, 8.5], xLabel: 'synapses per neuron', yLabel: 'GB', series: () => [curve((K) => (1e5 * K * 8) / 1e9, 100, 10000)], dots: (K) => [[K, (1e5 * K * 8) / 1e9]], guides: [2] },
        why: 'Memory grows with neurons × synapses; plan it before choosing a simulator.',
      }),
      match('Match each simulator to its strength.', [
        ['NEURON', 'Detailed multicompartment neurons'],
        ['Brian 2', 'Models written as equations in Python'],
        ['NEST', 'Very large point-neuron networks'],
      ], 'Hines and Carnevale (1997); Stimberg et al. (2019); Gewaltig and Diesmann (2007).'),
      pick('Which follow the ten rules for reproducible research (Sandve et al., 2013)?', [
        ['Record random seeds', true],
        ['Edit intermediate data by hand', false],
        ['Version-control all scripts', true],
        ['Archive exact program versions', true],
      ], 'Script, record and share.'),
    ],
  },
  /* ---------------- Unit 20 ---------------- */
  {
    id: 'cns-u20-20-1',
    title: 'Breaking Even on AIC',
    intro: 'Find the fit a complex model needs to tie on AIC, then judge comparisons.',
    rounds: [
      dial({
        prompt: r`Model A has AIC 244. Model B has 5 parameters. Set B’s log-likelihood so that its AIC $=10-2\log L$ **ties at 244**.`,
        label: 'log L', unit: '', range: [-130, -100], step: 0.01, start: -105,
        value: (l) => 10 - 2 * l, target: 244, tol: 0.1,
        readout: (l) => `AIC(B) = ${fmt(10 - 2 * l, 2)}`,
        reveal: (l) => `You chose ${fmt(l, 2)}. Exactly: log L = −117; B must beat A’s −120 by 3 log units to justify 3 extra parameters.`,
        plot: { x: [-130, -100], y: [200, 270], xLabel: 'log L of B', yLabel: 'AIC of B', series: () => [curve((l) => 10 - 2 * l, -130, -100)], dots: (l) => [[l, 10 - 2 * l]], guides: [244] },
        why: 'AIC charges 1 log-likelihood unit per parameter; BIC charges ln(n)/2, 2.3 units for n = 100.',
      }),
      sort('Which model does each criterion prefer? (n = 100; A: k 2, log L −120; B: k 5, log L −116)', ['Model A', 'Model B'], [
        ['AIC', 1],
        ['BIC', 0],
        ['Likelihood-ratio test at α = 0.05 (p = 0.046)', 1],
        ['Simplicity alone', 0],
      ], 'The criteria can disagree.'),
      pick('Which are good practice?', [
        ['Cross-validate when criteria disagree', true],
        ['Report only the criterion that favours your model', false],
        ['Bootstrap parameter uncertainty', true],
        ['Treat the lowest AIC as the true model', false],
      ], 'Rank candidates; do not certify truth.'),
    ],
  },
  {
    id: 'cns-u20-20-2',
    title: 'Budgeting a Grid Search',
    intro: 'Set simulation speed for a target grid-search time, then order a modelling study.',
    rounds: [
      dial({
        prompt: r`A grid of 20 × 20 × 20 parameter values needs 8000 simulations. Set the seconds per simulation so the grid takes **30 minutes**.`,
        label: 's', unit: ' s', range: [0.01, 1], step: 0.0001, start: 0.8,
        value: (s) => (8000 * s) / 60, target: 30, tol: 0.1,
        readout: (s) => `grid time = ${fmt((8000 * s) / 60, 2)} min`,
        reveal: (s) => `You chose ${fmt(s, 4)} s. Exactly: 1800/8000 = 0.225 s per simulation.`,
        plot: { x: [0.01, 1], y: [0, 140], xLabel: 's per simulation', yLabel: 'minutes', series: () => [curve((s) => (8000 * s) / 60, 0.01, 1)], dots: (s) => [[s, (8000 * s) / 60]], guides: [30] },
        why: 'Recovery studies repeat the fit many times, so compute must be planned from the start.',
      }),
      order('Order the steps of a modelling study (Wilson and Collins, 2019).', [
        'Design the experiment so models make different predictions',
        'Simulate each candidate model',
        'Check parameter and model recovery',
        'Fit and compare models on real data',
        'Validate the winner by simulating it',
      ], 'Check the models before trusting the data fits.'),
      match('Match each check to what it guards against.', [
        ['Parameter recovery', 'Uninterpretable parameters'],
        ['Model recovery', 'Comparisons that cannot tell models apart'],
        ['Posterior predictive check', 'A good likelihood but wrong behaviour'],
        ['Baseline models', 'Overclaiming a sophisticated model'],
      ], 'Ten simple rules.'),
    ],
  },
];
