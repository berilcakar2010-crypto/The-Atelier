import type { CourseSpec } from '../build';

/**
 * Measure Theory: σ-algebras, measures and outer measures; Lebesgue measure,
 * the Cantor set and non-measurable sets; measurable functions and modes of
 * convergence; the Lebesgue integral with the monotone and dominated
 * convergence theorems; product measures with Tonelli and Fubini; and Lᵖ
 * spaces. Built to the full standard (lesson, guided steps, six questions and
 * a lab game per topic).
 *
 * Scope follows Axler, Measure, Integration & Real Analysis (Springer
 * Graduate Texts in Mathematics 282, open access), chapters 2, 3, 5 and 7;
 * wording, examples and questions are original. Every numeric answer is
 * recomputed by docs/verification/measure_theory_check.py.
 * Verification: docs/verification/measure-theory.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const measureTheory: CourseSpec = {
  subject: {
    id: 'mt',
    name: 'Measure Theory',
    shortName: 'Measure Theory',
    description: 'Lebesgue measure and integration: σ-algebras, measures and Carathéodory’s construction; Lebesgue measure on the line, the Cantor set and non-measurable sets; measurable functions and modes of convergence; the Lebesgue integral and the monotone and dominated convergence theorems; product measures with Tonelli’s and Fubini’s theorems; and Lᵖ spaces with Hölder’s inequality and completeness.',
    level: 'Graduate',
    category: 'Mathematics',
    objectives: [
      'Work with σ-algebras, measures and outer measures, and use continuity of measure.',
      'Compute Lebesgue measures of sets built from intervals, null sets and Cantor-type constructions, and explain why some sets are not measurable.',
      'Recognise measurable functions, approximate them by simple functions, and distinguish pointwise, uniform and in-measure convergence.',
      'Compute Lebesgue integrals and justify limits under the integral sign with the monotone and dominated convergence theorems.',
      'Compute areas and iterated integrals with product measures, and check the hypotheses of Tonelli’s and Fubini’s theorems.',
      'Compute Lᵖ norms, apply Hölder’s and Minkowski’s inequalities, and compare Lᵖ spaces.',
    ],
    scope: 'Six units on measure and integration, on the real line and on abstract measure spaces. Differentiation of measures (Radon–Nikodym) and signed measures are left to Functional Analysis and probability courses.',
    priorKnowledge: 'Real Analysis (sequences, series, continuity, Riemann integration, uniform convergence).',
    targetProficiency: 'A first graduate course in measure and integration, preparing for probability theory, functional analysis and partial differential equations.',
    weeklyHours: 6,
    emblem: 'curve',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-anal', courseId: 'measure-theory', levels: ['graduate'] },
    references: [
      { id: 'mt-ref-axler', title: 'Measure, Integration & Real Analysis', author: 'S. Axler (Springer Graduate Texts in Mathematics 282, open access)', url: 'https://measure.axler.net/', note: 'Every topic cites its chapters 2, 3, 5 or 7.' },
    ],
  },
  courseId: 'mt-c',
  courseTitle: 'Measure Theory',
  courseSummary: 'Six units from σ-algebras to Lᵖ spaces, with every answer recomputed.',
  units: [
    {
      id: 'mt-u1', code: '1', title: 'σ-algebras and Measures',
      summary: 'σ-algebras, measures and their continuity, and outer measures with Carathéodory’s construction.',
      rationale: 'Length, area, probability and counting are all measures; the axioms say exactly what they share.',
      objectives: ['Decide whether a collection of sets is a σ-algebra and count finite σ-algebras.', 'Use countable additivity, inclusion–exclusion and continuity of measure.', 'Test sets with the Carathéodory condition.'],
      terms: ['σ-algebra', 'Borel set', 'measure', 'continuity of measure', 'outer measure', 'Carathéodory condition'],
      topics: T('1', ['Sigma-Algebras', 'Measures and Their Properties', 'Outer Measure and Carathéodory’s Construction']),
    },
    {
      id: 'mt-u2', code: '2', title: 'Lebesgue Measure', prereqs: ['mt-u1'],
      summary: 'Lebesgue outer measure on ℝ, Lebesgue measurable sets, the Cantor set and the Vitali set.',
      rationale: 'Lebesgue measure extends length to a huge family of sets, but not to all of them.',
      objectives: ['Compute outer measures of unions, scalings and countable sets.', 'Compute measures of countable disjoint unions and approximate measurable sets by open and closed sets.', 'Compute the length left in Cantor-type constructions and explain the Vitali argument.'],
      terms: ['Lebesgue outer measure', 'null set', 'Lebesgue measurable', 'Cantor set', 'fat Cantor set', 'Vitali set'],
      topics: T('2', ['Lebesgue Outer Measure on ℝ', 'Lebesgue Measurable Sets', 'The Cantor Set and Non-Measurable Sets']),
    },
    {
      id: 'mt-u3', code: '3', title: 'Measurable Functions', prereqs: ['mt-u2'],
      summary: 'Measurable functions, approximation by simple functions, and convergence almost everywhere and in measure.',
      rationale: 'Integration needs functions whose level sets can be measured, and limits of them.',
      objectives: ['Test measurability with preimages and build approximating simple functions.', 'Distinguish pointwise, almost-everywhere, uniform and in-measure convergence, and apply Egorov’s theorem.'],
      terms: ['measurable function', 'simple function', 'almost everywhere', 'convergence in measure', 'Egorov’s theorem'],
      topics: T('3', ['Measurable Functions and Simple Approximation', 'Convergence of Measurable Functions']),
    },
    {
      id: 'mt-u4', code: '4', title: 'Lebesgue Integration and Convergence Theorems', prereqs: ['mt-u3'],
      summary: 'The Lebesgue integral, the monotone convergence theorem with Fatou’s lemma, and the dominated convergence theorem.',
      rationale: 'The convergence theorems are why the Lebesgue integral replaced the Riemann integral.',
      objectives: ['Integrate simple functions and compute integrals against counting and Dirac measures.', 'Apply the monotone convergence theorem and Fatou’s lemma.', 'Apply the dominated convergence theorem and spot sequences where it fails.'],
      terms: ['Lebesgue integral', 'integrable', 'monotone convergence theorem', 'Fatou’s lemma', 'dominated convergence theorem'],
      topics: T('4', ['The Lebesgue Integral', 'Monotone Convergence Theorem', 'Dominated Convergence Theorem']),
    },
    {
      id: 'mt-u5', code: '5', title: 'Product Measures and Fubini', prereqs: ['mt-u4'],
      summary: 'Product σ-algebras and product measures, and the Tonelli and Fubini theorems.',
      rationale: 'Iterated integrals compute areas and expectations, but only when the hypotheses hold.',
      objectives: ['Compute product measures by integrating the measures of sections.', 'Swap the order of integration with Tonelli or Fubini, and recognise when it fails.'],
      terms: ['product σ-algebra', 'product measure', 'section', 'σ-finite', 'Tonelli’s theorem', 'Fubini’s theorem'],
      topics: T('5', ['Product Measures', 'Tonelli and Fubini Theorems']),
    },
    {
      id: 'mt-u6', code: '6', title: 'Lᵖ Spaces', prereqs: ['mt-u5'],
      summary: 'Lᵖ norms, Hölder’s and Minkowski’s inequalities, completeness, and inclusions between Lᵖ spaces.',
      rationale: 'Lᵖ spaces are where analysis, probability and differential equations do their work.',
      objectives: ['Compute Lᵖ and essential-supremum norms and apply Hölder’s inequality.', 'Compare Lᵖ spaces on finite and infinite measure spaces and use completeness.'],
      terms: ['Lᵖ norm', 'essential supremum', 'Hölder’s inequality', 'Minkowski’s inequality', 'Riesz–Fischer theorem'],
      topics: T('6', ['Lᵖ Norms and Hölder’s Inequality', 'Completeness and Inclusions of Lᵖ']),
    },
  ],
};
