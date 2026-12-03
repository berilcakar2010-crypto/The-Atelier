# Number Theory: verification report

Date: 2026-12-03. Scope: the 14 topics of the built-in Number Theory course. That covers:
- the notes in `src/data/seed/notes/ntA–ntD.ts`;
- the lab games in `src/bench/specs/nt1.ts` and `nt2.ts`;
- the three hands-on experiments in `src/practicals/experiments/nt.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/number_theory_check.py` loads the course from the app itself (through `dump_nt_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Brute force**: divisors, residues, solutions of congruences, square roots mod n, integer pairs and Pythagorean triples are listed and counted; Euclid’s algorithm is run and its steps counted; payable amounts and Pell solutions are found by search.
- **SymPy number theory**: `factorint`, `totient`, `mobius`, `divisor_count`, `divisor_sigma`, `n_order`, `primitive_root`, `is_primitive_root`, `discrete_log`, `legendre_symbol`, `sqrt_mod`, `crt`, `mod_inverse`, `primepi` and `prime`, continued fractions (`continued_fraction_periodic`, convergents of √2 and π) and the Pell solver `diop_DN`.
- **Python’s own arithmetic**: `pow` with a modulus, modular inverses, exact fractions and the full decimal expansion of 100!.

It covers:
- all 28 guided-step answers and all 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- 92 statements in prose, among them:
  - worked examples, pitfalls and multiple-choice explanations, such as 2026 = (5623)₇, σ(360) = 1170, 5¹³ ≡ 5 (mod 7) and 7⁻¹ ≡ 23 (mod 40);
  - the prime-counting figures: 1000/ln 1000 ≈ 144.8, the ratios 1.16 at 1000 and 1.08 at 10⁶, the millionth prime of about 15.5 million;
  - Lamé’s bound, checked on every pair below 2,000;
  - that 561 is a Carmichael number and that 341 is a base-2 pseudoprime;
  - quadratic reciprocity for every pair of odd primes below 60, and the first supplementary law for odd primes below 200;
  - the even perfect numbers below 10⁴, Gauss’s identity Σφ(d) = n for n ≤ 20, and the locker puzzle;
  - the continued fractions of 43/19, √2, √7, π and the golden ratio; the error of 355/113;
  - the RSA example: 17 · 2753 = 15 · 3120 + 1, 65¹⁷ ≡ 2790 and 2790²⁷⁵³ ≡ 65 (mod 3233), and recovering p and q from n and φ(n);
  - every list in the lab games.
- every slider in the 14 lab games. Its target is recomputed, the slider position that solves the problem must score full marks on the game’s own grid, and the starting position must not already win.
- the three experiments:
  - the prime race against SymPy’s primes at all four bounds, and the first bound (26,861) where the primes ≡ 1 (mod 4) take the lead, which the experiment’s assumptions mention;
  - the exact share of coprime pairs, by counting all N² pairs for N ≤ 1,000 and by the identity 2·Σφ(k) − 1 with a NumPy totient sieve for N = 10⁶, and the app’s sample within four standard errors;
  - the share of Fermat liars, by testing every base with Python’s `pow`, against both the app’s count and its gcd formula, and the app’s sample within four standard errors.

**Result: 229 of 229 checks agree.** To rerun:

```
python3 docs/verification/number_theory_check.py
```

Set `NT_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks (`src/tests/numbertheory.test.ts`, `benches.test.ts`, `notes.test.ts`, `practicals3.test.ts`):
- the 14 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation, and two numeric guided steps;
- every formula parses in KaTeX;
- every lab game is winnable;
- every experiment plays through for every condition and several seeds, and its samples agree with the exact values.

## 2. Every topic is mapped to textbook chapters

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/ntRefs.ts`.

- **W. Raji, *Elementary Number Theory*** (free online). LibreTexts lists it under a Creative Commons Attribution licence. Chapter numbers and titles were read from the LibreTexts contents page (https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Elementary_Number_Theory_(Raji)).
- **T. W. Judson, *Abstract Algebra: Theory and Applications*** (GNU FDL 1.3), chapters 2, 6 and 7, where they cover the same ground.

| Unit | Raji chapters | Judson chapters |
|---|---|---|
| 1 Divisibility and primes | 1 Introduction; 2 Prime Numbers; 7 Introduction to Analytic Number Theory | 2 The Integers |
| 2 Congruences | 3 Congruences | 6 Cosets and Lagrange’s Theorem |
| 3 Arithmetic functions and residues | 4 Multiplicative Number Theoretic Functions; 5 Primitive Roots and Quadratic Residues | none |
| 4 Applications | 1, 3 (linear Diophantine equations); 6 Introduction to Continued Fractions; 8 Other Topics in Number Theory | 7 Introduction to Cryptography |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No number theorist outside the project has reviewed them.
- **Sources are matched by chapter title, not page by page.** The section lists of Raji’s chapters were not available from the pages read. Topic 4.1 (Diophantine equations, Pythagorean triples, the coin problem) and topic 4.3 (RSA) are matched to chapters by subject; I did not confirm that those chapters contain every item the notes discuss.
- **Theorems are stated, not proved or machine-checked.** The checks confirm the numbers the theorems predict in specific cases. They do not prove the theorems themselves. Unchecked in general:
  - the prime number theorem and Dirichlet’s theorem;
  - the existence of primitive roots exactly for 1, 2, 4, pᵏ and 2pᵏ (only checked for 8, 9 and 10);
  - quadratic reciprocity beyond the primes below 60;
  - Lagrange’s theorem on periodic continued fractions;
  - Euler’s theorem that every even perfect number has Euclid’s form;
  - the Frobenius formula ab − a − b (checked only for 5 and 7).
- **Historical and outside remarks are not checked against primary sources.** These include: Chebyshev’s 1853 observation of the bias; Wiles (1995) and Matiyasevich; Artin’s conjecture being open; Goldbach’s conjecture having been checked to a large bound; the dates of RSA and Diffie–Hellman; Shor’s algorithm and post-quantum standardisation; Zeller’s congruence; and the use of convergents in calendars and gear design.
- **The cryptography is a toy.** The RSA examples use tiny primes and textbook RSA without padding. The notes say real keys use primes of hundreds of digits; they do not teach a secure implementation.
