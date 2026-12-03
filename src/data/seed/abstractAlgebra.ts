import type { CourseSpec } from '../build';

/**
 * Abstract Algebra: groups, homomorphisms and quotients, group actions,
 * rings and fields, and Galois theory. Built to the full standard (lesson,
 * guided steps, six questions and a lab game per topic).
 *
 * Scope follows Judson's Abstract Algebra: Theory and Applications (free,
 * GNU FDL 1.3); wording, examples and questions are original. Every numeric
 * answer is recomputed by docs/verification/abstract_algebra_check.py.
 * Verification: docs/verification/abstract-algebra.md.
 */
export const abstractAlgebra: CourseSpec = {
  subject: {
    id: 'aa',
    name: 'Abstract Algebra',
    shortName: 'Algebra',
    description: 'Groups, rings and fields: symmetry groups, cyclic and permutation groups, Lagrange’s theorem, homomorphisms and quotients, group actions and the Sylow theorems, rings, ideals and polynomial rings, unique factorisation, field extensions, finite fields and the Galois correspondence that explains why the quintic has no formula.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Check the group, ring and field axioms, and compute in groups given by tables, permutations and modular arithmetic.',
      'Use orders, cyclic subgroups, cosets and Lagrange’s theorem to answer counting questions about finite groups.',
      'Build homomorphisms, find kernels and images, form quotient groups and apply the first isomorphism theorem.',
      'Count with group actions (orbit–stabiliser, Burnside) and use the Sylow theorems to analyse groups of a given order.',
      'Work with ideals, quotient rings, polynomial division and factorisation, and recognise integral domains and unique factorisation domains.',
      'Build field extensions and finite fields, and read the Galois correspondence between subgroups and intermediate fields.',
    ],
    scope: 'Five units: groups; homomorphisms and quotients; group actions; rings; fields and Galois theory. Modules, representation theory and commutative algebra beyond unique factorisation are left to graduate courses.',
    priorKnowledge: 'Foundations of Mathematics (proofs, sets, functions, equivalence relations) and Linear Algebra (vector spaces, bases, matrices).',
    targetProficiency: 'A first full course in abstract algebra, the level of an upper-division university course, preparing for Number Theory, algebraic topology and coding theory.',
    weeklyHours: 6,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-alg', courseId: 'abstract-algebra', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'aa-ref-judson', title: 'Abstract Algebra: Theory and Applications', author: 'T. W. Judson (free online; GNU Free Documentation Licence 1.3; LibreTexts edition)', url: 'https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra:_Theory_and_Applications_(Judson)', note: 'Every topic cites its chapters.' },
    ],
  },
  courseId: 'aa-c',
  courseTitle: 'Abstract Algebra',
  courseSummary: 'Five units from symmetry groups to the insolvability of the quintic, with every answer recomputed.',
  units: [
    {
      id: 'aa-u1', code: '1', title: 'Groups',
      summary: 'The group axioms, subgroups, cyclic groups, permutation groups, cosets and Lagrange’s theorem.',
      rationale: 'Groups measure symmetry; every later structure in the course is a group with extra operations.',
      objectives: ['Check the group axioms and compute orders of elements.', 'Test subsets for being subgroups.', 'Describe cyclic groups and their subgroups.', 'Compute with permutations in cycle notation.', 'Use cosets and Lagrange’s theorem.'],
      terms: ['group', 'order', 'subgroup', 'cyclic group', 'permutation', 'coset', 'index'],
      topics: [
        { t: '1.1|Definition and Examples', minutes: 50 },
        { t: '1.2|Subgroups', minutes: 45 },
        { t: '1.3|Cyclic Groups', minutes: 50 },
        { t: '1.4|Permutation Groups', minutes: 55 },
        { t: '1.5|Cosets and Lagrange’s Theorem', minutes: 50 },
      ],
    },
    {
      id: 'aa-u2', code: '2', title: 'Homomorphisms and Quotients', prereqs: ['aa-u1'],
      summary: 'Structure-preserving maps, normal subgroups, quotient groups and the isomorphism theorems.',
      rationale: 'Homomorphisms let us compare groups and simplify them by collapsing a normal subgroup.',
      objectives: ['Recognise homomorphisms and isomorphisms and compute kernels and images.', 'Test subgroups for normality.', 'Compute in quotient groups.', 'Apply the first isomorphism theorem.'],
      terms: ['homomorphism', 'isomorphism', 'kernel', 'normal subgroup', 'quotient group', 'first isomorphism theorem'],
      topics: [
        { t: '2.1|Homomorphisms and Isomorphisms', minutes: 50 },
        { t: '2.2|Normal Subgroups', minutes: 45 },
        { t: '2.3|Quotient Groups', minutes: 50 },
        { t: '2.4|Isomorphism Theorems', minutes: 50 },
      ],
    },
    {
      id: 'aa-u3', code: '3', title: 'Group Actions', prereqs: ['aa-u2'],
      summary: 'Groups acting on sets, orbits and stabilisers, Burnside counting, the Sylow theorems and finite abelian groups.',
      rationale: 'Actions turn a group into a counting machine and reveal the structure of groups of a given order.',
      objectives: ['Compute orbits and stabilisers and use the orbit–stabiliser theorem.', 'Count colourings up to symmetry with Burnside’s lemma.', 'Use the Sylow theorems to count Sylow subgroups.', 'List the abelian groups of a given order.'],
      terms: ['group action', 'orbit', 'stabiliser', 'Burnside’s lemma', 'Sylow p-subgroup', 'invariant factors'],
      topics: [
        { t: '3.1|Group Actions and Orbits', minutes: 55 },
        { t: '3.2|Sylow Theorems', minutes: 55 },
        { t: '3.3|Classification of Finite Abelian Groups', minutes: 50 },
      ],
    },
    {
      id: 'aa-u4', code: '4', title: 'Rings', prereqs: ['aa-u2'],
      summary: 'Rings and ideals, polynomial rings, integral domains and unique factorisation.',
      rationale: 'Rings capture arithmetic with both addition and multiplication, from the integers to polynomials.',
      objectives: ['Check ring axioms, find units and zero divisors, and form quotient rings.', 'Divide polynomials and test them for irreducibility.', 'Recognise integral domains and fields of fractions.', 'Factor in unique factorisation domains and spot where uniqueness fails.'],
      terms: ['ring', 'ideal', 'quotient ring', 'zero divisor', 'integral domain', 'irreducible', 'unique factorisation domain'],
      topics: [
        { t: '4.1|Rings and Ideals', minutes: 55 },
        { t: '4.2|Polynomial Rings', minutes: 50 },
        { t: '4.3|Integral Domains', minutes: 45 },
        { t: '4.4|Unique Factorisation', minutes: 50 },
      ],
    },
    {
      id: 'aa-u5', code: '5', title: 'Fields and Galois Theory', prereqs: ['aa-u4'],
      summary: 'Field extensions and their degrees, finite fields, the Galois correspondence and the insolvability of the quintic.',
      rationale: 'Galois theory answers a 300-year-old question by turning equations into groups.',
      objectives: ['Compute degrees of extensions and minimal polynomials.', 'Build finite fields and count their elements.', 'Match subgroups of a Galois group with intermediate fields.', 'Explain why the general quintic is not solvable by radicals.'],
      terms: ['field extension', 'degree', 'minimal polynomial', 'finite field', 'Galois group', 'solvable group'],
      topics: [
        { t: '5.1|Field Extensions', minutes: 55 },
        { t: '5.2|Finite Fields', minutes: 50 },
        { t: '5.3|Galois Correspondence', minutes: 60 },
        { t: '5.4|Insolvability of the Quintic', minutes: 55 },
      ],
    },
  ],
};
