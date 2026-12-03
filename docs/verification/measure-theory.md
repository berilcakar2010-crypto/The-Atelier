# Measure Theory: verification report

Date: 2026-12-03. Scope: the 15 topics of the built-in Measure Theory course. That covers:
- the notes in `src/data/seed/notes/mtA–mtC.ts`;
- the lab games in `src/bench/specs/mt1.ts` and `mt2.ts`;
- the three hands-on experiments in `src/practicals/experiments/mt.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/measure_theory_check.py` loads the course from the app itself (through `dump_mt_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **σ-algebras on finite sets** by brute force: a family of subsets is closed under complements and unions until nothing changes, and every one of the 256 families of subsets of a 3-element set is tested, giving the 5 σ-algebras.
- **Carathéodory’s condition** by testing every pair of subsets, for the two-point outer measure and for counting measure.
- **Lebesgue measures** of finite unions of intervals by sorting and merging the intervals; countable sums with `mpmath.nsum`; Cantor and fat Cantor sets by actually removing the intervals in exact fractions.
- **Integrals** by SciPy and mpmath quadrature with the breakpoints given, double and triple integrals by `dblquad`, `tplquad` and nested quadrature, never by the closed forms the notes derive. Limits under the integral sign are checked at large n (10⁶ and 10⁷).
- **Roots** (for example where xⁿ passes 1/2) by `brentq`.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **52 statements in prose and lab-game reveals.** Among them:
  - the σ-algebra of one set, and the four events known after the first toss;
  - continuity from below for coin and die tosses;
  - the removed length of the Cantor construction, the ternary digits of 1/4 and the dimension log 2 / log 3;
  - that the fat Cantor construction fits at every step;
  - the layer-cake value of ∫x², ∫x^(−1/2) = 2 and Fatou’s example;
  - that the supremum of n²xe^(−nx) over n is within 1% of 4/(e²x), and that its maximum in x is n/e;
  - the domination x e^(−tx) ≤ x e^(−x/2) for t ≥ 1/2 on a grid;
  - the disc, the ball and independent uniform variables by slicing;
  - both iterated integrals of (x² − y²)/(x² + y²)² (π/4 and −π/4), and the closed form of ∫∫|f| on [ε, 1]² against `dblquad` at ε = 0.1 and 0.01;
  - the Gaussian integral in polar form, RMS and mean of a sine, and ‖x‖ₚ → 1;
  - the integrability of x^(−p/3) on (0, 1) and of 1/x on (0, 1) and [1, ∞), by SymPy.
- **74 lab-game list items.** 49 are decided by computation:
  - measures of sets, by merging intervals and building Cantor sets;
  - values of integrals against Lebesgue, counting and Dirac measures;
  - the properties of an outer measure, on the two-point example;
  - the moving bump 1_[n, n+1], by sampling points and measuring the bumps;
  - whether a sequence is dominated, by comparing the integral of its running supremum over n ≤ 200 and n ≤ 2000 (it grows without bound exactly for the three undominated sequences);
  - membership of L¹ and L² on (0, 1), by SymPy;
  - Minkowski’s inequality on random samples, and its failure for p = 1/2.
  25 items are checked against a classification written out in the script, not computed: which families of subsets of ℝ are σ-algebras, which functions are measurable, the uncountability and closedness of the Cantor set, the two proof orders, and Hölder’s case p = q = 2.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model:**
  - the Cantor intervals against exact fractions, with 2ⁿ intervals and length (2/3)ⁿ;
  - Simpson’s rule for n²xe^(−nx) against SciPy quadrature and the closed form 1 − (1 + n)e^(−n);
  - the integral of |f| on [ε, 1]² against nested SciPy quadrature and the closed form ln(1/ε) − arctan(1/ε) + arctan ε.

Result: **258 of 258 checks agree** (75 numeric answers, 52 prose statements, 45 slider checks, 74 list items and 12 experiment checks).

## 2. Every topic is mapped to textbook chapters

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/mtRefs.ts`.

- **S. Axler, *Measure, Integration & Real Analysis*** (Springer Graduate Texts in Mathematics 282, 2020), open access; the author’s page is https://measure.axler.net/.
  - Chapter numbers and titles were read from the publisher’s chapter pages: 2 “Measures”, 3 “Integration”, 5 “Product Measures”, 7 “Lp Spaces”. Section titles were not visible there, so topics cite chapters.
  - The publisher’s chapter pages state a Creative Commons Attribution-NonCommercial 4.0 licence; the author’s page and the book page say only that the book is open access. The app links to the author’s page and quotes nothing.

| Unit | Source |
|---|---|
| 1 σ-algebras and measures | ch. 2 “Measures” |
| 2 Lebesgue measure | ch. 2 “Measures” |
| 3 Measurable functions | ch. 2 “Measures” |
| 4 Lebesgue integration and convergence theorems | ch. 3 “Integration” |
| 5 Product measures and Fubini | ch. 5 “Product Measures” |
| 6 Lᵖ spaces | ch. 7 “Lp Spaces” |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the source above. No analyst outside the project has reviewed them.
- **Sources are matched by chapter title.** I did not read the chapter texts. In particular, I did not check where the book treats Carathéodory’s construction, the Vitali set, Egorov’s theorem, convergence in measure or the Riesz–Fischer theorem; they are cited to the chapters whose titles fit best.
- **Theorems are stated, not proved by the script.** Carathéodory’s theorem, |[a, b]| = b − a, regularity of Lebesgue measure, the Vitali construction, Egorov’s theorem, Riesz’s subsequence theorem, the monotone and dominated convergence theorems, Fatou’s lemma, Tonelli and Fubini, Hölder, Minkowski, Riesz–Fischer and density of continuous functions are standard results. The script checks their specific instances numerically, which is evidence, not proof.
- **Statements about infinite objects are checked on finite stages.** The Cantor and fat Cantor sets are built to 10–12 stages and then extended by the exact geometric tail; domination is judged from running suprema up to n = 2000; limits under the integral are evaluated at n = 10⁶ and 10⁷.
- **Some lab-game lists are checked by classification only** (25 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: Kolmogorov’s axioms of 1933, the weak and strong laws of large numbers, digital image quantisation, and the use of L² completeness for Fourier series.
