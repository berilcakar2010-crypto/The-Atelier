import type { CourseSpec } from '../build';

/**
 * Optimization & Operations Research: modelling decisions, linear
 * programming and the simplex method, duality and sensitivity, integer and
 * network optimisation, convexity and KKT conditions, gradient and
 * stochastic gradient methods, and queueing and simulation. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows Christopher Griffin’s Linear Programming lecture notes
 * (Penn State MATH 484, CC BY-NC-SA 3.0 US) for modelling, linear
 * programming, convexity and KKT conditions, and the open textbook Applied
 * Combinatorics (CC BY-SA 4.0) for shortest paths and network flows, and
 * Kyle Siegrist’s Random (CC BY 2.0) for queues; wording,
 * examples and questions are original. Every numeric answer is recomputed by
 * docs/verification/optimization_check.py.
 * Verification: docs/verification/optimization.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const optimization: CourseSpec = {
  subject: {
    id: 'or',
    name: 'Optimization & Operations Research',
    shortName: 'Optimization & OR',
    description: 'Formulating and solving decision problems: decision variables, constraints and objectives; the geometry of linear programs, the simplex method, duality and sensitivity analysis; integer programming and branch and bound, shortest paths and maximum flows; convex sets and functions and the Karush–Kuhn–Tucker conditions; gradient and stochastic gradient methods; and queues and Monte Carlo simulation.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Turn a verbal decision problem into variables, constraints and an objective.',
      'Solve two-variable linear programs graphically and larger ones by the simplex method.',
      'Write the dual of a linear program, use complementary slackness and read shadow prices and ranges.',
      'Solve small integer programs by branch and bound, and network problems by Dijkstra’s algorithm and augmenting paths.',
      'Recognise convex sets and functions and apply the KKT conditions.',
      'Run gradient descent and stochastic gradient descent and predict how their step and batch size matter.',
      'Analyse a single-server queue and estimate a stochastic objective by simulation.',
    ],
    scope: 'Five units for upper-division undergraduates, after linear algebra and multivariable calculus. Interior-point methods, column generation and stochastic dynamic programming are outside the course.',
    priorKnowledge: 'Linear Algebra (matrices, systems, rank) and multivariable calculus (gradients, Hessians); basic probability for the last unit.',
    targetProficiency: 'A first course in optimisation and operations research for mathematics, engineering and economics students.',
    weeklyHours: 5,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-appl', courseId: 'optimization', levels: ['undergraduate', 'advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'or-ref-griffin', title: 'Linear Programming: Lecture Notes (version 1.8.3.1)', author: 'Christopher Griffin, Penn State MATH 484 (CC BY-NC-SA 3.0 US)', url: 'https://roam.libraries.psu.edu/system/files/e-books/MATH484-Linear_Programming.pdf', note: 'Cited for modelling, the geometry of linear programs, the simplex method, duality, convexity and the KKT conditions.' },
      { id: 'or-ref-ac', title: 'Applied Combinatorics (2017)', author: 'Open Textbook Library edition (CC BY-SA 4.0)', url: 'https://open.umn.edu/opentextbooks/textbooks/applied-combinatorics', note: 'Cited for shortest paths (chapter 12) and network flows (chapters 13 and 14).' },
      { id: 'or-ref-siegrist', title: 'Probability, Mathematical Statistics, Stochastic Processes', author: 'Kyle Siegrist, University of Alabama in Huntsville (CC BY 2.0)', url: 'https://www.randomservices.org/random/', note: 'Cited for queues (chapter 15, Markov Processes).' },
    ],
  },
  courseId: 'or-c',
  courseTitle: 'Optimization & Operations Research',
  courseSummary: 'Five units from modelling to simulation, with every answer recomputed.',
  units: [
    {
      id: 'or-u1', code: '1', title: 'Modelling Decisions',
      summary: 'Decision variables, constraints and objective functions: turning a problem in words into a mathematical program.',
      rationale: 'Every method in the course starts from a model, and a wrong model gives a precise answer to the wrong question.',
      objectives: ['Choose decision variables and write linear constraints.', 'Write and combine objective functions.', 'Recognise which models are linear.'],
      terms: ['decision variable', 'constraint', 'feasible solution', 'objective function', 'linear program', 'slack'],
      topics: T('1', ['Decision Variables and Constraints', 'Objective Functions']),
    },
    {
      id: 'or-u2', code: '2', title: 'Linear Programming', prereqs: ['or-u1'],
      summary: 'The geometry of linear programs, the simplex method, duality and sensitivity analysis.',
      rationale: 'Linear programming is the workhorse of operations research, and its theory explains what the numbers mean.',
      objectives: ['Solve two-variable programs graphically.', 'Pivot through the simplex method.', 'Write and use the dual program.', 'Read shadow prices and allowable ranges.'],
      terms: ['feasible region', 'vertex', 'simplex method', 'dual', 'shadow price', 'allowable range'],
      topics: T('2', ['Geometry of LP', 'Simplex Method', 'Duality', 'Sensitivity Analysis']),
    },
    {
      id: 'or-u3', code: '3', title: 'Integer and Network Optimisation', prereqs: ['or-u2'],
      summary: 'Integer variables and branch and bound, shortest paths and maximum flows.',
      rationale: 'Many decisions are yes-or-no or move goods through networks, and these need their own methods.',
      objectives: ['Bound and solve integer programs by branch and bound.', 'Find shortest paths with Dijkstra’s algorithm.', 'Find maximum flows and minimum cuts.'],
      terms: ['integer program', 'LP relaxation', 'branch and bound', 'Dijkstra’s algorithm', 'maximum flow', 'minimum cut'],
      topics: T('3', ['Integer Programming', 'Shortest Paths', 'Max Flow']),
    },
    {
      id: 'or-u4', code: '4', title: 'Convex Optimisation', prereqs: ['or-u2'],
      summary: 'Convex sets and functions, and the Karush–Kuhn–Tucker optimality conditions.',
      rationale: 'Convexity is what makes a local optimum global, and the KKT conditions generalise duality beyond linear programs.',
      objectives: ['Test sets and functions for convexity.', 'Apply the KKT conditions to small problems.'],
      terms: ['convex set', 'convex function', 'Hessian', 'Lagrange multiplier', 'KKT conditions', 'complementary slackness'],
      topics: T('4', ['Convex Sets and Functions', 'KKT Conditions']),
    },
    {
      id: 'or-u5', code: '5', title: 'Nonlinear and Stochastic Optimisation', prereqs: ['or-u4'],
      summary: 'Gradient descent, stochastic gradient descent, and queues and simulation.',
      rationale: 'Large and uncertain problems are solved by iterating and by sampling.',
      objectives: ['Run gradient descent and choose its step.', 'Use stochastic gradients and minibatches.', 'Analyse an M/M/1 queue and estimate by simulation.'],
      terms: ['gradient descent', 'step size', 'stochastic gradient', 'minibatch', 'utilisation', 'Little’s law'],
      topics: T('5', ['Gradient Methods', 'Stochastic Gradient Descent', 'Queueing and Simulation']),
    },
  ],
};
