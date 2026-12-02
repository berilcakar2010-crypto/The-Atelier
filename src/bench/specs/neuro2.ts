import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { exp, log, atan2, tanh, PI } = Math;

/** Standard normal CDF (Abramowitz–Stegun 7.1.26 erf, error below 2 × 10⁻⁷). */
export function normCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}
/** Inverse of normCdf by bisection. */
export function zOf(p: number): number {
  let lo = -8;
  let hi = 8;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (normCdf(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
/** d′ with a false-alarm rate of 0.2. */
export const dprime = (h: number) => zOf(h) - zOf(0.2);
/** Population vector angle (degrees) for neuron A = 3 at 0° and neuron B = b at 90°. */
export const popAngle = (b: number) => (atan2(b, 3) * 180) / PI;
/** VOR gain after 10 trials adapting from 1 toward 2 at rate η. */
export const vor10 = (eta: number) => 2 - (1 - eta) ** 10;
/** STDP weight change (%), A+ = 1, A− = 1.05, τ = 20 ms; Δt = t_post − t_pre. */
export const stdp = (dt: number) => (dt >= 0 ? exp(-dt / 20) : -1.05 * exp(dt / 20));
/** Sleep pressure after t hours awake, from 0.2 with τ = 18 h. */
export const sleepS = (t: number) => 1 - 0.8 * exp(-t / 18);
/** Drift–diffusion accuracy with v = 1, s = 1 and bounds ±a. */
export const ddmP = (a: number) => 1 / (1 + exp(-2 * a));

/** Neuroscience benches, units 5–8. */
export const NEURO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'neuro-u5-5-1',
    title: 'The Knee Jerk',
    intro: 'Tune conduction speed to match a measured reflex latency, then trace the stretch reflex.',
    rounds: [
      dial({
        prompt: r`A stretch reflex has 0.8 m of afferent and 0.8 m of efferent axon and one synapse (1 ms). Set the conduction speed so the latency is **25 ms**.`,
        label: 'v', unit: ' m/s', range: [20, 120], step: 0.1, start: 40,
        value: (v) => 1600 / v + 1, target: 25, tol: 0.2,
        readout: (v) => `latency = ${fmt(1600 / v + 1, 2)} ms`,
        reveal: (v) => `You chose ${fmt(v, 1)} m/s. Exactly: 1.6 m / 24 ms ≈ 66.7 m/s.`,
        plot: { x: [20, 120], y: [0, 90], xLabel: 'conduction speed (m/s)', yLabel: 'latency (ms)', series: () => [curve((v) => 1600 / v + 1, 20, 120)], dots: (v) => [[v, 1600 / v + 1]], guides: [25] },
        why: 'With only one central synapse, nearly all of the latency is conduction time.',
      }),
      order('Order the stretch reflex.', [
        'A tap stretches the quadriceps',
        'Muscle spindle Ia afferents fire',
        'Ia afferents excite α motor neurons directly',
        'Quadriceps contracts and the leg kicks',
      ], 'One synapse in the spinal cord.'),
      sort('Which receptor does each property describe?', ['Muscle spindle', 'Golgi tendon organ'], [
        ['Lies parallel to muscle fibres', 0],
        ['Lies in series, in the tendon', 1],
        ['Signals muscle length', 0],
        ['Signals muscle force', 1],
        ['Group Ia afferent', 0],
        ['Group Ib afferent', 1],
      ], 'Length versus tension.'),
    ],
  },
  {
    id: 'neuro-u5-5-2',
    title: 'Steering a Population Vector',
    intro: 'Adjust one neuron’s rate to aim the population vector, then sort upper and lower motor neuron signs.',
    rounds: [
      dial({
        prompt: r`Neuron A (prefers 0°) is 3 spikes/s above baseline. Set neuron B’s increase (it prefers 90°) so the population vector points at **30°**.`,
        label: 'B', unit: ' spikes/s', range: [0, 6], step: 0.01, start: 4,
        value: popAngle, target: 30, tol: 0.3,
        readout: (b) => `vector at ${fmt(popAngle(b), 1)}°`,
        reveal: (b) => `You chose ${fmt(b, 2)}. Exactly: tan 30° × 3 = √3 ≈ 1.73.`,
        plot: { x: [0, 6], y: [0, 70], xLabel: 'neuron B increase (spikes/s)', yLabel: 'vector angle (degrees)', series: () => [curve(popAngle, 0, 6)], dots: (b) => [[b, popAngle(b)]], guides: [30] },
        why: 'Each neuron votes for its preferred direction weighted by its activity; the sum points close to the movement.',
      }),
      sort('Upper or lower motor neuron sign?', ['Upper motor neuron', 'Lower motor neuron'], [
        ['Spasticity', 0],
        ['Fasciculations', 1],
        ['Babinski sign', 0],
        ['Marked muscle wasting', 1],
        ['Brisk reflexes', 0],
        ['Absent reflexes', 1],
      ], 'Cortex and tract versus motor neuron and nerve.'),
    ],
  },
  {
    id: 'neuro-u5-5-3',
    title: 'Releasing the Brake',
    intro: 'Drive the direct pathway until the thalamus is released, then sign the basal ganglia pathways.',
    rounds: [
      dial({
        prompt: r`In a toy model GPi fires at 70 Hz and each spike/s of direct-pathway striatal activity $s$ lowers it by 2 Hz. Set $s$ so GPi falls to **30 Hz**, enough to release the thalamus.`,
        label: 's', unit: ' spikes/s', range: [0, 35], step: 0.1, start: 5,
        value: (s) => Math.max(70 - 2 * s, 0), target: 30, tol: 0.5,
        readout: (s) => `GPi = ${fmt(Math.max(70 - 2 * s, 0), 1)} Hz`,
        reveal: (s) => `You chose ${fmt(s, 1)}. Exactly: 70 − 2s = 30 gives s = 20.`,
        why: 'Striatal neurons inhibit the tonically active output nucleus, which in turn inhibits the thalamus: disinhibition. (The linear rule is a teaching model.)',
      }),
      sort('Does activity in each pathway facilitate or suppress movement?', ['Facilitates (“go”)', 'Suppresses (“no-go”)'], [
        ['Direct pathway (D1 striatal neurons)', 0],
        ['Indirect pathway (D2 striatal neurons)', 1],
        ['Subthalamic nucleus driving GPi', 1],
        ['Dopamine acting on the striatum overall', 0],
      ], 'Dopamine boosts go and weakens no-go.'),
      match('Match each disorder to its basal ganglia change.', [
        ['Parkinson’s disease', 'Loss of nigral dopamine neurons'],
        ['Huntington’s disease', 'Early loss of indirect-pathway striatal neurons'],
        ['Hemiballismus', 'Damage to the subthalamic nucleus'],
      ], 'Too little or too much movement depending on which brake fails.'),
    ],
  },
  {
    id: 'neuro-u5-5-4',
    title: 'Adapting the VOR',
    intro: 'Choose a learning rate so the reflex adapts to magnifying spectacles, then map the cerebellar circuit.',
    rounds: [
      dial({
        prompt: r`With ×2 spectacles the VOR gain must move from 1 toward 2. Each trial closes a fraction $\eta$ of the remaining error. Set $\eta$ so the gain reaches **1.5 after 10 trials**.`,
        label: 'η', range: [0, 0.3], step: 0.0005, start: 0.2,
        value: vor10, target: 1.5, tol: 0.01,
        readout: (e) => `gain after 10 trials = ${fmt(vor10(e), 3)}`,
        reveal: (e) => `You chose ${fmt(e, 4)}. Exactly: (1 − η)¹⁰ = 0.5, η ≈ 0.067.`,
        plot: { x: [0, 0.3], y: [1, 2], xLabel: 'learning rate η', yLabel: 'gain after 10 trials', series: () => [curve(vor10, 0, 0.3)], dots: (e) => [[e, vor10(e)]], guides: [1.5] },
        why: 'Climbing-fibre error signals drive depression at parallel-fibre synapses, gradually recalibrating the reflex.',
      }),
      match('Match each element of the cerebellar circuit.', [
        ['Mossy fibres', 'Bring context and commands to granule cells'],
        ['Parallel fibres', 'Granule-cell axons crossing many Purkinje cells'],
        ['Climbing fibres', 'One per Purkinje cell; carry error signals'],
        ['Purkinje cells', 'Inhibitory output of cerebellar cortex'],
        ['Deep cerebellar nuclei', 'Send the cerebellum’s output onward'],
      ], 'Marr–Albus–Ito learning circuit.'),
      pick('Pick every expected sign of a right cerebellar lesion.', [
        ['Intention tremor in the right arm', true],
        ['Paralysis of the left arm', false],
        ['Overshooting when reaching with the right hand', true],
        ['Unsteady gait', true],
        ['Loss of touch on the right', false],
      ], 'Coordination fails on the same side; strength and sensation remain.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'neuro-u6-6-1',
    title: 'Doubling Progenitors',
    intro: 'Count the rounds of symmetric division needed for a million cells, then order early brain development.',
    rounds: [
      dial({
        prompt: r`Starting from one progenitor, each symmetric division doubles the pool. Set the number of rounds that first gives **at least 1,000,000** cells.`,
        label: 'rounds', range: [1, 30], step: 1, start: 10,
        value: (n) => 2 ** n, target: 1048576, tol: 1,
        readout: (n) => `${(2 ** n).toLocaleString('en-GB')} cells`,
        reveal: (n) => `You chose ${n}. 2¹⁹ = 524,288 is too few; 2²⁰ = 1,048,576 is the first above a million.`,
        why: 'Exponential expansion before the switch to asymmetric (neuron-making) divisions explains how a small sheet makes billions of neurons; small changes in the number of rounds change brain size a lot.',
      }),
      order('Order these developmental events.', [
        'Gastrulation',
        'Neural plate forms (BMP signalling blocked)',
        'Neural tube closes',
        'Progenitors divide in the ventricular zone',
        'Neurons migrate along radial glia',
        'Inside-out layering of cortex',
      ], 'Induction, neurulation, neurogenesis, migration.'),
      sort('Which signal sets each identity in the spinal cord?', ['Sonic hedgehog (ventral)', 'BMP (dorsal)'], [
        ['Motor neurons', 0],
        ['Floor plate', 0],
        ['Roof plate', 1],
        ['Dorsal sensory interneurons', 1],
      ], 'Opposing gradients pattern the tube.'),
    ],
  },
  {
    id: 'neuro-u6-6-2',
    title: 'Reading a Gradient',
    intro: 'Find the gradient steepness a growth cone can just detect, then sort guidance cues.',
    rounds: [
      dial({
        prompt: r`A growth cone 10 μm wide senses an exponential gradient with length scale $L$. Set $L$ so the concentration differs by **1%** across it ($1-e^{-w/L}$).`,
        label: 'L', unit: ' μm', range: [100, 3000], step: 1, start: 300,
        value: (L) => 100 * (1 - exp(-10 / L)), target: 1, tol: 0.02,
        readout: (L) => `difference = ${fmt(100 * (1 - exp(-10 / L)), 3)}%`,
        reveal: (L) => `You chose ${fmt(L, 0)} μm. Exactly: L = −10/ln 0.99 ≈ 995 μm.`,
        plot: { x: [100, 3000], y: [0, 10], xLabel: 'gradient length scale (μm)', yLabel: 'difference across cone (%)', series: () => [curve((L) => 100 * (1 - exp(-10 / L)), 100, 3000)], dots: (L) => [[L, 100 * (1 - exp(-10 / L))]], guides: [1] },
        why: 'Growth cones respond to differences of a few percent, which limits how far a diffusible cue can guide axons.',
      }),
      sort('Classify each cue.', ['Diffusible', 'Contact (membrane or matrix)'], [
        ['Netrin', 0],
        ['Slit', 0],
        ['Ephrin', 1],
        ['Laminin', 1],
        ['Cadherin', 1],
        ['Nerve growth factor', 0],
      ], 'Long-range versus short-range guidance.'),
      order('Order the journey of a commissural axon.', [
        'Grows ventrally toward netrin from the floor plate',
        'Crosses the midline while Robo is kept low',
        'Raises Robo after crossing',
        'Slit repels it from re-crossing; it turns and grows along the cord',
      ], 'Receptor switching prevents re-crossing.'),
    ],
  },
  {
    id: 'neuro-u6-6-3',
    title: 'Ocular Dominance',
    intro: 'Set an eye’s input to reach a given dominance index, then predict the effects of deprivation.',
    rounds: [
      dial({
        prompt: r`A V1 cell fires 32 spikes to the contralateral eye. Set its ipsilateral response so the ocular dominance index $(R_c-R_i)/(R_c+R_i)$ is **0.60**.`,
        label: 'R_i', unit: ' spikes', range: [0, 40], step: 0.5, start: 30,
        value: (i) => (32 - i) / (32 + i), target: 0.6, tol: 0.02,
        readout: (i) => `ODI = ${fmt((32 - i) / (32 + i), 3)}`,
        reveal: (i) => `You chose ${fmt(i, 1)}. Exactly: (32 − i)/(32 + i) = 0.6 gives i = 8.`,
        plot: { x: [0, 40], y: [-0.2, 1], xLabel: 'ipsilateral response', yLabel: 'ODI', series: () => [curve((i) => (32 - i) / (32 + i), 0, 40)], dots: (i) => [[i, (32 - i) / (32 + i)]], guides: [0.6] },
        why: 'Monocular deprivation in the critical period pushes the index toward the open eye for most cells.',
      }),
      sort('What is the main effect on V1 ocular dominance?', ['Large shift to the open eye', 'Little or no shift'], [
        ['One eye closed for a week in a 6-week-old kitten', 0],
        ['One eye closed for months in an adult cat', 1],
        ['Both eyes closed in a kitten', 1],
        ['Strabismus in early childhood', 0],
      ], 'Imbalance during the critical period drives the shift.'),
      pick('Pick every true statement.', [
        ['Amblyopia treatment works best in early childhood', true],
        ['Maturing inhibition helps open and close the critical period', true],
        ['Critical-period effects come from damage to the retina', false],
        ['Reverse suture during the critical period can swing dominance back', true],
      ], 'Experience-dependent wiring in a time window.'),
    ],
  },
  {
    id: 'neuro-u6-6-4',
    title: 'Timing Makes Strength',
    intro: 'Explore the STDP window, then order the events of NMDA-dependent LTP.',
    rounds: [
      dial({
        prompt: r`With $A_+=1\%$ and $\tau=20$ ms, set the spike timing $\Delta t=t_{post}-t_{pre}$ that strengthens the synapse by **0.50%**.`,
        label: 'Δt', unit: ' ms', range: [-60, 60], step: 0.1, start: -20,
        value: stdp, target: 0.5, tol: 0.01,
        readout: (t) => `weight change = ${fmt(stdp(t), 3)}%`,
        reveal: (t) => `You chose ${fmt(t, 1)} ms. Exactly: e^(−Δt/20) = 0.5 gives Δt = 20 ln 2 ≈ 13.9 ms.`,
        plot: { x: [-60, 60], y: [-1.1, 1.1], xLabel: 'Δt = t_post − t_pre (ms)', yLabel: 'weight change (%)', series: () => [curve(stdp, -60, -0.01), curve(stdp, 0, 60)], dots: (t) => [[t, stdp(t)]], guides: [0.5] },
        why: 'Pre-before-post strengthens, post-before-pre weakens: Hebb’s rule with a sense of causality.',
      }),
      order('Order the events of LTP at a CA1 synapse.', [
        'Glutamate binds AMPA and NMDA receptors',
        'Strong depolarisation expels Mg²⁺ from NMDA receptors',
        'Ca²⁺ enters through NMDA receptors',
        'CaMKII is activated',
        'Extra AMPA receptors are inserted into the synapse',
      ], 'Coincidence detection then expression.'),
      sort('Short-term or long-term plasticity?', ['Short-term (ms to minutes)', 'Long-term (hours or more)'], [
        ['Paired-pulse facilitation from residual Ca²⁺', 0],
        ['Vesicle depletion during a train', 0],
        ['NMDA-dependent LTP', 1],
        ['New synapses in Aplysia after repeated training', 1],
      ], 'Residual Ca²⁺ and depletion versus receptor trafficking and growth.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'neuro-u7-7-1',
    title: 'Hormone Half-Life',
    intro: 'Find the half-life that leaves a quarter of a hormone after 140 minutes, then trace the stress axis.',
    rounds: [
      dial({
        prompt: r`Secretion stops at $t=0$. Set the half-life so **25%** of the hormone remains after **140 min**.`,
        label: 't½', unit: ' min', range: [10, 200], step: 0.5, start: 30,
        value: (h) => 100 * 0.5 ** (140 / h), target: 25, tol: 0.5,
        readout: (h) => `remaining = ${fmt(100 * 0.5 ** (140 / h), 1)}%`,
        reveal: (h) => `You chose ${fmt(h, 1)} min. Exactly: two half-lives in 140 min, so 70 min.`,
        plot: { x: [10, 200], y: [0, 100], xLabel: 'half-life (min)', yLabel: 'remaining at 140 min (%)', series: () => [curve((h) => 100 * 0.5 ** (140 / h), 10, 200)], dots: (h) => [[h, 100 * 0.5 ** (140 / h)]], guides: [25] },
        why: 'Clearance sets how quickly hormone levels follow changes in secretion; short half-lives allow pulsatile signals.',
      }),
      order('Order the HPA stress axis.', [
        'Hypothalamus releases CRH',
        'Anterior pituitary releases ACTH',
        'Adrenal cortex releases cortisol',
        'Cortisol feeds back to inhibit CRH and ACTH',
      ], 'A negative-feedback loop.'),
      sort('Released from which part of the pituitary?', ['Posterior pituitary', 'Anterior pituitary'], [
        ['Vasopressin', 0],
        ['Oxytocin', 0],
        ['ACTH', 1],
        ['TSH', 1],
        ['Growth hormone', 1],
      ], 'Neural lobe versus glandular lobe.'),
    ],
  },
  {
    id: 'neuro-u7-7-2',
    title: 'Building Sleep Pressure',
    intro: 'Find when sleep pressure crosses a threshold, then sort features of sleep stages.',
    rounds: [
      dial({
        prompt: r`Sleep pressure starts at 0.2 on waking and rises as $S=1-0.8e^{-t/18\,\text{h}}$. Set how long you stay awake until $S$ reaches **0.70**.`,
        label: 'awake', unit: ' h', range: [0, 24], step: 0.05, start: 4,
        value: sleepS, target: 0.7, tol: 0.005,
        readout: (t) => `S = ${fmt(sleepS(t), 3)}`,
        reveal: (t) => `You chose ${fmt(t, 2)} h. Exactly: t = 18 ln(0.8/0.3) ≈ 17.7 h.`,
        plot: { x: [0, 24], y: [0, 1], xLabel: 'hours awake', yLabel: 'sleep pressure S', series: () => [curve(sleepS, 0, 24)], dots: (t) => [[t, sleepS(t)]], guides: [0.7] },
        why: 'Process S builds while awake; sleep comes when it is high and the circadian alerting signal falls.',
      }),
      sort('Which sleep stage does each feature belong to?', ['N3 slow-wave sleep', 'REM sleep'], [
        ['Large 0.5–4 Hz delta waves', 0],
        ['Muscle atonia', 1],
        ['Most common early in the night', 0],
        ['Rapid eye movements and vivid dreams', 1],
        ['Awake-like EEG', 1],
      ], 'Deep sleep early, REM later.'),
      order('Order the molecular clock loop.', [
        'CLOCK–BMAL1 switch on Per and Cry genes',
        'PER and CRY proteins accumulate',
        'PER–CRY enter the nucleus and inhibit CLOCK–BMAL1',
        'PER and CRY degrade, releasing the inhibition',
      ], 'A transcription–translation feedback loop of about 24 h.'),
    ],
  },
  {
    id: 'neuro-u7-7-3',
    title: 'Learning What to Expect',
    intro: 'Set a learning rate for the Rescorla–Wagner model, then predict dopamine responses.',
    rounds: [
      dial({
        prompt: r`A cue starts at value 0 and is rewarded (r = 1) every trial: $V_n=1-(1-\alpha)^n$. Set $\alpha$ so $V$ reaches **0.80 after 5 trials**.`,
        label: 'α', range: [0.01, 1], step: 0.001, start: 0.05,
        value: (a) => 1 - (1 - a) ** 5, target: 0.8, tol: 0.01,
        readout: (a) => `V after 5 trials = ${fmt(1 - (1 - a) ** 5, 3)}`,
        reveal: (a) => `You chose ${fmt(a, 3)}. Exactly: (1 − α)⁵ = 0.2, α ≈ 0.275.`,
        plot: { x: [0.01, 1], y: [0, 1], xLabel: 'learning rate α', yLabel: 'V after 5 trials', series: () => [curve((a) => 1 - (1 - a) ** 5, 0.01, 1)], dots: (a) => [[a, 1 - (1 - a) ** 5]], guides: [0.8] },
        why: 'Learning is driven by prediction error r − V, which shrinks as the cue comes to predict the reward.',
      }),
      sort('How do dopamine neurons respond?', ['Burst above baseline', 'No change', 'Dip below baseline'], [
        ['Unexpected juice', 0],
        ['Fully predicted juice', 1],
        ['Expected juice that never arrives', 2],
        ['A cue that newly predicts juice', 0],
      ], 'Dopamine reports reward prediction errors.'),
      order('Order the fear-conditioning circuit.', [
        'Tone and shock signals reach the lateral amygdala',
        'Tone–shock association forms in the lateral amygdala',
        'Central amygdala is activated by the tone',
        'Periaqueductal grey produces freezing',
      ], 'Input, association, output.'),
    ],
  },
  {
    id: 'neuro-u7-7-4',
    title: 'Making Memories Last',
    intro: 'Choose the memory stability that keeps 80% after a week, then sort memory types.',
    rounds: [
      dial({
        prompt: r`Retention follows $R=e^{-t/S}$. Set the stability $S$ so that **80%** is retained after **7 days**.`,
        label: 'S', unit: ' days', range: [1, 60], step: 0.05, start: 5,
        value: (S) => exp(-7 / S), target: 0.8, tol: 0.01,
        readout: (S) => `retention after 7 days = ${fmt(exp(-7 / S), 3)}`,
        reveal: (S) => `You chose ${fmt(S, 2)} days. Exactly: S = 7 / ln 1.25 ≈ 31.4 days.`,
        plot: { x: [1, 60], y: [0, 1], xLabel: 'stability S (days)', yLabel: 'retention at 7 days', series: () => [curve((S) => exp(-7 / S), 1, 60)], dots: (S) => [[S, exp(-7 / S)]], guides: [0.8] },
        why: 'Spaced reviews raise stability, flattening the forgetting curve (a simplified model of Ebbinghaus’s findings).',
      }),
      sort('Declarative or nondeclarative?', ['Declarative', 'Nondeclarative'], [
        ['Remembering your last birthday', 0],
        ['Knowing that Paris is in France', 0],
        ['Riding a bicycle', 1],
        ['Faster reading of a recently seen word (priming)', 1],
        ['A conditioned eyeblink', 1],
      ], 'Hippocampal versus other systems.'),
      pick('Pick every finding from patient H.M.', [
        ['He could not form new declarative memories', true],
        ['He improved at mirror drawing over days', true],
        ['His working memory span was normal', true],
        ['He lost all memories from childhood', false],
      ], 'Memory has separable systems.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'neuro-u8-8-1',
    title: 'Measuring Sensitivity',
    intro: 'Find the hit rate that gives d′ = 1.5, then locate attention effects.',
    rounds: [
      dial({
        prompt: r`An observer has a false-alarm rate of 0.20. Set the hit rate that gives sensitivity $d'=z(H)-z(FA)=$ **1.50**.`,
        label: 'H', range: [0.2, 0.99], step: 0.001, start: 0.4,
        value: dprime, target: 1.5, tol: 0.02,
        readout: (h) => `d′ = ${fmt(dprime(h), 3)}`,
        reveal: (h) => `You chose ${fmt(h, 3)}. Exactly: z(H) = 1.5 − 0.842 = 0.658, H ≈ 0.745.`,
        plot: { x: [0.2, 0.99], y: [0, 3.2], xLabel: 'hit rate', yLabel: 'd′', series: () => [curve(dprime, 0.2, 0.99)], dots: (h) => [[h, dprime(h)]], guides: [1.5] },
        why: 'd′ separates true sensitivity from willingness to say “yes”, which matters when asking whether attention changes perception.',
      }),
      pick('Pick every finding about attention.', [
        ['Valid cues speed responses and invalid cues slow them', true],
        ['Attention typically raises firing in V4 for attended stimuli', true],
        ['FEF microstimulation can improve detection without eye movements', true],
        ['Neglect patients are blind in the left visual field', false],
        ['Attention can only be directed to locations, never features', false],
      ], 'Attention acts on locations, features and objects.'),
    ],
  },
  {
    id: 'neuro-u8-8-2',
    title: 'Which Side Speaks?',
    intro: 'Compute a laterality index, then match aphasias to their signs.',
    rounds: [
      dial({
        prompt: r`An fMRI language task activates 120 voxels on the left. Set the right-hemisphere count so the laterality index $(L-R)/(L+R)$ is **0.60**.`,
        label: 'R', unit: ' voxels', range: [0, 120], step: 1, start: 100,
        value: (R) => (120 - R) / (120 + R), target: 0.6, tol: 0.02,
        readout: (R) => `LI = ${fmt((120 - R) / (120 + R), 3)}`,
        reveal: (R) => `You chose ${R}. Exactly: (120 − R)/(120 + R) = 0.6 gives R = 30.`,
        why: 'Positive LI means left dominance, typical for about 95% of right-handers and about 70% of left-handers.',
      }),
      match('Match each aphasia to its pattern.', [
        ['Broca’s aphasia', 'Effortful, non-fluent speech; comprehension relatively spared'],
        ['Wernicke’s aphasia', 'Fluent but empty speech; poor comprehension'],
        ['Conduction aphasia', 'Fluent speech and good comprehension; poor repetition'],
        ['Global aphasia', 'Severe loss of both production and comprehension'],
      ], 'Front: production; back: comprehension; link: repetition.'),
      pick('Pick every finding from split-brain patients.', [
        ['A word shown to the left visual field cannot be named aloud', true],
        ['The left hand can pick the object named in the left visual field', true],
        ['Both hemispheres share all information after callosotomy', false],
      ], 'Language output is mainly left-hemisphere.'),
    ],
  },
  {
    id: 'neuro-u8-8-3',
    title: 'Speed Versus Accuracy',
    intro: 'Set the decision bound for 95% accuracy, then explore what changes drift and bound.',
    rounds: [
      dial({
        prompt: r`In a drift–diffusion model with drift 1 and noise 1, accuracy is $1/(1+e^{-2a})$. Set the bound $a$ for **95%** correct.`,
        label: 'a', range: [0.1, 3], step: 0.001, start: 0.5,
        value: ddmP, target: 0.95, tol: 0.005,
        readout: (a) => `accuracy = ${fmt(100 * ddmP(a), 2)}%, mean time = ${fmt(a * tanh(a), 3)}`,
        reveal: (a) => `You chose ${fmt(a, 3)}. Exactly: a = ln(19)/2 ≈ 1.472; mean decision time ≈ 1.33 units.`,
        plot: { x: [0.1, 3], y: [0.5, 1], xLabel: 'bound a', yLabel: 'accuracy', series: () => [curve(ddmP, 0.1, 3)], dots: (a) => [[a, ddmP(a)]], guides: [0.95] },
        why: r`A higher bound means more accurate but slower choices: $\bar t=(a/v)\tanh(av/s^2)$ grows with $a$.`,
      }),
      sort('What does each manipulation change in the model?', ['Drift rate', 'Bound'], [
        ['Stronger motion coherence', 0],
        ['Instruction to respond as fast as possible', 1],
        ['Paying for accuracy', 1],
        ['Dimmer, noisier stimulus', 0],
      ], 'Signal sets drift; strategy sets the bound.'),
      order('Order the random-dot decision as recorded in monkeys.', [
        'Dots appear',
        'MT neurons signal momentary motion evidence',
        'LIP activity ramps up as evidence accumulates',
        'Activity reaches a threshold',
        'An eye movement reports the choice',
      ], 'Evidence, accumulation, bound, action.'),
    ],
  },
  {
    id: 'neuro-u8-8-4',
    title: 'Above Chance in the Blind Field',
    intro: 'Find the score that is three standard deviations above guessing, then sort claims about consciousness.',
    rounds: [
      dial({
        prompt: r`A blindsight patient makes 100 two-choice guesses. Set the number correct that is **3 standard deviations** above chance.`,
        label: 'correct', range: [40, 100], step: 1, start: 50,
        value: (k) => (k - 50) / 5, target: 3, tol: 0.1,
        readout: (k) => `z = ${fmt((k - 50) / 5, 2)}`,
        reveal: (k) => `You chose ${k}. Chance is 50 with SD √(100 × 0.25) = 5, so 65 correct gives z = 3.`,
        why: 'Consistent above-chance performance without reported awareness shows that some visual processing survives V1 damage outside awareness.',
      }),
      sort('Which theory does each claim come from?', ['Global neuronal workspace', 'Integrated information theory'], [
        ['Conscious content ignites a widespread frontoparietal network', 0],
        ['Consciousness corresponds to integrated information Φ', 1],
        ['Broadcasting makes information available to many processes', 0],
        ['A posterior cortical “hot zone” is emphasised', 1],
      ], 'Two leading theories, both challenged by recent adversarial tests.'),
      pick('Pick every sound inference.', [
        ['Binocular rivalry separates the stimulus from the experience', true],
        ['A neural correlate alone explains why experience feels as it does', false],
        ['Command-following on fMRI can reveal covert awareness', true],
        ['PCI measures the complexity of the brain’s response to a TMS pulse', true],
      ], 'Correlates, measures and their limits.'),
    ],
  },
];

/** Used by the verification script and tests. */
export const NEURO2_EXACT = { popB: 3 * Math.tan(PI / 6), vorEta: 1 - 0.5 ** 0.1, stdpDt: 20 * log(2), ddmA: log(19) / 2 };
