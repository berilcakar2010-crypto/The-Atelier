import type { CourseSpec } from '../build';

/**
 * Topology: topological spaces, continuity and homeomorphism, compactness
 * and connectedness, metric spaces, and an introduction to the fundamental
 * group. Built to the full standard (lesson, guided steps, six questions and
 * a lab game per topic).
 *
 * Scope follows Schlicker's Topology: An Inquiry-Based Approach (Creative
 * Commons BY-NC-SA, GVSU) for point-set topology and chapter 1 of Hatcher's
 * Algebraic Topology (free online from the author) for the fundamental
 * group; wording, examples and questions are original. Every numeric answer
 * is recomputed by docs/verification/topology_check.py.
 * Verification: docs/verification/topology.md.
 */
export const topology: CourseSpec = {
  subject: {
    id: 'top',
    name: 'Topology',
    shortName: 'Topology',
    description: 'Continuity in its most general form: open sets, bases, closure and the separation axioms; continuous maps, homeomorphisms, subspaces, products and quotients; compactness and connectedness; metric spaces and completeness; and an introduction to algebraic topology through homotopy, the fundamental group, covering spaces and the classification of surfaces.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Work with topologies, bases, closures and limit points, including on finite sets.',
      'Decide whether maps are continuous and spaces homeomorphic, using topological invariants.',
      'Build new spaces as subspaces, products and quotients.',
      'Prove and apply compactness and connectedness, including the Heine–Borel and intermediate value theorems.',
      'Compute with metrics, open balls and sequences, and recognise complete spaces.',
      'Compute fundamental groups, winding numbers and Euler characteristics, and use them to tell spaces apart.',
    ],
    scope: 'Five units: topological spaces; continuity and homeomorphism; compactness and connectedness; metric spaces; the fundamental group. Homology and higher homotopy groups are left to a later course.',
    priorKnowledge: 'Foundations of Mathematics (sets, functions, proof) and some real analysis (limits and continuity on the real line).',
    targetProficiency: 'An upper-division university course in point-set topology with a first look at algebraic topology, preparing for Differential Geometry, Functional Analysis and graduate topology.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-alg', courseId: 'topology', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'top-ref-schlicker', title: 'Topology: An Inquiry-Based Approach', author: 'S. Schlicker (free online, Creative Commons Attribution-NonCommercial-ShareAlike licence; Grand Valley State University)', url: 'https://gvsuoer.github.io/topology/', note: 'Topics in units 1–4 cite its chapters.' },
      { id: 'top-ref-hatcher', title: 'Algebraic Topology', author: 'A. Hatcher (free online from the author)', url: 'https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html', note: 'Chapter 0 (Geometric Notions) and Chapter 1 (The Fundamental Group) for unit 5.' },
    ],
  },
  courseId: 'top-c',
  courseTitle: 'Topology',
  courseSummary: 'Five units from open sets to the fundamental group, with every answer recomputed.',
  units: [
    {
      id: 'top-u1', code: '1', title: 'Topological Spaces',
      summary: 'Open sets and the axioms of a topology, bases, closed sets, closure and limit points, and the separation axioms.',
      rationale: 'A topology records which points are near which, with no distances at all.',
      objectives: ['Check the axioms of a topology, including on finite sets.', 'Generate topologies from bases.', 'Find interiors, closures, boundaries and limit points.', 'Decide whether a space is T₀, T₁ or Hausdorff.'],
      terms: ['topology', 'open set', 'basis', 'closure', 'limit point', 'Hausdorff space'],
      topics: [
        { t: '1.1|Open Sets and Topologies', minutes: 45 },
        { t: '1.2|Bases and Standard Topologies', minutes: 45 },
        { t: '1.3|Closed Sets, Closure and Limit Points', minutes: 50 },
        { t: '1.4|Separation Axioms', minutes: 40 },
      ],
    },
    {
      id: 'top-u2', code: '2', title: 'Continuity and Homeomorphism', prereqs: ['top-u1'],
      summary: 'Continuous maps through preimages of open sets, homeomorphisms and topological invariants, and the subspace, product and quotient constructions.',
      rationale: 'Continuity is the notion topology was invented to capture; homeomorphism says when two spaces are the same.',
      objectives: ['Test continuity with open sets, closed sets and bases.', 'Use invariants to show spaces are not homeomorphic.', 'Describe subspace and product topologies.', 'Build spaces such as the circle, torus and Möbius band as quotients.'],
      terms: ['continuous map', 'homeomorphism', 'topological invariant', 'subspace topology', 'product topology', 'quotient topology'],
      topics: [
        { t: '2.1|Continuous Maps', minutes: 45 },
        { t: '2.2|Homeomorphisms and Invariants', minutes: 50 },
        { t: '2.3|Subspaces and Products', minutes: 45 },
        { t: '2.4|Quotient Spaces', minutes: 50 },
      ],
    },
    {
      id: 'top-u3', code: '3', title: 'Compactness and Connectedness', prereqs: ['top-u2'],
      summary: 'Open covers and compactness, the Heine–Borel theorem, connected and path-connected spaces, components and cut points.',
      rationale: 'Compactness and connectedness are the invariants behind the extreme value and intermediate value theorems.',
      objectives: ['Decide compactness from open covers and, in ℝⁿ, by Heine–Borel.', 'Use compactness to find maxima and uniform behaviour.', 'Decide connectedness and count components.', 'Use cut points and path connectedness to tell spaces apart.'],
      terms: ['open cover', 'compact', 'Heine–Borel theorem', 'connected', 'component', 'path connected'],
      topics: [
        { t: '3.1|Compactness', minutes: 50 },
        { t: '3.2|Compact Subsets of Euclidean Space', minutes: 45 },
        { t: '3.3|Connectedness', minutes: 50 },
        { t: '3.4|Path Connectedness and Cut Points', minutes: 45 },
      ],
    },
    {
      id: 'top-u4', code: '4', title: 'Metric Spaces', prereqs: ['top-u1'],
      summary: 'Metrics and open balls, including the taxicab, maximum, Hamming and edit distances; sequences, completeness and the contraction mapping theorem; equivalent metrics.',
      rationale: 'Metric spaces are where most topology is used, from analysis to coding theory.',
      objectives: ['Verify the metric axioms and draw unit balls.', 'Compute Hamming and Levenshtein distances.', 'Decide convergence and completeness, and apply the contraction mapping theorem.', 'Recognise when two metrics give the same topology.'],
      terms: ['metric', 'open ball', 'Hamming distance', 'Cauchy sequence', 'complete space', 'contraction mapping'],
      topics: [
        { t: '4.1|Metrics and Open Balls', minutes: 45 },
        { t: '4.2|Sequences and Completeness', minutes: 50 },
        { t: '4.3|Metrics in Applications', minutes: 40 },
      ],
    },
    {
      id: 'top-u5', code: '5', title: 'The Fundamental Group', prereqs: ['top-u2', 'top-u3'],
      summary: 'Homotopy of paths, the fundamental group, the circle and winding numbers, covering spaces, and the classification of surfaces by Euler characteristic.',
      rationale: 'Algebraic invariants detect holes that point-set invariants cannot.',
      objectives: ['Compose and compare paths up to homotopy.', 'Compute winding numbers and the fundamental group of the circle.', 'Lift paths to covering spaces and count sheets.', 'Compute Euler characteristics and classify closed surfaces.'],
      terms: ['homotopy', 'fundamental group', 'winding number', 'covering space', 'Euler characteristic', 'orientable surface'],
      topics: [
        { t: '5.1|Homotopy and the Fundamental Group', minutes: 50 },
        { t: '5.2|The Circle and Winding Numbers', minutes: 50 },
        { t: '5.3|Covering Spaces', minutes: 50 },
        { t: '5.4|Surfaces and Euler Characteristic', minutes: 50 },
      ],
    },
  ],
};
