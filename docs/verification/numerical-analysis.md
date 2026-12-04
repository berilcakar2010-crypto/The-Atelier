# Numerical Analysis: verification report

Date: 2026-12-04. Scope: the 28 topics of the built-in Numerical Analysis course. That covers:
- the notes in `src/data/seed/notes/naA–naC.ts`;
- the lab games in `src/bench/specs/na1.ts` and `na2.ts`;
- the three hands-on experiments in `src/practicals/experiments/na.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/numerical_analysis_check.py` loads the course from the app itself (through `dump_na_notes.ts`). Wherever possible a number is recomputed by running the algorithm, not by the closed form the note gives:

- **Floating point** with NumPy’s `finfo` and `spacing`, exact fractions, and an enumeration of the toy number system.
- **Errors and conditioning** with mpmath (exact constants), SymPy derivatives for condition numbers, and a numerical minimisation for the optimal difference step.
- **Root finding** by running bisection, fixed-point, Newton and secant iterations step by step. Orders of convergence (1, about 1.618, 2 and 3 for Halley’s method) are measured from 400-digit mpmath runs.
- **Interpolation** with NumPy `polyfit`, SciPy’s barycentric interpolator and natural `CubicSpline`, exact divided-difference tables, and Chebyshev points from NumPy.
- **Quadrature** with SciPy’s `trapezoid` and `simpson`, NumPy’s Gauss–Legendre nodes, and Richardson tables built from those values.
- **Linear algebra** with NumPy solves, determinants and eigenvalues, SciPy’s pivoted LU, and Jacobi and Gauss–Seidel matrices built from the splitting.
- **ODEs** with a generic Runge–Kutta stepper driven by each method’s tableau, stability limits by root finding on |R(z)| = 1, and SciPy’s Radau solver for the stiff equation.
- **Optimisation** by running gradient descent, Newton’s method and backtracking, with SciPy’s `minimize_scalar` for exact line searches and the best fixed step.

It covers:
- **All numeric answers.** That is 56 guided-step answers and 84 numeric questions, 140 in all. The script fails if any numeric answer is left uncovered. Two answers (the factor 16 for O(h⁴) in 3.3 and 6.2) are the power 2⁴ itself; the measured error ratios are checked separately in the prose list.
- **81 statements in prose.** Among them:
  - machine epsilon, 53 log₁₀ 2, the spacing in [8, 16), that 0.1 + 0.2 ≠ 0.3 and that 1 + 10⁻¹⁷ rounds to 1;
  - the cancellation examples (1 − cos 10⁻⁸ and the small root of x² − 10⁸x + 1) against their stable rewrites;
  - the Newton cycle 0, 1, 0, 1 on x³ − 2x + 2, the rate ½ at a double root, and measured orders 2, 1.618 and 3;
  - the Runge errors 0.44, 1.9 and 59.8 (equispaced) and 0.11 and 0.015 (Chebyshev), and where the degree-10 error peaks;
  - measured error ratios of 2, 4 and 16 for forward, central and five-point differences, and of 4 and 16 for the trapezoidal and Simpson’s rules and for cubic splines;
  - that one Richardson step on trapezoidal values equals Simpson’s rule, and that the five-point formula is Richardson applied to central differences;
  - that elimination without pivoting gives x₁ = 0 for the ε = 10⁻²⁰ system, and that partial pivoting keeps multipliers at most 1 on 20 random matrices;
  - ρ_GS = ρ_J², the RK4 stability limit 2.785, 1.5²⁰ ≈ 3300, and that successive exact line-search directions are orthogonal.
- **153 lab-game list items,** plus a check that each of the 8 matching rounds has distinct answers. 117 items are decided by computation: floating-point tests, condition numbers, fixed-point derivatives, measured orders, interpolation errors at degrees 10 and 20, spline continuity on random data, exactness of quadrature rules, spectral radii, eigenvalues, stability functions and gradient-descent runs. 36 are checked against a classification written out in the script: the 6 round-off and truncation items, the 15 steps of three ordering rounds, and statements such as “It evaluates f once per step” or “Needs the Hessian” that describe a method rather than a computable fact. The BFGS rate in the last matching round is one of them.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers: the iteration counts of the root race, the interpolation errors (against SciPy’s barycentric interpolator on the same 1001 points), and both Euler solutions of the stiff equation. The results are then compared with theory: ⌈d log₂ 10⌉ halvings, growing equispaced and falling Chebyshev errors, the exact stiff solution (itself checked against SciPy’s Radau solver) and the stability factor 1 − 50h. Each value is also checked against its chart range.

Result: **495 of 495 checks agree** (140 numeric answers, 81 prose statements, 84 slider checks, 161 list checks and 29 experiment checks).

### Corrected while writing
- The degree-10 Runge interpolant’s largest error is near x = ±0.94, not ±0.96 as first written; the question’s explanation was corrected.
- The best-step slider in 7.1 had too tight a tolerance for its grid (the best grid point scored 0.855); the tolerance was widened from 0.005 to 0.01.
- A lab-game sort listed the matrix with rows (1, 1), (1, 1.5) as one where Jacobi fails, but its spectral radius is 0.816; it was replaced by rows (2, 3), (3, 2), with radius 1.5.
- The other failures in the first checker runs were bugs in the checker (an order estimate that divided by an exact zero at 50 digits, and a spline-ratio test on a symmetric function that superconverges), not in the course.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/naRefs.ts`. Section numbers and titles were read from each book’s contents page.

- **Autar Kaw, *Numerical Methods with Applications*,** LibreTexts edition, https://math.libretexts.org/Workbench/Numerical_Methods_with_Applications_(Kaw). The page footer says it is shared under a CC BY-NC-SA 4.0 licence. The LibreTexts edition lists chapters 1–8 only, with gaps in the section numbering.
- **T. A. Driscoll and R. J. Braun, *Fundamentals of Numerical Computation*,** https://tobydriscoll.net/book/fnc/, free to read online at fncbook.com. Its home page states no licence, so it is cited as a scope reference only.
- **P.-O. Persson, M. Franco and R. Sweeney Blanco, *Programming for Mathematical Applications*,** section 17.1 “Gradient-Based Optimization”. The page states “© Copyright 2022-2025” and no licence, so it is cited as a scope reference only.

| Unit | Sources |
|---|---|
| 1 Error and floating point | Kaw 1.02, 1.03, 1.05, 1.07; Driscoll–Braun 1.1–1.3, 2.8 |
| 2 Root finding | Kaw 3.03, 3.04; Driscoll–Braun 4.1–4.4 |
| 3 Interpolation | Kaw 5.02, 5.05, 5.06; Driscoll–Braun 5.3, 9.1–9.3 |
| 4 Differentiation and integration | Kaw 2.02, 2.03, 7.02, 7.05, 7.06; Driscoll–Braun 5.4–5.6 |
| 5 Numerical linear algebra | Kaw 4.06, 4.07; Driscoll–Braun 2.4, 2.6, 7.2, 8.1–8.3, 8.6, 8.8 |
| 6 ODEs | Kaw 8.02, 8.03; Driscoll–Braun 6.2, 6.4, 6.5, 11.3, 11.4 |
| 7 Optimisation algorithms | Persson et al. 17.1.1, 17.1.1.2, 17.1.2; Driscoll–Braun 4.6 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No numerical analyst outside the project has reviewed them.
- **Only one source is openly licensed.** Kaw’s book is CC BY-NC-SA 4.0. Driscoll and Braun’s book and Persson et al.’s pages are free to read but state no open licence. All three are cited for scope only; no text was copied from any of them.
- **Some topics have no section named after them.** No contents page lists Richardson extrapolation or Romberg integration (4.4), or the Jacobi and Gauss–Seidel iterations (5.2). Those topics cite the nearest sections, with a note saying so. Persson et al.’s line-search section grows the step by doubling. The Armijo backtracking rule taught in 7.3 is not on that page, and the topic’s note says so.
- **Sources are matched by section title.** The sections were not read in full.
- **General theorems are checked on examples.** Convergence orders, stability limits and error rates are measured on specific functions, not proved.
- **36 list items are checked by classification,** as described in section 1.
- **The experiments are deterministic.** They run the real algorithms in double precision with no randomness, so “rebuilt in Python” means the same arithmetic gives the same numbers. The Runge errors are maxima over 1001 points and can sit slightly below the true maximum.
