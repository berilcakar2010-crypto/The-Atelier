import type { CourseSpec } from '../build';

/**
 * Advanced Graph Theory: matchings, connectivity and flows, colouring,
 * extremal graph theory, spectral graph theory and random graphs. Built to
 * the full standard (lesson, guided steps, six questions and a lab game per
 * topic).
 *
 * Scope follows the chapters of Diestel, Graph Theory, on matching,
 * connectivity, colouring, flows, extremal graph theory, Ramsey theory and
 * random graphs, with Spielman's draft Spectral and Algebraic Graph Theory
 * for the spectral unit; wording, examples and questions are original.
 * Every numeric answer is recomputed by
 * docs/verification/advanced_graph_theory_check.py.
 * Verification: docs/verification/advanced-graph-theory.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const advancedGraphTheory: CourseSpec = {
  subject: {
    id: 'agt',
    name: 'Advanced Graph Theory',
    shortName: 'Graph Theory',
    description: 'Graph theory beyond a first course: maximum matchings, Hall’s and Tutte’s theorems; connectivity, Menger’s theorem and maximum flows; vertex and edge colouring and chromatic polynomials; Turán’s theorem, Ramsey numbers and forbidden subgraphs; eigenvalues of the adjacency matrix and the Laplacian, and expansion; and random graphs, thresholds and the giant component.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Find maximum matchings with augmenting paths, and decide when perfect matchings exist with Hall’s and Tutte’s theorems.',
      'Compute connectivity, use Menger’s theorem, and find maximum flows and minimum cuts.',
      'Bound chromatic numbers and chromatic indices, and compute chromatic polynomials.',
      'Use Turán’s theorem, Ramsey arguments and counting bounds for forbidden subgraphs.',
      'Compute spectra of standard graphs and read structure from the adjacency and Laplacian eigenvalues.',
      'Compute expectations in G(n, p) and locate thresholds and the giant component.',
    ],
    scope: 'Six units at advanced undergraduate level, after Discrete Mathematics. Planarity and Euler’s formula, covered there, are used but not redeveloped.',
    priorKnowledge: 'Discrete Mathematics (graphs, trees, counting, discrete probability) and Linear Algebra (eigenvalues of symmetric matrices).',
    targetProficiency: 'A second course in graph theory for mathematics and computer science students.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-disc', courseId: 'advanced-graph-theory', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'agt-ref-diestel', title: 'Graph Theory', author: 'R. Diestel (Springer Graduate Texts in Mathematics; a free electronic edition is offered on the book’s site)', url: 'https://www.diestel-graph-theory.com/', note: 'Units 1–4 and 6 cite its chapters.' },
      { id: 'agt-ref-spielman', title: 'Spectral and Algebraic Graph Theory (incomplete draft, April 2025)', author: 'D. A. Spielman (draft posted by the author; all rights reserved)', url: 'https://www.cs.yale.edu/homes/spielman/sagt', note: 'Unit 5 cites its chapters.' },
    ],
  },
  courseId: 'agt-c',
  courseTitle: 'Advanced Graph Theory',
  courseSummary: 'Six units from matchings to random graphs, with every answer recomputed.',
  units: [
    {
      id: 'agt-u1', code: '1', title: 'Matchings and Factors',
      summary: 'Augmenting paths, Hall’s theorem and bipartite matching, and Tutte’s theorem.',
      rationale: 'Matchings model assignments of every kind, and their theory is the model for min–max theorems.',
      objectives: ['Find maximum matchings by augmenting paths.', 'Apply Hall’s and König’s theorems to bipartite graphs.', 'Use Tutte’s condition to decide whether a perfect matching exists.'],
      terms: ['matching', 'augmenting path', 'vertex cover', 'Hall’s condition', 'perfect matching', 'odd component'],
      topics: T('1', ['Augmenting Paths and Maximum Matchings', 'Hall’s Theorem and Bipartite Matching', 'Tutte’s Theorem and Perfect Matchings']),
    },
    {
      id: 'agt-u2', code: '2', title: 'Connectivity and Network Flows', prereqs: ['agt-u1'],
      summary: 'Vertex and edge connectivity, Menger’s theorem, and maximum flows and minimum cuts.',
      rationale: 'How many failures a network survives, and how much it can carry, are the same kind of question.',
      objectives: ['Compute vertex and edge connectivity and use Whitney’s inequality.', 'State and apply Menger’s theorem.', 'Find maximum flows by augmenting paths and certify them with minimum cuts.'],
      terms: ['vertex connectivity', 'edge connectivity', 'separating set', 'disjoint paths', 'flow', 'cut', 'residual network'],
      topics: T('2', ['Vertex and Edge Connectivity', 'Menger’s Theorem', 'Maximum Flow and Minimum Cut']),
    },
    {
      id: 'agt-u3', code: '3', title: 'Colouring', prereqs: ['agt-u1'],
      summary: 'Bounds on the chromatic number, edge colouring, and chromatic polynomials.',
      rationale: 'Colouring models scheduling and allocation under conflicts.',
      objectives: ['Bound χ(G) by clique number, greedy colouring and Brooks’ theorem.', 'Compute chromatic indices with Vizing’s and König’s theorems.', 'Compute chromatic polynomials by deletion–contraction.'],
      terms: ['chromatic number', 'clique number', 'greedy colouring', 'chromatic index', 'class 1 and class 2', 'chromatic polynomial'],
      topics: T('3', ['Vertex Colouring Bounds', 'Edge Colouring', 'Chromatic Polynomials']),
    },
    {
      id: 'agt-u4', code: '4', title: 'Extremal Graph Theory', prereqs: ['agt-u3'],
      summary: 'Turán’s theorem, Ramsey numbers, and forbidden bipartite subgraphs.',
      rationale: 'Extremal questions ask how large a graph can be before a pattern is forced.',
      objectives: ['Compute Turán numbers and identify the extremal graphs.', 'Prove Ramsey bounds and compute small Ramsey numbers.', 'Bound the number of edges in graphs without a 4-cycle.'],
      terms: ['Turán graph', 'extremal number', 'Ramsey number', 'Mantel’s theorem', 'forbidden subgraph'],
      topics: T('4', ['Turán’s Theorem', 'Ramsey Numbers', 'Forbidden Bipartite Subgraphs']),
    },
    {
      id: 'agt-u5', code: '5', title: 'Spectral Graph Theory', prereqs: ['agt-u2'],
      summary: 'Adjacency spectra, the Laplacian, and expansion with Cheeger’s inequality.',
      rationale: 'Eigenvalues summarise a graph’s structure in a few numbers that are fast to compute.',
      objectives: ['Compute spectra of complete, cycle, bipartite and hypercube graphs.', 'Use the Laplacian to count components and spanning trees.', 'Relate the second Laplacian eigenvalue to expansion.'],
      terms: ['adjacency matrix', 'spectrum', 'Laplacian', 'algebraic connectivity', 'conductance', 'expander'],
      topics: T('5', ['Adjacency Spectra', 'The Laplacian', 'Expansion and Cheeger’s Inequality']),
    },
    {
      id: 'agt-u6', code: '6', title: 'Random Graphs', prereqs: ['agt-u4'],
      summary: 'The Erdős–Rényi model, thresholds, and the giant component.',
      rationale: 'Random graphs show what typical graphs look like and prove that graphs with surprising properties exist.',
      objectives: ['Compute expected counts of subgraphs in G(n, p).', 'Locate thresholds with first and second moments.', 'Compute the size of the giant component from its fixed-point equation.'],
      terms: ['G(n, p)', 'threshold', 'first moment method', 'second moment method', 'giant component'],
      topics: T('6', ['The Erdős–Rényi Model', 'Thresholds', 'The Giant Component']),
    },
  ],
};
