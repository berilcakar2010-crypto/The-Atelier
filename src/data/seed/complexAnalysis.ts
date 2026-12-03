import type { CourseSpec } from '../build';

/**
 * Complex Analysis: complex numbers and elementary functions, analyticity and
 * the Cauchy–Riemann equations, contour integration and Cauchy's theorem,
 * Taylor and Laurent series, and residue calculus. Built to the full standard
 * (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows Beck, Marchesi, Pixton and Sabalka, A First Course in Complex
 * Analysis (free online from the authors), chapters 1–9; wording, examples
 * and questions are original. Every numeric answer is recomputed by
 * docs/verification/complex_analysis_check.py.
 * Verification: docs/verification/complex-analysis.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const complexAnalysis: CourseSpec = {
  subject: {
    id: 'ca',
    name: 'Complex Analysis',
    shortName: 'Complex Analysis',
    description: 'Calculus of complex functions: the complex plane, polar form and elementary functions as mappings; complex differentiability, the Cauchy–Riemann equations and harmonic functions; contour integrals, Cauchy’s theorem and Cauchy’s integral formula; Taylor and Laurent series and isolated singularities; the residue theorem, real integrals by residues and the argument principle.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Compute with complex numbers in Cartesian and polar form and with the exponential, logarithm, powers and trigonometric functions.',
      'Decide complex differentiability with the Cauchy–Riemann equations and find harmonic conjugates.',
      'Evaluate contour integrals directly and with Cauchy’s theorem and integral formula.',
      'Expand functions in Taylor and Laurent series and classify isolated singularities.',
      'Compute residues, evaluate real integrals by contour integration, and count zeros with the argument principle and Rouché’s theorem.',
    ],
    scope: 'Five units on functions of one complex variable, from the complex plane to residue calculus. Conformal mapping is treated through examples; Riemann surfaces and analytic continuation in depth are left out.',
    priorKnowledge: 'Real Analysis (limits, series, uniform convergence) and Multivariable Calculus (partial derivatives, line integrals).',
    targetProficiency: 'An upper-division university course in complex analysis, preparing for physics, engineering and further analysis.',
    weeklyHours: 5,
    emblem: 'curve',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-anal', courseId: 'complex-analysis', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'ca-ref-bmps', title: 'A First Course in Complex Analysis', author: 'M. Beck, G. Marchesi, D. Pixton and L. Sabalka (free online from the authors)', url: 'https://matthbeck.github.io/complex.html', note: 'Every topic cites its chapters 1–9.' },
    ],
  },
  courseId: 'ca-c',
  courseTitle: 'Complex Analysis',
  courseSummary: 'Five units from the complex plane to the residue theorem, with every answer recomputed.',
  units: [
    {
      id: 'ca-u1', code: '1', title: 'Complex Functions',
      summary: 'The complex plane, polar form and roots, the exponential, logarithm and trigonometric functions, and functions as mappings.',
      rationale: 'Seeing complex functions as maps of the plane makes everything later geometric.',
      objectives: ['Convert between Cartesian and polar form and use de Moivre’s formula.', 'Evaluate the exponential, principal logarithm, powers and trigonometric functions.', 'Describe the images of lines and circles under simple maps.'],
      terms: ['modulus', 'argument', 'polar form', 'principal logarithm', 'branch cut', 'Möbius transformation'],
      topics: T('1', ['Complex Plane and Polar Form', 'Elementary Complex Functions', 'Mappings']),
    },
    {
      id: 'ca-u2', code: '2', title: 'Analyticity', prereqs: ['ca-u1'],
      summary: 'Complex differentiability, the Cauchy–Riemann equations, and harmonic functions.',
      rationale: 'Complex differentiability is a far stronger condition than real differentiability, and the rest of the course rests on it.',
      objectives: ['Compute complex derivatives from the limit.', 'Test functions with the Cauchy–Riemann equations.', 'Verify harmonicity and find harmonic conjugates.'],
      terms: ['complex derivative', 'holomorphic', 'Cauchy–Riemann equations', 'harmonic function', 'harmonic conjugate'],
      topics: T('2', ['Complex Differentiability', 'Cauchy–Riemann Equations', 'Harmonic Functions']),
    },
    {
      id: 'ca-u3', code: '3', title: 'Complex Integration', prereqs: ['ca-u2'],
      summary: 'Contour integrals, Cauchy’s theorem, and Cauchy’s integral formula with its consequences.',
      rationale: 'Integrals of holomorphic functions depend only on topology, which turns hard integrals into bookkeeping.',
      objectives: ['Parametrise contours and evaluate integrals, with ML bounds.', 'Apply Cauchy’s theorem and deform contours.', 'Use Cauchy’s integral formula, its derivative form, Liouville’s theorem and the maximum modulus principle.'],
      terms: ['contour integral', 'ML inequality', 'Cauchy’s theorem', 'winding number', 'Cauchy’s integral formula', 'Liouville’s theorem'],
      topics: T('3', ['Contour Integrals', 'Cauchy’s Theorem', 'Cauchy’s Integral Formula']),
    },
    {
      id: 'ca-u4', code: '4', title: 'Series and Singularities', prereqs: ['ca-u3'],
      summary: 'Taylor and Laurent series, and the classification of isolated singularities.',
      rationale: 'Locally every holomorphic function is a power series, and its singularities are read from the Laurent series.',
      objectives: ['Find Taylor series and their radii from the nearest singularity.', 'Find Laurent series on annuli.', 'Classify isolated singularities and find orders of zeros and poles.'],
      terms: ['Taylor series', 'Laurent series', 'annulus', 'removable singularity', 'pole', 'essential singularity'],
      topics: T('4', ['Taylor and Laurent Series', 'Classification of Singularities']),
    },
    {
      id: 'ca-u5', code: '5', title: 'Residue Calculus', prereqs: ['ca-u4'],
      summary: 'The residue theorem, evaluating real integrals, and the argument principle.',
      rationale: 'Residues turn contour integrals, and many real integrals, into finite sums.',
      objectives: ['Compute residues at simple and higher-order poles.', 'Evaluate real integrals over the line and over a period by residues.', 'Count zeros with the argument principle and Rouché’s theorem.'],
      terms: ['residue', 'residue theorem', 'Jordan’s lemma', 'argument principle', 'Rouché’s theorem'],
      topics: T('5', ['Residue Theorem', 'Evaluating Real Integrals', 'Argument Principle']),
    },
  ],
};
