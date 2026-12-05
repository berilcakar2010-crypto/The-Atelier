import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Residual error, in °C, from a 4.0 °C open-loop disturbance under loop gain G. */
export const residualError = (g: number) => 4 / (1 + g);
/** Plasma osmolarity, in mOsm/L, after adding v litres of pure water to 42 L at 290 mOsm/L. */
export const dilutedOsm = (v: number) => (42 * 290) / (42 + v);
/** Potassium equilibrium potential, in mV, for 5 mmol/L outside and `inK` inside at 37 °C. */
export const nernstK = (inK: number) => 61.5 * Math.log10(5 / inK);
/** Monosynaptic reflex latency, in ms, for an afferent conducting at v m/s over 0.8 m. */
export const reflexLatency = (v: number) => (0.8 / v) * 1000 + 0.5 + 16;
/** Active force, as a percentage of maximum, at sarcomere length L µm on the descending limb. */
export const overlapForce = (L: number) => ((3.6 - L) / 1.4) * 100;
/** Percentage of a 500-unit motor pool that is active when n units are recruited. */
export const poolActive = (n: number) => (n / 500) * 100;
/** Receptor occupancy, as a percentage, at hormone concentration c nmol/L with Kd = 2 nmol/L. */
export const occupancy = (c: number) => (c / (c + 2)) * 100;
/** Fold rise in tropic hormone when free target hormone falls to fraction f of normal. */
export const tropicFold = (f: number) => 10 ** Math.log2(1 / f);

export const HPHY_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'hphy-u1-1-1',
    title: 'Set the Gain',
    intro: 'A loop is only as good as its gain, and the gain is a number you can read off a residual error.',
    rounds: [
      dial({
        prompt: r`A disturbance would shift core temperature by 4.0 °C with the loop cut. Slide the loop gain until the remaining error falls to **0.40 °C**.`,
        label: 'loop gain', range: [1, 40], step: 0.01, start: 2,
        value: residualError, target: 0.4, tol: 0.005,
        readout: (x) => `${residualError(x).toFixed(3)} °C of error remains`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 9.00.`,
        why: '4.0/(1 + 9) = 0.40 °C, and the loop has corrected 90 % of the disturbance. Note what the dial will not do: no finite gain reaches zero error, because the error is the controller’s own input.',
      }),
      sort('Sort these statements by whether they describe negative or positive feedback.', ['Negative feedback', 'Positive feedback'], [
        ['A rise in core temperature provokes sweating', 0],
        ['A fall in blood pressure provokes vasoconstriction', 0],
        ['A rise in thyroxine suppresses thyroid-stimulating hormone', 0],
        ['Sodium entry during an action potential opens more sodium channels', 1],
        ['Platelet activation recruits further platelets', 1],
        ['Oxytocin release intensifies uterine contraction, releasing more oxytocin', 1],
      ], 'Negative loops hold a value; positive loops drive a process to completion and must be terminated by something outside themselves.'),
    ],
  },
  {
    id: 'hphy-u1-1-2',
    title: 'Dilute the Body',
    intro: 'Osmoles do not change when you drink water. Only the volume they are dissolved in does.',
    rounds: [
      dial({
        prompt: r`A 70 kg adult holds 42 L of body water at 290 mOsm/L. Slide the volume of pure water drunk until plasma osmolarity falls to **276.82 mOsm/L**.`,
        label: 'water drunk', unit: 'L', range: [0, 10], step: 0.01, start: 6,
        value: dilutedOsm, target: 276.81818, tol: 0.15,
        readout: (x) => `${dilutedOsm(x).toFixed(2)} mOsm/L`,
        reveal: (x) => `You chose ${x.toFixed(2)} L. The answer is 2.00 L.`,
        why: '12 180 mOsm in 44 L is 276.8 mOsm/L. The same 2 L as isotonic saline would leave osmolarity at 290 and stay entirely extracellular — which is the whole difference between the two infusions.',
      }),
      match('Match each marker to the compartment its dilution measures.', [
        ['Deuterated water', 'Total body water, about 42 L in a 70 kg adult'],
        ['Inulin', 'Extracellular fluid, about 14 L'],
        ['Labelled albumin', 'Plasma volume, about 3.5 L'],
        ['Total body water minus extracellular fluid', 'Intracellular volume, about 28 L and the least reliable of the four'],
        ['Plasma colloid osmotic pressure', 'The force opposing filtration across the capillary wall, about 25 mmHg'],
      ], 'Every compartment but the intracellular one is measured directly; the intracellular volume is a difference and carries both measurements’ errors.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'hphy-u2-2-1',
    title: 'Find the Equilibrium',
    intro: 'A membrane potential is a logarithm of a concentration ratio, and nothing else.',
    rounds: [
      dial({
        prompt: r`Potassium is 5 mmol/L outside the cell. Slide the intracellular concentration until the equilibrium potential reaches **−89.0 mV** at 37 °C.`,
        label: 'intracellular potassium', unit: 'mmol/L', range: [20, 200], step: 0.1, start: 40,
        value: nernstK, target: -89.0, tol: 0.3,
        readout: (x) => `${nernstK(x).toFixed(1)} mV`,
        reveal: (x) => `You chose ${x.toFixed(1)} mmol/L. The answer is 140.0 mmol/L.`,
        why: '61.5 × log10(5/140) = −89.0 mV. The resting potential of about −70 mV sits near this, which is the evidence that the resting membrane is mostly potassium-permeable rather than an assumption about it.',
      }),
      order('Put the phases of an action potential in order, starting from rest.', [
        'Depolarisation to threshold near −55 mV by summed synaptic input',
        'Voltage-gated sodium channels open and sodium entry drives the potential towards +60 mV',
        'Sodium channels inactivate as their slower gate closes',
        'Voltage-gated potassium channels open and potassium efflux repolarises the membrane',
        'The potential briefly undershoots the resting value as potassium channels close slowly',
        'Sodium inactivation gates reset and excitability returns',
      ], 'Two separate gates on the sodium channel do different jobs: activation makes the spike and inactivation ends it, which is why the refractory period tracks inactivation recovery rather than potassium conductance.'),
    ],
  },
  {
    id: 'hphy-u2-2-2',
    title: 'Time the Reflex',
    intro: 'A reflex latency is three terms added. Knowing their sizes is what makes a measured latency informative.',
    rounds: [
      dial({
        prompt: r`A monosynaptic reflex has 0.8 m of afferent, a 0.5 ms synaptic delay, and 0.8 m of efferent at 50 m/s. Slide the afferent conduction velocity until the total latency reaches **29.83 ms**.`,
        label: 'afferent conduction velocity', unit: 'm/s', range: [20, 120], step: 0.01, start: 30,
        value: reflexLatency, target: 29.83333, tol: 0.02,
        readout: (x) => `latency ${reflexLatency(x).toFixed(2)} ms`,
        reveal: (x) => `You chose ${x.toFixed(2)} m/s. The answer is 60.00 m/s.`,
        why: '13.33 + 0.5 + 16 = 29.83 ms. Notice the sizes: a whole extra synapse costs about 2 ms, while halving conduction velocity costs more than 13 ms — which is why a grossly long latency points at the axon rather than at the circuit.',
      }),
      sort('Sort these by whether they add milliseconds to a reflex latency or change whether the reflex happens at all.', ['Adds to the latency', 'Changes whether it happens'], [
        ['An extra interneuron in the pathway', 0],
        ['Loss of myelin along the afferent axon', 0],
        ['A longer limb', 0],
        ['A raised threshold at the motor neuron', 1],
        ['Too few simultaneous excitatory inputs to reach threshold', 1],
        ['A strong inhibitory input arriving at the same time', 1],
      ], 'Latency is set by conduction and synaptic delay; occurrence is set by whether summation reaches threshold. Confusing the two is the commonest error in reading a reflex study.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'hphy-u3-3-1',
    title: 'Slide the Sarcomere',
    intro: 'The descending limb of the length–tension curve is a count of myosin heads, and the count is linear.',
    rounds: [
      dial({
        prompt: r`Active force is maximal to 2.2 µm and zero at 3.6 µm, falling linearly between. Slide the sarcomere length until force falls to **42.86 %** of maximum.`,
        label: 'sarcomere length', unit: 'µm', range: [2.2, 3.6], step: 0.001, start: 2.4,
        value: overlapForce, target: 42.857, tol: 0.2,
        readout: (x) => `${overlapForce(x).toFixed(1)} % of maximal force`,
        reveal: (x) => `You chose ${x.toFixed(3)} µm. The answer is 3.000 µm.`,
        why: '(3.6 − 3.0)/1.4 = 42.9 %. Zero force at 3.6 µm is two thin filaments of 1.0 µm plus a thick filament of 1.6 µm, so the descending limb is filament geometry read directly off a graph.',
      }),
      match('Match each feature of the length–tension curve to what causes it.', [
        ['A plateau rather than a single peak', 'The bare central zone of the thick filament, about 0.2 µm wide, over which all heads stay in overlap'],
        ['A linear descending limb', 'The number of myosin heads within reach of actin falling in proportion to length'],
        ['Zero active force at 3.6 µm', 'Two 1.0 µm thin filaments plus a 1.6 µm thick filament, beyond which no head can reach'],
        ['Force falling again below 2.0 µm', 'Thin filaments from opposite ends interfering, then thick filaments meeting the Z discs'],
        ['Total tension not reaching zero at long lengths', 'Passive elastic tension from titin and connective tissue adding to the active force'],
      ], 'Every feature of the curve is a structural measurement, which is why it predicts a different optimal length in a species with longer thin filaments.'),
    ],
  },
  {
    id: 'hphy-u3-3-2',
    title: 'Recruit the Pool',
    intro: 'Force is graded by how many units are on and how fast each fires, in that order.',
    rounds: [
      dial({
        prompt: r`A muscle has 500 motor units. Slide the number recruited until **24.0 %** of the pool is active.`,
        label: 'motor units recruited', range: [0, 500], step: 1, start: 250,
        value: poolActive, target: 24, tol: 0.15,
        readout: (x) => `${poolActive(x).toFixed(1)} % of the pool active`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 120.`,
        why: '120/500 = 24 %. At an innervation ratio of 500 that is 60 000 fibres, and by the size principle they are the small fatigue-resistant ones — which is why ordinary low-force work is sustainable all day.',
      }),
      order('Put these in the order a voluntary contraction uses them as force rises from zero to maximum.', [
        'Small motor units with slow fatigue-resistant fibres begin firing slowly',
        'Those units raise their firing rates and their twitches begin to summate',
        'Larger motor units are recruited as the descending drive grows',
        'Firing rates across the pool rise towards fusion',
        'The largest, fast fatigable units are recruited last',
        'All recruited units fire fast enough for fused tetanic force',
      ], 'Recruitment and rate coding are interleaved rather than sequential, but the recruitment order itself is fixed by the motor neurons’ input resistance and cannot be chosen.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'hphy-u4-4-1',
    title: 'Occupy the Receptor',
    intro: 'One equation covers every hormone, and its shape is gentler than people expect.',
    rounds: [
      dial({
        prompt: r`A receptor has a dissociation constant of 2 nmol/L. Slide the hormone concentration until occupancy reaches **75.0 %**.`,
        label: 'hormone concentration', unit: 'nmol/L', range: [0.1, 40], step: 0.01, start: 1,
        value: occupancy, target: 75, tol: 0.2,
        readout: (x) => `${occupancy(x).toFixed(1)} % of receptors bound`,
        reveal: (x) => `You chose ${x.toFixed(2)} nmol/L. The answer is 6.00 nmol/L.`,
        why: '6/(6 + 2) = 75 %. Tripling again, to 18 nmol/L, buys only 90 % — simple binding needs an 81-fold rise to go from 10 % to 90 %, so any steeper measured curve has something else in it.',
      }),
      sort('Sort these by whether they shift a dose–response curve sideways or change its steepness.', ['Shifts it sideways', 'Changes its steepness'], [
        ['A receptor mutation that lowers the dissociation constant', 0],
        ['A competitive antagonist present at a fixed concentration', 0],
        ['A change in hormone clearance that alters the concentration reached', 0],
        ['Cooperative binding between receptor subunits', 1],
        ['A downstream threshold that must be crossed before any response', 1],
        ['Receptor dimerisation required for signalling', 1],
      ], 'Affinity moves the curve along the concentration axis; cooperativity and downstream nonlinearity change its slope. The 10-to-90 ratio distinguishes them from the figure alone.'),
    ],
  },
  {
    id: 'hphy-u4-4-2',
    title: 'Read the Axis',
    intro: 'Steep feedback is what makes a pair of hormone measurements localise a fault.',
    rounds: [
      dial({
        prompt: r`Thyroid-stimulating hormone rises tenfold for each halving of free thyroxine. Slide the remaining fraction of free thyroxine until the tropic hormone has risen **100-fold**.`,
        label: 'free thyroxine remaining', unit: '× normal', range: [0.05, 1], step: 0.001, start: 0.8,
        value: tropicFold, target: 100, tol: 1,
        readout: (x) => `tropic hormone ${tropicFold(x).toFixed(1)}× normal`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.250.`,
        why: 'Two halvings, so 10² = 100-fold. That steepness is why the tropic hormone is the more sensitive measurement, and why the pair of values localises the fault without imaging anything. It is mechanism, not advice for any individual.',
      }),
      match('Match each pattern of paired hormone measurements to where the fault lies.', [
        ['Low target hormone, high tropic hormone', 'The target gland itself, which is not answering a correct signal'],
        ['Low target hormone, low tropic hormone', 'The pituitary or hypothalamus, which has failed to respond to the low value'],
        ['High target hormone, low tropic hormone', 'The gland is overproducing and feedback is intact and suppressing the floor above'],
        ['High target hormone, high tropic hormone', 'The pituitary is overproducing, or the feedback signal is not being sensed'],
        ['A single value of a pulsatile hormone', 'Nothing, since one point on a pulse can be high or low without meaning'],
      ], 'The two-by-two table follows from the loop rather than from memorisation: ask what the floor above should have done. None of this is advice for any individual.'),
    ],
  },
];
