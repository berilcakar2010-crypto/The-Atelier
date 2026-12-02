import type { CourseSpec } from '../build';

/**
 * Neuroscience: the nervous system from ion channels to cognition. Brought to
 * the full standard (lesson, guided steps, six questions and a lab game per
 * topic).
 *
 * Scope follows Purves et al., Neuroscience (2nd ed., free on the NCBI
 * Bookshelf), OpenStax Biology 2e (chapters 35–36) and Anatomy and Physiology
 * 2e (chapters 12–16); wording is original. Verification:
 * docs/verification/neuroscience.md.
 */
export const neuroscience: CourseSpec = {
  subject: {
    id: 'neuro',
    name: 'Neuroscience',
    shortName: 'Neuroscience',
    description: 'The nervous system from molecules to behaviour: neurons, signalling, synapses, sensory and motor systems, development, plasticity and cognition.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Describe how the nervous system is organised and how it is studied.',
      'Explain resting potentials and action potentials from ion gradients and channels.',
      'Explain synaptic transmission and the main neurotransmitter systems.',
      'Trace how sensory receptors turn stimuli into neural signals and how the brain processes them.',
      'Describe how spinal circuits, cortex, basal ganglia and cerebellum control movement.',
      'Explain how neural circuits develop and how experience changes synapses.',
      'Relate brain systems to hormones, sleep, emotion and memory.',
      'Evaluate evidence on attention, language, decision making and consciousness.',
    ],
    scope: 'Eight units: foundations; neuronal signalling; synaptic transmission; sensory systems; motor systems; development and plasticity; brain and behaviour; cognitive neuroscience.',
    priorKnowledge: 'Introductory cell biology and chemistry; basic algebra and logarithms help with the electrical parts.',
    targetProficiency: 'A full first university course in neuroscience, preparing for computational, cognitive or clinical neuroscience.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-neuro', courseId: 'neuroscience', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'neuro-ref-purves', title: 'Neuroscience (2nd ed.)', author: 'D. Purves, G. J. Augustine, D. Fitzpatrick et al. (Sinauer, 2001; free on the NCBI Bookshelf)', url: 'https://www.ncbi.nlm.nih.gov/books/NBK10799/', note: 'The core textbook for every unit.' },
      { id: 'neuro-ref-osbio', title: 'Biology 2e', author: 'M. A. Clark, M. Douglas and J. Choi (OpenStax; CC BY-NC-SA 4.0)', url: 'https://openstax.org/details/books/biology-2e', note: 'Chapters 35–36: the nervous system and sensory systems.' },
      { id: 'neuro-ref-osap', title: 'Anatomy and Physiology 2e', author: 'J. G. Betts, K. A. Young, J. A. Wise et al. (OpenStax; CC BY-NC-SA 4.0)', url: 'https://openstax.org/details/books/anatomy-and-physiology-2e', note: 'Chapters 12–16: nervous tissue, anatomy, senses, autonomic system, neurological exam.' },
      { id: 'neuro-ref-kandel', title: 'Principles of Neural Science (6th ed.)', author: 'E. R. Kandel, J. D. Koester, S. H. Mack and S. A. Siegelbaum (McGraw Hill, 2021)' },
    ],
  },
  courseId: 'neuro-c',
  courseTitle: 'Neuroscience',
  courseSummary: 'Eight units from ion channels to consciousness.',
  units: [
    {
      id: 'neuro-u1', code: '1', title: 'Foundations',
      summary: 'How neuroscience is done, how the nervous system is organised, and the cells it is made of.',
      rationale: 'Every later topic assumes the map of the nervous system and the cast of cells.',
      objectives: ['Describe the main methods of neuroscience and what each can show.', 'Name the divisions of the nervous system.', 'Distinguish neurons and the types of glia.', 'Locate the major brain regions.'],
      terms: ['central nervous system', 'peripheral nervous system', 'neuron', 'glia', 'cortex', 'brainstem'],
      topics: [
        { t: '1.1|History and Methods of Neuroscience', minutes: 50 },
        { t: '1.2|Organisation of the Nervous System', minutes: 50 },
        { t: '1.3|Neurons and Glia', minutes: 55 },
        { t: '1.4|Neuroanatomy Overview', minutes: 60 },
      ],
    },
    {
      id: 'neuro-u2', code: '2', title: 'Neuronal Signalling',
      summary: 'Membrane potentials, action potentials, ion channels and conduction.',
      rationale: 'Electrical signalling is the common language of every neuron.',
      prereqs: ['neuro-u1'],
      objectives: ['Compute equilibrium potentials with the Nernst equation.', 'Explain the action potential from voltage-gated conductances.', 'Relate channel structure to selectivity and gating.', 'Explain how myelin speeds conduction.'],
      terms: ['resting potential', 'Nernst potential', 'depolarisation', 'refractory period', 'voltage-gated channel', 'saltatory conduction'],
      topics: [
        { t: '2.1|Resting Membrane Potential', minutes: 60 },
        { t: '2.2|Action Potentials', minutes: 60 },
        { t: '2.3|Ion Channels', minutes: 55 },
        { t: '2.4|Propagation and Myelination', minutes: 55 },
      ],
    },
    {
      id: 'neuro-u3', code: '3', title: 'Synaptic Transmission',
      summary: 'Electrical and chemical synapses, transmitter release, receptors and transmitter systems.',
      rationale: 'Synapses are where neurons compute and where most drugs and diseases act.',
      prereqs: ['neuro-u2'],
      objectives: ['Compare electrical and chemical synapses.', 'Describe calcium-triggered, quantal release.', 'Distinguish ionotropic and metabotropic receptors and EPSPs from IPSPs.', 'Describe the main transmitter systems.'],
      terms: ['synapse', 'quantal release', 'EPSP', 'IPSP', 'ionotropic receptor', 'metabotropic receptor', 'neuromodulator'],
      topics: [
        { t: '3.1|Chemical and Electrical Synapses', minutes: 50 },
        { t: '3.2|Neurotransmitter Release', minutes: 55 },
        { t: '3.3|Receptors and Postsynaptic Potentials', minutes: 60 },
        { t: '3.4|Neurotransmitter Systems', minutes: 55 },
      ],
    },
    {
      id: 'neuro-u4', code: '4', title: 'Sensory Systems',
      summary: 'Transduction, vision, hearing and balance, touch and pain, taste and smell.',
      rationale: 'Sensory systems show how physical energy becomes neural code.',
      prereqs: ['neuro-u3'],
      objectives: ['Describe receptor potentials and adaptation.', 'Trace the visual pathway from retina to cortex.', 'Explain cochlear frequency coding and the vestibular system.', 'Explain touch, pain and their modulation.', 'Describe taste and smell transduction.'],
      terms: ['transduction', 'receptive field', 'photoreceptor', 'hair cell', 'tonotopy', 'nociceptor', 'olfactory receptor'],
      topics: [
        { t: '4.1|Sensory Transduction', minutes: 50 },
        { t: '4.2|Vision', minutes: 65 },
        { t: '4.3|Audition and the Vestibular System', minutes: 60 },
        { t: '4.4|Somatosensation and Pain', minutes: 55 },
        { t: '4.5|Chemical Senses', minutes: 50 },
      ],
    },
    {
      id: 'neuro-u5', code: '5', title: 'Motor Systems',
      summary: 'Motor units and reflexes, motor cortex, basal ganglia and cerebellum.',
      rationale: 'All behaviour ends in muscle contraction, coordinated by a hierarchy of circuits.',
      prereqs: ['neuro-u4'],
      objectives: ['Explain motor units, recruitment and spinal reflexes.', 'Describe how motor cortex encodes movement.', 'Explain the direct and indirect pathways of the basal ganglia.', 'Explain the cerebellum’s role in timing and error correction.'],
      terms: ['motor unit', 'stretch reflex', 'corticospinal tract', 'population vector', 'direct pathway', 'Purkinje cell'],
      topics: [
        { t: '5.1|Spinal Circuits and Reflexes', minutes: 55 },
        { t: '5.2|Motor Cortex', minutes: 55 },
        { t: '5.3|Basal Ganglia', minutes: 55 },
        { t: '5.4|Cerebellum', minutes: 55 },
      ],
    },
    {
      id: 'neuro-u6', code: '6', title: 'Development and Plasticity',
      summary: 'Building the nervous system, wiring it up, and changing it with experience.',
      rationale: 'The brain is built by genes and shaped by activity throughout life.',
      prereqs: ['neuro-u5'],
      objectives: ['Describe neural induction, neurogenesis and migration.', 'Explain growth-cone guidance cues.', 'Explain critical periods with ocular dominance as the example.', 'Explain LTP, LTD and their links to learning.'],
      terms: ['neural tube', 'growth cone', 'netrin', 'critical period', 'ocular dominance', 'long-term potentiation', 'NMDA receptor'],
      topics: [
        { t: '6.1|Neural Development', minutes: 55 },
        { t: '6.2|Axon Guidance', minutes: 50 },
        { t: '6.3|Critical Periods', minutes: 50 },
        { t: '6.4|Synaptic Plasticity and Learning', minutes: 60 },
      ],
    },
    {
      id: 'neuro-u7', code: '7', title: 'Brain and Behaviour',
      summary: 'Hypothalamus and hormones, sleep and circadian rhythms, emotion and memory systems.',
      rationale: 'These systems link neurons to motivation, state and experience.',
      prereqs: ['neuro-u6'],
      objectives: ['Describe hypothalamic control of the pituitary and autonomic system.', 'Explain sleep stages and the circadian clock.', 'Describe the circuits of fear and reward.', 'Distinguish memory systems and their brain regions.'],
      terms: ['hypothalamus', 'HPA axis', 'suprachiasmatic nucleus', 'REM sleep', 'amygdala', 'hippocampus', 'declarative memory'],
      topics: [
        { t: '7.1|Neuroendocrine Control', minutes: 50 },
        { t: '7.2|Sleep and Rhythms', minutes: 55 },
        { t: '7.3|Emotion', minutes: 50 },
        { t: '7.4|Memory Systems', minutes: 55 },
      ],
    },
    {
      id: 'neuro-u8', code: '8', title: 'Cognitive Neuroscience',
      summary: 'Attention, language, decision making and consciousness.',
      rationale: 'These are the questions that bring most people to neuroscience, and where evidence must be weighed most carefully.',
      prereqs: ['neuro-u7'],
      objectives: ['Explain how attention changes neural responses.', 'Describe the brain networks for language and the evidence from aphasia.', 'Describe evidence accumulation models of decisions.', 'Compare scientific theories of consciousness and the evidence for each.'],
      terms: ['selective attention', 'neglect', 'aphasia', 'lateralisation', 'drift–diffusion', 'neural correlate of consciousness'],
      topics: [
        { t: '8.1|Attention', minutes: 50 },
        { t: '8.2|Language', minutes: 50 },
        { t: '8.3|Decision Making', minutes: 55 },
        { t: '8.4|Consciousness', minutes: 55 },
      ],
    },
  ],
};
