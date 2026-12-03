# Probability Theory: verification report

Date: 2026-12-03. Scope: the 28 topics of the built-in Probability Theory course. That covers the notes in `src/data/seed/notes/ptA–ptD.ts`, the lab games in `src/bench/specs/pt1.ts` and `pt2.ts`, and the three hands-on experiments in `src/practicals/experiments/pt.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/probability_theory_check.py` loads the course from the app itself (through `dump_pt_notes.ts`) and recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Enumeration** with `itertools` and exact fractions: dice, coins, cards (both aces from all 2,652 ordered pairs), urns, committees, fixed points of permutations, the variance of heads after a die roll, and the simple random walk.
- **scipy.stats** distributions: binomial, geometric, Poisson, uniform, exponential, normal, gamma and beta probabilities, means, variances and moments.
- **Numerical and symbolic calculus**: `scipy.integrate.quad` and `dblquad` for densities, joint densities and an MGF evaluated as $E[e^X]$; SymPy for the density of $X^2$.
- **Linear algebra** for Markov chains: matrix powers, stationary distributions as eigenvectors, communicating classes and periods from reachability, the fundamental matrix for expected visits, and the gambler’s ruin solved as a linear absorption problem rather than by its closed formula.
- **Simulation** with NumPy as a second opinion on eight answers (birthday problem, shared pairs, a sum of 100 dice, Bayes, series systems and three geometric probabilities).

It covers:
- all 56 guided-step answers and all 84 numeric questions (140 in all; the script fails if any numeric answer is left uncovered);
- 12 numbers stated in prose: worked examples, multiple-choice explanations, lab-game and experiment text;
- every slider in the 28 lab games: its target is recomputed, the slider position that solves the problem must score full marks on the game’s own grid, and the starting position must not already win;
- the three experiments: their exact formulas, and the app’s own simulations, which must land within four standard errors of the exact value.

**Result: 279 of 279 checks agree.** To rerun:

```
python3 docs/verification/probability_theory_check.py
```

Set `PT_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

Other automated checks in the test suite (`src/tests/probabilitytheory.test.ts`, `benches.test.ts`, `notes.test.ts`, `practicals3.test.ts`):
- the 28 topics match the catalog outline, and each has six questions (the last three concept, transfer and interpretation) and two numeric guided steps;
- every formula in the notes and the lab games parses in KaTeX;
- every lab game is winnable, and every experiment plays through to a finite data row for every condition and several seeds.

## 2. Every topic is mapped to textbook chapters and course readings

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/ptRefs.ts`.

- **Grinstead & Snell, *Introduction to Probability*, 2nd rev. ed.** (AMS; free under the GNU FDL). Chapter titles were read from the book’s contents (LibreTexts edition, https://stats.libretexts.org/Bookshelves/Probability_Theory/Book%3A_Introductory_Probability_(Grinstead_and_Snell)).
- **MIT OpenCourseWare 18.05, Spring 2022** (J. Orloff & J. Bloom). Class titles were read from the readings page (https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials).

| Unit | Grinstead & Snell chapters | 18.05 classes |
|---|---|---|
| 1 Probability spaces | 1 Discrete Probability Distributions; 3 Combinatorics | 1a, 1b, 2 |
| 2 Conditional probability | 4 Conditional Probability | 3 |
| 3 Random variables | 1, 2 Continuous Probability Densities; 5 Distributions and Densities; 7 Sums of Random Variables | 4a, 5b, 5d |
| 4 Distributions | 5 Distributions and Densities | 4a, 5c, 15 |
| 5 Joint distributions | 4; 6 Expected Value and Variance; 7 | 7a, 7b |
| 6 Expectation and variance | 4; 6; 10 Generating Functions | 4b, 5a, 6a |
| 7 Limit theorems | 8 Law of Large Numbers; 9 Central Limit Theorem | 6b |
| 8 Markov chains | 11 Markov Chains; 12 Random Walks | (not covered by 18.05) |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above, but no probabilist outside the project has reviewed them.
- **Sources are matched by chapter title, not page by page.** I did not compare the wording of each note with the chapter it cites. The 18.05 class list has no class titled for moment-generating functions, conditional expectation, the Markov and Chebyshev inequalities or Markov chains, so those topics cite Grinstead & Snell only.
- **Conceptual statements have no numeric check.** Definitions, theorem statements, pitfalls and the true/false cards in the lab games (for example Pólya’s recurrence in one and two dimensions, transience in three, and the claim that the expected return time on ℤ is infinite) were written from the cited chapters; only numbers were recomputed.
- **The 7.3 CLT answer is an approximation by design.** The stored answer 0.127 has tolerance 0.002 because the continuity-corrected normal value is 0.1268; the exact value by convolution differs slightly and is not what the question asks for.
- **Experiments use idealised models.** Birthdays ignore 29 February and seasonal birth patterns; dice and bets are fair or biased exactly as stated. Each experiment says so on its page.
