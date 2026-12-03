import type { CourseSpec } from '../build';

/**
 * Functional Analysis: normed and Banach spaces, Hilbert spaces with
 * projections and Fourier series, bounded operators with duals and adjoints,
 * the Hahn–Banach, uniform boundedness, open mapping and closed graph
 * theorems, and spectral theory of compact operators. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows Axler, Measure, Integration & Real Analysis (Springer
 * Graduate Texts in Mathematics 282, open access), chapters 6, 7, 8 and 10;
 * wording, examples and questions are original. Every numeric answer is
 * recomputed by docs/verification/functional_analysis_check.py.
 * Verification: docs/verification/functional-analysis.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const functionalAnalysis: CourseSpec = {
  subject: {
    id: 'fa',
    name: 'Functional Analysis',
    shortName: 'Functional Analysis',
    description: 'Infinite-dimensional linear algebra: normed and Banach spaces and what changes beyond finite dimensions; Hilbert spaces, orthogonal projections, orthonormal bases and Fourier series; bounded operators, dual spaces, the Riesz representation theorem and adjoints; the Hahn–Banach, uniform boundedness, open mapping and closed graph theorems; and the spectrum, compact operators and the spectral theorem.',
    level: 'Graduate',
    category: 'Mathematics',
    objectives: [
      'Compute norms on sequence and function spaces, and decide completeness.',
      'Compute inner products, projections and Fourier coefficients, and use Bessel’s inequality and Parseval’s identity.',
      'Compute operator norms, dual norms and adjoints, and apply the Riesz representation theorem.',
      'State and apply the Hahn–Banach, uniform boundedness, open mapping and closed graph theorems, and recognise where their hypotheses fail.',
      'Find spectra and spectral radii, recognise compact operators, and expand compact self-adjoint operators in eigenvectors.',
    ],
    scope: 'Five units on Banach and Hilbert spaces and the operators between them. Locally convex spaces, distributions, Banach algebras and unbounded operators are left to further courses.',
    priorKnowledge: 'Measure Theory (Lᵖ spaces) and Linear Algebra (eigenvalues, inner products).',
    targetProficiency: 'A first graduate course in functional analysis, preparing for partial differential equations, quantum mechanics and numerical analysis.',
    weeklyHours: 6,
    emblem: 'compass',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-anal', courseId: 'functional-analysis', levels: ['graduate'] },
    references: [
      { id: 'fa-ref-axler', title: 'Measure, Integration & Real Analysis', author: 'S. Axler (Springer Graduate Texts in Mathematics 282, open access)', url: 'https://measure.axler.net/', note: 'Every topic cites its chapters 6, 7, 8 or 10.' },
    ],
  },
  courseId: 'fa-c',
  courseTitle: 'Functional Analysis',
  courseSummary: 'Five units from normed spaces to the spectral theorem, with every answer recomputed.',
  units: [
    {
      id: 'fa-u1', code: '1', title: 'Normed and Banach Spaces',
      summary: 'Norms, completeness, and what changes between finite and infinite dimensions.',
      rationale: 'Functions are vectors; norms say how far apart they are, and completeness says limits exist.',
      objectives: ['Compute ℓᵖ and sup norms and check the norm axioms.', 'Decide completeness and use absolutely convergent series.', 'Compare norms in finite dimensions and explain why unit balls stop being compact.'],
      terms: ['norm', 'ℓᵖ space', 'Banach space', 'Cauchy sequence', 'equivalent norms', 'Riesz’s lemma'],
      topics: T('1', ['Normed Spaces and Norms', 'Banach Spaces and Completeness', 'Finite versus Infinite Dimensions']),
    },
    {
      id: 'fa-u2', code: '2', title: 'Hilbert Spaces', prereqs: ['fa-u1'],
      summary: 'Inner products and orthogonality, orthogonal projections, and orthonormal bases with Fourier series.',
      rationale: 'Inner products bring angles and best approximations to spaces of functions.',
      objectives: ['Compute inner products, angles and use the parallelogram law.', 'Compute orthogonal projections and best approximations.', 'Compute Fourier coefficients and use Bessel’s inequality and Parseval’s identity.'],
      terms: ['inner product', 'Hilbert space', 'orthogonal projection', 'orthonormal basis', 'Bessel’s inequality', 'Parseval’s identity'],
      topics: T('2', ['Inner Products and Orthogonality', 'Orthogonal Projections', 'Orthonormal Bases and Fourier Series']),
    },
    {
      id: 'fa-u3', code: '3', title: 'Bounded Linear Operators', prereqs: ['fa-u2'],
      summary: 'Bounded operators and operator norms, dual spaces and the Riesz representation theorem, and adjoints.',
      rationale: 'Operators are the functions of functional analysis; their norms measure how much they can stretch.',
      objectives: ['Compute operator norms of matrices, multiplication and integral operators.', 'Identify dual spaces and represent functionals on Hilbert spaces.', 'Compute adjoints and use ‖T*T‖ = ‖T‖².'],
      terms: ['bounded operator', 'operator norm', 'dual space', 'Riesz representation theorem', 'adjoint', 'self-adjoint'],
      topics: T('3', ['Bounded Operators and Operator Norms', 'Dual Spaces and the Riesz Representation Theorem', 'Adjoints']),
    },
    {
      id: 'fa-u4', code: '4', title: 'The Big Theorems', prereqs: ['fa-u3'],
      summary: 'The Hahn–Banach theorem, Baire category and uniform boundedness, and the open mapping and closed graph theorems.',
      rationale: 'Four theorems, three of them resting on completeness, do most of the work in analysis.',
      objectives: ['Extend functionals with Hahn–Banach and find norming functionals.', 'Apply the uniform boundedness principle and explain why completeness is needed.', 'Use the open mapping and closed graph theorems to get bounded inverses.'],
      terms: ['Hahn–Banach theorem', 'Baire category theorem', 'uniform boundedness principle', 'open mapping theorem', 'closed graph theorem'],
      topics: T('4', ['Hahn–Banach Theorem', 'Baire Category and Uniform Boundedness', 'Open Mapping and Closed Graph Theorems']),
    },
    {
      id: 'fa-u5', code: '5', title: 'Spectral Theory', prereqs: ['fa-u4'],
      summary: 'The spectrum and spectral radius, compact operators, and the spectral theorem for compact self-adjoint operators.',
      rationale: 'Spectral theory diagonalises operators, as eigenvalues diagonalise matrices.',
      objectives: ['Find spectra and spectral radii, including points that are not eigenvalues.', 'Recognise compact operators and compute Hilbert–Schmidt norms.', 'Expand compact self-adjoint operators in orthonormal eigenvectors.'],
      terms: ['spectrum', 'spectral radius', 'Neumann series', 'compact operator', 'Hilbert–Schmidt operator', 'spectral theorem'],
      topics: T('5', ['Spectrum of an Operator', 'Compact Operators', 'Spectral Theorem for Compact Self-Adjoint Operators']),
    },
  ],
};
