import type { CourseSpec } from '../build';

/**
 * Discrete Mathematics: logic and proof, counting, recurrences, graphs and
 * trees, and discrete probability. Built to the full standard (lesson,
 * guided steps, six questions and a lab game per topic).
 *
 * Scope follows Levin, Discrete Mathematics: An Open Introduction (3rd ed.,
 * CC BY-SA 4.0), chapters on counting, sequences, logic and graph theory,
 * with Grinstead & Snell's Introduction to Probability for the probability
 * unit; wording, examples and questions are original. Every numeric answer
 * is recomputed by docs/verification/discrete_mathematics_check.py.
 * Verification: docs/verification/discrete-mathematics.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const discreteMathematics: CourseSpec = {
  subject: {
    id: 'dm',
    name: 'Discrete Mathematics',
    shortName: 'Discrete Math',
    description: 'The mathematics of computer science: propositional and predicate logic, proof strategies and induction; permutations and combinations, the pigeonhole principle, inclusion–exclusion and generating functions; recurrence relations and how to solve them, including divide-and-conquer recurrences; graphs, paths, trees, planarity and colouring; and discrete probability with expectation and the probabilistic method.',
    level: 'AP / first-year university',
    category: 'Mathematics',
    objectives: [
      'Read and negate logical statements, and write direct, contrapositive, contradiction and induction proofs.',
      'Count arrangements and selections, and use the pigeonhole principle, inclusion–exclusion and generating functions.',
      'Set up recurrence relations and solve linear and divide-and-conquer recurrences.',
      'Use the language of graphs, decide connectivity, Euler circuits and planarity, and count trees.',
      'Compute probabilities and expectations on finite sample spaces, and use expectation to prove existence.',
    ],
    scope: 'Five units at first-year university level. Advanced graph theory, number theory and probability theory have their own courses.',
    priorKnowledge: 'Algebra and functions; Foundations of Mathematics helps with proofs.',
    targetProficiency: 'A first university course in discrete mathematics for mathematics and computer science.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-disc', courseId: 'discrete-mathematics', levels: ['intermediate', 'undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'dm-ref-levin', title: 'Discrete Mathematics: An Open Introduction (3rd ed.)', author: 'O. Levin (CC BY-SA 4.0)', url: 'https://discrete.openmathbooks.org/dmoi3.html', note: 'Units 1–4 cite its chapters.' },
      { id: 'dm-ref-gs', title: 'Introduction to Probability', author: 'C. M. Grinstead & J. L. Snell (AMS; free under the GNU FDL; LibreTexts edition)', url: 'https://stats.libretexts.org/Bookshelves/Probability_Theory/Book%3A_Introductory_Probability_(Grinstead_and_Snell)', note: 'Unit 5 cites its chapters.' },
    ],
  },
  courseId: 'dm-c',
  courseTitle: 'Discrete Mathematics',
  courseSummary: 'Five units from logic to the probabilistic method, with every answer recomputed.',
  units: [
    {
      id: 'dm-u1', code: '1', title: 'Logic and Proof',
      summary: 'Propositional and predicate logic, proof strategies, and induction and recursion.',
      rationale: 'Every later argument in the course is a proof; logic says what a proof must establish.',
      objectives: ['Build truth tables, recognise equivalences and negate quantified statements.', 'Choose between direct proof, contrapositive, contradiction, cases and counterexample.', 'Prove statements by ordinary and strong induction, and define sequences recursively.'],
      terms: ['proposition', 'implication', 'contrapositive', 'quantifier', 'counterexample', 'induction'],
      topics: T('1', ['Propositional and Predicate Logic', 'Proof Strategies', 'Induction and Recursion']),
    },
    {
      id: 'dm-u2', code: '2', title: 'Counting', prereqs: ['dm-u1'],
      summary: 'Permutations and combinations, the pigeonhole principle, inclusion–exclusion and generating functions.',
      rationale: 'Counting turns questions about algorithms, codes and chance into numbers.',
      objectives: ['Count arrangements and selections, with and without repetition.', 'Use the pigeonhole principle to prove that something must exist.', 'Count unions with inclusion–exclusion, including derangements and surjections.', 'Encode counting problems in generating functions and read off coefficients.'],
      terms: ['permutation', 'combination', 'pigeonhole principle', 'inclusion–exclusion', 'derangement', 'generating function'],
      topics: T('2', ['Permutations and Combinations', 'Pigeonhole Principle', 'Inclusion–Exclusion', 'Generating Functions']),
    },
    {
      id: 'dm-u3', code: '3', title: 'Recurrences', prereqs: ['dm-u2'],
      summary: 'Recurrence relations, solving linear recurrences, and divide-and-conquer recurrences.',
      rationale: 'Recurrences describe how counts and running times grow from smaller cases.',
      objectives: ['Write recurrences for counting problems and iterate them.', 'Solve linear recurrences with constant coefficients by the characteristic equation.', 'Estimate divide-and-conquer recurrences with the master theorem.'],
      terms: ['recurrence relation', 'initial condition', 'characteristic equation', 'closed form', 'master theorem'],
      topics: T('3', ['Recurrence Relations', 'Solving Linear Recurrences', 'Divide-and-Conquer Recurrences']),
    },
    {
      id: 'dm-u4', code: '4', title: 'Graphs and Trees', prereqs: ['dm-u1'],
      summary: 'Graph terminology, paths, cycles and connectivity, trees, and planarity and colouring.',
      rationale: 'Graphs model networks of every kind, from roads to dependencies between tasks.',
      objectives: ['Use degrees, the handshake lemma and special graphs.', 'Decide connectivity and Euler circuits, and count walks with the adjacency matrix.', 'Use the properties of trees and count spanning trees.', 'Apply Euler’s formula and colour graphs.'],
      terms: ['degree', 'handshake lemma', 'walk', 'Euler circuit', 'tree', 'spanning tree', 'planar graph', 'chromatic number'],
      topics: T('4', ['Graph Terminology', 'Paths, Cycles and Connectivity', 'Trees', 'Planarity and Colouring']),
    },
    {
      id: 'dm-u5', code: '5', title: 'Discrete Probability', prereqs: ['dm-u2'],
      summary: 'Sample spaces, expectation, and the probabilistic method.',
      rationale: 'Counting over equally likely outcomes is probability; expectation turns it into a tool for proofs.',
      objectives: ['Compute probabilities on finite sample spaces by counting.', 'Compute expectations with indicator variables and linearity.', 'Use expectation to show that objects with a property exist.'],
      terms: ['sample space', 'event', 'random variable', 'expectation', 'indicator variable', 'probabilistic method'],
      topics: T('5', ['Sample Spaces', 'Expectation', 'The Probabilistic Method']),
    },
  ],
};
