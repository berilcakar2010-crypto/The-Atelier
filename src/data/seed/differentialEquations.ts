import type { CourseSpec } from '../build';

/**
 * Differential Equations: first-order equations, linear equations of higher
 * order, linear systems, phase portraits and stability, Laplace transforms,
 * Fourier series and an introduction to PDEs. Brought to the full standard
 * (lesson, guided steps, six questions and a bench for every topic).
 *
 * Scope and order follow J. Lebl, Notes on Diffy Qs, and MIT 18.03SC; wording
 * is original. Verification: docs/verification/differential-equations.md.
 */
export const differentialEquations: CourseSpec = {
  subject: {
    id: 'de',
    name: 'Differential Equations',
    shortName: 'Differential Equations',
    description: 'Ordinary differential equations, linear systems and their phase portraits, transform methods, Fourier series and the classical partial differential equations.',
    level: 'AP / first-year university',
    category: 'Mathematics',
    objectives: [
      'Model change with differential equations and read direction fields.',
      'Solve separable, linear and exact first-order equations and know when solutions exist and are unique.',
      'Solve linear equations with constant coefficients and analyse mechanical and electrical oscillations.',
      'Solve linear systems with eigenvalues and the matrix exponential.',
      'Draw and classify phase portraits, linearise nonlinear systems and judge stability.',
      'Use Laplace transforms for initial-value problems with steps, impulses and convolution.',
      'Expand functions in Fourier series and solve the heat, wave and Laplace equations by separation of variables.',
    ],
    scope: 'Seven units: first-order ODEs; higher-order linear ODEs; systems; phase portraits and stability; Laplace transforms; Fourier methods; introduction to PDEs.',
    priorKnowledge: 'Single-variable calculus (AP Calculus BC level) and Linear Algebra (eigenvalues). Multivariable Calculus helps for PDEs.',
    targetProficiency: 'A first university course in ordinary differential equations, enough for mechanics, circuits, population models and neural dynamics.',
    weeklyHours: 4,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-calc', courseId: 'differential-equations', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'de-ref-lebl', title: 'Notes on Diffy Qs: Differential Equations for Engineers', author: 'J. Lebl (free; CC BY-SA 4.0 or CC BY-NC-SA 4.0), version 6.11, 2026', url: 'https://www.jirka.org/diffyqs/', note: 'Free textbook covering every unit of this course.' },
      { id: 'de-ref-1803', title: '18.03SC Differential Equations (Fall 2011)', author: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/', note: 'Free lectures, notes and problem sets.' },
      { id: 'de-ref-boyce', title: 'Elementary Differential Equations and Boundary Value Problems', author: 'W. E. Boyce & R. C. DiPrima' },
    ],
  },
  courseId: 'de-c',
  courseTitle: 'Differential Equations',
  courseSummary: 'Seven units from direction fields to the heat and wave equations.',
  units: [
    {
      id: 'de-u1', code: '1', title: 'First-Order ODEs',
      summary: 'Modelling, direction fields, separable, linear and exact equations, and existence and uniqueness.',
      rationale: 'Most models of growth, decay, mixing and cooling are first-order equations, and their methods recur everywhere later.',
      objectives: ['Write a differential equation from a description of change.', 'Sketch solutions from a direction field.', 'Solve separable, linear and exact equations.', 'Decide when an initial-value problem has a unique solution.'],
      terms: ['order', 'initial-value problem', 'direction field', 'integrating factor', 'exact equation'],
      topics: [
        { t: '1.1|Modelling with Differential Equations', minutes: 55 },
        { t: '1.2|Direction Fields', minutes: 50 },
        { t: '1.3|Separable Equations', minutes: 65 },
        { t: '1.4|Linear First-Order Equations and Integrating Factors', minutes: 65 },
        { t: '1.5|Exact Equations', minutes: 55 },
        { t: '1.6|Existence and Uniqueness', minutes: 55 },
      ],
    },
    {
      id: 'de-u2', code: '2', title: 'Higher-Order Linear ODEs',
      summary: 'Second-order linear equations, constant coefficients, forcing, and oscillations.',
      rationale: 'Springs, pendulums, circuits and resonance are all second-order linear equations.',
      prereqs: ['de-u1'],
      objectives: ['Use the superposition principle and the Wronskian.', 'Solve constant-coefficient equations from the characteristic equation.', 'Find particular solutions by undetermined coefficients and variation of parameters.', 'Analyse damping, forcing and resonance.'],
      terms: ['characteristic equation', 'Wronskian', 'particular solution', 'damping', 'resonance'],
      topics: [
        { t: '2.1|Second-Order Linear Equations', minutes: 60 },
        { t: '2.2|Homogeneous Equations with Constant Coefficients', minutes: 65 },
        { t: '2.3|Undetermined Coefficients', minutes: 65 },
        { t: '2.4|Variation of Parameters', minutes: 60 },
        { t: '2.5|Mechanical and Electrical Oscillations', minutes: 70 },
      ],
    },
    {
      id: 'de-u3', code: '3', title: 'Systems of Differential Equations',
      summary: 'First-order linear systems solved by eigenvalues, eigenvectors and the matrix exponential.',
      rationale: 'Coupled quantities (predators and prey, connected tanks, interacting neurons) form systems; linear algebra solves them.',
      prereqs: ['de-u2'],
      objectives: ['Write higher-order equations and coupled models as x′ = Ax.', 'Solve systems with real, complex and repeated eigenvalues.', 'Compute and use the matrix exponential.'],
      terms: ['linear system', 'eigenvalue method', 'fundamental matrix', 'matrix exponential'],
      topics: [
        { t: '3.1|Systems as Matrix Equations', minutes: 55 },
        { t: '3.2|The Eigenvalue Method', minutes: 70 },
        { t: '3.3|Complex and Repeated Eigenvalues', minutes: 70 },
        { t: '3.4|The Matrix Exponential', minutes: 65 },
      ],
    },
    {
      id: 'de-u4', code: '4', title: 'Phase Portraits and Stability',
      summary: 'The phase plane, classification of equilibria, linearisation, Lyapunov functions and limit cycles.',
      rationale: 'Most nonlinear equations cannot be solved by formula, but their qualitative behaviour can be read from the phase plane.',
      prereqs: ['de-u3'],
      objectives: ['Sketch phase portraits of planar systems.', 'Classify equilibria by the trace and determinant.', 'Linearise a nonlinear system at an equilibrium.', 'Use Lyapunov functions and recognise limit cycles.'],
      terms: ['phase plane', 'equilibrium', 'saddle', 'spiral', 'Jacobian', 'Lyapunov function', 'limit cycle'],
      topics: [
        { t: '4.1|The Phase Plane', minutes: 55 },
        { t: '4.2|Classification of Equilibria', minutes: 65 },
        { t: '4.3|Linearisation of Nonlinear Systems', minutes: 65 },
        { t: '4.4|Stability and Lyapunov Functions', minutes: 60 },
        { t: '4.5|Limit Cycles', minutes: 60 },
      ],
    },
    {
      id: 'de-u5', code: '5', title: 'Laplace Transforms',
      summary: 'The Laplace transform, its inverse, and its use for initial-value problems with steps, impulses and convolution.',
      rationale: 'The Laplace transform turns differential equations into algebra and handles switched and impulsive inputs naturally.',
      prereqs: ['de-u2'],
      objectives: ['Compute transforms from the definition and a table.', 'Invert transforms by partial fractions and shifting.', 'Solve initial-value problems with discontinuous and impulsive forcing.', 'Use convolution and transfer functions.'],
      terms: ['Laplace transform', 'partial fractions', 'Heaviside function', 'Dirac delta', 'convolution', 'transfer function'],
      topics: [
        { t: '5.1|The Laplace Transform', minutes: 60 },
        { t: '5.2|Inverse Transforms', minutes: 55 },
        { t: '5.3|Solving Initial-Value Problems', minutes: 65 },
        { t: '5.4|Step Functions and Impulses', minutes: 65 },
        { t: '5.5|Convolution', minutes: 60 },
      ],
    },
    {
      id: 'de-u6', code: '6', title: 'Fourier Methods',
      summary: 'Fourier series, their convergence, even and odd extensions, and orthogonal functions.',
      rationale: 'Fourier series break any periodic signal into pure tones; they are the key to solving the classical PDEs.',
      prereqs: ['de-u2'],
      objectives: ['Compute Fourier coefficients.', 'Predict the sum of a Fourier series, including at jumps.', 'Build sine and cosine series from even and odd extensions.', 'Use orthogonality to expand in other function families.'],
      terms: ['Fourier series', 'Fourier coefficient', 'Gibbs phenomenon', 'odd extension', 'orthogonality'],
      topics: [
        { t: '6.1|Fourier Series', minutes: 70 },
        { t: '6.2|Convergence and the Gibbs Phenomenon', minutes: 55 },
        { t: '6.3|Even and Odd Extensions', minutes: 55 },
        { t: '6.4|Orthogonal Functions', minutes: 55 },
      ],
    },
    {
      id: 'de-u7', code: '7', title: 'Introduction to PDEs',
      summary: 'Classification of second-order PDEs and separation of variables for the heat, wave and Laplace equations.',
      rationale: 'Diffusion, vibration and steady-state fields are described by three PDEs that Fourier series solve.',
      prereqs: ['de-u6'],
      objectives: ['Classify second-order linear PDEs.', 'Separate variables and solve the resulting eigenvalue problems.', 'Solve the heat, wave and Laplace equations on simple domains.'],
      terms: ['partial differential equation', 'boundary condition', 'separation of variables', 'heat equation', 'wave equation', 'Laplace’s equation'],
      topics: [
        { t: '7.1|Classification of PDEs', minutes: 50 },
        { t: '7.2|Separation of Variables', minutes: 65 },
        { t: '7.3|The Heat Equation', minutes: 70 },
        { t: '7.4|The Wave Equation', minutes: 70 },
        { t: '7.5|Laplace’s Equation', minutes: 60 },
      ],
    },
  ],
};
