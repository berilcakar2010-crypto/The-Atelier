# Real Analysis: verification report

Date: 2026-12-03. Scope: the 22 topics of the built-in Real Analysis course. That covers:
- the notes in `src/data/seed/notes/raA–raE.ts`;
- the lab games in `src/bench/specs/ra1.ts` and `ra2.ts`;
- the three hands-on experiments in `src/practicals/experiments/ra.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/real_analysis_check.py` loads the course from the app itself (through `dump_ra_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **The real numbers**:
  - arithmetic in ℤ₅ and modular inverses by brute force;
  - suprema and infima from SymPy’s solution sets, limits and minimisation;
  - “smallest n” and “smallest denominator” answers by direct search in exact rational arithmetic.
- **Sequences and series**:
  - limits by SymPy;
  - recursions iterated in exact fractions (the Babylonian iterates are exact rationals such as 17/12);
  - subsequential limits by listing the distinct values of a long tail of the sequence;
  - sums of series by mpmath’s high-precision summation.
- **Limits and continuity**:
  - limits by SymPy;
  - the largest δ by solving the actual inequality with brentq, on both sides of the point;
  - Thomae’s function by reducing fractions.
- **Derivatives**:
  - difference quotients in exact fractions; derivatives and Maclaurin series by SymPy;
  - mean value points by brentq;
  - Taylor errors by mpmath.
- **Integrals**:
  - Darboux sums in exact rational arithmetic;
  - integrals by SymPy and SciPy quadrature;
  - the derivative of an accumulation function as a difference quotient of two quadratures.
- **Sequences of functions**:
  - suprema by dense sampling and minimize_scalar;
  - radii of convergence by the root test on exact coefficients;
  - Bernstein polynomials summed exactly with fractions.

It covers:
- **All numeric answers.** That is 44 guided-step answers and 66 numeric questions, 110 in all. The script fails if any numeric answer is left uncovered.
- **39 statements in prose and lab-game reveals.** Among them:
  - the AM–GM identity and the minimum of x + 1/x;
  - 17/12 as the smallest-denominator fraction between 1.41 and 1.42, and 1/7 = 0.142857…;
  - n ≥ 499 for ε = 0.01 in the worked convergence proof;
  - the harmonic gap s₂ₙ − sₙ ≈ ln 2 − 1/(4n) and that it never drops below ½;
  - the roots and δ values in the ε–δ, IVT and uniform-continuity games;
  - the Taylor error bound for √e and e/7!;
  - the integral ∫₀¹ n x(1 − x²)ⁿ dx = n/(2(n + 1));
  - 0.9⁷ and 0.99⁶⁹ as the first powers below ½;
  - Bₙ(x²) = x² + x(1 − x)/n and the Bernstein corner error near 1/√(2πn).
- **Every lab-game list that a computation can decide** (85 items):
  - suprema in ℚ, by whether SymPy finds the supremum rational;
  - suprema of sets, and whether they are attained;
  - convergent and Cauchy sequences, by the spread of a long tail;
  - subsequential limits;
  - limits of functions;
  - continuity at 0 and differentiability at 0, by sampling near 0 along several sequences (including 1/(2πk + π/2));
  - uniform continuity, by the largest change over a step of 10⁻⁶;
  - Maclaurin series;
  - forms of the fundamental theorem;
  - pointwise limits;
  - uniform convergence, by the sup distance at n = 1000;
  - radii of convergence.
- **Every slider in the 22 lab games.**
  - Its target is recomputed.
  - The slider position that solves the problem must score full marks on the game’s own grid.
  - The starting position must not already win.
- **The three experiments:**
  - the Simpson’s-rule value of ∫₀¹ e^(−x²) against SciPy quadrature, and the Darboux sums recomputed, bracketing it with gap (1 − 1/e)/n;
  - the Leibniz partial sums against mpmath, with N · |π − S_N| within 0.003 of 1;
  - the Bernstein errors for |x − ½| recomputed exactly, and larger at the corner than at x = ¼.

**Result: 313 of 313 checks agree.** To rerun:

```
python3 docs/verification/real_analysis_check.py
```

Set `RA_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks:
- the 22 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation;
- each topic has two numeric guided steps;
- every formula parses in KaTeX;
- every lab game is winnable;
- every experiment plays through for every condition.

They live in `src/tests/realAnalysis.test.ts`, `benches.test.ts`, `notes.test.ts` and `practicals3.test.ts`.

## 2. Every topic is mapped to textbook sections

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/raRefs.ts`.

- **J. Lebl, *Basic Analysis I: Introduction to Real Analysis***. It is free online at https://www.jirka.org/ra/.
  - Section numbers and titles were read from the book’s online table of contents.
  - Sources disagree on the exact licence: one listing gives CC BY-NC-SA and another CC BY-SA 4.0. The app says only “Creative Commons licence”, links to the book and quotes nothing.

| Unit | Sources |
|---|---|
| 1 The real number system | Lebl §1.1 Basic properties; §1.2 The set of real numbers; §1.3 Absolute value and bounded functions; §1.4 Intervals and the size of R |
| 2 Sequences | Lebl §2.1 Sequences and limits; §2.2 Facts about limits of sequences; §2.3 Limit superior, limit inferior, and Bolzano–Weierstrass; §2.4 Cauchy sequences; §2.5 Series |
| 3 Limits and continuity | Lebl §3.1 Limits of functions; §3.2 Continuous functions; §3.3 Extreme and intermediate value theorems; §3.4 Uniform continuity |
| 4 Differentiability | Lebl §4.1 The derivative; §4.2 Mean value theorem; §4.3 Taylor’s theorem |
| 5 Riemann integration | Lebl §5.1 The Riemann integral; §5.2 Properties of the integral; §5.3 Fundamental theorem of calculus |
| 6 Sequences of functions | Lebl §6.1 Pointwise and uniform convergence; §6.2 Interchange of limits; §2.6 More on series for power series |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No analyst outside the project has reviewed them.
- **Sources are matched by section title.** I did not read the section texts. In particular:
  - power series (topic 6.3) cite §2.6 and §6.2 by subject; I did not check how much of power series those sections treat;
  - the Weierstrass approximation theorem (topic 6.4) is not among the section titles read; the topic cites the sections on uniform convergence it builds on.
- **Some statements are standard theorems, not computations.** The following are stated from standard knowledge: completeness and the uniqueness of complete ordered fields; Bolzano–Weierstrass; the Cauchy criterion; Heine–Cantor; Darboux’s theorem; Lebesgue’s criterion for Riemann integrability; Dini’s theorem; the Cauchy–Hadamard formula; Stone–Weierstrass; the existence of the Weierstrass nowhere-differentiable function; non-standard analysis; Baire class 1.
- **Some lab-game lists are checked by definition only.** These lists are not computed:
  - which fields are ordered (ℚ, ℝ and ℚ(√2) by definition; only the obstructions for ℂ, ℤ₅, ℤ and ℕ are computed);
  - consequences of the Archimedean property;
  - the order of the monotone-convergence and integrability proofs;
  - what the intermediate value theorem guarantees;
  - the hypotheses of the mean value theorem;
  - which functions are Riemann integrable;
  - which functions polynomials can approximate uniformly;
  - continuity of Dirichlet’s and Thomae’s functions at 0 (floating-point numbers are all rational, so this cannot be sampled).
- **Numerical decisions use finite samples.** Convergence, continuity, differentiability and uniform-convergence sorts are decided by sampling (tails up to n = 2 × 10⁵, points down to 10⁻⁸, n = 1000 for sup norms). They agree with the theory, but sampling is not proof.
- **Facts not computed.** These are stated from standard knowledge: average-speed cameras; calculators reducing sin x to small arguments; Bézier curves as Bernstein polynomials; generating functions in combinatorics; floating-point addition not being associative.
