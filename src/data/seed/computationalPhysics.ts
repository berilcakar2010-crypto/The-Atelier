import type { CourseSpec } from '../build';

/**
 * Computational Physics: integrating equations of motion (Euler, Verlet,
 * Runge–Kutta and adaptive steps), Monte Carlo methods (random numbers,
 * importance sampling, Metropolis and the Ising model), partial differential
 * equations on grids (diffusion, Laplace and wave equations, with their
 * stability limits), molecular dynamics, and quantum systems on a grid.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows Konstantinos Anagnostopoulos’s “Computational Physics”
 * (second edition; Creative Commons Attribution-ShareAlike per the Open
 * Textbook Library record) and Gould, Tobochnik and Christian’s
 * “Introduction to Computer Simulation Methods” (third edition; table of
 * contents online, no licence stated, linked only), cited by chapter;
 * wording, examples and questions are original. Every numeric answer is
 * recomputed by docs/verification/computational_physics_check.py.
 * Verification: docs/verification/computational-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const computationalPhysics: CourseSpec = {
  subject: {
    id: 'cph',
    name: 'Computational Physics',
    shortName: 'CompPhys',
    description: 'Solving physics problems numerically: integrators for equations of motion, Monte Carlo methods, partial differential equations on grids, molecular dynamics, and quantum systems on a grid, with attention to accuracy and stability.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Choose and analyse integrators for equations of motion by their order, stability and energy behaviour.',
      'Estimate integrals and thermal averages by Monte Carlo, with honest error bars.',
      'Simulate the Ising model with the Metropolis algorithm and compare with exact results.',
      'Discretise diffusion, Laplace and wave equations and respect their stability limits.',
      'Run molecular dynamics with periodic boundaries and extract temperatures and diffusion constants.',
      'Find bound states and evolve wave packets on a grid.',
    ],
    scope: 'Five units for students who have taken Numerical Analysis and Classical Mechanics. Examples are given as algorithms and numbers, not tied to one programming language. Units are stated with each example; quantum examples use ħ = m = 1 where stated.',
    priorKnowledge: 'Calculus, ordinary differential equations, basic probability, Newtonian mechanics and introductory quantum mechanics; some programming.',
    targetProficiency: 'An advanced undergraduate course in computational physics.',
    weeklyHours: 6,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'computational-physics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'cph-ref-anag', title: 'Computational Physics: A Practical Introduction to Computational Physics and Scientific Computing (second edition)', author: 'Konstantinos N. Anagnostopoulos (Creative Commons Attribution-ShareAlike, per the Open Textbook Library)', url: 'https://open.umn.edu/opentextbooks/textbooks/1331', note: 'Cited by chapter.' },
      { id: 'cph-ref-gtc', title: 'Introduction to Computer Simulation Methods: Applications to Physical Systems (third edition)', author: 'Harvey Gould, Jan Tobochnik and Wolfgang Christian (no licence stated, linked only)', url: 'https://physics.clarku.edu/sip/3e/tableofcontents.html', note: 'Cited by chapter.' },
    ],
  },
  courseId: 'cph-c',
  courseTitle: 'Computational Physics',
  courseSummary: 'Five units from the Euler method to wave packets on a grid, with every answer recomputed.',
  units: [
    {
      id: 'cph-u1', code: '1', title: 'Numerical Integration of Motion',
      summary: 'Euler methods and truncation error; Verlet and symplectic integrators; Runge–Kutta and adaptive steps.',
      rationale: 'Almost every simulation advances an equation of motion step by step, and the choice of step decides what survives.',
      objectives: ['Measure truncation error and order of accuracy.', 'Explain why symplectic integrators keep energy bounded.', 'Use Runge–Kutta methods and control the step size.'],
      terms: ['truncation error', 'order of accuracy', 'Verlet integrator', 'symplectic integrator', 'Runge–Kutta method', 'adaptive step'],
      topics: T('1', ['Euler Methods and Truncation Error', 'Verlet and Symplectic Integrators', 'Runge–Kutta and Adaptive Steps']),
    },
    {
      id: 'cph-u2', code: '2', title: 'Monte Carlo Methods', prereqs: ['cph-u1'],
      summary: 'Random numbers and Monte Carlo integration; importance sampling and the Metropolis algorithm; the Ising model.',
      rationale: 'Random sampling turns integrals in many dimensions and thermal averages into counting.',
      objectives: ['Estimate integrals and their statistical errors.', 'Build Markov chains with the Metropolis rule.', 'Simulate the two-dimensional Ising model.'],
      terms: ['pseudo-random number', 'Monte Carlo integration', 'importance sampling', 'Metropolis algorithm', 'detailed balance', 'Ising model'],
      topics: T('2', ['Random Numbers and Monte Carlo Integration', 'Importance Sampling and the Metropolis Algorithm', 'The Ising Model']),
    },
    {
      id: 'cph-u3', code: '3', title: 'Solving PDEs Numerically', prereqs: ['cph-u1'],
      summary: 'Finite differences and the diffusion equation; Laplace’s equation and relaxation; the wave equation and stability.',
      rationale: 'Fields in space and time are computed on grids, and every grid scheme has an accuracy and a stability limit.',
      objectives: ['Use explicit and implicit schemes for diffusion.', 'Solve Laplace’s equation by relaxation and over-relaxation.', 'Apply the Courant condition to waves.'],
      terms: ['finite difference', 'FTCS scheme', 'Crank–Nicolson method', 'relaxation method', 'over-relaxation', 'Courant condition'],
      topics: T('3', ['Finite Differences and the Diffusion Equation', 'Laplace’s Equation and Relaxation', 'The Wave Equation and Stability']),
    },
    {
      id: 'cph-u4', code: '4', title: 'Molecular Dynamics', prereqs: ['cph-u1', 'cph-u2'],
      summary: 'Interatomic potentials and periodic boundaries; thermostats and measuring properties.',
      rationale: 'Following every atom with Newton’s laws connects forces between molecules to temperatures, pressures and transport.',
      objectives: ['Set up Lennard-Jones systems with periodic boundaries and cutoffs.', 'Control temperature and measure diffusion and structure.'],
      terms: ['Lennard-Jones potential', 'periodic boundary conditions', 'minimum image convention', 'thermostat', 'mean squared displacement', 'radial distribution function'],
      topics: T('4', ['Interatomic Potentials and Periodic Boundaries', 'Thermostats and Measuring Properties']),
    },
    {
      id: 'cph-u5', code: '5', title: 'Quantum Systems on a Grid', prereqs: ['cph-u3'],
      summary: 'Bound states by shooting and matrix diagonalisation; time evolution of wave packets.',
      rationale: 'Most quantum problems have no closed form; a grid turns the Schrödinger equation into linear algebra.',
      objectives: ['Find bound-state energies and wave functions on a grid.', 'Evolve wave packets with norm-preserving schemes and compute tunnelling.'],
      terms: ['discretised Hamiltonian', 'shooting method', 'node theorem', 'Crank–Nicolson propagator', 'split-operator method', 'tunnelling'],
      topics: T('5', ['Bound States by Shooting and Diagonalisation', 'Time Evolution of Wave Packets']),
    },
  ],
};
