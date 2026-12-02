import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { log, exp, sqrt, min, sin, PI } = Math;

/** RT/F at 37 °C in mV. */
export const RTF37 = (8.314462618 * 310.15) / 96485.33212 * 1000;
/** GHK potential (mV) with K⁺ 5/140, Na⁺ 145/12 mM and PNa/PK = x. */
export const ghkK = (x: number) => RTF37 * log((5 + 145 * x) / (140 + 12 * x));
/** Length constant (mm) for Rm 20 000 Ω·cm², Ri 100 Ω·cm, diameter d μm. */
export const lambdaMm = (d: number) => sqrt((20000 * d * 1e-4) / 400) * 10;
/** HH m∞(V) in the modern convention. */
export const mInf = (V: number) => {
  const a = Math.abs(V + 40) < 1e-9 ? 1 : (0.1 * (V + 40)) / (1 - exp(-(V + 40) / 10));
  const b = 4 * exp(-(V + 65) / 18);
  return a / (a + b);
};
/** LIF firing rate (Hz): EL = reset = −70, θ = −50 mV, τ = 10 ms, R = 10 MΩ, I in nA. */
export const lifRate = (I: number, tref = 0) => (10 * I > 20 ? 1000 / (tref + 10 * log((10 * I) / (10 * I - 20))) : 0);
/** Peak time (ms) of a difference of exponentials with decay 5 ms. */
export const tPeak = (tr: number, td = 5) => ((tr * td) / (td - tr)) * log(td / tr);
/** Steady-state resources of a depleting synapse (U 0.5, τrec 800 ms) at f Hz. */
export const xss = (f: number, U = 0.5, tau = 800) => {
  const e = exp(-1000 / f / tau);
  return (1 - e) / (1 - (1 - U) * e);
};
/** Tsodyks–Markram responses (u jumps before release). */
export function tmTrain(U: number, tF: number, tD: number, isi: number, n: number): number[] {
  let u = 0;
  let x = 1;
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    if (k > 0) {
      u *= exp(-isi / tF);
      x = 1 - (1 - x) * exp(-isi / tD);
    }
    u += U * (1 - u);
    const rel = u * x;
    out.push(rel);
    x -= rel;
  }
  return out;
}
/** Binary entropy in bits. */
export const H2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

/** Computational Neuroscience benches, units 1–10. */
export const CNS_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cns-u1-1-1',
    title: 'Building a Logic Neuron',
    intro: 'Tune a McCulloch–Pitts unit into a robust AND gate, then place descriptions at Marr’s levels.',
    rounds: [
      dial({
        prompt: r`A unit with weights 1 and 1 computes AND when $1<\theta\le2$. Its **noise margin** is the distance from θ to the nearest sum it must separate: $\min(\theta-1,\ 2-\theta)$. Set the threshold that gives the **largest margin**.`,
        label: 'θ', unit: '', range: [0, 3], step: 0.01, start: 0.5,
        value: (t) => min(t - 1, 2 - t), target: 0.5, tol: 0.02,
        readout: (t) => `margin = ${fmt(min(t - 1, 2 - t), 2)}`,
        reveal: (t) => `You chose θ = ${fmt(t, 2)}. The best is θ = 1.5, halfway between the sums 1 and 2, with margin 0.5.`,
        plot: { x: [0, 3], y: [-2, 1], xLabel: 'threshold θ', yLabel: 'margin', series: () => [curve((t) => min(t - 1, 2 - t), 0, 3)], dots: (t) => [[t, min(t - 1, 2 - t)]], guides: [0.5] },
        why: 'The middle of the allowed range tolerates the most noise in either direction; this is the idea behind maximum-margin classifiers.',
      }),
      sort('At which of Marr’s levels is each description?', ['Computational', 'Algorithmic', 'Implementational'], [
        ['Estimate depth from the two eyes’ images', 0],
        ['Match features between the left and right images', 1],
        ['Binocular neurons in V1 tuned to disparity', 2],
        ['Find the shortest route home', 0],
        ['Delay lines feeding coincidence detectors', 1],
        ['NMDA receptors in hippocampal synapses', 2],
      ], 'Goal, procedure, hardware.'),
      pick('Which Boolean functions of two inputs can one threshold unit compute?', [
        ['AND', true],
        ['OR', true],
        ['XOR', false],
        ['NOT A (ignoring B)', true],
        ['XNOR', false],
      ], 'Only XOR and XNOR are not linearly separable.'),
    ],
  },
  {
    id: 'cns-u1-1-2',
    title: 'Choosing a Step Size',
    intro: 'Find the Euler step that meets an accuracy target, then order the modelling cycle.',
    rounds: [
      dial({
        prompt: r`For $\tau\dot V=-V$ with τ = 10 ms, one Euler step of size Δt undershoots the exact factor $e^{-\Delta t/\tau}$ by $e^{-\Delta t/\tau}-(1-\Delta t/\tau)$. Set the **largest step** whose one-step error is **0.005**.`,
        label: 'Δt', unit: ' ms', range: [0.1, 5], step: 0.001, start: 3,
        value: (h) => exp(-h / 10) - (1 - h / 10), target: 0.005, tol: 0.0003,
        readout: (h) => `one-step error = ${fmt(exp(-h / 10) - (1 - h / 10), 5)}`,
        reveal: (h) => `You chose ${fmt(h, 3)} ms. Solving numerically gives Δt = 1.017 ms; the error grows about as Δt²/(2τ²).`,
        plot: { x: [0.1, 5], y: [0, 0.015], xLabel: 'step Δt (ms)', yLabel: 'one-step error', series: () => [curve((h) => exp(-h / 10) - (1 - h / 10), 0.1, 5)], dots: (h) => [[h, exp(-h / 10) - (1 - h / 10)]], guides: [0.005] },
        why: 'Accuracy targets set the step. Halving it quarters each step’s error but doubles the number of steps.',
      }),
      order('Put the modelling cycle in order.', [
        'Frame a precise question',
        'List the ingredients and assumptions',
        'Write the model as equations',
        'Implement and check the code on a known case',
        'Test against data and report what failed',
      ], 'This mirrors Neuromatch’s modelling-practice steps.'),
      match('Match each kind of model to the question it answers.', [
        ['Descriptive', 'What does the data look like?'],
        ['Mechanistic', 'How do the parts produce it?'],
        ['Normative', 'Why would this be a good solution?'],
      ], 'What, how and why models.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cns-u2-2-1',
    title: 'Charging the Membrane',
    intro: 'Watch an RC membrane charge, then link properties to their effects.',
    rounds: [
      dial({
        prompt: r`A 0.1 nA step into a neuron with R = 100 MΩ and τ = 10 ms drives it towards 10 mV. Set the time at which it has reached **8 mV**.`,
        label: 't', unit: ' ms', range: [0, 50], step: 0.01, start: 40,
        value: (t) => 10 * (1 - exp(-t / 10)), target: 8, tol: 0.05,
        readout: (t) => `ΔV = ${fmt(10 * (1 - exp(-t / 10)), 3)} mV`,
        reveal: (t) => `You chose ${fmt(t, 2)} ms. Exactly: 1 − e^(−t/10) = 0.8, so t = 10 ln 5 = 16.09 ms.`,
        plot: { x: [0, 50], y: [0, 11], xLabel: 'time (ms)', yLabel: 'ΔV (mV)', series: () => [curve((t) => 10 * (1 - exp(-t / 10)), 0, 50)], dots: (t) => [[t, 10 * (1 - exp(-t / 10))]], guides: [8] },
        why: 'Charging is exponential with τ = RC: 63% after one τ, 80% after 1.61τ, 90% after 2.30τ.',
      }),
      match('Match each change to its effect on the response to a small current step.', [
        ['Halve the membrane resistance', 'Half the size, twice as fast'],
        ['Double the cell’s area at the same rm', 'Half the size, same speed'],
        ['Double the injected current', 'Twice the size, same speed'],
      ], 'ΔV = RI and τ = rm·cm.'),
      pick('Which statements about the passive membrane are true?', [
        ['τm does not depend on cell size', true],
        ['Specific capacitance is about 1 μF/cm²', true],
        ['One spike greatly changes ion concentrations', false],
        ['The membrane filters out fast inputs', true],
      ], 'The membrane is a low-pass filter; one spike moves very few ions.'),
    ],
  },
  {
    id: 'cns-u2-2-2',
    title: 'Reaching Further',
    intro: 'Choose a dendrite’s diameter for a target length constant, then order attenuation.',
    rounds: [
      dial({
        prompt: r`With $R_m=20\,000$ Ω·cm² and $R_i=100$ Ω·cm, $\lambda=\sqrt{R_md/4R_i}$. Set the diameter that gives **λ = 1.5 mm**.`,
        label: 'd', unit: ' μm', range: [0.5, 10], step: 0.01, start: 9,
        value: (d) => lambdaMm(d), target: 1.5, tol: 0.01,
        readout: (d) => `λ = ${fmt(lambdaMm(d), 3)} mm`,
        reveal: (d) => `You chose ${fmt(d, 2)} μm. Since λ = √(d/2) mm here, d = 2 × 1.5² = 4.5 μm.`,
        plot: { x: [0.5, 10], y: [0, 2.5], xLabel: 'diameter (μm)', yLabel: 'λ (mm)', series: () => [curve(lambdaMm, 0.5, 10)], dots: (d) => [[d, lambdaMm(d)]], guides: [1.5] },
        why: 'λ grows only as √d: more than double the diameter for 1.5 times the reach.',
      }),
      order('Order these steady voltages at the soma from largest to smallest (same input, λ = 1 mm).', [
        'Input 0.2 mm away',
        'Input 0.5 mm away',
        'Input 1 mm away',
        'Input 2 mm away',
      ], 'e^(−x/λ) falls with distance.'),
      pick('Which are true of cable theory?', [
        ['A sealed end loses less voltage than an infinite cable at the same distance', true],
        ['Doubling diameter doubles λ', false],
        ['Brief EPSPs attenuate more than steady voltages', true],
        ['Rall’s 3/2 rule makes a tree equivalent to one cylinder', true],
      ], 'λ ∝ √d; capacitance filters transients.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cns-u3-3-1',
    title: 'Setting the Resting Potential',
    intro: 'Tune the sodium permeability to reach a target resting potential, then sort ion flows.',
    rounds: [
      dial({
        prompt: r`With K⁺ 5/140 mM and Na⁺ 145/12 mM at 37 °C (no chloride term), set $P_{Na}/P_K$ so the GHK potential is **−70 mV**.`,
        label: 'PNa/PK', unit: '', range: [0, 0.2], step: 0.0001, start: 0.15,
        value: ghkK, target: -70, tol: 0.2,
        readout: (x) => `V = ${fmt(ghkK(x), 2)} mV`,
        reveal: (x) => `You chose ${fmt(x, 4)}. Solving the GHK equation gives 0.0361.`,
        plot: { x: [0, 0.2], y: [-90, -30], xLabel: 'PNa/PK', yLabel: 'V (mV)', series: () => [curve(ghkK, 0, 0.2)], dots: (x) => [[x, ghkK(x)]], guides: [-70] },
        why: 'A few per cent of sodium permeability pulls the potential 20 mV above EK.',
      }),
      sort('At −65 mV, does each ion flow into or out of the cell through open channels? (EK −89, ENa +67, ECa +132 mV)', ['Into the cell', 'Out of the cell'], [
        ['Na⁺', 0],
        ['K⁺', 1],
        ['Ca²⁺', 0],
        ['K⁺ during the falling phase of a spike', 1],
      ], 'Cations move in when V is below their reversal potential.'),
      match('Match each equation to its use.', [
        ['Nernst', 'Equilibrium potential of one ion'],
        ['GHK voltage', 'Resting potential with several permeant ions'],
        ['Ohmic current g(V − E)', 'Currents in conductance-based models'],
      ], 'Each has its domain.'),
    ],
  },
  {
    id: 'cns-u3-3-2',
    title: 'Opening the Gates',
    intro: 'Find where a channel is mostly open, then link gating to its signatures.',
    rounds: [
      dial({
        prompt: r`A channel has $p_\text{open}=1/(1+e^{(-40-V)/6})$. Set the voltage at which **90%** of channels are open.`,
        label: 'V', unit: ' mV', range: [-80, 0], step: 0.05, start: -60,
        value: (V) => 1 / (1 + exp((-40 - V) / 6)), target: 0.9, tol: 0.005,
        readout: (V) => `p_open = ${fmt(1 / (1 + exp((-40 - V) / 6)), 4)}`,
        reveal: (V) => `You chose ${fmt(V, 2)} mV. Exactly: V = −40 + 6 ln 9 = −26.8 mV.`,
        plot: { x: [-80, 0], y: [0, 1], xLabel: 'V (mV)', yLabel: 'p_open', series: () => [curve((V) => 1 / (1 + exp((-40 - V) / 6)), -80, 0)], dots: (V) => [[V, 1 / (1 + exp((-40 - V) / 6))]], guides: [0.9] },
        why: 'From 50% to 90% open takes k ln 9 ≈ 13 mV; a steeper curve (smaller k) means a larger gating charge.',
      }),
      match('Match each observation to what it reveals.', [
        ['Square current steps of equal size', 'Single channels opening and closing'],
        ['A steep Boltzmann curve', 'A large gating charge'],
        ['Current reverses at −89 mV', 'A K⁺-selective channel'],
        ['A V½ shift of −10 mV', 'Channels open at lower voltages'],
      ], 'Gating leaves fingerprints.'),
      pick('Which statements are true?', [
        ['x∞ = α/(α + β)', true],
        ['τ = 1/(α + β)', true],
        ['A channel with p = 0.3 is 30% open at every moment', false],
        ['Conductance-based models sum g(V − E) over channel types', true],
      ], 'Each channel is either open or closed.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cns-u4-4-1',
    title: 'The Sodium Gate',
    intro: 'Find the half-activation of HH sodium channels, then order the spike.',
    rounds: [
      dial({
        prompt: r`Using the HH rate functions $\alpha_m,\beta_m$, set the voltage at which **m∞ = 0.5**.`,
        label: 'V', unit: ' mV', range: [-80, 0], step: 0.05, start: -70,
        value: mInf, target: 0.5, tol: 0.01,
        readout: (V) => `m∞ = ${fmt(mInf(V), 4)}`,
        reveal: (V) => `You chose ${fmt(V, 2)} mV. Solving αm = βm numerically gives −40.0 mV.`,
        plot: { x: [-80, 0], y: [0, 1], xLabel: 'V (mV)', yLabel: 'm∞', series: () => [curve(mInf, -80, 0)], dots: (V) => [[V, mInf(V)]], guides: [0.5] },
        why: 'At rest m∞ is only 0.05; a 25 mV depolarisation opens half the activation gates, and m³ makes the conductance rise even more steeply.',
      }),
      order('Order the events of the HH action potential.', [
        'Depolarisation opens fast m gates',
        'Na⁺ rushes in; V heads towards ENa',
        'Slower h gates close; n gates open',
        'K⁺ flows out; V repolarises past rest',
        'h recovers and n closes; the cell can fire again',
      ], 'Fast positive feedback, then slower negative feedback.'),
      match('Match each gate to its role.', [
        ['m', 'Fast Na⁺ activation'],
        ['h', 'Slower Na⁺ inactivation'],
        ['n', 'Slower K⁺ activation'],
      ], 'Three gates, three time scales.'),
    ],
  },
  {
    id: 'cns-u4-4-2',
    title: 'When Euler Breaks',
    intro: 'Find the step at which forward Euler becomes unstable, then sort the HH model’s strengths and limits.',
    rounds: [
      dial({
        prompt: r`A gate with τ = 0.5 ms is stepped with forward Euler; each step multiplies the deviation from steady state by $1-\Delta t/\tau$. Set the step at which this factor reaches **−1** (the edge of stability).`,
        label: 'Δt', unit: ' ms', range: [0.01, 1.5], step: 0.001, start: 0.2,
        value: (h) => 1 - h / 0.5, target: -1, tol: 0.02,
        readout: (h) => `factor = ${fmt(1 - h / 0.5, 3)}`,
        reveal: (h) => `You chose ${fmt(h, 3)} ms. The edge is Δt = 2τ = 1.0 ms; beyond it errors grow every step.`,
        plot: { x: [0.01, 1.5], y: [-2, 1], xLabel: 'Δt (ms)', yLabel: 'factor per step', series: () => [curve((h) => 1 - h / 0.5, 0.01, 1.5)], dots: (h) => [[h, 1 - h / 0.5]], guides: [-1, 1] },
        why: 'Between τ and 2τ Euler oscillates; above 2τ it explodes. Exponential Euler avoids this for gates.',
      }),
      sort('Does the classic HH model capture each feature?', ['Captured', 'Not captured'], [
        ['Spike shape and threshold', 0],
        ['Refractory period', 0],
        ['Spike-frequency adaptation', 1],
        ['Channel noise', 1],
        ['Conduction velocity (with the cable equation)', 0],
        ['Calcium-dependent bursting', 1],
      ], 'HH was fitted to the squid axon, which lacks many channel types.'),
      pick('Which are good simulation practices?', [
        ['Check that halving Δt does not change the result', true],
        ['Use exponential Euler for the gates', true],
        ['Trust a smooth-looking trace', false],
        ['Scale rates by Q₁₀ for temperature', true],
      ], 'Smooth is not the same as correct.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cns-u5-5-1',
    title: 'Tuning a Firing Rate',
    intro: 'Drive an LIF neuron at a target rate, then match parameters to effects.',
    rounds: [
      dial({
        prompt: r`LIF: $E_L=V_r=-70$ mV, θ = −50 mV, τ = 10 ms, R = 10 MΩ, no refractory period. Set the current that makes it fire at **50 Hz**.`,
        label: 'I', unit: ' nA', range: [1.5, 5], step: 0.0005, start: 4,
        value: (I) => lifRate(I), target: 50, tol: 0.5,
        readout: (I) => `rate = ${fmt(lifRate(I), 2)} Hz`,
        reveal: (I) => `You chose ${fmt(I, 4)} nA. Exactly: RI = 20e²/(e² − 1) = 23.13 mV, so I = 2.313 nA.`,
        plot: { x: [1.5, 5], y: [0, 200], xLabel: 'I (nA)', yLabel: 'rate (Hz)', series: () => [curve((I) => lifRate(I), 1.5, 5)], dots: (I) => [[I, lifRate(I)]], guides: [50] },
        why: 'Just above the 2 nA rheobase the f–I curve rises steeply from zero: type I behaviour.',
      }),
      match('Match each change to its effect on the LIF f–I curve.', [
        ['Raise the threshold θ', 'Rheobase increases'],
        ['Add a refractory period', 'Rate saturates at high current'],
        ['Increase R', 'Rheobase decreases'],
      ], 'Rheobase = (θ − EL)/R.'),
      pick('Which features does plain LIF lack?', [
        ['Spike-frequency adaptation', true],
        ['A threshold', false],
        ['Spike shape', true],
        ['Dendrites', true],
        ['Temporal integration', false],
      ], 'Neuronal Dynamics §1.4 lists LIF’s limitations.'),
    ],
  },
  {
    id: 'cns-u5-5-2',
    title: 'Where Firing Begins',
    intro: 'Merge the Izhikevich neuron’s fixed points, then choose a model for each job.',
    rounds: [
      dial({
        prompt: r`For the Izhikevich RS neuron the fixed points solve $0.04v^2+4.8v+140+I=0$. Their separation is $\sqrt{4.8^2-0.16(140+I)}/0.04$ mV. Set the current at which they **merge** (separation 0).`,
        label: 'I', unit: '', range: [0, 8], step: 0.01, start: 1,
        value: (I) => 4.8 ** 2 - 0.16 * (140 + I), target: 0, tol: 0.02,
        readout: (I) => {
          const d = 4.8 ** 2 - 0.16 * (140 + I);
          return d >= 0 ? `separation = ${fmt(sqrt(d) / 0.04, 2)} mV` : 'no fixed point: the neuron fires';
        },
        reveal: (I) => `You chose ${fmt(I, 2)}. The discriminant vanishes at I = 4, where rest and saddle meet at −60 mV.`,
        why: 'This saddle-node bifurcation is what makes the model type I: firing starts at zero frequency.',
      }),
      match('Match each model to the job it suits.', [
        ['LIF', 'Million-neuron network on a laptop'],
        ['AdEx', 'Fitting adaptation and bursting cheaply'],
        ['Multicompartment HH', 'Effect of a channel mutation in dendrites'],
        ['Izhikevich', 'Many firing patterns with four parameters'],
      ], 'Detail costs computation.'),
      pick('Which are true?', [
        ['EIF has a smooth spike onset', true],
        ['The Izhikevich 30 mV peak is a measured spike height', false],
        ['AdEx parameter b gives spike-triggered adaptation', true],
        ['Reduced models can predict real spike times well', true],
      ], 'Effective parameters need not be measurements.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cns-u6-6-1',
    title: 'Shaping a Synaptic Conductance',
    intro: 'Set the rise time of a synaptic conductance to hit a target peak time, then sort synapse facts.',
    rounds: [
      dial({
        prompt: r`A difference-of-exponentials conductance has decay τd = 5 ms. Set the rise time τr so that it **peaks at 1.5 ms**.`,
        label: 'τr', unit: ' ms', range: [0.05, 3], step: 0.001, start: 2.5,
        value: (t) => tPeak(t), target: 1.5, tol: 0.01,
        readout: (t) => `peak at ${fmt(tPeak(t), 3)} ms`,
        reveal: (t) => `You chose ${fmt(t, 3)} ms. Solving t* = τrτd ln(τd/τr)/(τd − τr) = 1.5 gives τr = 0.634 ms.`,
        plot: { x: [0.05, 3], y: [0, 4], xLabel: 'τr (ms)', yLabel: 'peak time (ms)', series: () => [curve((t) => tPeak(t), 0.05, 3)], dots: (t) => [[t, tPeak(t)]], guides: [1.5] },
        why: 'Peak time depends on both time constants; slower rise delays the peak.',
      }),
      sort('Is each synapse excitatory or inhibitory at rest (−70 mV, threshold −50 mV)?', ['Excitatory', 'Inhibitory'], [
        ['Reversal 0 mV (AMPA)', 0],
        ['Reversal −80 mV', 1],
        ['Reversal −70 mV (shunting)', 1],
        ['Reversal 0 mV (NMDA, unblocked)', 0],
      ], 'Reversal relative to threshold decides.'),
      pick('For a binomial synapse (n sites, probability p, quantal size q), which are true?', [
        ['The mean response is npq', true],
        ['Variability falls as p rises', true],
        ['q is set mainly by postsynaptic receptors', true],
        ['The CV is independent of n', false],
      ], 'CV = √((1 − p)/(np)).'),
    ],
  },
  {
    id: 'cns-u6-6-2',
    title: 'Dividing by Inhibition',
    intro: 'Use shunting inhibition to halve an EPSP, then order NMDA unblock.',
    rounds: [
      dial({
        prompt: r`gL = 10 nS and gE = 2 nS give an 11.7 mV depolarisation. Add shunting inhibition gI (reversal at rest) so the depolarisation becomes **5.83 mV**.`,
        label: 'gI', unit: ' nS', range: [0, 40], step: 0.05, start: 2,
        value: (g) => 140 / (12 + g), target: 140 / 24, tol: 0.03,
        readout: (g) => `depolarisation = ${fmt(140 / (12 + g), 3)} mV`,
        reveal: (g) => `You chose ${fmt(g, 2)} nS. Exactly: 140/(12 + gI) = 70/12 gives gI = 12 nS.`,
        plot: { x: [0, 40], y: [0, 12], xLabel: 'gI (nS)', yLabel: 'depolarisation (mV)', series: () => [curve((g) => 140 / (12 + g), 0, 40)], dots: (g) => [[g, 140 / (12 + g)]], guides: [140 / 24] },
        why: 'Shunting inhibition divides: doubling the total conductance halves the response, with no hyperpolarisation of its own.',
      }),
      order('Order these voltages by NMDA unblock with 1 mM Mg²⁺, least to most.', ['−80 mV', '−60 mV', '−40 mV', '−20 mV', '0 mV'], 'Depolarisation expels Mg²⁺ from the pore.'),
      match('Match each receptor feature to its consequence.', [
        ['Mg²⁺ block', 'Coincidence detection'],
        ['Slow channel closing', 'Long synaptic current decay'],
        ['Desensitisation', 'Smaller responses to prolonged transmitter'],
      ], 'Kinetics shape signals.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'cns-u7-7-1',
    title: 'Waiting for Recovery',
    intro: 'Find how long a depressed synapse needs to recover, then classify synapses.',
    rounds: [
      dial({
        prompt: r`A depleting synapse (U = 0.5, τrec = 800 ms) has PPR $=1-0.5e^{-\Delta t/800}$. Set the interval at which PPR reaches **0.8**.`,
        label: 'Δt', unit: ' ms', range: [10, 2000], step: 1, start: 100,
        value: (t) => 1 - 0.5 * exp(-t / 800), target: 0.8, tol: 0.005,
        readout: (t) => `PPR = ${fmt(1 - 0.5 * exp(-t / 800), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 0)} ms. Exactly: e^(−Δt/800) = 0.4, so Δt = 800 ln 2.5 = 733 ms.`,
        plot: { x: [10, 2000], y: [0.4, 1], xLabel: 'interval (ms)', yLabel: 'PPR', series: () => [curve((t) => 1 - 0.5 * exp(-t / 800), 10, 2000)], dots: (t) => [[t, 1 - 0.5 * exp(-t / 800)]], guides: [0.8] },
        why: 'Recovery from depression takes hundreds of milliseconds, far longer than facilitation lasts.',
      }),
      sort('Facilitation or depression?', ['Facilitation', 'Depression'], [
        ['PPR = 1.6', 0],
        ['High release probability synapse', 1],
        ['Residual Ca²⁺ boosts the next release', 0],
        ['Readily releasable pool used up', 1],
        ['Low release probability synapse', 0],
      ], 'High p depresses; low p facilitates.'),
      pick('Which suggest a presynaptic change?', [
        ['PPR changes', true],
        ['Quantal size changes, PPR unchanged', false],
        ['Failure rate changes', true],
        ['Receptor number changes', false],
      ], 'PPR and failures track release probability.'),
    ],
  },
  {
    id: 'cns-u7-7-2',
    title: 'Running Down the Pool',
    intro: 'Find the rate at which a depressing synapse is half depleted, then order steady states.',
    rounds: [
      dial({
        prompt: r`For U = 0.5 and τrec = 800 ms, set the regular firing rate at which the steady-state resource is **x_ss = 0.5**.`,
        label: 'f', unit: ' Hz', range: [0.5, 30], step: 0.01, start: 20,
        value: (f) => xss(f), target: 0.5, tol: 0.005,
        readout: (f) => `x_ss = ${fmt(xss(f), 4)}`,
        reveal: (f) => `You chose ${fmt(f, 2)} Hz. Solving numerically gives 3.08 Hz.`,
        plot: { x: [0.5, 30], y: [0, 1], xLabel: 'rate (Hz)', yLabel: 'x_ss', series: () => [curve((f) => xss(f), 0.5, 30)], dots: (f) => [[f, xss(f)]], guides: [0.5] },
        why: 'Depressing synapses are half empty above a few hertz, so they mostly signal onsets and changes.',
      }),
      order('Order the release per second (U·x_ss·f) of this synapse, least to most.', ['1 Hz', '5 Hz', '20 Hz', '100 Hz'], 'It rises but saturates at 1/τrec = 1.25 per second.'),
      pick('Which are predictions of the depletion model?', [
        ['Recovery after a train is exponential with τrec', true],
        ['Lowering p reduces depression', true],
        ['Steady response per spike grows with rate', false],
        ['Total release saturates at high rates', true],
      ], 'Response per spike falls roughly as 1/f.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'cns-u8-8-1',
    title: 'Tuning Facilitation',
    intro: 'Set the TM baseline release to get a target paired-pulse ratio, then match parameters.',
    rounds: [
      dial({
        prompt: r`A TM synapse has τF = 500 ms and τD = 100 ms; spikes are 50 ms apart. Set **U** so that the paired-pulse ratio is **1.5**.`,
        label: 'U', unit: '', range: [0.01, 0.9], step: 0.0005, start: 0.7,
        value: (U) => { const t = tmTrain(U, 500, 100, 50, 2); return t[1] / t[0]; },
        target: 1.5, tol: 0.01,
        readout: (U) => { const t = tmTrain(U, 500, 100, 50, 2); return `PPR = ${fmt(t[1] / t[0], 3)}`; },
        reveal: (U) => `You chose ${fmt(U, 4)}. Iterating the TM equations gives U = 0.208.`,
        plot: { x: [0.01, 0.9], y: [0, 2], xLabel: 'U', yLabel: 'PPR', series: () => [curve((U) => { const t = tmTrain(U, 500, 100, 50, 2); return t[1] / t[0]; }, 0.01, 0.9)], dots: (U) => { const t = tmTrain(U, 500, 100, 50, 2); return [[U, t[1] / t[0]]]; }, guides: [1.5] },
        why: 'Low U leaves room for u to grow, so facilitation wins; high U uses up x and depression wins.',
      }),
      match('Match each TM symbol to its meaning.', [
        ['U', 'Baseline release probability'],
        ['u', 'Current utilisation (facilitates)'],
        ['x', 'Available resources (depresses)'],
        ['τD', 'Recovery time of resources'],
      ], 'Two variables, three time parameters.'),
      sort('Facilitating or depressing regime?', ['Facilitating', 'Depressing'], [
        ['U = 0.05, τF = 1000 ms', 0],
        ['U = 0.6, τD = 800 ms', 1],
        ['Responses grow over a burst', 0],
        ['First response is the largest', 1],
      ], 'Low U and long τF facilitate.'),
    ],
  },
  {
    id: 'cns-u8-8-2',
    title: 'Fitting U',
    intro: 'Fit release probability from a paired-pulse ratio, then plan a fitting protocol.',
    rounds: [
      dial({
        prompt: r`A purely depressing synapse with τD = 800 ms has PPR **0.60** at 50 ms, and PPR $=1-Ue^{-50/800}$. Set U.`,
        label: 'U', unit: '', range: [0.05, 0.95], step: 0.001, start: 0.8,
        value: (U) => 1 - U * exp(-50 / 800), target: 0.6, tol: 0.005,
        readout: (U) => `model PPR = ${fmt(1 - U * exp(-50 / 800), 4)}`,
        reveal: (U) => `You chose ${fmt(U, 3)}. Exactly: U = 0.4/e^(−0.0625) = 0.426.`,
        plot: { x: [0.05, 0.95], y: [0, 1], xLabel: 'U', yLabel: 'PPR at 50 ms', series: () => [curve((U) => 1 - U * exp(-50 / 800), 0.05, 0.95)], dots: (U) => [[U, 1 - U * exp(-50 / 800)]], guides: [0.6] },
        why: 'With τD fixed by a recovery test, one PPR pins down U. Without it, U and τD trade off.',
      }),
      order('Order the steps of a sound fitting protocol.', [
        'Record trains at several frequencies',
        'Add a recovery test at several delays',
        'Fit by weighted least squares',
        'Check identifiability (profiles or bootstrap)',
        'Validate on an irregular Poisson train',
      ], 'Constrain, fit, check, validate.'),
      match('Match each synapse type to its filter.', [
        ['Depressing', 'Transmits onsets and changes'],
        ['Facilitating', 'Detects high-frequency bursts'],
        ['Both, balanced', 'Prefers an intermediate rate'],
      ], 'Dynamic synapses are filters.'),
    ],
  },
  /* ---------------- Unit 9 ---------------- */
  {
    id: 'cns-u9-9-1',
    title: 'Finding the Principal Component',
    intro: 'Turn a weight vector to capture the most input variance, as Oja’s rule does, then sort plasticity rules.',
    rounds: [
      dial({
        prompt: r`Inputs have covariance $C=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. A unit-length weight at angle θ captures variance $\mathbf w^\top C\mathbf w=2+\sin2\theta$. Set θ to **maximise** it (as Oja’s rule would).`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.1, start: 10,
        value: (t) => 2 + sin((2 * t * PI) / 180), target: 3, tol: 0.01,
        readout: (t) => `captured variance = ${fmt(2 + sin((2 * t * PI) / 180), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. The maximum, λmax = 3, is at 45°: w = (0.707, 0.707).`,
        plot: { x: [0, 90], y: [1.8, 3.2], xLabel: 'angle θ (°)', yLabel: 'variance', series: () => [curve((t) => 2 + sin((2 * t * PI) / 180), 0, 90)], dots: (t) => [[t, 2 + sin((2 * t * PI) / 180)]], guides: [3] },
        why: 'Oja’s rule converges to the unit eigenvector with the largest eigenvalue: the first principal component.',
      }),
      match('Match each rule to its feature.', [
        ['Plain Hebb', 'Unbounded growth'],
        ['Oja', 'Normalised; finds the first principal component'],
        ['BCM', 'Sliding threshold between LTD and LTP'],
        ['Covariance rule', 'Allows depression for anticorrelated activity'],
      ], 'Stabilising Hebbian learning.'),
      pick('Which are true of LTP?', [
        ['Induction often needs NMDA receptors', true],
        ['Expression can add AMPA receptors', true],
        ['It needs no postsynaptic depolarisation', false],
        ['Late LTP needs protein synthesis', true],
      ], 'Induction vs expression.'),
    ],
  },
  {
    id: 'cns-u9-9-2',
    title: 'The STDP Window',
    intro: 'Find the timing that gives half the maximum potentiation, then sort pairings.',
    rounds: [
      dial({
        prompt: r`Potentiation follows $\Delta w=0.01e^{-\Delta t/20}$ for pre-before-post. Set Δt so that **Δw = 0.005**.`,
        label: 'Δt', unit: ' ms', range: [0, 60], step: 0.01, start: 40,
        value: (t) => 0.01 * exp(-t / 20), target: 0.005, tol: 0.0001,
        readout: (t) => `Δw = ${fmt(0.01 * exp(-t / 20), 5)}`,
        reveal: (t) => `You chose ${fmt(t, 2)} ms. Exactly: Δt = 20 ln 2 = 13.9 ms.`,
        plot: { x: [0, 60], y: [0, 0.011], xLabel: 'Δt (ms)', yLabel: 'Δw', series: () => [curve((t) => 0.01 * exp(-t / 20), 0, 60)], dots: (t) => [[t, 0.01 * exp(-t / 20)]], guides: [0.005] },
        why: 'The window halves every τ ln 2: timing beyond about 50 ms barely matters.',
      }),
      sort('Classic STDP: does each pairing potentiate or depress?', ['Potentiate', 'Depress'], [
        ['Pre 10 ms before post', 0],
        ['Post 10 ms before pre', 1],
        ['Pre 2 ms before post', 0],
        ['Post 25 ms before pre', 1],
      ], 'Pre-before-post is causal.'),
      pick('Which are true of homeostatic synaptic scaling?', [
        ['It is multiplicative', true],
        ['It acts over hours to days', true],
        ['It erases relative weights', false],
        ['Silencing activity scales synapses up', true],
      ], 'Turrigiano et al. (1998).'),
    ],
  },
  /* ---------------- Unit 10 ---------------- */
  {
    id: 'cns-u10-10-1',
    title: 'Half Way Down the Tuning Curve',
    intro: 'Find where a tuning curve falls to half its peak, then match coding concepts.',
    rounds: [
      dial({
        prompt: r`A cell has Gaussian tuning $50e^{-s^2/(2\cdot20^2)}$ Hz. Set the orientation offset where it fires at **25 Hz** (half maximum).`,
        label: 's', unit: '°', range: [0, 90], step: 0.05, start: 60,
        value: (s) => 50 * exp(-(s * s) / 800), target: 25, tol: 0.2,
        readout: (s) => `rate = ${fmt(50 * exp(-(s * s) / 800), 2)} Hz`,
        reveal: (s) => `You chose ${fmt(s, 2)}°. Exactly: s = √(800 ln 2) = 23.5°; the full width at half maximum is 47°.`,
        plot: { x: [0, 90], y: [0, 55], xLabel: 'offset (°)', yLabel: 'rate (Hz)', series: () => [curve((s) => 50 * exp(-(s * s) / 800), 0, 90)], dots: (s) => [[s, 50 * exp(-(s * s) / 800)]], guides: [25] },
        why: 'Near the half-maximum the curve is steep, which is where the neuron best discriminates small changes.',
      }),
      match('Match each measure to how it is built.', [
        ['Spike count', 'Spikes in one window of one trial'],
        ['PSTH', 'Average over trials, as a function of time'],
        ['Population activity', 'Average over neurons at one moment'],
        ['STA', 'Average stimulus before each spike'],
      ], 'Three rates and a filter.'),
      pick('When does the STA recover an LNP neuron’s filter?', [
        ['With Gaussian white-noise stimuli', true],
        ['When the nonlinearity is symmetric (e.g. a square)', false],
        ['With enough spikes', true],
        ['With strongly correlated natural images, without correction', false],
      ], 'White noise and an asymmetric nonlinearity.'),
    ],
  },
  {
    id: 'cns-u10-10-2',
    title: 'Measuring Surprise',
    intro: 'Set a spike probability with a target entropy, then order information quantities.',
    rounds: [
      dial({
        prompt: r`In each bin a neuron fires with probability p (below 0.5). Set p so the entropy per bin is **0.8 bits**.`,
        label: 'p', unit: '', range: [0.01, 0.5], step: 0.0005, start: 0.05,
        value: H2, target: 0.8, tol: 0.005,
        readout: (p) => `H = ${fmt(H2(p), 4)} bits`,
        reveal: (p) => `You chose ${fmt(p, 4)}. Solving H(p) = 0.8 gives p = 0.243.`,
        plot: { x: [0.01, 0.5], y: [0, 1], xLabel: 'p', yLabel: 'entropy (bits)', series: () => [curve(H2, 0.01, 0.5)], dots: (p) => [[p, H2(p)]], guides: [0.8] },
        why: 'Entropy is highest at p = 0.5. Sparse firing carries less entropy per bin but can carry more per spike.',
      }),
      order('Order from least to most bits.', [
        'A binary response flipped 10% of the time (two stimuli)',
        'Two perfectly discriminated stimuli',
        'Four equally likely stimuli',
        'Eight equally likely stimuli',
      ], '0.53, 1, 2 and 3 bits.'),
      pick('Which are good practice when estimating information from spikes?', [
        ['Correct for sampling bias', true],
        ['Use shuffled labels as a control', true],
        ['Treat total entropy as information', false],
        ['Report the bin size used', true],
      ], 'Information = total minus noise entropy, and finite data inflate it.'),
    ],
  },
];
