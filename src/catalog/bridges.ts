import type { ConceptBridge } from './types';

/**
 * Concepts that live in several courses at once. One identity, several
 * interpretations; the full knowledge graph (Phase 6) will grow from these.
 */
export const BRIDGES: ConceptBridge[] = [
  {
    id: 'neural-dynamics',
    name: 'Neural dynamics',
    summary: 'How the electrical state of neurons and networks evolves in time.',
    views: [
      { courseId: 'differential-equations', angle: 'Systems of ODEs, phase portraits and stability.' },
      { courseId: 'computational-neuroscience', angle: 'Hodgkin–Huxley, integrate-and-fire and network models.' },
      { courseId: 'neuroscience', angle: 'Membrane physiology and the action potential.' },
      { courseId: 'statistical-mechanics', angle: 'Noise, populations and mean-field descriptions.' },
      { courseId: 'numerical-analysis', angle: 'Integrating stiff neuron equations reliably.' },
    ],
  },
  {
    id: 'entropy',
    name: 'Entropy',
    summary: 'A measure of disorder, of missing information and of the number of ways a state can arise.',
    views: [
      { courseId: 'thermodynamics', angle: 'Clausius entropy and the second law.' },
      { courseId: 'statistical-mechanics', angle: 'Boltzmann’s S = k ln W and ensembles.' },
      { courseId: 'information-theory', angle: 'Shannon entropy as average surprise.' },
      { courseId: 'probability-theory', angle: 'Entropy of a distribution.' },
      { courseId: 'philosophy-of-science', angle: 'The arrow of time and the meaning of probability in physics.' },
    ],
  },
  {
    id: 'optimization',
    name: 'Optimisation',
    summary: 'Finding the best choice under constraints.',
    views: [
      { courseId: 'ap-calculus-bc', angle: 'Extrema with derivatives.' },
      { courseId: 'multivariable-calculus', angle: 'Gradients, Hessians and Lagrange multipliers.' },
      { courseId: 'linear-algebra', angle: 'Least squares and quadratic forms.' },
      { courseId: 'machine-learning', angle: 'Gradient descent on a loss function.' },
      { courseId: 'ap-microeconomics', angle: 'Utility and profit maximisation.' },
      { courseId: 'control-systems', angle: 'Optimal control and controller tuning.' },
    ],
  },
  {
    id: 'consciousness',
    name: 'Consciousness',
    summary: 'Subjective experience and its relation to brains and machines.',
    views: [
      { courseId: 'neuroscience', angle: 'Neural correlates of consciousness.' },
      { courseId: 'cognitive-neuroscience', angle: 'Attention, awareness and global workspace models.' },
      { courseId: 'cognitive-psychology', angle: 'Measuring awareness in experiments.' },
      { courseId: 'philosophy-of-mind', angle: 'The hard problem and theories of mind.' },
      { courseId: 'artificial-intelligence', angle: 'Could a machine be conscious?' },
    ],
  },
  {
    id: 'membrane-transport',
    name: 'Membrane transport',
    summary: 'How substances cross cell membranes: one concept, three depths, separate mastery records.',
    views: [
      { courseId: 'ap-biology', angle: 'Cell structure: diffusion, osmosis and transport proteins.' },
      { courseId: 'cell-biology', angle: 'Membrane dynamics.' },
      { courseId: 'biophysics', angle: 'Molecular transport mechanisms and membrane biophysics.' },
      { courseId: 'computational-neuroscience', angle: 'Ion channels as conductances in the membrane equation.' },
    ],
  },
];
