# Advanced Graph Theory: verification report

Date: 2026-12-03. Scope: the 18 topics of the built-in Advanced Graph Theory course. That covers:
- the notes in `src/data/seed/notes/agtA–agtC.ts`;
- the lab games in `src/bench/specs/agt1.ts` and `agt2.ts`;
- the three hands-on experiments in `src/practicals/experiments/agt.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/advanced_graph_theory_check.py` loads the course from the app itself (through `dump_agt_notes.ts`). Most numbers are recomputed by exhaustive search on explicit graphs rather than by the formulas the notes teach:

- **Matchings** by searching every edge set, perfect matchings by recursive listing, and vertex and edge covers by searching every vertex or edge set.
- **Connectivity** by deleting every vertex or edge set of each size, and by NetworkX’s flow-based local connectivity; **flows** with NetworkX and by listing every s–t cut.
- **Colourings** by backtracking (chromatic numbers, and chromatic indices on line graphs) and by counting every colouring (chromatic polynomials).
- **Extremal numbers** by building the Turán graphs, with an exhaustive search over all graphs on up to 6 vertices; **Ramsey** by checking all 32,768 two-colourings of K₆ and every clique of the Paley graph on 17 vertices.
- **Projective planes** built from the subspaces of F_q³ for q = 2, 3, 5.
- **Spectra** with NumPy, **spanning trees** by listing edge subsets, and **Cheeger constants** by checking every vertex set.
- **Random graphs** with exact fractions, including all 1,024 graphs on 5 vertices, and the giant-component equation solved by Brent’s method instead of the iteration the app uses.

It covers:
- **All numeric answers.** That is 36 guided-step answers and 54 numeric questions, 90 in all. The script fails if any numeric answer is left uncovered.
- **72 statements in prose and lab-game reveals.** Among them:
  - Berge’s augmentation example, Gallai’s identity, and that regular bipartite graphs have perfect matchings;
  - König’s theorem on four graphs and its failure on the triangle; the 2 × n grid counts up to n = 8;
  - Whitney’s inequality on two glued K₄s (κ = 1, κ′ = δ = 3), and the table of connectivities;
  - the flow decompositions and every cut of both example networks;
  - that the Grötzsch graph is triangle-free with χ = 4, and Brooks’ bound on 40 random graphs;
  - χ′(Kₙ) for n = 3 to 6, circle-method round-robin schedules, and the cycle formula for P(Cₙ, k);
  - Mantel and Turán by exhaustive search for n ≤ 6, and the uniqueness of T(6, 2);
  - that the Paley graph on 17 vertices is self-complementary with α = 3, and Erdős’s counting bound for k = 3 to 20;
  - that PG(2, 2) gives the Heawood graph, and the cherry inequality;
  - the spectra of K₆, C₉, K₃,₅, Q₄ and the Petersen graph, Wilf’s and Hoffman’s bounds, and a cospectral pair;
  - Kirchhoff’s formula against brute force, Cayley’s formula up to n = 8, and μ₂ ≤ κ;
  - h(Kₙ), h(Cₙ), h(Q₃), h(Q₄), Cheeger’s bounds on four graphs, and that the Petersen graph is Ramanujan;
  - ζ(1.5), ζ(2), ζ(3), the iteration in the worked example, and that ζ = 0 is the only root for c ≤ 1.
- **87 lab-game list items.** 78 are decided by computation: matching numbers, vertex covers, perfect matchings, connectivity, chromatic numbers and indices, chromatic polynomials at k = 0 to 5, clique numbers, counts of 4-cycles, eigenvalues, Cheeger constants, and symbolic expectations over all graphs on 5 vertices. 9 are checked against a classification written out in the script: two Menger statements (the cycle form of Whitney’s theorem, and that adjacent vertices cannot be separated), the Ford–Fulkerson order, R(3, 4), R(3, 5) and R(4, 4), that stars are not a bounded-degree family, the connectivity threshold, and the order of the stages of G(n, c/n).
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** The seeded random graphs are rebuilt in Python from the same Park–Miller generator and measured with NetworkX; the matchings are recomputed with Hopcroft–Karp and a separate greedy pass; the cycles’ μ₂ and Cheeger constants come from NumPy and exhaustive search. Each value is also checked against its chart range.

Result: **331 of 331 checks agree** (90 numeric answers, 72 prose statements, 54 slider checks, 87 list items and 28 experiment checks).

### Corrected while writing
- The expansion note said h(Kₙ) = ⌊n/2⌋. Exhaustive search gives ⌈n/2⌉ for n = 3 to 8; the two differ for odd n. The note was corrected before release; the question about h(K₆) = 3 was right either way.
- In the spectral note, an interpretation question first gave the spectrum 3, 1, 1, −1, −1, −3, which no graph on 6 vertices has. It became 3, 0, 0, 0, 0, −3, the spectrum of K₃,₃, before the checker ran.

## 2. Every topic is mapped to textbook chapters

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/agtRefs.ts`.

- **R. Diestel, *Graph Theory*** (Springer Graduate Texts in Mathematics), https://www.diestel-graph-theory.com/. Chapter and section titles were read from the contents file on the book’s site, which does not name an edition and states no licence. The app describes it as having a free electronic edition on the book’s site, without naming a licence. Chapters cited: 2 “Matching, Covering and Packing”, 3 “Connectivity”, 5 “Colouring”, 6 “Flows”, 7 “Extremal Graph Theory”, 9 “Ramsey Theory for Graphs”, 11 “Random Graphs”.
- **D. A. Spielman, *Spectral and Algebraic Graph Theory***, https://www.cs.yale.edu/homes/spielman/sagt. The PDF cover reads “Incomplete Draft, dated April 2, 2025” and “Copyright ©2025 by Daniel A. Spielman. All rights reserved.” The app says it is an incomplete draft and links the author’s page. Chapters cited: 3, 4, 5, 13, 19, 21 and 27.

| Unit | Source |
|---|---|
| 1 Matchings and factors | Diestel ch. 2 |
| 2 Connectivity and flows | Diestel ch. 3; ch. 6 for flows |
| 3 Colouring | Diestel ch. 5 |
| 4 Extremal graph theory | Diestel ch. 7; ch. 9 for Ramsey numbers |
| 5 Spectral graph theory | Spielman ch. 3, 4, 5, 13, 19, 21, 27 |
| 6 Random graphs | Diestel ch. 11 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No mathematician outside the project has reviewed them.
- **Sources are matched by chapter and section title.** I read Diestel’s contents, not the chapters. Its listed sections do not mention chromatic polynomials, Kővári–Sós–Turán or the giant component; these topics are cited to the chapters whose titles fit best. Spielman’s book is an unfinished draft that may change.
- **General theorems are checked on cases, not proved.** Berge, Hall, König, Tutte, Petersen, Menger, max-flow min-cut, Brooks, Vizing, Turán, Erdős–Stone, Kővári–Sós–Turán, Kirchhoff, Cheeger, Alon–Boppana, and the Erdős–Rényi threshold and giant-component theorems are stated from standard knowledge; the script checks specific instances.
- **Limits are not simulated.** The limiting probabilities e^(−c³/6) and e^(−e^(−c)) are checked as arithmetic and through the expected counts at large n, not by sampling graphs.
- **Some lab-game lists are checked by classification only** (9 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: the values R(3, 4) = 9, R(3, 5) = 14 and R(4, 4) = 18, the best known lower bound 43 for R(5, 5), the dates of the theorems, Tait’s equivalence with the four colour theorem, the n^(2/3) critical window, and the O(VE²) running time of Edmonds–Karp.
