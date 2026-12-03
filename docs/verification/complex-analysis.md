# Complex Analysis: verification report

Date: 2026-12-03. Scope: the 14 topics of the built-in Complex Analysis course. That covers:
- the notes in `src/data/seed/notes/caA–caC.ts`;
- the lab games in `src/bench/specs/ca1.ts` and `ca2.ts`;
- the three hands-on experiments in `src/practicals/experiments/ca.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/complex_analysis_check.py` loads the course from the app itself (through `dump_ca_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Complex numbers and functions**: arithmetic, moduli, arguments, exponentials, principal logarithms, powers and cosines with Python’s `cmath`.
- **Derivatives**: complex difference quotients along four directions, which must agree; partial derivatives and Laplacians by SymPy.
- **Contour integrals**: every one by numerical quadrature of the parametrised circle or segment (mpmath), never by Cauchy’s theorem or the residue theorem. This is the independent check of those theorems.
- **Series and singularities**: Taylor and Laurent coefficients by SymPy series; radii as the distance to the nearest root of the denominator (NumPy roots) and, for the lab game, by the root test on 40 coefficients; orders of zeros and poles from SymPy series; singularities classified by how fast |zᵏ f(z)| grows as z → 0 along four directions.
- **Residues and real integrals**: SymPy residues; real integrals by SciPy quadrature over the whole line and by mpmath’s oscillatory quadrature for the Fourier-type integral.
- **Zero counts**: NumPy polynomial roots and numerically tracked winding numbers.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **32 statements in prose and lab-game reveals.** Among them:
  - (1 + i)⁸ = 16, Arg(−1 − i) = −135° and the cube roots of −1;
  - the solutions of eᶻ = −2 and the failure of Log(zw) = Log z + Log w;
  - that z² and (z − i)/(z + i) map the quadrant and the half-plane where the notes say;
  - the Cauchy–Riemann equations for eᶻ and the conjugate of x³ − 3xy²;
  - ∮ zⁿ dz, ∮ z̄ dz = 2πir², and ∮ dz/z round a square, by quadrature;
  - the Laurent series of 1/(z(1 − z)) outside the unit circle;
  - the pole of order 3 of (1 − cos z)/z⁵ and its residue −1/24;
  - the residue-theorem examples and the Lorentzian and trigonometric integral formulas;
  - the Rouché bounds 31 < 32 and 2 < 15 for z⁵ + 15z + 1.
- **Every lab-game list that a computation can decide** (66 items): polar forms; principal values; conformality at 0; entire functions; harmonic conjugates; harmonic functions; contour integrals (by quadrature); which loop integrals vanish (by quadrature); radii of convergence; types of singularity; residues; and the argument-principle statements.
- **Every slider in the 14 lab games.**
  - Its target is recomputed.
  - The slider position that solves the problem must score full marks on the game’s own grid.
  - The starting position must not already win.
- **The three experiments:**
  - the trapezoid sums for (1/2πi)∮ eᶻ/z dz against the exact series 1 + Σ 1/(kN)!;
  - the winding counts for z⁵ + 15z + 1 against NumPy’s roots;
  - the Simpson integrals of 1/(1 + x⁴) against SciPy, with the shortfall equal to the computed tails.

**Result: 223 of 223 checks agree.** To rerun:

```
python3 docs/verification/complex_analysis_check.py
```

Set `CA_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks:
- the 14 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation;
- each topic has two numeric guided steps;
- every formula parses in KaTeX;
- every lab game is winnable;
- every experiment plays through for every condition.

They live in `src/tests/complexAnalysis.test.ts`, `benches.test.ts`, `notes.test.ts` and `practicals3.test.ts`.

## 2. Every topic is mapped to textbook chapters

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/caRefs.ts`.

- **M. Beck, G. Marchesi, D. Pixton and L. Sabalka, *A First Course in Complex Analysis***, free online from the authors at https://matthbeck.github.io/complex.html (current version 1.6, per the author’s page).
  - Chapter numbers and titles were read from the American Institute of Mathematics’ Open Textbook Initiative listing. The online edition did not render for the fetch tool, so section numbers were not available and topics cite chapters.
  - The two pages disagree on the licence: the author’s page says Creative Commons Attribution 4.0, while the AIM listing says the copyright is held by the authors and the book may be distributed but not altered. The app therefore links to the book, names no licence and quotes nothing.

| Unit | Sources |
|---|---|
| 1 Complex functions | ch. 1 “Complex Numbers”; ch. 3 “Examples of Functions” |
| 2 Analyticity | ch. 2 “Differentiation”; ch. 6 “Harmonic Functions” |
| 3 Complex integration | ch. 4 “Integration”; ch. 5 “Consequences of Cauchy’s Theorem” |
| 4 Series and singularities | ch. 7 “Power Series”; ch. 8 “Taylor and Laurent Series”; ch. 9 “Isolated Singularities and the Residue Theorem” |
| 5 Residue calculus | ch. 9 “Isolated Singularities and the Residue Theorem” |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the source above. No analyst outside the project has reviewed them.
- **Sources are matched by chapter title.** I did not read the chapter texts. In particular, I did not check which chapter treats the argument principle and Rouché’s theorem, Liouville’s theorem or the maximum modulus principle; they are cited to the chapters whose titles fit best.
- **Some statements are standard theorems, not computations.** The following are stated from standard knowledge: Cauchy’s theorem in general (Goursat’s proof), the converse of the Cauchy–Riemann test, existence of harmonic conjugates on simply connected domains, Poisson’s formula, Riemann’s removable singularity theorem, Casorati–Weierstrass and Picard, Jordan’s lemma, and the Nyquist criterion. The specific instances used in examples are computed.
- **Some lab-game lists are checked by definition only.** The order of the proof of Liouville’s theorem and the steps of the residue method for real integrals are not computed.
- **Numerical decisions use finite samples.** Conformality, entire functions, radii in the lab game and singularity types are decided by sampled difference quotients, a 40-term root test and growth along four directions down to 10⁻⁸. They agree with the theory, but sampling is not proof.
- **Facts not computed.** These are stated from standard knowledge: alternating-current impedances, the Joukowski aerofoil, potential flow and lift, grid generation, Fourier transforms, inverse Laplace transforms, spectral line shapes, numerical differentiation by contour integrals, and Nyquist plots in control engineering.
