import type { CourseSpec } from '../build';

/**
 * Foundations of Mathematics: logic and proof, sets and functions, the number
 * systems, and a review of the algebra and functions used everywhere else.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows Hammack's Book of Proof (3rd ed., free online) for logic,
 * proof, sets, relations, functions and cardinality, and OpenStax
 * Precalculus 2e (CC BY 4.0) for the algebra review; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/foundations_of_mathematics_check.py.
 * Verification: docs/verification/foundations-of-mathematics.md.
 */
export const foundationsOfMathematics: CourseSpec = {
  subject: {
    id: 'fm',
    name: 'Foundations of Mathematics',
    shortName: 'Foundations',
    description: 'The language of mathematics: logic, quantifiers and proof techniques, sets, relations, functions and cardinality, the number systems from the integers to the complex numbers, and a review of polynomials, exponentials, logarithms, trigonometry and sigma notation.',
    level: 'AP / first-year university',
    category: 'Mathematics',
    objectives: [
      'Read and write mathematical statements with connectives and quantifiers, and negate them correctly.',
      'Write direct proofs, proofs by contrapositive and contradiction, and proofs by induction.',
      'Work with sets, relations, equivalence classes and functions, and tell injections, surjections and bijections apart.',
      'Compare the sizes of infinite sets, including Cantor’s diagonal argument.',
      'Explain how the integers, rationals, reals and complex numbers are built, and what each adds.',
      'Use polynomials, rational functions, exponentials, logarithms, trigonometric functions and sigma notation fluently.',
    ],
    scope: 'Four units: logic and proof; sets and functions; number systems; algebra and functions review. Axiomatic set theory and formal logic beyond the propositional and predicate basics are left to later courses.',
    priorKnowledge: 'School algebra. No calculus is needed.',
    targetProficiency: 'The bridge from computational school mathematics to proof-based university mathematics, preparing for Discrete Mathematics, Abstract Algebra, Real Analysis and Number Theory.',
    weeklyHours: 5,
    emblem: 'compass',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-calc', courseId: 'foundations-of-mathematics', levels: ['foundation', 'intermediate', 'undergraduate'] },
    references: [
      { id: 'fm-ref-hammack', title: 'Book of Proof, 3rd ed.', author: 'R. Hammack (free online; Creative Commons licence)', url: 'https://www.people.vcu.edu/~rhammack/BookOfProof/', note: 'Topics cite its chapter titles.' },
      { id: 'fm-ref-precalc', title: 'Precalculus 2e', author: 'J. Abramson et al., OpenStax (CC BY 4.0; LibreTexts edition)', url: 'https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)', note: 'Unit 4 and complex numbers cite its sections.' },
    ],
  },
  courseId: 'fm-c',
  courseTitle: 'Foundations of Mathematics',
  courseSummary: 'Four units from truth tables to sigma notation, with every answer recomputed.',
  units: [
    {
      id: 'fm-u1', code: '1', title: 'Logic and Proof',
      summary: 'Propositions, connectives and quantifiers, and the main proof techniques.',
      rationale: 'Every later course states theorems and proves them; this unit is the grammar of both.',
      objectives: ['Build truth tables and recognise equivalent statements.', 'Read, write and negate quantified statements.', 'Write direct, contrapositive, contradiction and induction proofs.'],
      terms: ['proposition', 'implication', 'quantifier', 'contrapositive', 'proof by contradiction', 'induction'],
      topics: [
        { t: '1.1|Propositions and Connectives', minutes: 45 },
        { t: '1.2|Quantifiers', minutes: 45 },
        { t: '1.3|Direct Proof', minutes: 50 },
        { t: '1.4|Contradiction and Contrapositive', minutes: 50 },
        { t: '1.5|Mathematical Induction', minutes: 55 },
      ],
    },
    {
      id: 'fm-u2', code: '2', title: 'Sets and Functions', prereqs: ['fm-u1'],
      summary: 'Sets and their operations, relations and equivalence classes, functions and the sizes of infinite sets.',
      rationale: 'Sets and functions are the objects almost all of mathematics is made of.',
      objectives: ['Operate with sets, power sets and Cartesian products.', 'Recognise equivalence relations and their classes.', 'Classify functions as injective, surjective or bijective, and invert bijections.', 'Compare cardinalities, including countable and uncountable sets.'],
      terms: ['power set', 'Cartesian product', 'equivalence relation', 'bijection', 'countable', 'diagonal argument'],
      topics: [
        { t: '2.1|Sets and Operations', minutes: 45 },
        { t: '2.2|Relations and Equivalence Classes', minutes: 50 },
        { t: '2.3|Functions, Injections, Surjections, Bijections', minutes: 50 },
        { t: '2.4|Cardinality', minutes: 55 },
      ],
    },
    {
      id: 'fm-u3', code: '3', title: 'Number Systems', prereqs: ['fm-u1'],
      summary: 'The integers and divisibility, rationals and irrationals, the completeness of the reals, and the complex numbers.',
      rationale: 'Each number system fixes a shortcoming of the one before; knowing which tells you what each can do.',
      objectives: ['Use division with remainder, the Euclidean algorithm and prime factorisation.', 'Prove numbers irrational and convert repeating decimals to fractions.', 'Use the least-upper-bound property, absolute value and intervals.', 'Compute with complex numbers in Cartesian and polar form.'],
      terms: ['division algorithm', 'greatest common divisor', 'irrational number', 'supremum', 'completeness', 'modulus and argument'],
      topics: [
        { t: '3.1|Natural Numbers and Integers', minutes: 50 },
        { t: '3.2|Rationals and Irrationals', minutes: 45 },
        { t: '3.3|The Real Line', minutes: 50 },
        { t: '3.4|Complex Numbers', minutes: 55 },
      ],
    },
    {
      id: 'fm-u4', code: '4', title: 'Algebra and Functions Review', prereqs: ['fm-u3'],
      summary: 'Polynomials and rational functions, exponentials and logarithms, trigonometric functions, and sequences and sigma notation.',
      rationale: 'Calculus and every applied course assume these functions are second nature.',
      objectives: ['Divide polynomials, find roots and asymptotes.', 'Solve exponential and logarithmic equations and model growth.', 'Use radians, the unit circle and the main identities.', 'Read and evaluate sums in sigma notation, including arithmetic and geometric series.'],
      terms: ['remainder theorem', 'asymptote', 'logarithm', 'radian', 'unit circle', 'geometric series'],
      topics: [
        { t: '4.1|Polynomials and Rational Functions', minutes: 50 },
        { t: '4.2|Exponentials and Logarithms', minutes: 50 },
        { t: '4.3|Trigonometric Functions', minutes: 55 },
        { t: '4.4|Sequences and Series Notation', minutes: 45 },
      ],
    },
  ],
};
