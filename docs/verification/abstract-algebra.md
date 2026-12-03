# Abstract Algebra: verification report

Date: 2026-12-03. Scope: the 20 topics of the built-in Abstract Algebra course. That covers:
- the notes in `src/data/seed/notes/aaA–aaE.ts`;
- the lab games in `src/bench/specs/aa1.ts` and `aa2.ts`;
- the three hands-on experiments in `src/practicals/experiments/aa.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/abstract_algebra_check.py` loads the course from the app itself (through `dump_aa_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Brute force**:
  - cyclic subgroups found by repeated addition;
  - cosets listed and counted;
  - homomorphisms checked map by map;
  - units and zero divisors found by search;
  - colourings sorted into orbits;
  - Gaussian integers of a given norm listed;
  - polynomials over ℤₚ evaluated at every residue.
- **SymPy permutation groups**:
  - symmetric, alternating and dihedral groups, and the rotation group of the cube from `sympy.combinatorics.polyhedron`;
  - all subgroups of S₃, S₄ and D₄, found by closing every pair of elements;
  - centres, conjugacy classes, normality tested by conjugating, and derived series;
  - the maximum element order in S₇, found over all 5,040 permutations.
- **SymPy algebra and number theory**:
  - multiplicative orders, partitions and totients;
  - irreducibility of every monic polynomial over ℤ₂ and ℤ₃;
  - minimal polynomials (so that field degrees come from primitive elements such as ∛2 + ω);
  - exact isolation of real roots.
- **A finite field built by hand**: the order of the Frobenius map on GF(81) = ℤ₃[x]/(x⁴ + x + 2), found by iterating x ↦ x³ until it returns.

It covers:
- all 40 guided-step answers and all 60 numeric questions, 100 in all. The script fails if any numeric answer is left uncovered.
- 42 statements in prose, among them:
  - worked examples, pitfalls and multiple-choice explanations;
  - that A₄ has no subgroup of order 6;
  - the factorisation of x⁴ + 4;
  - that no element of ℤ[√−5] has norm 2 or 3;
  - the class sizes of A₅, and that no union of classes other than {e} and A₅ has an order dividing 60;
  - the irreducibility of x⁵ − 4x + 2 and the positions of its real roots;
  - that the splitting field of x⁵ − 2 has degree 20;
  - the lists in the lab games.
- every slider in the 20 lab games. Its target is recomputed, the slider position that solves the problem must score full marks on the game’s own grid, and the starting position must not already win.
- the three experiments:
  - necklace counts against SymPy orbit enumeration;
  - the primitive-root share against `sympy.is_primitive_root` and the totient, and the app’s sample within four standard errors;
  - the commuting probability k(G)/|G| against a count of all |G|² pairs, and the app’s sample within four standard errors.

**Result: 230 of 230 checks agree.** To rerun:

```
python3 docs/verification/abstract_algebra_check.py
```

Set `AA_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks (`src/tests/abstractalgebra.test.ts`, `benches.test.ts`, `notes.test.ts`, `practicals3.test.ts`):
- the 20 topics match the catalog outline;
- each topic has six questions, the last three being concept, transfer and interpretation, and two numeric guided steps;
- every formula parses in KaTeX;
- every lab game is winnable;
- every experiment plays through for every condition and several seeds, and its samples agree with the exact values.

## 2. Every topic is mapped to textbook chapters

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/aaRefs.ts`.

The source is **T. W. Judson, *Abstract Algebra: Theory and Applications*** (free online). LibreTexts states it is under the GNU Free Documentation License 1.3, and the Open Textbook Library record says “Free Documentation License (GNU)”. Chapter numbers and titles were read from the LibreTexts contents page (https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra:_Theory_and_Applications_(Judson)). They agree in order with the Open Textbook Library record.

| Unit | Judson chapters |
|---|---|
| 1 Groups | 3 Groups; 4 Cyclic Groups; 5 Permutation Groups; 6 Cosets and Lagrange’s Theorem; 7 Introduction to Cryptography; 9 Isomorphisms |
| 2 Homomorphisms and quotients | 9 Isomorphisms; 10 Normal Subgroups and Factor Groups; 11 Homomorphisms |
| 3 Group actions | 13 The Structure of Groups; 14 Group Actions; 15 The Sylow Theorems |
| 4 Rings | 16 Rings; 17 Polynomials; 18 Integral Domains |
| 5 Fields and Galois theory | 10 (simple groups); 21 Fields; 22 Finite Fields; 23 Galois Theory |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the source above. No algebraist outside the project has reviewed them.
- **Sources are matched by chapter title, not page by page.** I did not compare the wording of each note with the chapter it cites. The section lists of the chapters were not available from the pages read.
- **Theorems are stated, not proved or machine-checked.** The checks confirm the numbers that the theorems predict in specific cases. They do not prove the theorems themselves. Unchecked statements include:
  - the Sylow theorems;
  - the classification of finite abelian groups;
  - the fundamental theorem of Galois theory;
  - Galois’ solvability criterion, and the fact that a quintic with three real roots has group S₅;
  - Cayley’s theorem;
  - Euclidean ⇒ PID ⇒ UFD;
  - uniqueness of finite fields;
  - the list of n for which U(n) is cyclic.
- **The 5/8 bound is not checked.** The commuting-pairs experiment says the commuting probability of a non-abelian group is at most 5/8. That is a known theorem, but this project did not check a source for it. The experiment checks only the four groups it uses, where D₄ attains 5/8.
- **Historical remarks are general.** Statements about Kummer and Dedekind, Pólya’s counting, the Abel–Ruffini theorem, the classification of finite simple groups, and the uses of finite fields in AES and QR codes are stated without dates and were not checked against primary sources.
- **The subgroup enumeration has a stated limit.** The checker finds subgroups by closing pairs of elements. This finds every subgroup of S₃, S₄, D₄ and ℤ₂ × ℤ₂, because all their subgroups need at most two generators. It is not a general method.
