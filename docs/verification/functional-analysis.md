# Functional Analysis: verification report

Date: 2026-12-03. Scope: the 15 topics of the built-in Functional Analysis course. That covers:
- the notes in `src/data/seed/notes/faA–faC.ts`;
- the lab games in `src/bench/specs/fa1.ts` and `fa2.ts`;
- the three hands-on experiments in `src/practicals/experiments/fa.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/functional_analysis_check.py` loads the course from the app itself (through `dump_fa_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Vector and matrix norms** by NumPy: `norm`, singular values and `eigvalsh`, never by the row-sum or closed singular-value formulas the notes derive.
- **Sup norms** by a dense grid refined with bounded scalar optimisation; **integrals and inner products** by SciPy quadrature with breakpoints; **series** by `mpmath.nsum`.
- **Best approximations** by least squares and by solving the normal equations with a quadrature Gram matrix.
- **Norms of functionals** by maximising over the unit sphere (or the vertices of the ℓ¹ and ℓ∞ balls), and on L² as the norm of the representing function.
- **Integral operators** (Volterra, min(x, y), xy) by 2,000-point midpoint (Nyström) matrices and their singular values or eigenvalues.
- **Lebesgue constants** by quadrature of the Dirichlet kernel split at its zeros, and by a 200,000-point midpoint rule.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **45 statements in prose and lab-game reveals.** Among them:
  - ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ on random vectors, and the failure of the triangle inequality for p = 1/2;
  - the ramp distances 1/(2n), Σ‖xᵏ/k!‖∞ = e − 1 and the contraction bound;
  - ‖xⁿ − x²ⁿ‖∞ = 1/4 for n up to 40, and the √n ratio of ℓ¹ to ℓ² lengths;
  - the 30° angle between 1 and x, the ℓ¹ parallelogram counterexample, and the orthogonality of x² − x + 1/6 to 1 and x, with error 1/√180;
  - the Fourier coefficients bₖ = 2(−1)^(k+1)/k of x for k ≤ 8, and the 83% share of the first three terms;
  - the shear’s singular values, ‖V‖ = 2/π and ‖V*V‖ = 4/π² from the Volterra matrix, and ‖T*T‖ = ‖T‖² on random matrices;
  - the Hahn–Banach extensions: every a in [0, 1] for ‖·‖∞, only a = 1/2 for ‖·‖₁;
  - L₁ = 1/3 + 2√3/π, and Lₙ − (4/π²) ln n settling between n = 1024 and 4096;
  - σ_min = √(3 − √5), and ‖f‖∞/‖f‖₁ = n + 1 for xⁿ, so the inverse of the identity into the ∫|f| norm is unbounded;
  - Gelfand’s formula for the Jordan block, and the Neumann series on a random contraction;
  - the eigenfunctions sin(πx/2) and sin(3πx/2) of the min(x, y) kernel, its trace 1/2 and Σ 1/(2k − 1)² = π²/8.
- **70 lab-game list items.** 45 are decided by computation:
  - the norms of (3, −4);
  - the parallelogram law, tested on random vectors, matrices and functions (it holds to 10⁻⁸ for the inner-product norms and fails by at least 2 for the others);
  - the Gram–Schmidt quantities ⟨x, e₁⟩ = 1/2 and ‖√12(x − 1/2)‖ = 1;
  - first Fourier coefficients and operator norms;
  - conjugate exponents, by SymPy;
  - self-adjointness, by comparing finite sections A with A*;
  - whether an inverse is bounded, by whether the inverse norm grows from 50 to 500 dimensions;
  - spectra of matrices, by `eigvals`;
  - compactness, by whether the number of singular values above 0.1 grows when the finite section doubles from 200 to 400 (it stays fixed exactly for the four compact operators).
  25 items are checked against a classification written out in the script, not computed: which spaces are complete, the finite-dimensional facts, the three proof orders, the Baire and uniform-boundedness statements, the right shift’s lack of an inverse, and the spectra of multiplication by x and of the shift.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it by root finding or optimisation. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model:**
  - the |x| projection errors for degrees 0, 2, 4 and 8, against exact Legendre coefficients by quadrature;
  - the square-wave coefficients b₁…b₅ against 4/(πk) and 0, and the captured shares against (8/π²) Σ over odd k ≤ N of 1/k²;
  - the power-iteration eigenvalues of the min(x, y) matrix against `eigvalsh` of the same matrix, with n² × (λ − 4/π²) inside the chart range (it is about 0.0834, tending to 1/12).

Result: **250 of 250 checks agree** (75 numeric answers, 45 prose statements, 45 slider checks, 70 list items and 15 experiment checks).

### Corrected during verification
- “Energy in the first terms”: twelve sine terms of x carry 95.139% of the energy, so the stated 95.13% became 95.14%.
- “Bounding the inverse”: ‖T⁻¹‖₂ = 2 for T = (2 1; 0 s) needs σ_min(T) = 1/2, that is 60s² = 19, s = √(19/60) ≈ 0.563, not 0.45 as first written. The slider step became 0.001 so the answer is reachable.

## 2. Every topic is mapped to textbook chapters

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/faRefs.ts`.

- **S. Axler, *Measure, Integration & Real Analysis*** (Springer Graduate Texts in Mathematics 282, 2020), open access; the author’s page is https://measure.axler.net/.
  - Chapter numbers and titles were read from the publisher’s chapter pages: 6 “Banach Spaces”, 7 “Lp Spaces”, 8 “Hilbert Spaces”, 10 “Linear Maps on Hilbert Spaces”. Section titles were not visible there, so topics cite chapters.
  - The publisher’s chapter pages state a Creative Commons Attribution-NonCommercial 4.0 licence. The app links to the author’s page and quotes nothing.

| Unit | Source |
|---|---|
| 1 Normed and Banach spaces | ch. 6 “Banach Spaces” (and ch. 7 for completeness of Lᵖ) |
| 2 Hilbert spaces | ch. 8 “Hilbert Spaces” |
| 3 Bounded linear operators | ch. 6 (operator norms), ch. 7–8 (duals), ch. 10 (adjoints) |
| 4 The big theorems | ch. 6 “Banach Spaces” |
| 5 Spectral theory | ch. 10 “Linear Maps on Hilbert Spaces” |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the source above. No analyst outside the project has reviewed them.
- **Sources are matched by chapter title.** I did not read the chapter texts. In particular I did not check where the book treats the Lebesgue constants, the closed graph theorem, the spectral radius formula or the min(x, y) kernel; they are cited to the chapters whose titles fit best.
- **Theorems are stated, not proved by the script.** Riesz’s lemma, the projection theorem, Parseval, Riesz representation, Hahn–Banach, Baire, uniform boundedness, the open mapping, bounded inverse and closed graph theorems, Gelfand’s formula, the Fredholm alternative and the spectral theorem are standard results. The script checks specific instances numerically, which is evidence, not proof.
- **Infinite-dimensional operators are checked through finite sections.** Self-adjointness, compactness, bounded inverses and operator norms of integral operators are judged on matrices of a few hundred to 2,000 points; the asymptotic Lₙ ~ (4/π²) ln n is checked through the settling of the difference, not as a limit.
- **Some lab-game lists are checked by classification only** (25 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: Picard’s use of the fixed-point theorem, the Newton–Cotes divergence result, Hadamard’s notion of a well-posed problem, the Karhunen–Loève expansion of Brownian motion, and the physical readings (quantum observables, sensors, compression, regression).
