# Differential Geometry: verification report

Date: 2026-12-03. Scope: the 18 topics of the built-in Differential Geometry course. That covers:
- the notes in `src/data/seed/notes/dgA–dgD.ts`;
- the lab games in `src/bench/specs/dg1.ts` and `dg2.ts`;
- the three hands-on experiments in `src/practicals/experiments/dg.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/differential_geometry_check.py` loads the course from the app itself (through `dump_dg_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Curves**:
  - arclength by SciPy quadrature of the speed, which SymPy differentiates;
  - curvature as one over the radius of the circle through three nearby points of the curve, not by the formula in the notes;
  - curvature and torsion of space curves from the Frenet frame built from its definitions (T, then N = T′/|T′|, B = T × N, τ = −B′·N/|α′|);
  - turning numbers by adding up the turns between successive chords;
  - the maximum area for a 12 m fence as the limit of regular polygons.
- **Surfaces**:
  - E, F, G, e, f, g computed by SymPy;
  - principal curvatures as the eigenvalues of I⁻¹II;
  - Gaussian curvature from the metric alone by Brioschi’s formula (not the shortcut −g″/g taught in the notes);
  - areas and total curvatures as numerical double integrals;
  - the Mercator scale by differentiating the integral of sec φ;
  - a geodesic on a cone integrated numerically from the geodesic equations, to check Clairaut’s relation.
- **Manifolds and tensors**:
  - the dimension of SO(3) as 9 minus the rank of the Jacobian of MᵀM = I;
  - vector-field indices as winding numbers;
  - the number of independent components of symmetric, antisymmetric and Riemann tensors as the dimension of the solution space of their symmetry equations, by NumPy ranks.
- **Riemannian geometry**:
  - Christoffel symbols and the scalar curvature computed from the metric by SymPy;
  - the hyperbolic distance by integrating the metric along the geodesic semicircle;
  - holonomy and the Foucault rate by integrating the parallel-transport equations with SciPy.

It covers:
- **All numeric answers.** That is 36 guided-step answers and 54 numeric questions, 90 in all. The script fails if any numeric answer is left uncovered.
- **52 statements in prose and lab-game reveals.** Among them:
  - the catenary’s arclength;
  - the curvature and torsion of helices;
  - the four vertices of an ellipse;
  - the torus’s fundamental forms and curvature;
  - that the catenoid has zero mean and negative Gaussian curvature;
  - the geodesic-circle expansion;
  - that the practical’s triangles have area equal to their angle excess;
  - the half-plane’s curvature −1;
  - the Riemann component counts 1, 20 and 50 in 2, 4 and 5 dimensions;
  - the ellipse’s length from the complete elliptic integral.
- **Every lab-game list that a computation can decide** (62 items):
  - regular curves, by their minimum speed;
  - curvatures and turning numbers;
  - regular parametrizations;
  - first fundamental forms;
  - map projections, by the singular values of their Jacobians: equal singular values mean conformal, product 1 means equal-area;
  - images of Gauss maps;
  - signs of Gaussian curvature;
  - geodesics, by their geodesic curvature;
  - vector-field indices;
  - Christoffel symbols.
- **Every slider in the 18 lab games.**
  - Its target is recomputed.
  - The slider position that solves the problem must score full marks on the game’s own grid.
  - The starting position must not already win.
- **The three experiments:**
  - the Simpson’s-rule ellipse length against the complete elliptic integral, the polygon lengths recomputed, and the error ratio near 1/4;
  - the triangles’ angle sums against the spherical law of cosines, with the sampled area within four standard errors of the integrated area;
  - the Runge–Kutta transport turn against the exact solution.

**Result: 276 of 276 checks agree.** To rerun:

```
python3 docs/verification/differential_geometry_check.py
```

Set `DG_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks:
- the 18 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation;
- each topic has two numeric guided steps;
- every formula parses in KaTeX;
- every lab game is winnable;
- every experiment plays through for every condition and several seeds.

They live in `src/tests/differentialGeometry.test.ts`, `benches.test.ts`, `notes.test.ts` and `practicals3.test.ts`.

## 2. Every topic is mapped to textbook sections

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/dgRefs.ts`.

- **T. Shifrin, *Differential Geometry: A First Course in Curves and Surfaces***, University of Georgia, April 2021 version. It is free online from the author at https://www.math.uga.edu/sites/default/files/inline-files/ShifrinDiffGeo.pdf.
  - Section numbers and titles were read from its table of contents.
  - Its copyright page says no portion may be reproduced without the author’s written permission, other than copies for readers’ own use. The app therefore links to it and quotes nothing.
- **S. M. Carroll, *Lecture Notes on General Relativity*** (December 1997), arXiv gr-qc/9712019, at https://arxiv.org/abs/gr-qc/9712019.
  - The contents page lists chapter titles without numbers, so the app cites chapters by title.
  - No licence line was shown on the pages read.

| Unit | Sources |
|---|---|
| 1 Curves in space | Shifrin §1.1 Examples, Arclength Parametrization; §1.2 Local Theory: Frenet Frame; §1.3 Some Global Results |
| 2 Surfaces and the first fundamental form | Shifrin §2.1 Parametrized Surfaces and the First Fundamental Form; §2.3 for the Theorema Egregium behind map projections |
| 3 Curvature | Shifrin §2.2 The Gauss Map and the Second Fundamental Form; §2.3 The Codazzi and Gauss Equations…; §2.4 Covariant Differentiation, Parallel Translation, and Geodesics; §3.1 Holonomy and the Gauss-Bonnet Theorem |
| 4 Manifolds and tensors | Carroll “Manifolds”; Shifrin §3.3 Surface Theory with Differential Forms |
| 5 Riemannian geometry | Shifrin §3.2 An Introduction to Hyperbolic Geometry; Carroll “Manifolds”, “Curvature”, “The Schwarzschild Solution and Black Holes”; Shifrin §2.4 and §3.1 for holonomy |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No geometer outside the project has reviewed them.
- **Sources are matched by section title.** I did not read the section texts. In particular:
  - Carroll’s notes are matched to topics by chapter title alone;
  - which parts of “Manifolds” treat differential forms, and which parts of “Curvature” treat the Riemann tensor’s symmetries, was not checked.
- **Some statements are standard theorems, not computations.** The following are stated from standard knowledge:
  - Hopf’s Umlaufsatz, Fenchel and Fáry–Milnor, the four-vertex theorem (checked only for one ellipse) and the fundamental theorems of curves;
  - Whitney embedding, Poincaré–Hopf, the hairy ball theorem and Gauss–Bonnet in general;
  - Einstein’s equation, the Weyl tensor, and the claims about GPS clocks and gravitational waves.
- **Some lab-game lists are checked by definition only.** These lists are not computed:
  - manifolds versus non-manifolds;
  - intrinsic versus extrinsic quantities;
  - true statements about the hyperbolic plane;
  - the Frenet equations;
  - tensor types;
  - total curvature by genus;
  - what each curvature tensor measures.
- **Two answers use a formula as well as computation.** The hyperbolic triangle with angles 30°, 45° and 60° (topic 5.1) and the spherical triangle of area 0.5 (topic 3.5) use the Gauss–Bonnet formula. The formula itself is checked numerically on the experiment’s triangles.
- **The Schwarzschild radius uses the rounded constants given in the question.** These are GM☉ = 1.327 × 10²⁰ m³/s² and c = 3.00 × 10⁸ m/s. They were not looked up again.
- **Facts not computed.** These are stated from standard knowledge:
  - Africa is about fourteen times larger than Greenland;
  - flight routes;
  - Gauss surveying Hanover and the story of his mountain triangle (worded “is said to”);
  - LIGO’s 2015 detection and its 4 km arms;
  - Escher’s Circle Limit prints;
  - the falling cat;
  - the use of hyperbolic embeddings for networks;
  - clothoids in road design.
