import type { CourseSpec } from '../build';

/**
 * Multivariable Calculus: vectors in space, partial derivatives, the
 * Jacobian and Hessian, optimisation, multiple integrals and vector calculus
 * up to the theorems of Green, Stokes and Gauss. Brought to the full standard
 * (lesson, guided steps, six questions and a bench for every topic).
 *
 * Scope and order follow OpenStax Calculus Volume 3 (chapters 2–6) and MIT
 * 18.02SC; wording is original. Verification: docs/verification/multivariable-calculus.md.
 */
export const multivariableCalculus: CourseSpec = {
  subject: {
    id: 'mvc',
    name: 'Multivariable Calculus',
    shortName: 'Multivariable Calculus',
    description: 'Calculus of functions of several variables and of vector fields, from vectors in space to the integral theorems of Green, Stokes and Gauss.',
    level: 'AP / first-year university',
    category: 'Mathematics',
    objectives: [
      'Compute with vectors, dot and cross products, and describe lines, planes and surfaces in space.',
      'Differentiate functions of several variables: partial derivatives, gradients, directional derivatives and the chain rule.',
      'Use the Jacobian and Hessian to linearise maps and classify critical points.',
      'Solve unconstrained and constrained optimisation problems, including with Lagrange multipliers.',
      'Set up and evaluate double and triple integrals in rectangular, polar, cylindrical and spherical coordinates.',
      'Compute line and surface integrals and apply the theorems of Green, Stokes and Gauss.',
    ],
    scope: 'Eight units: vectors and the geometry of space; functions of several variables; partial derivatives; Jacobian and Hessian; optimisation; multiple integrals; vector fields and line integrals; surface integrals and the integral theorems.',
    priorKnowledge: 'Single-variable calculus (AP Calculus BC level). Linear Algebra helps for the Jacobian, Hessian and change of variables.',
    targetProficiency: 'A first university multivariable calculus course, enough for electromagnetism, fluid mechanics, optimisation and machine learning.',
    weeklyHours: 4,
    emblem: 'curve',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-calc', courseId: 'multivariable-calculus', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'mvc-ref-openstax', title: 'Calculus Volume 3', author: 'G. Strang, E. Herman et al. (OpenStax, CC BY-NC-SA 4.0)', url: 'https://openstax.org/details/books/calculus-volume-3', note: 'Free; chapters 2–6 cover this course.' },
      { id: 'mvc-ref-1802', title: '18.02SC Multivariable Calculus (Fall 2010)', author: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/', note: 'Free lectures, notes and problem sets.' },
      { id: 'mvc-ref-marsden', title: 'Vector Calculus, 6th ed.', author: 'J. E. Marsden & A. Tromba (W. H. Freeman, 2012)' },
    ],
  },
  courseId: 'mvc-c',
  courseTitle: 'Multivariable Calculus',
  courseSummary: 'Eight units from vectors in space to the divergence theorem.',
  units: [
    {
      id: 'mvc-u1', code: '1', title: 'Vectors and the Geometry of Space',
      summary: 'Vectors, dot and cross products, lines and planes, quadric surfaces and space curves.',
      rationale: 'Every later object (gradients, normals, fields, surfaces) is built from vectors in space.',
      objectives: ['Compute dot and cross products and interpret them geometrically.', 'Write equations of lines and planes.', 'Recognise quadric surfaces from their equations.', 'Differentiate vector-valued functions and describe motion.'],
      terms: ['dot product', 'cross product', 'normal vector', 'quadric surface', 'space curve'],
      topics: [
        { t: '1.1|Vectors and the Dot Product', minutes: 60 },
        { t: '1.2|The Cross Product', minutes: 60 },
        { t: '1.3|Lines and Planes in Space', minutes: 70 },
        { t: '1.4|Cylinders and Quadric Surfaces', minutes: 60 },
        { t: '1.5|Vector-Valued Functions and Space Curves', minutes: 75 },
      ],
    },
    {
      id: 'mvc-u2', code: '2', title: 'Functions of Several Variables',
      summary: 'Graphs, level curves and surfaces, and limits and continuity in several variables.',
      rationale: 'Before differentiating, one must see a function of two variables as a surface and a contour map.',
      prereqs: ['mvc-u1'],
      objectives: ['Find domains and ranges of functions of several variables.', 'Read contour maps and level surfaces.', 'Show that a limit fails by approaching along different paths.'],
      terms: ['level curve', 'level surface', 'contour map', 'limit along a path'],
      topics: [
        { t: '2.1|Functions of Several Variables', minutes: 50 },
        { t: '2.2|Level Curves and Level Surfaces', minutes: 55 },
        { t: '2.3|Limits and Continuity', minutes: 60 },
      ],
    },
    {
      id: 'mvc-u3', code: '3', title: 'Partial Derivatives',
      summary: 'Partial derivatives, tangent planes, the chain rule, the gradient and directional derivatives.',
      rationale: 'The gradient is the single most used object in applied mathematics: it points uphill and is perpendicular to level sets.',
      prereqs: ['mvc-u2'],
      objectives: ['Compute partial derivatives, including higher order.', 'Write tangent planes and linear approximations.', 'Apply the multivariable chain rule.', 'Compute gradients and directional derivatives and interpret them.'],
      terms: ['partial derivative', 'tangent plane', 'differentiable', 'gradient', 'directional derivative'],
      topics: [
        { t: '3.1|Partial Derivatives', minutes: 60 },
        { t: '3.2|Tangent Planes and Linear Approximation', minutes: 65 },
        { t: '3.3|The Chain Rule', minutes: 70 },
        { t: '3.4|The Gradient', minutes: 60 },
        { t: '3.5|Directional Derivatives', minutes: 55 },
      ],
    },
    {
      id: 'mvc-u4', code: '4', title: 'Jacobian and Hessian',
      summary: 'The derivative of a map as a matrix, local linearity, the Hessian and the second-derivative test.',
      rationale: 'Matrices of derivatives connect calculus to linear algebra: the Jacobian linearises maps, the Hessian measures curvature.',
      prereqs: ['mvc-u3'],
      objectives: ['Compute Jacobian matrices and determinants.', 'Use the derivative as the best linear approximation of a map.', 'Compute Hessians and classify critical points.'],
      terms: ['Jacobian matrix', 'Jacobian determinant', 'Hessian', 'saddle point'],
      topics: [
        { t: '4.1|The Jacobian Matrix and Determinant', minutes: 60 },
        { t: '4.2|The Derivative as a Linear Map', minutes: 55 },
        { t: '4.3|The Hessian Matrix', minutes: 50 },
        { t: '4.4|The Second-Derivative Test', minutes: 60 },
      ],
    },
    {
      id: 'mvc-u5', code: '5', title: 'Optimisation in Several Variables',
      summary: 'Critical points, absolute extrema on closed regions, and Lagrange multipliers.',
      rationale: 'Optimisation (of cost, energy, likelihood or loss) is the main reason scientists differentiate in many variables.',
      prereqs: ['mvc-u4'],
      objectives: ['Find and classify critical points.', 'Find absolute extrema on closed bounded regions.', 'Solve constrained problems with Lagrange multipliers.'],
      terms: ['critical point', 'absolute extremum', 'constraint', 'Lagrange multiplier'],
      topics: [
        { t: '5.1|Critical Points and Local Extrema', minutes: 60 },
        { t: '5.2|Absolute Extrema on Closed Regions', minutes: 60 },
        { t: '5.3|Lagrange Multipliers', minutes: 75 },
      ],
    },
    {
      id: 'mvc-u6', code: '6', title: 'Multiple Integrals',
      summary: 'Double and triple integrals, iterated integration, polar, cylindrical and spherical coordinates, and change of variables.',
      rationale: 'Mass, charge, probability and volume all accumulate over regions in two or three dimensions.',
      prereqs: ['mvc-u3'],
      objectives: ['Evaluate double integrals as iterated integrals and switch the order.', 'Integrate in polar, cylindrical and spherical coordinates.', 'Use the Jacobian to change variables.'],
      terms: ['iterated integral', 'Fubini’s theorem', 'polar coordinates', 'spherical coordinates', 'Jacobian'],
      topics: [
        { t: '6.1|Double Integrals over Rectangles', minutes: 60 },
        { t: '6.2|Double Integrals over General Regions', minutes: 70 },
        { t: '6.3|Double Integrals in Polar Coordinates', minutes: 60 },
        { t: '6.4|Triple Integrals', minutes: 70 },
        { t: '6.5|Cylindrical and Spherical Coordinates', minutes: 75 },
        { t: '6.6|Change of Variables', minutes: 65 },
      ],
    },
    {
      id: 'mvc-u7', code: '7', title: 'Vector Fields and Line Integrals',
      summary: 'Vector fields, line integrals of scalar functions and of fields, conservative fields and potential functions.',
      rationale: 'Work, circulation and energy conservation are all line integrals.',
      prereqs: ['mvc-u3', 'mvc-u6'],
      objectives: ['Sketch and interpret vector fields.', 'Evaluate scalar and vector line integrals.', 'Test whether a field is conservative and find a potential.', 'Apply the fundamental theorem for line integrals.'],
      terms: ['vector field', 'line integral', 'work', 'conservative field', 'potential function'],
      topics: [
        { t: '7.1|Vector Fields', minutes: 50 },
        { t: '7.2|Line Integrals of Scalar Functions', minutes: 60 },
        { t: '7.3|Line Integrals of Vector Fields', minutes: 65 },
        { t: '7.4|Conservative Fields and Potential Functions', minutes: 65 },
        { t: '7.5|The Fundamental Theorem for Line Integrals', minutes: 50 },
      ],
    },
    {
      id: 'mvc-u8', code: '8', title: 'Surface Integrals and the Integral Theorems',
      summary: 'Green’s theorem, curl and divergence, parametric surfaces, flux, Stokes’ theorem and the divergence theorem.',
      rationale: 'The integral theorems turn local derivatives into global totals; they are the language of electromagnetism and fluid flow.',
      prereqs: ['mvc-u7'],
      objectives: ['Apply Green’s theorem in circulation and flux form.', 'Compute curl and divergence and interpret them.', 'Parametrise surfaces and compute surface integrals and flux.', 'Apply Stokes’ theorem and the divergence theorem.'],
      terms: ['Green’s theorem', 'curl', 'divergence', 'flux', 'Stokes’ theorem', 'divergence theorem'],
      topics: [
        { t: '8.1|Green’s Theorem', minutes: 70 },
        { t: '8.2|Curl and Divergence', minutes: 60 },
        { t: '8.3|Parametric Surfaces', minutes: 60 },
        { t: '8.4|Surface Integrals and Flux', minutes: 75 },
        { t: '8.5|Stokes’ Theorem', minutes: 70 },
        { t: '8.6|The Divergence Theorem', minutes: 70 },
      ],
    },
  ],
};
