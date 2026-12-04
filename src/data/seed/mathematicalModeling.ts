import type { CourseSpec } from '../build';

/**
 * Mathematical Modeling: the modelling cycle and estimation, dimensional
 * analysis and scaling, discrete and continuous dynamical models, population
 * and epidemic models, stochastic and agent-based models, and fitting,
 * validation and sensitivity. Built to the full standard (lesson, guided
 * steps, six questions and a lab game per topic).
 *
 * Scope follows Hiroki Sayama’s Introduction to the Modeling and Analysis of
 * Complex Systems (CC BY-NC-SA 3.0) and Jeffrey Chasnov’s Mathematical
 * Biology (CC BY 3.0), both on LibreTexts; wording, examples and questions
 * are original. Epidemic models are treated as mathematics only, with no
 * medical content. Every numeric answer is recomputed by
 * docs/verification/mathematical_modeling_check.py.
 * Verification: docs/verification/mathematical-modeling.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const mathematicalModeling: CourseSpec = {
  subject: {
    id: 'mod',
    name: 'Mathematical Modeling',
    shortName: 'Mathematical Modeling',
    description: 'Turning real problems into mathematics and judging the result: the modelling cycle and order-of-magnitude estimation; dimensional analysis, the Buckingham π theorem and scaling; difference equations, differential equations and phase planes; logistic growth, harvesting, predator–prey and SIR models; random walks, extinction in stochastic populations and cellular automata; and least-squares fitting, model selection and sensitivity analysis.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Run the modelling cycle: state assumptions, formulate, solve, interpret and validate.',
      'Make order-of-magnitude estimates and check units.',
      'Use dimensional analysis and scaling to reduce a model to its essential parameters.',
      'Build discrete and continuous dynamical models and analyse their equilibria and stability.',
      'Model populations, harvesting, predation and the spread of an infection through a population.',
      'Use random walks, branching processes and cellular automata, and compare them with deterministic models.',
      'Fit models to data, compare them fairly and measure how sensitive conclusions are to parameters.',
    ],
    scope: 'Six units for upper-division undergraduates, after calculus and a first course in differential equations. Partial differential equation models, network models and formal statistics beyond least squares are outside the course.',
    priorKnowledge: 'Calculus, Differential Equations (first-order equations and linear systems) and basic probability.',
    targetProficiency: 'A first course in mathematical modelling for mathematics, science and engineering students.',
    weeklyHours: 5,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-appl', courseId: 'mathematical-modeling', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'mod-ref-sayama', title: 'Introduction to the Modeling and Analysis of Complex Systems', author: 'Hiroki Sayama, Binghamton University (CC BY-NC-SA 3.0)', url: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Book%3A_Introduction_to_the_Modeling_and_Analysis_of_Complex_Systems_(Sayama)', note: 'Cited by chapter for modelling, dynamical systems, cellular automata and agent-based models.' },
      { id: 'mod-ref-chasnov', title: 'Mathematical Biology', author: 'Jeffrey R. Chasnov, Hong Kong University of Science and Technology (CC BY 3.0)', url: 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Mathematical_Biology_(Chasnov)', note: 'Cited for population dynamics, stochastic population growth and epidemic models.' },
    ],
  },
  courseId: 'mod-c',
  courseTitle: 'Mathematical Modeling',
  courseSummary: 'Six units from the modelling cycle to sensitivity analysis, with every answer recomputed.',
  units: [
    {
      id: 'mod-u1', code: '1', title: 'The Modelling Cycle',
      summary: 'What a model is, how it is built and checked, and how to estimate before computing.',
      rationale: 'Every later model is judged by the cycle of assumptions, prediction and comparison with data.',
      objectives: ['Describe the steps of the modelling cycle.', 'State and test assumptions.', 'Make order-of-magnitude estimates and convert units.'],
      terms: ['model', 'assumption', 'validation', 'parameter', 'Fermi estimate', 'order of magnitude'],
      topics: T('1', ['The Modelling Cycle', 'Estimation and Units']),
    },
    {
      id: 'mod-u2', code: '2', title: 'Dimensional Analysis and Scaling', prereqs: ['mod-u1'],
      summary: 'Dimensions, the Buckingham π theorem, and rescaling a model to remove parameters.',
      rationale: 'Dimensions constrain the form of any physical law, and scaling shows which parameters really matter.',
      objectives: ['Check dimensional homogeneity.', 'Find dimensionless groups with the Buckingham π theorem.', 'Nondimensionalise a model.'],
      terms: ['dimension', 'dimensional homogeneity', 'Buckingham π theorem', 'dimensionless group', 'scale', 'nondimensionalisation'],
      topics: T('2', ['Dimensional Analysis', 'Scaling and Nondimensionalisation']),
    },
    {
      id: 'mod-u3', code: '3', title: 'Discrete and Continuous Dynamical Models', prereqs: ['mod-u1'],
      summary: 'Difference equations, differential equations, equilibria and their stability, and the phase plane.',
      rationale: 'Most models describe how a state changes, in steps or continuously, and their long-run behaviour is set by equilibria.',
      objectives: ['Find and classify fixed points of maps.', 'Find and classify equilibria of differential equations.', 'Classify equilibria of planar linear systems.'],
      terms: ['difference equation', 'fixed point', 'equilibrium', 'stability', 'phase plane', 'Jacobian'],
      topics: T('3', ['Difference Equations', 'Differential Equation Models', 'Phase Plane and Stability']),
    },
    {
      id: 'mod-u4', code: '4', title: 'Population and Epidemic Models', prereqs: ['mod-u3'],
      summary: 'Logistic growth and harvesting, predator–prey cycles, and the SIR model of spread through a population.',
      rationale: 'Population models are the classic testing ground for modelling ideas and show how feedback creates limits and cycles.',
      objectives: ['Analyse logistic growth and sustainable harvesting.', 'Analyse the Lotka–Volterra predator–prey model.', 'Use the reproduction number and the final-size equation of the SIR model.'],
      terms: ['carrying capacity', 'maximum sustainable yield', 'Lotka–Volterra model', 'SIR model', 'basic reproduction number', 'final size'],
      topics: T('4', ['Logistic Growth and Harvesting', 'Predator–Prey Models', 'SIR Models']),
    },
    {
      id: 'mod-u5', code: '5', title: 'Stochastic and Agent-Based Models', prereqs: ['mod-u3'],
      summary: 'Random walks and Monte Carlo, extinction in stochastic populations, and cellular automata.',
      rationale: 'Chance and individual behaviour matter when numbers are small or rules are local.',
      objectives: ['Analyse random walks and Monte Carlo estimates.', 'Compute extinction probabilities and compare with deterministic models.', 'Run cellular automata and agent-based rules.'],
      terms: ['random walk', 'Monte Carlo', 'birth–death process', 'extinction probability', 'cellular automaton', 'agent-based model'],
      topics: T('5', ['Random Walks and Monte Carlo', 'Stochastic Population Models', 'Cellular Automata and Agent-Based Models']),
    },
    {
      id: 'mod-u6', code: '6', title: 'Fitting, Validation and Sensitivity', prereqs: ['mod-u3'],
      summary: 'Least squares, comparing models fairly, and how sensitive conclusions are to parameters.',
      rationale: 'A model is useful only once its parameters are estimated, it is tested against data it was not fitted to, and its fragile assumptions are known.',
      objectives: ['Fit models by least squares.', 'Compare models with held-out data and information criteria.', 'Compute relative sensitivities.'],
      terms: ['least squares', 'residual', 'coefficient of determination', 'overfitting', 'AIC', 'relative sensitivity'],
      topics: T('6', ['Least-Squares Fitting', 'Validation and Model Selection', 'Sensitivity Analysis']),
    },
  ],
};
