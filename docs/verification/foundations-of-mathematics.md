# Foundations of Mathematics: verification report

Date: 2026-12-03. Scope: the 17 topics of the built-in Foundations of Mathematics course. That covers the notes in `src/data/seed/notes/fmA–fmD.ts`, the lab games in `src/bench/specs/fm1.ts` and `fm2.ts`, and the three hands-on experiments in `src/practicals/experiments/fm.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/foundations_of_mathematics_check.py` loads the course from the app itself (through `dump_fm_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Truth tables and brute force** with `itertools`:
  - truth tables for connectives, quantifiers and the four forms of a conditional;
  - every relation on 3 and 4 elements, testing reflexivity and transitivity directly (this gives 15 equivalence relations on 4 elements without using Bell numbers);
  - every function between small sets, to count injections, surjections and bijections;
  - Cantor's diagonal walk, stepped point by point;
  - domino tilings, as compositions into 1s and 2s.
- **SymPy**:
  - primes, factorisations and divisor counts;
  - Bell numbers;
  - exact sums and limits;
  - polynomial remainders, real roots and asymptotes;
  - numeric solutions of $x^2=5$ and $e^{0.05t}=2$;
  - the period of $\sin 3x$.
- **Exact fractions and long division**: repeating decimals, with period lengths found by tracking remainders.
- **`cmath` and NumPy**: complex modulus, argument and powers, and the roots of $z^6=1$.
- **Running bisection** for 10 steps on $x^2-2$ to measure the interval width.

It covers:
- all 34 guided-step answers and all 51 numeric questions, 85 in all. The script fails if any numeric answer is left uncovered.
- 21 numbers stated in prose: worked examples, multiple-choice explanations and distractors, and lab-game and experiment text.
- every slider in the 17 lab games: its target is recomputed, the slider position that solves the problem must score full marks on the game’s own grid, and the starting position must not already win.
- the three experiments:
  - prime counts against the published values π(10²…10⁵) = 25, 168, 1229, 9592 and SymPy’s `primepi`;
  - Euclid step counts by a separate implementation;
  - the app’s average step count against an independent NumPy simulation of 100,000 pairs (within four standard errors);
  - the compound-interest balance and $n\,(e-(1+1/n)^n)$ against the series $e/2 - 11e/(24n)$.

**Result: 193 of 193 checks agree.** To rerun:

```
python3 docs/verification/foundations_of_mathematics_check.py
```

Set `FM_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks (`src/tests/foundationsofmathematics.test.ts`, `benches.test.ts`, `notes.test.ts`, `practicals3.test.ts`):
- the 17 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation, and two numeric guided steps;
- every formula in the notes and the lab games parses in KaTeX;
- every lab game is winnable;
- every experiment plays through to a finite data row for every condition and several seeds.

## 2. Every topic is mapped to textbook chapters

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/fmRefs.ts`.

- **R. Hammack, *Book of Proof*, 3rd ed.** (free online, https://www.people.vcu.edu/~rhammack/BookOfProof/). This covers units 1–3: logic, direct, contrapositive and contradiction proofs, induction, sets, counting, relations, functions, cardinality and proofs in calculus. Chapter titles were read from the Open Textbook Library record. Chapter numbers are not cited, because the record did not show them.
- **J. Abramson et al., *Precalculus 2e*** (OpenStax, CC BY 4.0; LibreTexts edition). This covers complex numbers and unit 4: §3.2; §3.4, 3.6–3.8; §4.2, 4.4, 4.6–4.8; §5.2–5.4; §11.2–11.5. Section titles were read from the LibreTexts contents.

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No mathematician outside the project has reviewed them.
- **Sources are matched by chapter title, not page by page.** I did not compare the wording of each note with the chapter it cites.
- **The Book of Proof licence is reported inconsistently.** The author’s page and the Open Textbook Library record give different Creative Commons terms (CC BY-NC-ND 4.0 and Attribution-NoDerivs). The app therefore says only “Creative Commons licence” and links to the author’s page. No text from the book is copied.
- **Conceptual statements have no numeric check.** Definitions, theorem statements (Cantor’s theorem, the least-upper-bound property, the fundamental theorem of arithmetic), proofs in the ordering games and the pitfalls were written from the cited chapters. Only numbers were recomputed.
- **The Euclid experiment’s attribution is general.** The experiment says the leading term $(12\ln2/\pi^2)\ln N$ comes from the analyses of Heilbronn and Dixon. Wikipedia’s article on Porter’s constant credits Heilbronn with the average over $m<n$ coprime to a fixed $n$. A CORE abstract (“The Number of Steps in the Euclidean Algorithm”) refers to Dixon’s and Heilbronn’s estimates for random pairs. I did not read the original papers, so no years are given. The experiment draws pairs uniformly from 1..N, including non-coprime pairs. For that sampling, the lower-order constant measured here is about −0.4 steps. That is an empirical observation, not a cited result.
- **Floating point in the experiments.** The prime sieve and the Euclidean algorithm are exact integer computations. The compound-interest balance uses double precision, which is accurate to about 10⁻¹¹ at $n=100{,}000$, far below the displayed digits.
