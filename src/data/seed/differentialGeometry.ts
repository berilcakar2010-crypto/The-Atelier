import type { CourseSpec } from '../build';

/**
 * Differential Geometry: curves and their curvature and torsion, surfaces and
 * their fundamental forms, Gaussian curvature, geodesics and Gauss–Bonnet,
 * then smooth manifolds, tensors and Riemannian geometry up to the curvature
 * tensors of general relativity. Built to the full standard (lesson, guided
 * steps, six questions and a lab game per topic).
 *
 * Scope follows Shifrin's Differential Geometry: A First Course in Curves and
 * Surfaces (free online from the author, University of Georgia) for units
 * 1–3 and Carroll's Lecture Notes on General Relativity (arXiv
 * gr-qc/9712019) for units 4–5; wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/differential_geometry_check.py.
 * Verification: docs/verification/differential-geometry.md.
 */
export const differentialGeometry: CourseSpec = {
  subject: {
    id: 'dg',
    name: 'Differential Geometry',
    shortName: 'Diff. Geometry',
    description: 'Calculus applied to shape: arclength, curvature and torsion of curves; parametrized surfaces, the first and second fundamental forms, Gaussian and mean curvature, Gauss’s Theorema Egregium, geodesics and the Gauss–Bonnet theorem; then smooth manifolds, tangent vectors, tensors and differential forms, Riemannian metrics, connections, parallel transport and the curvature tensors used in general relativity.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Compute arclength, curvature and torsion, and use the Frenet frame.',
      'Compute the first fundamental form and use it for lengths, angles and areas on a surface.',
      'Compute principal, Gaussian and mean curvature, and explain why Gaussian curvature is intrinsic.',
      'Find geodesics and apply the Gauss–Bonnet theorem to triangles and closed surfaces.',
      'Work with charts, tangent vectors, tensors and differential forms on manifolds.',
      'Compute with Riemannian metrics, Christoffel symbols, parallel transport and curvature tensors.',
    ],
    scope: 'Five units: curves in space; surfaces and the first fundamental form; curvature; manifolds and tensors; Riemannian geometry. Lie groups, fibre bundles and comparison theorems are left to graduate courses.',
    priorKnowledge: 'Multivariable Calculus and Linear Algebra; some Topology helps in units 4 and 5.',
    targetProficiency: 'An upper-division university course in the differential geometry of curves and surfaces with a first look at Riemannian geometry, preparing for general relativity and graduate geometry.',
    weeklyHours: 5,
    emblem: 'compass',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-alg', courseId: 'differential-geometry', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'dg-ref-shifrin', title: 'Differential Geometry: A First Course in Curves and Surfaces', author: 'T. Shifrin (free online from the author, University of Georgia)', url: 'https://www.math.uga.edu/sites/default/files/inline-files/ShifrinDiffGeo.pdf', note: 'Topics in units 1–3 and the hyperbolic plane cite its sections.' },
      { id: 'dg-ref-carroll', title: 'Lecture Notes on General Relativity', author: 'S. M. Carroll (arXiv gr-qc/9712019)', url: 'https://arxiv.org/abs/gr-qc/9712019', note: 'The chapters “Manifolds” and “Curvature” for units 4 and 5.' },
    ],
  },
  courseId: 'dg-c',
  courseTitle: 'Differential Geometry',
  courseSummary: 'Five units from the curvature of a curve to the curvature of spacetime, with every answer recomputed.',
  units: [
    {
      id: 'dg-u1', code: '1', title: 'Curves in Space',
      summary: 'Regular curves and arclength, the curvature of plane curves, the Frenet frame with curvature and torsion, and global results such as the turning number and the isoperimetric inequality.',
      rationale: 'Curves are where curvature is easiest to see and to compute.',
      objectives: ['Compute arclength and reparametrize by it.', 'Compute the curvature of plane curves.', 'Compute the Frenet frame, curvature and torsion of space curves.', 'Use total curvature, turning numbers and the isoperimetric inequality.'],
      terms: ['regular curve', 'arclength', 'curvature', 'torsion', 'Frenet frame', 'turning number'],
      topics: [
        { t: '1.1|Parametrized Curves and Arclength', minutes: 45 },
        { t: '1.2|Curvature of Plane Curves', minutes: 45 },
        { t: '1.3|The Frenet Frame, Curvature and Torsion', minutes: 50 },
        { t: '1.4|Global Results for Curves', minutes: 45 },
      ],
    },
    {
      id: 'dg-u2', code: '2', title: 'Surfaces and the First Fundamental Form', prereqs: ['dg-u1'],
      summary: 'Parametrized surfaces and tangent planes, the first fundamental form with lengths, angles and areas, and isometries and map projections.',
      rationale: 'The first fundamental form is everything a creature living on a surface can measure.',
      objectives: ['Parametrize surfaces and find tangent planes and normals.', 'Compute E, F and G and use them for lengths, angles and areas.', 'Decide which map projections preserve areas or angles, and why no map of the sphere preserves both.'],
      terms: ['parametrized surface', 'tangent plane', 'unit normal', 'first fundamental form', 'area element', 'isometry'],
      topics: [
        { t: '2.1|Parametrized Surfaces and Tangent Planes', minutes: 45 },
        { t: '2.2|The First Fundamental Form', minutes: 50 },
        { t: '2.3|Isometries and Map Projections', minutes: 45 },
      ],
    },
    {
      id: 'dg-u3', code: '3', title: 'Curvature', prereqs: ['dg-u2'],
      summary: 'The Gauss map and second fundamental form, principal, Gaussian and mean curvature, the Theorema Egregium, geodesics, and the Gauss–Bonnet theorem.',
      rationale: 'Gaussian curvature is the central invariant of a surface and links local shape to global topology.',
      objectives: ['Compute normal and principal curvatures from the second fundamental form.', 'Compute Gaussian and mean curvature and classify points.', 'Compute Gaussian curvature from the metric alone.', 'Find geodesics and use Clairaut’s relation.', 'Apply the Gauss–Bonnet theorem to triangles and closed surfaces.'],
      terms: ['Gauss map', 'second fundamental form', 'principal curvature', 'Gaussian curvature', 'mean curvature', 'geodesic', 'Gauss–Bonnet theorem'],
      topics: [
        { t: '3.1|The Gauss Map and the Second Fundamental Form', minutes: 50 },
        { t: '3.2|Principal, Gaussian and Mean Curvature', minutes: 50 },
        { t: '3.3|The Theorema Egregium', minutes: 45 },
        { t: '3.4|Geodesics on Surfaces', minutes: 50 },
        { t: '3.5|The Gauss–Bonnet Theorem', minutes: 50 },
      ],
    },
    {
      id: 'dg-u4', code: '4', title: 'Manifolds and Tensors', prereqs: ['dg-u2'],
      summary: 'Smooth manifolds and charts, tangent vectors and vector fields, and tensors and differential forms.',
      rationale: 'Manifolds free geometry from any surrounding space.',
      objectives: ['Build atlases and compute transition maps.', 'Treat tangent vectors as directional derivatives and push them forward.', 'Count tensor components and compute with wedge products and Stokes’s theorem.'],
      terms: ['manifold', 'chart', 'atlas', 'tangent space', 'vector field', 'tensor', 'differential form'],
      topics: [
        { t: '4.1|Smooth Manifolds and Charts', minutes: 50 },
        { t: '4.2|Tangent Vectors and Vector Fields', minutes: 50 },
        { t: '4.3|Tensors and Differential Forms', minutes: 50 },
      ],
    },
    {
      id: 'dg-u5', code: '5', title: 'Riemannian Geometry', prereqs: ['dg-u3', 'dg-u4'],
      summary: 'Riemannian metrics and the hyperbolic plane, connections, Christoffel symbols and parallel transport, and the Riemann, Ricci and scalar curvatures with their role in general relativity.',
      rationale: 'Riemannian geometry is the language of curved space and of gravity.',
      objectives: ['Compute lengths and distances in a Riemannian metric, including the hyperbolic plane.', 'Compute Christoffel symbols and parallel transport, and relate holonomy to curvature.', 'Count and interpret the components of the curvature tensors.'],
      terms: ['Riemannian metric', 'hyperbolic plane', 'Christoffel symbols', 'parallel transport', 'holonomy', 'Riemann tensor', 'Ricci tensor'],
      topics: [
        { t: '5.1|Riemannian Metrics and the Hyperbolic Plane', minutes: 50 },
        { t: '5.2|Connections and Parallel Transport', minutes: 50 },
        { t: '5.3|Curvature Tensors and General Relativity', minutes: 50 },
      ],
    },
  ],
};
