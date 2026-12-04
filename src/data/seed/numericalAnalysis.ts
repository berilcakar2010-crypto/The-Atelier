import type { CourseSpec } from '../build';

/**
 * Numerical Analysis: floating point and error, root finding,
 * interpolation, numerical differentiation and integration, numerical
 * linear algebra, ODE solvers and optimisation algorithms. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows Autar Kaw’s Numerical Methods with Applications (CC BY-NC-SA
 * 4.0), with Driscoll and Braun’s Fundamentals of Numerical Computation and
 * Persson, Franco and Sweeney Blanco’s Programming for Mathematical
 * Applications for the topics Kaw’s book does not cover; wording, examples
 * and questions are original. Every numeric answer is recomputed by
 * docs/verification/numerical_analysis_check.py.
 * Verification: docs/verification/numerical-analysis.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const numericalAnalysis: CourseSpec = {
  subject: {
    id: 'na',
    name: 'Numerical Analysis',
    shortName: 'Numerical Analysis',
    description: 'Algorithms for continuous mathematics and how their errors behave: floating-point arithmetic, conditioning and stability; bisection, fixed-point, Newton and secant iterations; polynomial and spline interpolation; finite differences and quadrature with Richardson extrapolation; Gaussian elimination, iterative solvers and eigenvalue algorithms; Euler, Runge–Kutta, stiff and adaptive ODE solvers; and gradient, Newton and line-search methods for optimisation.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Explain floating-point numbers, round-off and truncation error, conditioning and stability.',
      'Find roots with bisection, fixed-point, Newton and secant iterations and estimate their order of convergence.',
      'Build interpolating polynomials and splines and recognise Runge’s phenomenon.',
      'Approximate derivatives and integrals and improve them by Richardson extrapolation.',
      'Solve linear systems directly and iteratively and compute eigenvalues by power and inverse iteration.',
      'Solve initial-value problems with Euler and Runge–Kutta methods, recognising stiffness and adapting the step.',
      'Minimise functions with gradient descent, Newton’s method and line searches, and predict their convergence.',
    ],
    scope: 'Seven units for upper-division undergraduates, after calculus and linear algebra. Partial differential equations, Fourier methods and large-scale optimisation are outside the course.',
    priorKnowledge: 'Calculus including Taylor series, and Linear Algebra (matrices, eigenvalues, norms).',
    targetProficiency: 'A first course in numerical analysis for mathematics, science and engineering students.',
    weeklyHours: 5,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-appl', courseId: 'numerical-analysis', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'na-ref-kaw', title: 'Numerical Methods with Applications', author: 'Autar Kaw, University of South Florida (CC BY-NC-SA 4.0)', url: 'https://math.libretexts.org/Workbench/Numerical_Methods_with_Applications_(Kaw)', note: 'Cited for errors, root finding, interpolation, differentiation, integration, linear systems and ODEs.' },
      { id: 'na-ref-fnc', title: 'Fundamentals of Numerical Computation', author: 'Tobin A. Driscoll and Richard J. Braun (free to read online)', url: 'https://tobydriscoll.net/book/fnc/', note: 'Cited for conditioning, fixed-point and secant iterations, pivoting, iterative and eigenvalue methods, adaptive and stiff ODE solvers.' },
      { id: 'na-ref-pma', title: 'Programming for Mathematical Applications', author: 'Per-Olof Persson, Michael Franco and Robert Sweeney Blanco (free to read online)', url: 'https://persson.berkeley.edu/Programming_for_Mathematical_Applications/content/Optimization/Gradient_Based_Optimization.html', note: 'Cited for gradient descent, line search and Newton’s method in optimisation.' },
    ],
  },
  courseId: 'na-c',
  courseTitle: 'Numerical Analysis',
  courseSummary: 'Seven units from floating point to optimisation, with every answer recomputed.',
  units: [
    {
      id: 'na-u1', code: '1', title: 'Error and Floating Point',
      summary: 'How computers store numbers, where errors come from, and which problems amplify them.',
      rationale: 'Every later algorithm is judged by its error, so the course starts by measuring error.',
      objectives: ['Describe floating-point numbers and machine epsilon.', 'Separate round-off from truncation error.', 'Compute condition numbers and spot unstable algorithms.', 'Propagate errors through formulas.'],
      terms: ['floating point', 'machine epsilon', 'round-off', 'truncation', 'condition number', 'stability'],
      topics: T('1', ['Floating-Point Arithmetic', 'Round-off and Truncation Error', 'Conditioning and Stability', 'Error Propagation']),
    },
    {
      id: 'na-u2', code: '2', title: 'Numerical Root Finding', prereqs: ['na-u1'],
      summary: 'Bisection, fixed-point iteration, Newton’s and the secant method, and how fast they converge.',
      rationale: 'Solving f(x) = 0 is the simplest nonlinear problem and the model for every iteration in the course.',
      objectives: ['Bracket a root with bisection.', 'Analyse fixed-point iterations by g′.', 'Apply Newton’s and the secant method.', 'Estimate the order of convergence from errors.'],
      terms: ['bracket', 'fixed point', 'Newton’s method', 'secant method', 'order of convergence', 'rate'],
      topics: T('2', ['Bisection', 'Fixed-Point Iteration', 'Newton’s Method', 'Secant Method', 'Convergence Order']),
    },
    {
      id: 'na-u3', code: '3', title: 'Interpolation', prereqs: ['na-u1'],
      summary: 'Polynomials through data, in Lagrange and Newton form, cubic splines, and the danger of equispaced nodes.',
      rationale: 'Interpolation turns a table into a function, and underlies differentiation, integration and ODE solvers.',
      objectives: ['Build the interpolating polynomial and bound its error.', 'Use Lagrange bases and divided differences.', 'Build natural cubic splines.', 'Explain Runge’s phenomenon and Chebyshev nodes.'],
      terms: ['interpolant', 'Lagrange basis', 'divided difference', 'cubic spline', 'Runge’s phenomenon', 'Chebyshev nodes'],
      topics: T('3', ['Polynomial Interpolation', 'Lagrange and Newton Forms', 'Splines', 'Runge’s Phenomenon']),
    },
    {
      id: 'na-u4', code: '4', title: 'Numerical Differentiation and Integration', prereqs: ['na-u3'],
      summary: 'Finite differences, Newton–Cotes and Gaussian rules, and Richardson extrapolation.',
      rationale: 'Derivatives and integrals of data or of hard functions must be approximated, and the error order says how fast.',
      objectives: ['Derive finite-difference formulas and their orders.', 'Apply the trapezoidal and Simpson’s rules.', 'Use Gauss–Legendre quadrature.', 'Improve estimates by Richardson extrapolation.'],
      terms: ['finite difference', 'trapezoidal rule', 'Simpson’s rule', 'Gaussian quadrature', 'degree of exactness', 'Richardson extrapolation'],
      topics: T('4', ['Finite Differences', 'Trapezoidal and Simpson’s Rules', 'Gaussian Quadrature', 'Richardson Extrapolation']),
    },
    {
      id: 'na-u5', code: '5', title: 'Numerical Linear Algebra', prereqs: ['na-u1'],
      summary: 'Gaussian elimination with pivoting, iterative solvers, and power and inverse iteration.',
      rationale: 'Most scientific computations end in a linear system or an eigenvalue problem.',
      objectives: ['Solve systems by LU factorisation with partial pivoting.', 'Apply Jacobi and Gauss–Seidel iterations.', 'Compute eigenvalues by power and inverse iteration.'],
      terms: ['LU factorisation', 'partial pivoting', 'Jacobi', 'Gauss–Seidel', 'spectral radius', 'power iteration'],
      topics: T('5', ['Gaussian Elimination and Pivoting', 'Iterative Methods', 'Eigenvalue Algorithms']),
    },
    {
      id: 'na-u6', code: '6', title: 'Numerical Solutions of ODEs', prereqs: ['na-u4'],
      summary: 'Euler’s and Runge–Kutta methods, stiffness and implicit methods, and adaptive step size.',
      rationale: 'Most differential equations have no formula solution, so they are stepped forward numerically.',
      objectives: ['Apply Euler’s method and state its order.', 'Apply Runge–Kutta methods.', 'Recognise stiffness and use implicit methods.', 'Control the step size from an error estimate.'],
      terms: ['Euler’s method', 'local error', 'Runge–Kutta', 'stability region', 'stiffness', 'embedded pair'],
      topics: T('6', ['Euler’s Method', 'Runge–Kutta Methods', 'Stiffness', 'Adaptive Step Size']),
    },
    {
      id: 'na-u7', code: '7', title: 'Optimisation Algorithms', prereqs: ['na-u2', 'na-u5'],
      summary: 'Gradient descent, Newton’s method for minimisation, line searches and convergence rates.',
      rationale: 'Fitting models and designing systems means minimising functions, and the algorithms reuse everything before.',
      objectives: ['Run gradient descent and choose a step.', 'Apply Newton’s method with the Hessian.', 'Use exact and backtracking line searches.', 'Predict iteration counts from the condition number.'],
      terms: ['gradient descent', 'step size', 'Hessian', 'line search', 'Armijo condition', 'condition number'],
      topics: T('7', ['Gradient Descent', 'Newton’s Method for Optimisation', 'Line Search', 'Convergence']),
    },
  ],
};
