import type { CourseSpec } from '../build';

/**
 * Number Theory: divisibility and primes, congruences, arithmetic functions
 * and residues, and applications from Diophantine equations to RSA. Built to
 * the full standard (lesson, guided steps, six questions and a lab game per
 * topic).
 *
 * Scope follows Raji's Elementary Number Theory (CC BY, LibreTexts) with
 * Judson's Abstract Algebra (GNU FDL 1.3) for the integers and cryptography;
 * wording, examples and questions are original. Every numeric answer is
 * recomputed by docs/verification/number_theory_check.py.
 * Verification: docs/verification/number-theory.md.
 */
export const numberTheory: CourseSpec = {
  subject: {
    id: 'nt',
    name: 'Number Theory',
    shortName: 'Number Theory',
    description: 'The integers in depth: division with remainder, greatest common divisors, primes and their distribution, modular arithmetic, linear congruences and the Chinese remainder theorem, the theorems of Fermat, Euler and Wilson, multiplicative functions, primitive roots, quadratic residues and reciprocity, Diophantine equations, continued fractions and RSA cryptography.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Use the division algorithm, the Euclidean algorithm and Bézout’s identity, and factor integers into primes.',
      'Describe how the primes are distributed, from Euclid’s theorem to the prime number theorem.',
      'Compute in modular arithmetic, solve linear congruences and systems with the Chinese remainder theorem.',
      'Apply the theorems of Fermat, Euler and Wilson to large powers and primality.',
      'Compute multiplicative functions, primitive roots, discrete logarithms and Legendre symbols.',
      'Solve linear and Pythagorean Diophantine equations, expand continued fractions and explain how RSA works.',
    ],
    scope: 'Four units: divisibility and primes; congruences; arithmetic functions and residues; applications. Algebraic and analytic number theory beyond the statements of the prime number theorem and quadratic reciprocity are left to later courses.',
    priorKnowledge: 'Foundations of Mathematics (proof by induction and contradiction, sets and functions).',
    targetProficiency: 'An upper-division university course in elementary number theory, preparing for Abstract Algebra, cryptography and analytic number theory.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-alg', courseId: 'number-theory', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'nt-ref-raji', title: 'Elementary Number Theory', author: 'W. Raji (free online, CC BY; LibreTexts edition)', url: 'https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Elementary_Number_Theory_(Raji)', note: 'Every topic cites its chapters.' },
      { id: 'nt-ref-judson', title: 'Abstract Algebra: Theory and Applications', author: 'T. W. Judson (free online, GNU Free Documentation Licence 1.3; LibreTexts edition)', url: 'https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra:_Theory_and_Applications_(Judson)', note: 'Chapters 2 (The Integers) and 7 (Introduction to Cryptography).' },
    ],
  },
  courseId: 'nt-c',
  courseTitle: 'Number Theory',
  courseSummary: 'Four units from the division algorithm to RSA, with every answer recomputed.',
  units: [
    {
      id: 'nt-u1', code: '1', title: 'Divisibility and Primes',
      summary: 'Division with remainder, greatest common divisors and the Euclidean algorithm, unique factorisation, and how the primes are spread out.',
      rationale: 'Everything in number theory is built from divisibility and the primes.',
      objectives: ['Divide with remainder, including negative numbers.', 'Compute gcds and Bézout coefficients with the Euclidean algorithm.', 'Factor into primes and use factorisations to count divisors.', 'State Euclid’s theorem and the prime number theorem, and count primes in ranges.'],
      terms: ['division algorithm', 'greatest common divisor', 'Bézout’s identity', 'prime factorisation', 'prime number theorem'],
      topics: [
        { t: '1.1|Division Algorithm', minutes: 40 },
        { t: '1.2|GCD and Euclid’s Algorithm', minutes: 50 },
        { t: '1.3|Fundamental Theorem of Arithmetic', minutes: 50 },
        { t: '1.4|Distribution of Primes', minutes: 50 },
      ],
    },
    {
      id: 'nt-u2', code: '2', title: 'Congruences', prereqs: ['nt-u1'],
      summary: 'Arithmetic modulo n, linear congruences, the Chinese remainder theorem, and the theorems of Fermat, Euler and Wilson.',
      rationale: 'Congruences turn questions about huge numbers into questions about small remainders.',
      objectives: ['Reduce sums, products and powers modulo n.', 'Solve linear congruences and find modular inverses.', 'Solve systems with the Chinese remainder theorem.', 'Use Fermat’s, Euler’s and Wilson’s theorems.'],
      terms: ['congruence', 'modular inverse', 'Chinese remainder theorem', 'Fermat’s little theorem', 'Euler’s theorem', 'Wilson’s theorem'],
      topics: [
        { t: '2.1|Modular Arithmetic', minutes: 45 },
        { t: '2.2|Linear Congruences', minutes: 45 },
        { t: '2.3|Chinese Remainder Theorem', minutes: 50 },
        { t: '2.4|Fermat and Euler Theorems', minutes: 55 },
      ],
    },
    {
      id: 'nt-u3', code: '3', title: 'Arithmetic Functions and Residues', prereqs: ['nt-u2'],
      summary: 'Multiplicative functions and Möbius inversion, primitive roots and discrete logarithms, quadratic residues and the law of quadratic reciprocity.',
      rationale: 'These tools describe the multiplicative structure of the integers mod n.',
      objectives: ['Compute τ, σ, φ and μ from factorisations.', 'Find orders, primitive roots and discrete logarithms.', 'Evaluate Legendre symbols with Euler’s criterion and quadratic reciprocity.'],
      terms: ['multiplicative function', 'Möbius function', 'order', 'primitive root', 'quadratic residue', 'Legendre symbol'],
      topics: [
        { t: '3.1|Multiplicative Functions', minutes: 50 },
        { t: '3.2|Primitive Roots', minutes: 50 },
        { t: '3.3|Quadratic Residues and Reciprocity', minutes: 55 },
      ],
    },
    {
      id: 'nt-u4', code: '4', title: 'Applications', prereqs: ['nt-u2'],
      summary: 'Diophantine equations, continued fractions and Pell’s equation, and public-key cryptography with RSA.',
      rationale: 'Number theory solves equations in whole numbers and secures most of the internet’s traffic.',
      objectives: ['Solve linear Diophantine equations and generate Pythagorean triples.', 'Expand numbers as continued fractions and use convergents.', 'Build an RSA key pair, encrypt and decrypt, and explain why it is secure.'],
      terms: ['Diophantine equation', 'Pythagorean triple', 'continued fraction', 'convergent', 'Pell’s equation', 'RSA'],
      topics: [
        { t: '4.1|Diophantine Equations', minutes: 50 },
        { t: '4.2|Continued Fractions', minutes: 50 },
        { t: '4.3|Public-Key Cryptography (RSA)', minutes: 55 },
      ],
    },
  ],
};
