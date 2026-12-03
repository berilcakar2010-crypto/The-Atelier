# Multivariable Calculus: verification report

Date: 2026-12-02. Scope: the 37 topics of the built-in Multivariable Calculus course. That covers the notes in `src/data/seed/notes/mvA–mvD.ts` and the lab games in `src/bench/specs/mv1.ts` and `mv2.ts`.

## 1. Every numeric answer was recomputed independently

`docs/verification/multivariable_calculus_check.py` restates each problem from scratch and solves it with SymPy (exact derivatives, integrals, limits, Lagrange systems), NumPy and SciPy (numerical integration, root finding, optimisation).

Where the notes take a shortcut, the script goes the long way round, so the shortcut itself is tested:
- Green’s theorem answers are also computed edge by edge as line integrals.
- Divergence-theorem answers are also computed as surface integrals over each face or over a parametrised sphere.
- Stokes answers are also computed as circulations along the boundary.
- Polar, spherical and change-of-variables answers are also computed in Cartesian coordinates with SciPy.
- Path independence is checked on two different paths.

It covers:
- all 167 numeric questions and guided-step answers;
- every worked example;
- the numeric claims inside multiple-choice options (cross products, Hessian eigenvalues, discriminants, classification of critical points, the vortex field’s circulation, the Fubini counterexample);
- the targets of the lab games (perpendicular angles, steepest-ascent direction, least-squares fit, rim maximum, half-volume radius, tetrahedron balance point, cone angle, conservative parameter, Stokes radius, flux radius and others).

**Result: 310 of 310 checks agree.** To rerun:

```
python3 docs/verification/multivariable_calculus_check.py
```

The command exits non-zero if any check disagrees.

**Errors the check found, now fixed:**
- Topic 1.3 (drone question): the explanation said “10 + 180t = 120 gives t ≈ 0.61”. The path gives x + y + z = 10 + 170t, so t ≈ 0.65. The correct option was already right; only the explanation changed.
- Lab game 4.2: the reveal said the error reaches 0.05 at s ≈ 0.109. The root of 4s² + s³ = 0.05 is s ≈ 0.110.

Other automated checks in the test suite:
- Every tune-round target in the lab games is reachable on its slider, and the start position does not already win.
- Every formula in the notes and in the lab games parses in KaTeX.

## 2. Every topic is mapped to textbook sections and lectures

Each topic lists its sources in the app’s References box. The full mapping is in `src/data/seed/notes/mvRefs.ts`.

- **OpenStax, *Calculus Volume 3*** (G. Strang, E. Herman et al.; CC BY-NC-SA 4.0), https://openstax.org/details/books/calculus-volume-3. Section titles were copied from the book’s online contents (chapters 2–6).
- **MIT OpenCourseWare 18.02SC *Multivariable Calculus*, Fall 2010**, https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/. Session numbers and titles were copied from the course’s session list.

| Unit | OpenStax Vol. 3 | 18.02SC sessions |
|---|---|---|
| 1 Vectors and the geometry of space | §2.1–2.6, 3.1–3.4 | 1–8, 12, 15–17, 19–21 |
| 2 Functions of several variables | §4.1–4.2 | 24, 25 |
| 3 Partial derivatives | §4.3–4.6 | 26, 27, 32–38 |
| 4 The derivative as a matrix | §4.4–4.5, 4.7, 5.7 | 30–32, 34, 53 |
| 5 Optimisation | §4.7–4.8 | 28, 29, 39–41 |
| 6 Multiple integrals | §2.7, 5.1–5.7 | 47–55, 74–78 |
| 7 Vector fields and line integrals | §6.1–6.3 | 56–63, 72, 79, 88, 89 |
| 8 Vector calculus theorems | §6.4–6.8 | 64, 65, 67, 68, 71, 80–87, 90–93, 95, 97, 98 |

## 3. Claims beyond the textbooks, with their sources

The bibliographic details of the four papers below were checked against Crossref records for their DOIs.

| Claim in the notes | Source |
|---|---|
| Backpropagation is the chain rule applied through a network (topics 3.3, 4.2) | D. E. Rumelhart, G. E. Hinton & R. J. Williams, *Nature* 323, 533–536 (1986), https://doi.org/10.1038/323533a0 |
| Monte Carlo (Metropolis) integration for high-dimensional integrals (topic 6.4) | N. Metropolis et al., *J. Chem. Phys.* 21, 1087–1092 (1953), https://doi.org/10.1063/1.1699114 |
| Box–Muller makes normal random numbers by a polar change of variables (topic 6.6) | G. E. P. Box & M. E. Muller, *Ann. Math. Statist.* 29, 610–611 (1958), https://doi.org/10.1214/aoms/1177706645 |
| The heat equation underlies the Black–Scholes model (topic 3.1) | F. Black & M. Scholes, *J. Political Economy* 81, 637–654 (1973), https://doi.org/10.1086/260062 |
| Gaussian integral √π, Green, Stokes, Gauss/divergence, Maxwell’s equations, Faraday’s law, Gauss’s law | OpenStax Vol. 3 §5.3, 6.4–6.8 and 18.02SC sessions 65–98; √π, the Fubini counterexample and Gauss’s law are also recomputed in the script. |

## 4. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No mathematician outside the project has reviewed them, and the app says so on every lesson.
- **Section pointers were matched by title**, not page by page.
- **Some topics have no 18.02SC session.** 18.02SC has no session on quadric surfaces (topic 1.4), on limits and continuity (2.3), or on line integrals of scalar functions (7.2). Those topics cite OpenStax only.
- **Historical remarks are not individually sourced.** The short “going further” notes mention dates such as Fourier’s heat equation (1807), Green’s essay (1828), Gauss’s Theorema Egregium (1827), Amsler’s planimeter (1854) and Dantzig’s simplex method (1947). They are standard history but were not checked against a primary source in this pass.
- **Conceptual statements have no numeric check.** Definitions, theorems and misconceptions were compared with the cited sections. Only numbers can be recomputed.
- **The lab games use simplified pictures.** For example, the gradient game draws the level curve and the gradient arrow at half length, the cone and flux games are 2D side views of 3D objects, and the hottest-point game draws the plate at a larger scale. The numbers they score are exact.

## 5. Hands-on experiments (added 2026-12-03)

The course now has three hands-on experiments in the Laboratory: `steinmetz-volume`, `gd-condition` and `green-polygon`. Their models are recomputed independently with NumPy and SciPy in `docs/verification/math_practicals_check.py`, and the report is `docs/verification/math-practicals.md`.
