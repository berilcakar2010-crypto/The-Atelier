import type { CourseSpec } from '../build';

/**
 * Stochastic Processes: discrete-time Markov chains, Poisson processes,
 * continuous-time Markov chains, martingales, Brownian motion and an
 * introduction to stochastic calculus. Built to the full standard (lesson,
 * guided steps, six questions and a lab game per topic).
 *
 * Scope follows Kyle Siegrist’s Probability, Mathematical Statistics,
 * Stochastic Processes (“Random”, CC BY 2.0); wording, examples and questions
 * are original. Every numeric answer is recomputed by
 * docs/verification/stochastic_processes_check.py.
 * Verification: docs/verification/stochastic-processes.md.
 */
const T = (unit: string, titles: string[], minutes = 55) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const stochasticProcesses: CourseSpec = {
  subject: {
    id: 'sp',
    name: 'Stochastic Processes',
    shortName: 'Stoch. Processes',
    description: 'Random processes in time: discrete-time Markov chains and their long-run behaviour; Poisson processes, thinning and compound sums; continuous-time Markov chains, queues and generators; martingales, stopping times and convergence; Brownian motion, hitting times and geometric Brownian motion; and an introduction to quadratic variation, the Itô integral and Itô’s formula.',
    level: 'Graduate',
    category: 'Mathematics',
    objectives: [
      'Compute n-step probabilities, classify states and find stationary distributions of Markov chains.',
      'Model arrivals with Poisson processes, including thinning, superposition, time-varying rates and compound sums.',
      'Describe continuous-time chains by generators and analyse birth–death chains and queues.',
      'Recognise martingales and use optional stopping, Wald’s identity and the convergence theorem.',
      'Use the defining properties of Brownian motion, the reflection principle and geometric Brownian motion.',
      'Compute quadratic variation, Itô integrals and apply Itô’s formula to simple SDEs.',
    ],
    scope: 'Six units at beginning graduate level, after Probability Theory. Measure-theoretic constructions, general renewal theory and existence theorems for SDEs are outside the course.',
    priorKnowledge: 'Probability Theory (conditional expectation, the normal, exponential and Poisson distributions) and Linear Algebra.',
    targetProficiency: 'A first graduate course in stochastic processes for mathematics, statistics, finance and engineering students.',
    weeklyHours: 6,
    emblem: 'curve',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-prob', courseId: 'stochastic-processes', levels: ['graduate'] },
    references: [
      { id: 'sp-ref-siegrist', title: 'Probability, Mathematical Statistics, Stochastic Processes', author: 'Kyle Siegrist, University of Alabama in Huntsville (CC BY 2.0)', url: 'https://www.randomservices.org/random/', note: 'Every topic cites a chapter and its sections.' },
    ],
  },
  courseId: 'sp-c',
  courseTitle: 'Stochastic Processes',
  courseSummary: 'Six units from Markov chains to Itô’s formula, with every answer recomputed.',
  units: [
    {
      id: 'sp-u1', code: '1', title: 'Discrete-Time Markov Chains',
      summary: 'Transition matrices, classification of states, and stationary distributions.',
      rationale: 'Markov chains are the simplest processes with memory, and the model behind most of the course.',
      objectives: ['Compute n-step probabilities with matrix powers.', 'Classify states as recurrent or transient and find periods.', 'Find stationary distributions and use the ergodic theorem.'],
      terms: ['transition matrix', 'Chapman–Kolmogorov', 'recurrent', 'transient', 'period', 'stationary distribution'],
      topics: T('1', ['Transition Matrices and n-Step Probabilities', 'Recurrence, Transience and Periodicity', 'Stationary and Limiting Distributions']),
    },
    {
      id: 'sp-u2', code: '2', title: 'Poisson Processes', prereqs: ['sp-u1'],
      summary: 'Exponential gaps and Poisson counts, thinning and superposition, and generalisations.',
      rationale: 'Random arrivals in continuous time are everywhere, and their simplest model has exact answers.',
      objectives: ['Use exponential interarrivals and Poisson counts.', 'Split and merge Poisson processes.', 'Handle time-varying rates and compound sums.'],
      terms: ['Poisson process', 'memoryless', 'thinning', 'superposition', 'mean function', 'compound Poisson'],
      topics: T('2', ['Exponential Interarrivals and Poisson Counts', 'Thinning and Superposition', 'Compound and Non-homogeneous Poisson Processes']),
    },
    {
      id: 'sp-u3', code: '3', title: 'Continuous-Time Markov Chains', prereqs: ['sp-u2'],
      summary: 'Generators and transition functions, birth–death chains and queues, and stationary distributions.',
      rationale: 'Combining Markov chains with exponential clocks models queues, reactions and reliability.',
      objectives: ['Read a generator and compute P(t) = e^(tQ).', 'Analyse birth–death chains and the M/M/1 queue.', 'Solve πQ = 0.'],
      terms: ['generator', 'holding time', 'jump chain', 'birth–death chain', 'utilisation', 'Little’s law'],
      topics: T('3', ['Generators and Transition Matrices', 'Birth–Death Chains and Queues', 'Stationary Distributions in Continuous Time']),
    },
    {
      id: 'sp-u4', code: '4', title: 'Martingales', prereqs: ['sp-u1'],
      summary: 'Fair games, stopping times and optional stopping, inequalities and convergence.',
      rationale: 'Martingales turn hard probability questions into one-line expectation arguments.',
      objectives: ['Recognise martingales from random walks, products and urns.', 'Apply optional stopping and Wald’s identity.', 'Use Doob’s inequality and the convergence theorem.'],
      terms: ['martingale', 'filtration', 'stopping time', 'optional stopping', 'Wald’s identity', 'Pólya urn'],
      topics: T('4', ['Martingales: Definition and Examples', 'Stopping Times and Optional Stopping', 'Martingale Inequalities and Convergence']),
    },
    {
      id: 'sp-u5', code: '5', title: 'Brownian Motion', prereqs: ['sp-u4'],
      summary: 'Standard Brownian motion, the reflection principle and hitting times, the Brownian bridge and geometric Brownian motion.',
      rationale: 'Brownian motion is the continuous limit of random walks and the basic model of noise.',
      objectives: ['Use independent normal increments and the covariance min(s, t).', 'Compute hitting probabilities with the reflection principle.', 'Work with the Brownian bridge and geometric Brownian motion.'],
      terms: ['Brownian motion', 'scaling', 'reflection principle', 'hitting time', 'Brownian bridge', 'geometric Brownian motion'],
      topics: T('5', ['Standard Brownian Motion', 'Reflection Principle and Hitting Times', 'Brownian Bridge and Geometric Brownian Motion']),
    },
    {
      id: 'sp-u6', code: '6', title: 'Introduction to Stochastic Calculus', prereqs: ['sp-u5'],
      summary: 'Quadratic variation, the Itô integral and Itô’s formula.',
      rationale: 'Integrating against Brownian motion needs a new calculus, the language of modern finance and physics.',
      objectives: ['Compute quadratic variation.', 'Use the Itô isometry and compute basic Itô integrals.', 'Apply Itô’s formula to solve simple SDEs.'],
      terms: ['quadratic variation', 'Itô integral', 'Itô isometry', 'Itô’s formula', 'SDE', 'Ornstein–Uhlenbeck'],
      topics: T('6', ['Quadratic Variation', 'The Itô Integral', 'Itô’s Formula']),
    },
  ],
};
