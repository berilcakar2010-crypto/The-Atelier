import type { CourseSpec } from '../build';

/**
 * Real Analysis: the real numbers and completeness, sequences, limits and
 * continuity, differentiation, Riemann integration, and sequences and
 * series of functions. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic).
 *
 * Scope follows Lebl's Basic Analysis: Introduction to Real Analysis (free
 * online, Creative Commons licence) chapters 1–6; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/real_analysis_check.py.
 * Verification: docs/verification/real-analysis.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const realAnalysis: CourseSpec = {
  subject: {
    id: 'ra',
    name: 'Real Analysis',
    shortName: 'Real Analysis',
    description: 'Calculus made rigorous: ordered fields and the completeness of the real numbers, suprema and the Archimedean property; convergence of sequences, the monotone convergence and Bolzano–Weierstrass theorems and Cauchy sequences; ε–δ limits, continuity, the intermediate and extreme value theorems and uniform continuity; the derivative, the mean value theorem and Taylor’s theorem; Darboux sums, integrability and the fundamental theorem of calculus; pointwise and uniform convergence, power series and Weierstrass approximation.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Use the axioms of an ordered field and the completeness axiom, and compute suprema and infima.',
      'Prove and disprove convergence of sequences with ε–N arguments, monotonicity, subsequences and the Cauchy criterion.',
      'Work with ε–δ limits, continuity and uniform continuity, and apply the intermediate and extreme value theorems.',
      'Prove and apply the mean value theorem and Taylor’s theorem with remainder bounds.',
      'Define the Riemann integral through Darboux sums, decide integrability and apply the fundamental theorem of calculus.',
      'Distinguish pointwise from uniform convergence and apply it to power series and polynomial approximation.',
    ],
    scope: 'Six units on one real variable: the real numbers; sequences; limits and continuity; differentiability; Riemann integration; sequences and series of functions. Metric spaces and several variables are left to Topology and Measure Theory.',
    priorKnowledge: 'Foundations of Mathematics (proof, sets, functions, induction) and single-variable calculus.',
    targetProficiency: 'An upper-division university course in real analysis, preparing for Measure Theory, Complex Analysis and Functional Analysis.',
    weeklyHours: 5,
    emblem: 'curve',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-anal', courseId: 'real-analysis', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'ra-ref-lebl', title: 'Basic Analysis I: Introduction to Real Analysis', author: 'J. Lebl (free online, Creative Commons licence; Oklahoma State University)', url: 'https://www.jirka.org/ra/', note: 'Every topic cites its sections in chapters 1–6.' },
    ],
  },
  courseId: 'ra-c',
  courseTitle: 'Real Analysis',
  courseSummary: 'Six units from the axioms of the real numbers to uniform approximation by polynomials, with every answer recomputed.',
  units: [
    {
      id: 'ra-u1', code: '1', title: 'The Real Number System',
      summary: 'Ordered fields, the completeness axiom, suprema and infima, and the Archimedean property.',
      rationale: 'Completeness is the one property of the real numbers that the rest of analysis depends on.',
      objectives: ['Work from the axioms of an ordered field.', 'State and use the least upper bound property.', 'Find suprema and infima and use the approximation property.', 'Use the Archimedean property and the density of the rationals.'],
      terms: ['ordered field', 'upper bound', 'supremum', 'infimum', 'completeness axiom', 'Archimedean property'],
      topics: T('1', ['Ordered Fields', 'The Completeness Axiom', 'Supremum and Infimum', 'The Archimedean Property']),
    },
    {
      id: 'ra-u2', code: '2', title: 'Sequences', prereqs: ['ra-u1'],
      summary: 'Convergence with ε and N, monotone sequences, subsequences and the Bolzano–Weierstrass theorem, and Cauchy sequences and series.',
      rationale: 'Sequences turn the completeness of the reals into usable limits.',
      objectives: ['Prove convergence from the definition.', 'Use the monotone convergence theorem for recursive sequences.', 'Find subsequential limits, lim sup and lim inf.', 'Use the Cauchy criterion for sequences and series.'],
      terms: ['convergent sequence', 'monotone sequence', 'subsequence', 'lim sup', 'Cauchy sequence', 'series'],
      topics: T('2', ['Convergence', 'The Monotone Convergence Theorem', 'Subsequences and Bolzano–Weierstrass', 'Cauchy Sequences']),
    },
    {
      id: 'ra-u3', code: '3', title: 'Limits and Continuity', prereqs: ['ra-u2'],
      summary: 'ε–δ limits of functions, continuity, the intermediate and extreme value theorems, and uniform continuity.',
      rationale: 'Continuity is what lets local information become global theorems.',
      objectives: ['Prove limits with ε and δ.', 'Decide continuity, including for unusual functions.', 'Apply the intermediate and extreme value theorems.', 'Decide uniform continuity.'],
      terms: ['limit of a function', 'continuity', 'intermediate value theorem', 'extreme value theorem', 'uniform continuity', 'Lipschitz function'],
      topics: T('3', ['ε–δ Limits', 'Continuity', 'Intermediate and Extreme Value Theorems', 'Uniform Continuity']),
    },
    {
      id: 'ra-u4', code: '4', title: 'Differentiability', prereqs: ['ra-u3'],
      summary: 'The derivative as a limit, the mean value theorem and its consequences, and Taylor’s theorem with remainder.',
      rationale: 'The mean value theorem turns information about derivatives into information about functions.',
      objectives: ['Compute derivatives from the definition and spot non-differentiable points.', 'Apply Rolle’s theorem and the mean value theorem.', 'Use Taylor polynomials with error bounds.'],
      terms: ['derivative', 'difference quotient', 'mean value theorem', 'Rolle’s theorem', 'Taylor polynomial', 'Lagrange remainder'],
      topics: T('4', ['The Derivative as a Limit', 'The Mean Value Theorem', 'Taylor’s Theorem']),
    },
    {
      id: 'ra-u5', code: '5', title: 'Riemann Integration', prereqs: ['ra-u3'],
      summary: 'Partitions and Darboux sums, criteria for integrability, and the fundamental theorem of calculus.',
      rationale: 'The integral, defined by squeezing upper and lower sums, makes area precise.',
      objectives: ['Compute upper and lower Darboux sums.', 'Decide integrability with the Riemann criterion.', 'Apply both parts of the fundamental theorem of calculus.'],
      terms: ['partition', 'upper Darboux sum', 'lower Darboux sum', 'Riemann integrable', 'fundamental theorem of calculus'],
      topics: T('5', ['Partitions and Darboux Sums', 'Integrability Criteria', 'The Fundamental Theorem of Calculus']),
    },
    {
      id: 'ra-u6', code: '6', title: 'Sequences and Series of Functions', prereqs: ['ra-u4', 'ra-u5'],
      summary: 'Pointwise and uniform convergence, interchange of limits, power series, and the Weierstrass approximation theorem.',
      rationale: 'Uniform convergence is the condition that lets limits pass through continuity, integrals and derivatives.',
      objectives: ['Find pointwise limits and test uniform convergence with the sup norm.', 'Use the Weierstrass M-test.', 'Find radii of convergence and manipulate power series.', 'Approximate continuous functions by Bernstein polynomials.'],
      terms: ['pointwise convergence', 'uniform convergence', 'sup norm', 'M-test', 'radius of convergence', 'Bernstein polynomial'],
      topics: T('6', ['Pointwise Convergence', 'Uniform Convergence', 'Power Series', 'Weierstrass Approximation']),
    },
  ],
};
