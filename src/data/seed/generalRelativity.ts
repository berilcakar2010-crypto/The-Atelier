import type { CourseSpec } from '../build';

/**
 * General Relativity: tensors and manifolds, curved spacetime and the
 * equivalence principle, Einstein’s field equations and the Newtonian limit,
 * black holes (Schwarzschild and Kerr), and linearised gravity with
 * gravitational waves and the FRW metric. Built to the full standard
 * (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows Benjamin Crowell’s “General Relativity” (LibreTexts;
 * Creative Commons Attribution-ShareAlike 4.0, as the LibreTexts page
 * states) and Sean M. Carroll’s “Lecture Notes on General Relativity”
 * (arXiv gr-qc/9712019; no licence stated on the pages read, linked only),
 * cited by chapter; wording, examples and questions are original. Every
 * numeric answer is recomputed by docs/verification/general_relativity_check.py.
 * Verification: docs/verification/general-relativity.md.
 */
const T = (unit: string, titles: string[], minutes = 55) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const generalRelativity: CourseSpec = {
  subject: {
    id: 'gr',
    name: 'General Relativity',
    shortName: 'GR',
    description: 'Gravity as the curvature of spacetime: manifolds and tensors, geodesics and the equivalence principle, Einstein’s field equations, black holes, and gravitational waves and cosmology.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Work with coordinates, tensors and covariant derivatives on curved manifolds.',
      'Compute proper times, geodesics and curvature from a metric.',
      'State Einstein’s field equations and recover Newtonian gravity in the weak-field limit.',
      'Use the Schwarzschild and Kerr solutions to describe orbits, horizons and black holes.',
      'Describe gravitational waves and the FRW metric from the linearised and symmetric solutions.',
    ],
    scope: 'Five units for students who know special relativity and some differential geometry. The metric signature is (− + + +). Formulas are given with G and c, and in geometric units (G = c = 1) where that is simpler; worked examples use G = 6.674 × 10⁻¹¹ N m²/kg², c = 2.998 × 10⁸ m/s and M☉ = 1.989 × 10³⁰ kg.',
    priorKnowledge: 'Special relativity with four-vectors, multivariable calculus, linear algebra and Newtonian gravity.',
    targetProficiency: 'A first graduate course in general relativity.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-astro', courseId: 'general-relativity', levels: ['graduate'] },
    references: [
      { id: 'gr-ref-crowell', title: 'General Relativity', author: 'Benjamin Crowell (LibreTexts; Creative Commons Attribution-ShareAlike 4.0, as the LibreTexts page states)', url: 'https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell)', note: 'Cited by chapter.' },
      { id: 'gr-ref-carroll', title: 'Lecture Notes on General Relativity', author: 'Sean M. Carroll (arXiv gr-qc/9712019; no licence stated, linked only)', url: 'https://arxiv.org/abs/gr-qc/9712019', note: 'Cited by chapter.' },
    ],
  },
  courseId: 'gr-c',
  courseTitle: 'General Relativity',
  courseSummary: 'Five units from tensors to gravitational waves, with every answer recomputed.',
  units: [
    {
      id: 'gr-u1', code: '1', title: 'Tensor Fundamentals',
      summary: 'Manifolds and coordinate charts; vectors, one-forms and tensors; the covariant derivative and parallel transport.',
      rationale: 'General relativity is written in the language of tensors on curved manifolds, so the language comes first.',
      objectives: ['Change coordinates and use Jacobians and charts.', 'Transform and contract tensors and count their components.', 'Compute Christoffel symbols and parallel-transport vectors.'],
      terms: ['manifold', 'coordinate chart', 'tensor', 'index contraction', 'covariant derivative', 'Christoffel symbols'],
      topics: T('1', ['Manifolds and Coordinates', 'Tensors', 'Covariant Derivative']),
    },
    {
      id: 'gr-u2', code: '2', title: 'Curved Spacetime', prereqs: ['gr-u1'],
      summary: 'The metric, proper time and geodesics; the equivalence principle and clocks in gravity; the Riemann tensor and tidal effects.',
      rationale: 'Gravity is the geometry of spacetime: freely falling bodies follow geodesics, and curvature is tidal acceleration.',
      objectives: ['Compute lengths and proper times from a metric.', 'Apply the equivalence principle to clocks and light.', 'Relate the Riemann tensor to geodesic deviation.'],
      terms: ['metric', 'proper time', 'geodesic', 'equivalence principle', 'gravitational redshift', 'Riemann tensor'],
      topics: T('2', ['Metric and Geodesics', 'Equivalence Principle', 'Riemann Curvature']),
    },
    {
      id: 'gr-u3', code: '3', title: 'Einstein Field Equations', prereqs: ['gr-u2'],
      summary: 'The stress–energy tensor of matter and radiation; Einstein’s equations and the cosmological constant; the Newtonian limit and the classic tests.',
      rationale: 'Matter tells spacetime how to curve; the field equations make that precise and reduce to Newton when fields are weak.',
      objectives: ['Write the stress–energy tensor of dust, radiation and perfect fluids.', 'State the field equations and estimate the curvature that matter produces.', 'Recover Newtonian gravity and compute Mercury’s perihelion shift.'],
      terms: ['stress–energy tensor', 'perfect fluid', 'Einstein tensor', 'cosmological constant', 'Newtonian limit', 'perihelion precession'],
      topics: T('3', ['Stress–Energy Tensor', 'Field Equations', 'Newtonian Limit']),
    },
    {
      id: 'gr-u4', code: '4', title: 'Black Holes', prereqs: ['gr-u3'],
      summary: 'The Schwarzschild metric, orbits and light bending; event horizons, tides and Hawking temperature; the Kerr solution and spin.',
      rationale: 'Black holes are the simplest and most extreme predictions of the theory, and they are now observed directly.',
      objectives: ['Use the Schwarzschild metric for clocks, orbits and light.', 'Describe horizons, tidal forces and Hawking radiation.', 'Compute horizon radii and extractable energy for spinning black holes.'],
      terms: ['Schwarzschild radius', 'photon sphere', 'innermost stable circular orbit', 'event horizon', 'Hawking temperature', 'Kerr black hole'],
      topics: T('4', ['Schwarzschild Solution', 'Event Horizons', 'Rotating Black Holes']),
    },
    {
      id: 'gr-u5', code: '5', title: 'Gravitational Waves and Cosmology', prereqs: ['gr-u3'],
      summary: 'Weak fields and gauge freedom; gravitational waves from binaries and their detection; the FRW metric of a uniform universe.',
      rationale: 'Small ripples and the universe as a whole are two places where the field equations can be solved exactly enough to test.',
      objectives: ['Linearise the metric and count the physical degrees of freedom.', 'Estimate strains, frequencies and chirp masses of binary sources.', 'Use the FRW metric for distances, redshifts and expansion rates.'],
      terms: ['linearised gravity', 'gauge transformation', 'gravitational wave', 'strain', 'chirp mass', 'FRW metric'],
      topics: T('5', ['Linearised Gravity', 'Gravitational Waves', 'FRW Metric']),
    },
  ],
};
