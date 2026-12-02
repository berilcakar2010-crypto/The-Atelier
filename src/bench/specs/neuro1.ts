import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { log, exp, atan, PI } = Math;

/** RT/F at 37 °C in mV. */
export const RTF = (8.314462618 * 310.15) / 96485.33212 * 1000;
/** Nernst potential (mV) at 37 °C. */
export const nernst = (out: number, inn: number, z = 1) => (RTF / z) * log(out / inn);
/** Boltzmann activation with V½ = −40 mV, k = 6 mV. */
export const boltz = (V: number, vh = -40, k = 6) => 1 / (1 + exp((vh - V) / k));
/** Two equal EPSPs (5 mV, τ = 20 ms) separated by t ms: peak of the sum. */
export const sum2 = (t: number) => 5 + 5 * exp(-t / 20);
/** Diffusion time (μs) across x nm with D = 4 × 10⁻¹⁰ m²/s. */
export const cleftT = (x: number) => ((x * 1e-9) ** 2 / (2 * 4e-10)) * 1e6;
/** Interaural time difference (ms), ears 0.2 m apart, c = 343 m/s, azimuth in degrees. */
export const itd = (deg: number) => ((0.2 * Math.sin((deg * PI) / 180)) / 343) * 1000;
/** Visual angle (degrees) of a 2 cm object at distance d metres. */
export const thumbDeg = (d: number) => (2 * atan(0.01 / d) * 180) / PI;

/** Neuroscience benches, units 1–4. */
export const NEURO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'neuro-u1-1-1',
    title: 'Timing the Nerve Impulse',
    intro: 'Repeat Helmholtz’s measurement of nerve speed, then match each method to what it can show.',
    rounds: [
      dial({
        prompt: r`Stimulating a frog nerve at two points **5.4 cm** apart changes the muscle’s response time by **2.0 ms**. Set the conduction velocity that explains this.`,
        label: 'v', unit: ' m/s', range: [5, 60], step: 0.1, start: 50,
        value: (v) => 54 / v, target: 2, tol: 0.05,
        readout: (v) => `extra delay = ${fmt(54 / v, 3)} ms`,
        reveal: (v) => `You chose ${fmt(v, 1)} m/s. Exactly: 0.054 m / 0.0020 s = 27 m/s.`,
        plot: { x: [5, 60], y: [0, 6], xLabel: 'velocity (m/s)', yLabel: 'delay over 5.4 cm (ms)', series: () => [curve((v) => 54 / v, 5, 60)], dots: (v) => [[v, 54 / v]], guides: [2] },
        why: 'Nerve conduction is tens of metres per second, millions of times slower than a current in a wire: the impulse is a biological process, not simple electricity.',
      }),
      match('Match each method to what it is best at.', [
        ['Patch clamp', 'Currents through a single ion channel'],
        ['EEG', 'Millisecond timing of cortical activity through the skull'],
        ['fMRI', 'Millimetre maps of activity, delayed by seconds'],
        ['Optogenetic silencing', 'Testing whether a cell type is needed'],
      ], 'Every method trades resolution in space, time and causality.'),
      pick('Pick every claim that the evidence described supports.', [
        ['A lesion that abolishes a behaviour shows the region is needed for it', true],
        ['A region active during a task must be necessary for the task', false],
        ['Golgi’s stain helped Cajal argue for separate nerve cells', true],
        ['A double dissociation suggests two separable systems', true],
        ['fMRI timing can separate events 20 ms apart', false],
      ], 'Correlation is not necessity; interventions test causes.'),
    ],
  },
  {
    id: 'neuro-u1-1-2',
    title: 'The Vagal Brake',
    intro: 'Use a toy model of the heart’s pacemaker to see how parasympathetic tone sets the resting rate, then sort the divisions.',
    rounds: [
      dial({
        prompt: r`In a toy model the heart’s own rate is 100 beats/min and vagal firing $f$ slows it as $\text{HR}=100/(1+0.05f)$. Set the vagal firing that gives a resting rate of **70 beats/min**.`,
        label: 'f', unit: ' Hz', range: [0, 20], step: 0.01, start: 2,
        value: (f) => 100 / (1 + 0.05 * f), target: 70, tol: 0.5,
        readout: (f) => `heart rate = ${fmt(100 / (1 + 0.05 * f), 1)} /min`,
        reveal: (f) => `You chose ${fmt(f, 2)} Hz. Exactly: 1 + 0.05f = 100/70, so f ≈ 8.57 Hz.`,
        plot: { x: [0, 20], y: [40, 105], xLabel: 'vagal firing (Hz)', yLabel: 'heart rate (/min)', series: () => [curve((f) => 100 / (1 + 0.05 * f), 0, 20)], dots: (f) => [[f, 100 / (1 + 0.05 * f)]], guides: [70] },
        why: 'At rest the parasympathetic vagus holds the heart below its intrinsic rate; cutting or blocking it speeds the heart. (The formula is a teaching model, not a physiological law.)',
      }),
      sort('Which division of the nervous system does each belong to?', ['Central nervous system', 'Peripheral nervous system'], [
        ['Spinal cord', 0],
        ['Dorsal root ganglion', 1],
        ['Cerebellum', 0],
        ['Vagus nerve', 1],
        ['Retina', 0],
        ['Sympathetic chain ganglia', 1],
      ], 'The retina develops from the brain and is CNS; ganglia and nerves outside the skull and spine are PNS.'),
      sort('Is each effect mainly sympathetic or parasympathetic?', ['Sympathetic', 'Parasympathetic'], [
        ['Pupils widen', 0],
        ['Saliva and digestion increase', 1],
        ['Heart speeds up', 0],
        ['Heart slows at rest', 1],
        ['Sweating increases', 0],
      ], 'Fight or flight versus rest and digest.'),
    ],
  },
  {
    id: 'neuro-u1-1-3',
    title: 'Supplying a Long Axon',
    intro: 'Set the speed of fast axonal transport, then identify the cells of the nervous system.',
    rounds: [
      dial({
        prompt: r`Vesicles must travel the **1.0 m** of a motor axon in **2.5 days**. Set the transport speed.`,
        label: 'speed', unit: ' mm/day', range: [50, 500], step: 1, start: 100,
        value: (s) => 1000 / s, target: 2.5, tol: 0.02,
        readout: (s) => `travel time = ${fmt(1000 / s, 2)} days`,
        reveal: (s) => `You chose ${fmt(s, 0)} mm/day. Exactly: 1000 mm / 2.5 days = 400 mm/day, the upper end of fast transport.`,
        plot: { x: [50, 500], y: [0, 20], xLabel: 'speed (mm/day)', yLabel: 'time for 1 m (days)', series: () => [curve((s) => 1000 / s, 50, 500)], dots: (s) => [[s, 1000 / s]], guides: [2.5] },
        why: 'Fast transport by kinesin and dynein moves about 200–400 mm/day; slow transport of cytoskeleton is about 1 mm/day, so it would take years.',
      }),
      match('Match each cell to its job.', [
        ['Oligodendrocyte', 'Myelinates many CNS axon segments'],
        ['Schwann cell', 'Myelinates one PNS internode'],
        ['Microglia', 'Immune defence and synapse pruning'],
        ['Astrocyte', 'Clears glutamate and K⁺; supports the blood–brain barrier'],
      ], 'Glia are partners, not packing material.'),
      order('Order the parts of a typical neuron along the direction of signal flow.', [
        'Dendrites',
        'Cell body',
        'Axon initial segment',
        'Axon',
        'Axon terminal',
      ], 'Inputs arrive on dendrites, spikes start at the initial segment and end at terminals.'),
    ],
  },
  {
    id: 'neuro-u1-1-4',
    title: 'Fluid and Folds',
    intro: 'Balance cerebrospinal fluid production, then map functions onto the lobes.',
    rounds: [
      dial({
        prompt: r`The CSF volume is **150 mL**. Set the production rate so the fluid is replaced **3 times a day**.`,
        label: 'production', unit: ' mL/day', range: [100, 800], step: 1, start: 200,
        value: (p) => p / 150, target: 3, tol: 0.03,
        readout: (p) => `turnover = ${fmt(p / 150, 2)} per day`,
        reveal: (p) => `You chose ${fmt(p, 0)} mL/day. Exactly: 3 × 150 = 450 mL/day (measured values are about 400–600).`,
        why: 'The choroid plexus makes CSF continuously; blocked drainage raises pressure (hydrocephalus).',
      }),
      sort('Which lobe is mainly responsible?', ['Frontal', 'Parietal', 'Temporal', 'Occipital'], [
        ['Primary motor cortex', 0],
        ['Primary somatosensory cortex', 1],
        ['Primary auditory cortex', 2],
        ['Primary visual cortex', 3],
        ['Broca’s area', 0],
        ['Spatial attention (often right side)', 1],
        ['Hippocampus (medial)', 2],
      ], 'The central sulcus divides motor (front) from touch (behind).'),
      order('Order these from bottom (caudal) to top (rostral).', [
        'Spinal cord',
        'Medulla',
        'Pons',
        'Midbrain',
        'Thalamus',
        'Cerebral cortex',
      ], 'Cord, brainstem, diencephalon, hemispheres.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'neuro-u2-2-1',
    title: 'Setting the Potassium Battery',
    intro: 'Adjust extracellular K⁺ to move E_K, then decide which way each ion would flow.',
    rounds: [
      dial({
        prompt: r`With $[K^+]_{in}=140$ mM at 37 °C, set $[K^+]_{out}$ so that $E_K=-75$ mV.`,
        label: '[K⁺]out', unit: ' mM', range: [1, 40], step: 0.01, start: 20,
        value: (k) => nernst(k, 140), target: -75, tol: 0.5,
        readout: (k) => `E_K = ${fmt(nernst(k, 140), 1)} mV`,
        reveal: (k) => `You chose ${fmt(k, 2)} mM. Exactly: 140·e^(−75/26.73) ≈ 8.46 mM.`,
        plot: { x: [1, 40], y: [-130, -20], xLabel: '[K⁺]out (mM)', yLabel: 'E_K (mV)', series: () => [curve((k) => nernst(k, 140), 1, 40)], dots: (k) => [[k, nernst(k, 140)]], guides: [-75] },
        why: r`$E_K=\frac{RT}{F}\ln\frac{[K]_o}{[K]_i}$ with $RT/F=26.7$ mV. Raising outside K⁺ depolarises cells, which is why high blood potassium is dangerous.`,
      }),
      sort('At Vm = −65 mV, which way does each ion tend to move through open channels?', ['Into the cell', 'Out of the cell'], [
        ['Na⁺ (E ≈ +67 mV)', 0],
        ['K⁺ (E ≈ −89 mV)', 1],
        ['Ca²⁺ (E ≈ +132 mV)', 0],
        ['K⁺ during a spike at +30 mV', 1],
        ['Na⁺ at the spike peak +40 mV', 0],
      ], r`Current flows to bring Vm toward $E_X$: inward for cations when $V<E_X$, outward when $V>E_X$.`),
      pick('Pick every true statement about the resting potential.', [
        ['It is close to E_K because resting K⁺ permeability is high', true],
        ['The pump’s 3:2 ratio contributes only a few millivolts directly', true],
        ['Setting it requires a large change in bulk ion concentrations', false],
        ['The GHK equation weights ions by their permeabilities', true],
        ['Blocking the pump makes Vm jump to zero instantly', false],
      ], 'Gradients plus selective permeability make the battery.'),
    ],
  },
  {
    id: 'neuro-u2-2-2',
    title: 'Opening the K⁺ Gates',
    intro: 'Tune the Hodgkin–Huxley K⁺ gate, then put the action potential in order.',
    rounds: [
      dial({
        prompt: r`With $\bar g_K=36$ mS/cm², set the gating variable $n$ so that $g_K=\bar g_Kn^4=9$ mS/cm².`,
        label: 'n', range: [0, 1], step: 0.001, start: 0.3,
        value: (n) => 36 * n ** 4, target: 9, tol: 0.1,
        readout: (n) => `g_K = ${fmt(36 * n ** 4, 2)} mS/cm²`,
        reveal: (n) => `You chose n = ${fmt(n, 3)}. Exactly: n = (9/36)^(1/4) = 0.7071.`,
        plot: { x: [0, 1], y: [0, 36], xLabel: 'n', yLabel: 'g_K (mS/cm²)', series: () => [curve((n) => 36 * n ** 4, 0, 1)], dots: (n) => [[n, 36 * n ** 4]], guides: [9] },
        why: r`Four independent gates must all be open: $g_K\propto n^4$. The fourth power gives the K⁺ current its delayed, S-shaped rise.`,
      }),
      order('Put the events of an action potential in order.', [
        'Depolarisation reaches threshold',
        'Voltage-gated Na⁺ channels open; Na⁺ rushes in',
        'Vm overshoots toward E_Na',
        'Na⁺ channels inactivate; K⁺ channels open',
        'K⁺ outflow repolarises and briefly hyperpolarises',
      ], 'Positive feedback up, inactivation and delayed K⁺ current down.'),
      sort('Does each change make a second spike easier or harder right after the first?', ['Harder', 'Easier'], [
        ['Most Na⁺ channels still inactivated', 0],
        ['K⁺ conductance still elevated', 0],
        ['Long recovery interval', 1],
        ['Stronger stimulus during the relative refractory period', 1],
      ], 'Absolute and relative refractory periods.'),
    ],
  },
  {
    id: 'neuro-u2-2-3',
    title: 'The Channel’s Activation Curve',
    intro: 'Find the voltage that opens 90% of the channels, then classify channels by gate.',
    rounds: [
      dial({
        prompt: r`A voltage-gated channel has $V_{1/2}=-40$ mV and slope $k=6$ mV. Set the voltage at which **90%** of the time it is open.`,
        label: 'V', unit: ' mV', range: [-80, 20], step: 0.1, start: -60,
        value: (V) => boltz(V), target: 0.9, tol: 0.01,
        readout: (V) => `P_open = ${fmt(boltz(V), 3)}`,
        reveal: (V) => `You chose ${fmt(V, 1)} mV. Exactly: V = −40 + 6 ln 9 ≈ −26.8 mV.`,
        plot: { x: [-80, 20], y: [0, 1], xLabel: 'V (mV)', yLabel: 'open probability', series: () => [curve((V) => boltz(V), -80, 20)], dots: (V) => [[V, boltz(V)]], guides: [0.9] },
        why: r`$P_o=1/(1+e^{(V_{1/2}-V)/k})$. Each channel is open or shut; voltage changes how often it is open.`,
      }),
      sort('What opens each channel?', ['Voltage', 'Ligand', 'Mechanical force or temperature'], [
        ['Na_v channel in the axon', 0],
        ['AMPA receptor', 1],
        ['Hair-cell transduction channel', 2],
        ['GABA_A receptor', 1],
        ['Ca_v channel at the terminal', 0],
        ['TRPV1 heat channel', 2],
      ], 'Gates differ; the pore principle is shared.'),
      pick('Pick every true statement.', [
        ['The S4 segment carries the positive charges of the voltage sensor', true],
        ['K⁺ channels pass Na⁺ about as well as K⁺', false],
        ['Macroscopic current equals N × P_o × single-channel current', true],
        ['A single channel opens part way at intermediate voltages', false],
        ['Patch clamp can record a single channel opening', true],
      ], 'All-or-none gating, graded population current.'),
    ],
  },
  {
    id: 'neuro-u2-2-4',
    title: 'Fast Fibres',
    intro: 'Choose an axon diameter for a fast reflex, then rank fibres by speed.',
    rounds: [
      dial({
        prompt: r`Myelinated fibres conduct at about 6 m/s per μm of diameter. Choose a diameter so a signal crosses **1.0 m in 10 ms**.`,
        label: 'd', unit: ' μm', range: [1, 20], step: 0.05, start: 4,
        value: (d) => 1000 / (6 * d), target: 10, tol: 0.1,
        readout: (d) => `${fmt(6 * d, 1)} m/s → ${fmt(1000 / (6 * d), 2)} ms per metre`,
        reveal: (d) => `You chose ${fmt(d, 2)} μm. Exactly: 100 m/s needs 100/6 ≈ 16.7 μm.`,
        plot: { x: [1, 20], y: [0, 60], xLabel: 'diameter (μm)', yLabel: 'time for 1 m (ms)', series: () => [curve((d) => 1000 / (6 * d), 1, 20)], dots: (d) => [[d, 1000 / (6 * d)]], guides: [10] },
        why: 'With myelin, speed grows about in proportion to diameter; without it, only with its square root.',
      }),
      order('Order from fastest to slowest conduction.', [
        'Aα motor axon (thick, myelinated)',
        'Aβ touch fibre (myelinated)',
        'Aδ fibre for sharp pain (thin, myelinated)',
        'C fibre for slow pain (unmyelinated)',
      ], 'Typical ranges: Aα about 80–120 m/s, Aβ about 35–75, Aδ about 5–30, C about 0.5–2.'),
      pick('Pick every true statement about passive spread and myelin.', [
        ['A passive voltage falls to 37% at one length constant', true],
        ['Myelin makes the action potential much larger', false],
        ['Na⁺ channels cluster at nodes of Ranvier', true],
        ['Demyelination can slow or block conduction', true],
        ['Unmyelinated speed grows in proportion to diameter', false],
      ], 'Myelin speeds the spread between nodes.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'neuro-u3-3-1',
    title: 'Across the Cleft',
    intro: 'Find how wide a cleft glutamate can cross in a microsecond, then sort synapse properties.',
    rounds: [
      dial({
        prompt: r`Glutamate diffuses with $D=4\times10^{-10}$ m²/s. Set the cleft width that takes **1.0 μs** to cross ($t=x^2/2D$).`,
        label: 'width', unit: ' nm', range: [5, 60], step: 0.1, start: 50,
        value: cleftT, target: 1, tol: 0.02,
        readout: (x) => `crossing time = ${fmt(cleftT(x), 3)} μs`,
        reveal: (x) => `You chose ${fmt(x, 1)} nm. Exactly: x = √(2Dt) = √(8 × 10⁻¹⁶) ≈ 28.3 nm.`,
        plot: { x: [5, 60], y: [0, 5], xLabel: 'width (nm)', yLabel: 'time (μs)', series: () => [curve(cleftT, 5, 60)], dots: (x) => [[x, cleftT(x)]], guides: [1] },
        why: 'Real clefts are 20–40 nm, so diffusion takes about a microsecond; the half-millisecond synaptic delay comes from Ca²⁺ entry and vesicle fusion.',
      }),
      sort('Electrical or chemical synapse?', ['Electrical', 'Chemical'], [
        ['Connexin channels join the cells', 0],
        ['About 0.5–1 ms delay', 1],
        ['Can invert the sign of the signal', 1],
        ['Usually passes current both ways', 0],
        ['Amplifies through vesicles opening many channels', 1],
        ['Synchronises networks of interneurons', 0],
      ], 'Speed and synchrony versus flexibility and gain.'),
    ],
  },
  {
    id: 'neuro-u3-3-2',
    title: 'Counting Quanta',
    intro: 'Use the method of failures to estimate quantal content, then order the release machinery.',
    rounds: [
      dial({
        prompt: r`Release is Poisson with mean $m$. In 100 trials there were **37 failures**. Set $m$ to match.`,
        label: 'm', range: [0.1, 4], step: 0.001, start: 2.5,
        value: (m) => 100 * exp(-m), target: 37, tol: 0.5,
        readout: (m) => `expected failures = ${fmt(100 * exp(-m), 1)} / 100`,
        reveal: (m) => `You chose m = ${fmt(m, 3)}. Exactly: m = ln(100/37) ≈ 0.994.`,
        plot: { x: [0.1, 4], y: [0, 100], xLabel: 'quantal content m', yLabel: 'failures per 100', series: () => [curve((m) => 100 * exp(-m), 0.1, 4)], dots: (m) => [[m, 100 * exp(-m)]], guides: [37] },
        why: r`$P(0)=e^{-m}$. Del Castillo and Katz showed this estimate agrees with mean EPP ÷ mean mEPP: release is quantal.`,
      }),
      order('Order the steps of transmitter release.', [
        'Action potential invades the terminal',
        'Voltage-gated Ca²⁺ channels open',
        'Ca²⁺ binds synaptotagmin',
        'SNARE complex drives vesicle fusion',
        'Transmitter diffuses and binds receptors',
        'Vesicle membrane is retrieved by endocytosis',
      ], 'Ca²⁺ couples the spike to fusion.'),
      pick('Pick every true statement.', [
        ['Lowering Ca²⁺ shrinks EPPs but not mEPPs', true],
        ['Release grows roughly as the fourth power of Ca²⁺ at low levels', true],
        ['Botulinum toxin works by blocking postsynaptic receptors', false],
        ['Each spike always releases the same number of vesicles', false],
      ], 'Release is probabilistic and Ca²⁺-dependent.'),
    ],
  },
  {
    id: 'neuro-u3-3-3',
    title: 'Adding Up EPSPs',
    intro: 'Time a second EPSP to reach 8 mV, then classify receptors.',
    rounds: [
      dial({
        prompt: r`Each EPSP peaks at 5 mV and decays with $\tau=20$ ms. Set the interval so the second peak reaches **8.0 mV**.`,
        label: 'interval', unit: ' ms', range: [1, 60], step: 0.05, start: 40,
        value: sum2, target: 8, tol: 0.05,
        readout: (t) => `combined peak = ${fmt(sum2(t), 2)} mV`,
        reveal: (t) => `You chose ${fmt(t, 2)} ms. Exactly: 5e^(−t/20) = 3 gives t = 20 ln(5/3) ≈ 10.2 ms.`,
        plot: { x: [1, 60], y: [5, 10], xLabel: 'interval (ms)', yLabel: 'peak (mV)', series: () => [curve(sum2, 1, 60)], dots: (t) => [[t, sum2(t)]], guides: [8] },
        why: 'Temporal summation: inputs closer together than the membrane time constant add before decaying.',
      }),
      sort('Ionotropic or metabotropic?', ['Ionotropic', 'Metabotropic'], [
        ['AMPA receptor', 0],
        ['Muscarinic ACh receptor', 1],
        ['GABA_A receptor', 0],
        ['GABA_B receptor', 1],
        ['Nicotinic ACh receptor', 0],
        ['D1 dopamine receptor', 1],
      ], 'Channel versus G-protein.'),
      match('Match each receptor to its approximate reversal potential.', [
        ['AMPA (mixed cations)', 'About 0 mV'],
        ['GABA_A (Cl⁻) in an adult neuron', 'About −65 to −70 mV'],
        ['GIRK K⁺ channel opened by GABA_B', 'About −90 mV'],
        ['GABA_A in an immature neuron', 'Above rest, so depolarising'],
      ], 'Sign depends on E_rev relative to threshold.'),
    ],
  },
  {
    id: 'neuro-u3-3-4',
    title: 'Occupying Receptors',
    intro: 'Set a ligand concentration for 80% receptor occupancy, then match transmitter systems to their sources.',
    rounds: [
      dial({
        prompt: r`Occupancy is $\theta=[L]/([L]+K_d)$. Set $[L]$ (in units of $K_d$) to occupy **80%** of receptors.`,
        label: '[L]/K_d', range: [0.1, 20], step: 0.01, start: 1,
        value: (x) => (100 * x) / (x + 1), target: 80, tol: 0.5,
        readout: (x) => `occupancy = ${fmt((100 * x) / (x + 1), 1)}%`,
        reveal: (x) => `You chose ${fmt(x, 2)} K_d. Exactly: 0.8 = x/(x+1) gives x = 4.`,
        plot: { x: [0.1, 20], y: [0, 100], xLabel: '[L] / K_d', yLabel: 'occupancy (%)', series: () => [curve((x) => (100 * x) / (x + 1), 0.1, 20)], dots: (x) => [[x, (100 * x) / (x + 1)]], guides: [80] },
        why: 'Occupancy saturates: going from 80% to 90% needs more than double the concentration (4 → 9 K_d). This is a concept of pharmacology, not a dosing rule.',
      }),
      match('Match each monoamine to its main source.', [
        ['Dopamine', 'Substantia nigra and ventral tegmental area'],
        ['Noradrenaline', 'Locus coeruleus'],
        ['Serotonin', 'Raphe nuclei'],
        ['Histamine', 'Tuberomammillary nucleus'],
      ], 'Small nuclei, widespread projections.'),
      sort('How does each agent act? (Concepts only.)', ['Blocks reuptake', 'Acts on a receptor', 'Blocks breakdown'], [
        ['Selective serotonin reuptake inhibitor', 0],
        ['Benzodiazepine at GABA_A', 1],
        ['Acetylcholinesterase inhibitor', 2],
        ['Cocaine at the dopamine transporter', 0],
        ['Nicotine at nicotinic receptors', 1],
      ], 'Drugs act at every step from synthesis to clearance.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'neuro-u4-4-1',
    title: 'Doubling the Brightness',
    intro: 'Use Stevens’ power law to find how much light doubles perceived brightness, then sort receptors by adaptation.',
    rounds: [
      dial({
        prompt: r`Brightness grows as $S=I^{0.33}$. Set the intensity factor that makes the light look **twice** as bright.`,
        label: 'I factor', unit: '×', range: [1, 20], step: 0.01, start: 3,
        value: (I) => I ** 0.33, target: 2, tol: 0.02,
        readout: (I) => `perceived brightness ×${fmt(I ** 0.33, 3)}`,
        reveal: (I) => `You chose ${fmt(I, 2)}×. Exactly: 2^(1/0.33) ≈ 8.17×.`,
        plot: { x: [1, 20], y: [1, 3], xLabel: 'intensity factor', yLabel: 'brightness factor', series: () => [curve((I) => I ** 0.33, 1, 20)], dots: (I) => [[I, I ** 0.33]], guides: [2] },
        why: 'Compressive exponents let senses span huge ranges: an eightfold increase in light looks only twice as bright.',
      }),
      sort('Rapidly or slowly adapting?', ['Rapidly adapting', 'Slowly adapting'], [
        ['Pacinian corpuscle', 0],
        ['Merkel disc', 1],
        ['Meissner corpuscle', 0],
        ['Ruffini ending', 1],
        ['Hair follicle receptor', 0],
      ], 'Change detectors versus steady-state reporters.'),
      pick('Pick every true statement.', [
        ['Weber’s law says the JND is a fixed fraction of the stimulus', true],
        ['Modality is coded mainly by which pathway is active', true],
        ['Receptor potentials are all-or-none', false],
        ['Pressing on the eye can make you see light', true],
      ], 'Labelled lines and graded receptor potentials.'),
    ],
  },
  {
    id: 'neuro-u4-4-2',
    title: 'One Degree of Vision',
    intro: 'Find the distance at which a thumb covers 1°, then trace the visual pathway.',
    rounds: [
      dial({
        prompt: r`Set the viewing distance at which a **2 cm** object covers exactly **1°** of visual angle.`,
        label: 'distance', unit: ' m', range: [0.2, 3], step: 0.001, start: 0.5,
        value: thumbDeg, target: 1, tol: 0.02,
        readout: (d) => `visual angle = ${fmt(thumbDeg(d), 3)}°`,
        reveal: (d) => `You chose ${fmt(d, 3)} m. Exactly: d = 0.01/tan(0.5°) ≈ 1.146 m.`,
        plot: { x: [0.2, 3], y: [0, 6], xLabel: 'distance (m)', yLabel: 'angle (degrees)', series: () => [curve(thumbDeg, 0.2, 3)], dots: (d) => [[d, thumbDeg(d)]], guides: [1] },
        why: '1° covers about 0.29 mm of retina; the fovea spans only a few degrees, so we move our eyes to inspect detail.',
      }),
      order('Order the visual pathway from light to cortex.', [
        'Photoreceptors',
        'Bipolar cells',
        'Retinal ganglion cells',
        'Optic chiasm',
        'Lateral geniculate nucleus',
        'Primary visual cortex (V1)',
      ], 'Retina → thalamus → V1.'),
      match('Match each lesion to its visual field loss.', [
        ['Left optic nerve', 'Blindness in the left eye'],
        ['Centre of the optic chiasm', 'Loss of both temporal half-fields'],
        ['Right optic tract', 'Loss of the left half-field in both eyes'],
        ['Right V1 (whole)', 'Left half-field loss, often sparing the centre'],
      ], 'Crossing at the chiasm explains the patterns.'),
    ],
  },
  {
    id: 'neuro-u4-4-3',
    title: 'Where Is That Sound?',
    intro: 'Find the direction that gives a half-millisecond interaural delay, then match the parts of the ear.',
    rounds: [
      dial({
        prompt: r`Ears are 0.2 m apart and sound travels at 343 m/s. Set the source direction that gives an interaural time difference of **0.50 ms**.`,
        label: 'azimuth', unit: '°', range: [0, 90], step: 0.1, start: 10,
        value: itd, target: 0.5, tol: 0.01,
        readout: (a) => `ITD = ${fmt(itd(a), 3)} ms`,
        reveal: (a) => `You chose ${fmt(a, 1)}°. Exactly: sin θ = 0.5 × 10⁻³ × 343 / 0.2 = 0.8575, θ ≈ 59.0°.`,
        plot: { x: [0, 90], y: [0, 0.7], xLabel: 'azimuth (degrees)', yLabel: 'ITD (ms)', series: () => [curve(itd, 0, 90)], dots: (a) => [[a, itd(a)]], guides: [0.5] },
        why: 'The medial superior olive compares arrival times with microsecond precision for low-frequency sounds.',
      }),
      match('Match each structure to its role.', [
        ['Middle-ear ossicles', 'Match air to cochlear fluid impedance'],
        ['Basilar membrane', 'Separates frequencies by place'],
        ['Outer hair cells', 'Amplify vibration by changing length'],
        ['Semicircular canals', 'Sense angular acceleration of the head'],
        ['Otolith organs', 'Sense linear acceleration and tilt'],
      ], 'Hearing and balance both use hair cells.'),
      sort('Where on the basilar membrane is each frequency heard?', ['Near the base', 'Near the apex'], [
        ['16 kHz whistle', 0],
        ['100 Hz hum', 1],
        ['8 kHz cymbal', 0],
        ['200 Hz bass note', 1],
      ], 'Stiff, narrow base for high; floppy apex for low.'),
    ],
  },
  {
    id: 'neuro-u4-4-4',
    title: 'Two Kinds of Pain',
    intro: 'Set the C-fibre speed that separates first and second pain by half a second, then trace the pathways.',
    rounds: [
      dial({
        prompt: r`A toe is 1.0 m from the spinal cord; Aδ fibres conduct at 20 m/s. Set the C-fibre speed so second pain arrives **500 ms** after first pain.`,
        label: 'v_C', unit: ' m/s', range: [0.5, 5], step: 0.001, start: 4,
        value: (v) => 1000 / v - 50, target: 500, tol: 5,
        readout: (v) => `gap = ${fmt(1000 / v - 50, 0)} ms`,
        reveal: (v) => `You chose ${fmt(v, 3)} m/s. Exactly: 1/v = 0.55 s, v ≈ 1.82 m/s.`,
        plot: { x: [0.5, 5], y: [0, 2000], xLabel: 'C-fibre speed (m/s)', yLabel: 'gap (ms)', series: () => [curve((v) => 1000 / v - 50, 0.5, 5)], dots: (v) => [[v, 1000 / v - 50]], guides: [500] },
        why: 'Thin unmyelinated C fibres carry slow, burning second pain; myelinated Aδ fibres carry sharp first pain.',
      }),
      sort('After a cut through the left half of the spinal cord, what is lost below the lesion?', ['Left side', 'Right side'], [
        ['Fine touch', 0],
        ['Pain', 1],
        ['Vibration sense', 0],
        ['Temperature', 1],
        ['Position sense', 0],
      ], 'Dorsal columns cross in the medulla; spinothalamic fibres cross at once.'),
      pick('Pick every true statement about pain.', [
        ['Rubbing a bump can reduce pain through dorsal-horn gating', true],
        ['Pain always matches the amount of tissue damage', false],
        ['Descending pathways from the periaqueductal grey can suppress pain', true],
        ['Heart pain can be referred to the left arm', true],
      ], 'Pain is modulated at many levels.'),
    ],
  },
  {
    id: 'neuro-u4-4-5',
    title: 'Codes for Smell',
    intro: 'Find how many receptor types give a thousand odour codes, then match tastes to their receptors.',
    rounds: [
      dial({
        prompt: r`If each receptor type is simply on or off, $N$ types give $2^N-1$ distinct non-empty patterns. Set $N$ to give at least **1000** (and the smallest such N).`,
        label: 'N', range: [1, 20], step: 1, start: 4,
        value: (n) => 2 ** n - 1, target: 1023, tol: 0.5,
        readout: (n) => `${fmt(2 ** n - 1, 0)} patterns`,
        reveal: (n) => `You chose N = ${n}. 2⁹ − 1 = 511 is too few; 2¹⁰ − 1 = 1023 is the first above 1000.`,
        why: 'Real receptors respond in graded ways, so the true coding space is far larger than this on/off count. With about 400 receptor types, humans can discriminate a very large number of odours.',
      }),
      match('Match each taste to its main transduction mechanism.', [
        ['Sweet', 'T1R2 + T1R3 receptor'],
        ['Umami', 'T1R1 + T1R3 receptor'],
        ['Bitter', 'T2R receptor family'],
        ['Salty', 'Na⁺ through ENaC'],
        ['Sour', 'Protons through OTOP1'],
      ], 'Three GPCR tastes, two channel tastes.'),
      order('Order the olfactory pathway.', [
        'Odorant binds a receptor on an olfactory neuron',
        'Golf raises cAMP and opens cation channels',
        'Axons converge on a glomerulus in the bulb',
        'Mitral cells project to piriform cortex',
      ], 'No thalamic relay on the way to piriform cortex.'),
    ],
  },
];
