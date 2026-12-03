import type { CourseSpec } from '../build';

/**
 * Scientific Computing (Python): Python as a scientific instrument, from
 * arrays and plots to numerical methods, differential equations, Monte Carlo,
 * data handling, model fitting and reproducible workflows. Brought to the
 * full standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows the NumPy, SciPy, Matplotlib and pandas documentation and the
 * Software Carpentry lessons; wording and code are original. Every code
 * example is run by docs/verification/scientific_computing_check.py.
 * Verification: docs/verification/scientific-computing.md.
 */
export const scientificComputing: CourseSpec = {
  subject: {
    id: 'sci',
    name: 'Scientific Computing (Python)',
    shortName: 'Sci. Computing',
    description: 'Using Python as a scientific instrument: NumPy, plotting, numerical methods, differential equations, simulation, data handling, model fitting and reproducible workflows.',
    level: 'AP / first-year university',
    category: 'Computing',
    objectives: [
      'Write vectorised NumPy code and reason about shapes, broadcasting and speed.',
      'Make clear, honest, publication-quality figures with Matplotlib.',
      'Find roots, integrate, interpolate and solve linear systems with NumPy and SciPy, and judge the accuracy of each.',
      'Solve ordinary differential equations by hand-written steppers and with solve_ivp, including stiff systems.',
      'Use seeded random numbers for Monte Carlo integration and stochastic simulation.',
      'Load, clean and reshape scientific data with pandas.',
      'Fit models by least squares, report parameter uncertainty and compare models.',
      'Organise, version, package and test scientific code so that results can be reproduced.',
    ],
    scope: 'Eight units: the scientific Python stack; visualisation; numerical methods; differential equations; simulation and Monte Carlo; data handling; fitting models to data; reproducible computing.',
    priorKnowledge: 'Programming Fundamentals (Python), single-variable calculus and a first look at matrices. Python 3.10+ with NumPy, SciPy, Matplotlib and pandas.',
    targetProficiency: 'A first university course in scientific computing, preparing for Computational Neuroscience, Machine Learning and computational work in any science.',
    weeklyHours: 6,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'comp', departmentId: 'comp-data', courseId: 'scientific-computing', levels: ['intermediate', 'undergraduate'] },
    references: [
      { id: 'sci-ref-numpy', title: 'NumPy User Guide', author: 'NumPy Developers (numpy.org)', url: 'https://numpy.org/doc/stable/user/index.html', note: 'Topics cite its section titles.' },
      { id: 'sci-ref-scipy', title: 'SciPy User Guide', author: 'SciPy Developers (scipy.org)', url: 'https://docs.scipy.org/doc/scipy/tutorial/index.html', note: 'Topics cite its section titles.' },
      { id: 'sci-ref-mpl', title: 'Matplotlib Users Guide', author: 'Matplotlib Development Team (matplotlib.org)', url: 'https://matplotlib.org/stable/users/index.html' },
      { id: 'sci-ref-pandas', title: 'pandas User Guide', author: 'pandas Development Team (pandas.pydata.org)', url: 'https://pandas.pydata.org/docs/user_guide/index.html' },
      { id: 'sci-ref-swc', title: 'Software Carpentry and Data Carpentry lessons', author: 'The Carpentries (CC BY 4.0)', url: 'https://software-carpentry.org/lessons/' },
    ],
  },
  courseId: 'sci-c',
  courseTitle: 'Scientific Computing (Python)',
  courseSummary: 'Eight units that turn Python into a scientific instrument.',
  units: [
    {
      id: 'sci-u1', code: '1', title: 'The Scientific Python Stack',
      summary: 'Notebooks and scripts, NumPy arrays, vectorisation, broadcasting and the basics of performance.',
      rationale: 'Everything later in the course is array code; getting shapes and speed right early saves hours.',
      objectives: ['Choose between a notebook and a script, and run both reproducibly.', 'Write vectorised array code instead of Python loops.', 'Predict the shape that broadcasting produces, or the error it raises.', 'Measure run time and find the slow part before optimising.'],
      terms: ['notebook', 'script', 'ndarray', 'vectorisation', 'broadcasting', 'profiling'],
      topics: [
        { t: '1.1|Notebooks and Scripts', minutes: 45 },
        { t: '1.2|NumPy Arrays and Vectorisation', minutes: 60 },
        { t: '1.3|Broadcasting', minutes: 55 },
        { t: '1.4|Performance Basics', minutes: 55 },
      ],
    },
    {
      id: 'sci-u2', code: '2', title: 'Visualisation', prereqs: ['sci-u1'],
      summary: 'Matplotlib figures and axes, plotting functions and data, and figures fit for publication.',
      rationale: 'A figure is often the result. It has to be correct, readable and honest.',
      objectives: ['Build figures from the figure and axes objects.', 'Choose a plot type that answers the question, with log axes where needed.', 'Make figures with labelled units, readable fonts, colour-blind-safe colours and the right resolution.'],
      terms: ['figure', 'axes', 'log scale', 'error bar', 'colormap', 'dpi'],
      topics: [
        { t: '2.1|Matplotlib Figures', minutes: 50 },
        { t: '2.2|Plotting Functions and Data', minutes: 55 },
        { t: '2.3|Publication-Quality Figures', minutes: 50 },
      ],
    },
    {
      id: 'sci-u3', code: '3', title: 'Numerical Methods in Practice', prereqs: ['sci-u1'],
      summary: 'Root finding, numerical integration, interpolation and linear algebra with NumPy and SciPy.',
      rationale: 'Most scientific questions end in an equation that has no formula for its answer.',
      objectives: ['Find roots by bisection and Newton’s method and with scipy.optimize.', 'Integrate with the trapezoid rule, Simpson’s rule and scipy.integrate.quad, and estimate the error.', 'Interpolate with linear and cubic splines and recognise when not to.', 'Solve linear systems stably and judge conditioning.'],
      terms: ['root', 'bracket', 'quadrature', 'order of accuracy', 'spline', 'condition number'],
      topics: [
        { t: '3.1|Root Finding with SciPy', minutes: 55 },
        { t: '3.2|Numerical Integration', minutes: 55 },
        { t: '3.3|Interpolation', minutes: 50 },
        { t: '3.4|Linear Algebra with NumPy', minutes: 60 },
      ],
    },
    {
      id: 'sci-u4', code: '4', title: 'Solving Differential Equations', prereqs: ['sci-u3'],
      summary: 'Euler and Runge–Kutta by hand, solve_ivp, stiff systems and phase portraits in code.',
      rationale: 'Models of change are differential equations, and almost all of them are solved numerically.',
      objectives: ['Write Euler and RK4 steppers and measure their order.', 'Use solve_ivp with tolerances, dense output and events.', 'Recognise stiffness and choose an implicit method.', 'Draw direction fields, nullclines and trajectories for planar systems.'],
      terms: ['time step', 'local error', 'global error', 'adaptive step', 'stiffness', 'phase portrait'],
      topics: [
        { t: '4.1|Euler and Runge–Kutta by Hand', minutes: 60 },
        { t: '4.2|solve_ivp', minutes: 55 },
        { t: '4.3|Stiff Systems', minutes: 55 },
        { t: '4.4|Phase Portraits in Code', minutes: 55 },
      ],
    },
    {
      id: 'sci-u5', code: '5', title: 'Simulation and Monte Carlo', prereqs: ['sci-u1'],
      summary: 'Pseudo-random numbers and seeds, Monte Carlo integration and stochastic simulation.',
      rationale: 'Randomness, used carefully, answers questions that equations cannot.',
      objectives: ['Generate reproducible random numbers with numpy.random.default_rng.', 'Estimate integrals and probabilities by Monte Carlo, with a standard error.', 'Simulate random walks, branching processes and chemical reactions.'],
      terms: ['pseudo-random', 'seed', 'Monte Carlo', 'standard error', 'random walk', 'Gillespie algorithm'],
      topics: [
        { t: '5.1|Random Numbers and Seeds', minutes: 50 },
        { t: '5.2|Monte Carlo Integration', minutes: 55 },
        { t: '5.3|Stochastic Simulation', minutes: 60 },
      ],
    },
    {
      id: 'sci-u6', code: '6', title: 'Data Handling', prereqs: ['sci-u1'],
      summary: 'pandas DataFrames, cleaning and reshaping data, and reading scientific file formats.',
      rationale: 'Real data arrive messy, and most analysis time is spent getting them into shape.',
      objectives: ['Select, filter, group and summarise data in a DataFrame.', 'Handle missing values, fix types and reshape between wide and long form.', 'Read and write CSV, JSON and NumPy files, and know when to use HDF5 or netCDF.'],
      terms: ['DataFrame', 'index', 'group-by', 'missing value', 'tidy data', 'binary format'],
      topics: [
        { t: '6.1|pandas DataFrames', minutes: 55 },
        { t: '6.2|Cleaning and Reshaping Data', minutes: 55 },
        { t: '6.3|Reading Scientific Data Formats', minutes: 45 },
      ],
    },
    {
      id: 'sci-u7', code: '7', title: 'Fitting Models to Data', prereqs: ['sci-u3', 'sci-u6'],
      summary: 'Least-squares fitting, parameter uncertainty and model comparison.',
      rationale: 'A model earns trust when its parameters are estimated with honest uncertainty and it beats the alternatives.',
      objectives: ['Fit linear and nonlinear models by least squares.', 'Report parameter uncertainty from the covariance matrix and by bootstrap.', 'Compare models with held-out data, AIC and BIC.'],
      terms: ['residual', 'least squares', 'covariance matrix', 'bootstrap', 'overfitting', 'AIC'],
      topics: [
        { t: '7.1|Least-Squares Fitting', minutes: 60 },
        { t: '7.2|Parameter Uncertainty', minutes: 55 },
        { t: '7.3|Model Comparison', minutes: 55 },
      ],
    },
    {
      id: 'sci-u8', code: '8', title: 'Reproducible Computing', prereqs: ['sci-u7'],
      summary: 'Project structure, version control, software environments and testing scientific code.',
      rationale: 'A result nobody can rerun is an anecdote. Reproducibility is part of the method.',
      objectives: ['Lay out a project so data, code and results stay separate.', 'Use Git branches, tags and .gitignore for research code.', 'Record and recreate a software environment.', 'Test numerical code with tolerances, known solutions and properties.'],
      terms: ['project layout', 'raw data', 'tag', 'environment', 'lock file', 'tolerance'],
      topics: [
        { t: '8.1|Project Structure', minutes: 45 },
        { t: '8.2|Version Control for Research', minutes: 55 },
        { t: '8.3|Environments', minutes: 45 },
        { t: '8.4|Testing Scientific Code', minutes: 55 },
      ],
    },
  ],
};
