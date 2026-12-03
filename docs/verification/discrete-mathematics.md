# Discrete Mathematics: verification report

Date: 2026-12-03. Scope: the 17 topics of the built-in Discrete Mathematics course. That covers:
- the notes in `src/data/seed/notes/dmA–dmC.ts`;
- the lab games in `src/bench/specs/dm1.ts` and `dm2.ts`;
- the three hands-on experiments in `src/practicals/experiments/dm.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/discrete_mathematics_check.py` loads the course from the app itself (through `dump_dm_notes.ts`). Discrete mathematics allows brute force, so most numbers are recomputed by listing every case rather than by the formulas the notes teach:

- **Logic** by enumerating every truth assignment.
- **Counts** by listing permutations, combinations, distinct arrangements of MISSISSIPPI (all 34,650), functions, coin combinations, strings and domino tilings (by backtracking).
- **Recurrences** by iteration, by SymPy’s `rsolve`, and divide-and-conquer growth rates from exact values at n = 2³⁰ and 2⁴⁰.
- **Generating functions** by SymPy series expansion.
- **Graphs** from explicit edge lists: adjacency-matrix powers, the Laplacian determinant, brute-force spanning trees, enumeration of colourings, a girth search, and an exhaustive search for graphs with a given degree sequence.
- **Probabilities and expectations** with exact fractions over enumerated sample spaces (all 1,296 rolls of four dice, all 40,320 permutations of 8, all 256 splits of the cube graph).

It covers:
- **All numeric answers.** That is 34 guided-step answers and 51 numeric questions, 85 in all. The script fails if any numeric answer is left uncovered.
- **55 statements in prose and lab-game reveals.** Among them:
  - the implication, contrapositive and De Morgan equivalences, and that the converse is not equivalent;
  - that n² + n + 41 is prime for n = 0 to 39, and 2³² + 1 = 641 × 6,700,417;
  - the sum formulas and the Hanoi formula up to n = 200 and 30, and every amount from 8 to 200 cents in 3s and 5s;
  - Pascal’s identity up to n = 30, the derangement formula up to n = 8, and D₂₀/20! within 10⁻¹⁸ of 1/e;
  - an explicit 16-term sequence with no monotone subsequence of length 5 (sharpness of Erdős–Szekeres);
  - Fibonacci counts of strings and tilings, the Lucas numbers, and Binet’s formula up to n = 70;
  - Havel–Hakimi against exhaustive search, the K₄ walk formulas up to k = 12, and Hamiltonian cycle counts of K₄ to K₆;
  - that no 5 edges connect 7 vertices (all subsets of K₇), and that every labelled tree on 6 vertices has at least two leaves;
  - the chromatic polynomials of cycles and paths against enumeration, and χ(K₅) = 5;
  - that every one of the 32,768 two-colourings of K₆ has at least 2 monochromatic triangles.
- **80 lab-game list items.** 70 are decided by computation: truth tables, enumeration of counts and probabilities, SymPy series and linearity tests, iterated recurrences against closed forms, exact growth ratios, exhaustive degree-sequence search, degrees and connectivity for Euler circuits, brute force and the matrix-tree theorem for spanning trees, girth-based edge bounds for non-planarity, and residues for the pigeonhole claims. 10 are checked against a classification written out in the script: three proof-strategy matches, the planarity of K₄, Q₃, C₁₀ and K₂,₅ (a crossing-free drawing is described, not computed), E[1_A] = P(A), and the two proof orders.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model:** derangement counts against itertools; string counts against enumeration and Fibonacci numbers, with the ratio below φ and inside the chart range; spanning-tree counts against Cayley’s formula and the matrix-tree theorem.

Result: **284 of 284 checks agree** (85 numeric answers, 55 prose statements, 51 slider checks, 80 list items and 13 experiment checks).

### Corrected while writing
- A lab-game target of 1025 for aₙ = 2ⁿ − (−1)ⁿ was not a value of the sequence (a₁₀ = 1023, a₁₁ = 2049); it became 513 = a₉ before the checker ran. A prompt containing `\frac` in a plain string was caught by the KaTeX test and moved to a raw string.

## 2. Every topic is mapped to textbook chapters

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/dmRefs.ts`.

- **O. Levin, *Discrete Mathematics: An Open Introduction*, 3rd edition**, https://discrete.openmathbooks.org/dmoi3.html. The book’s page and the American Institute of Mathematics’ Open Textbook Initiative page both state a Creative Commons Attribution-ShareAlike 4.0 licence. Chapter titles were read from the AIM page: 0 Introduction, 1 Counting, 2 Sequences, 3 Symbolic Logic and Proofs, 4 Graph Theory, 5 Additional Topics (generating functions and number theory). The online book did not render for the fetch tool, so section titles were not read and topics cite chapters.
- **C. M. Grinstead & J. L. Snell, *Introduction to Probability*** (free under the GNU FDL, LibreTexts edition), chapters 1 “Discrete Probability Distributions”, 3 “Combinatorics” and 6 “Expected Value and Variance”, as already used for the Probability Theory course.

| Unit | Source |
|---|---|
| 1 Logic and proof | Levin ch. 0 and 3; ch. 2 for induction |
| 2 Counting | Levin ch. 1; ch. 5 for generating functions |
| 3 Recurrences | Levin ch. 2 “Sequences” |
| 4 Graphs and trees | Levin ch. 4 “Graph Theory” |
| 5 Discrete probability | Grinstead & Snell ch. 1, 3 and 6 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No mathematician outside the project has reviewed them.
- **Sources are matched by chapter title.** I could not read Levin’s sections. In particular I did not check whether the book treats the pigeonhole principle, divide-and-conquer recurrences and the master theorem, the matrix-tree theorem, or Havel–Hakimi; they are cited to the chapters whose titles fit best. The probabilistic method is not in Grinstead & Snell; it is cited to the chapters on discrete probability and expectation it builds on.
- **General theorems are checked on cases, not proved.** Euler’s formula, Kuratowski’s theorem, the four colour theorem, the master theorem, Cayley’s formula, Erdős–Szekeres, Erdős’s bound R(k, k) > 2^(k/2) and the true value R(4, 4) = 18 are stated from standard knowledge; the script checks specific instances.
- **Some lab-game lists are checked by classification only** (10 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: Euler’s factorisation of 2³² + 1 is computed, but its history is not; the NP-completeness of the Hamiltonian cycle problem, the 1976 proof of the four colour theorem, randomised quicksort’s 2n ln n comparisons, Shannon’s random-coding argument, Fibonacci’s rabbits and the Chevalier de Méré’s bet.
