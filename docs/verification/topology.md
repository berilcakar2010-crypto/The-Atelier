# Topology: verification report

Date: 2026-12-03. Scope: the 19 topics of the built-in Topology course. That covers:
- the notes in `src/data/seed/notes/topA–topD.ts`;
- the lab games in `src/bench/specs/top1.ts` and `top2.ts`;
- the three hands-on experiments in `src/practicals/experiments/top.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/topology_check.py` loads the course from the app itself (through `dump_top_notes.ts`). It recomputes every number by a different route from the one the notes teach, wherever one exists:

- **Finite spaces**: topologies are enumerated as families of subsets, and counted again as preorders (reflexive, transitive relations), T₀ topologies again as partial orders. Homeomorphism classes are found by relabelling points; continuous maps, subspaces, products, closures and generated topologies are checked set by set.
- **Gluing**: squares and strips are glued with a union-find on corners and edges, giving vertex and edge counts, Euler characteristics and the number of boundary circles of the cylinder and Möbius band.
- **Analysis**: SciPy root finding and bounded optimisation, the Gamma-function formula for the area of ℓᵖ unit balls, exact fractions for the Cantor intervals and the contraction iterates, and NumPy winding numbers from unwrapped angles.
- **Coding**: Hamming distances, a Levenshtein dynamic programme and, separately, a breadth-first search over single edits; the [7, 4] Hamming code built from its parity-check matrix.
- **Letters as graphs**: cut-point counts by deleting a vertex and counting components.

It covers:
- all 38 guided-step answers and all 57 numeric questions, 95 in all. The script fails if any numeric answer is left uncovered.
- 68 statements in prose and lab-game lists, among them: 4, 29 and 355 topologies on 2, 3 and 4 points, with 19 and 219 of them T₀; that finite T₁ spaces are discrete; 9 topologies on three points up to homeomorphism; the Klein bottle and projective plane gluings; the bisection values; the inequalities between the plane’s three metrics; Levenshtein ≤ Hamming on 200 random DNA pairs; the perfection of the Hamming code; and the twelve pentagons of a football.
- every slider in the 19 lab games. Its target is recomputed, the slider position that solves the problem must score full marks on the game’s own grid, and the starting position must not already win.
- the three experiments: the topology counts against the preorder count, the Cantor boxes against exact level-k intervals, and the Hamming decoder’s exact rate against a binomial sum, with the app’s sample within four standard errors.

**Result: 241 of 241 checks agree.** To rerun:

```
python3 docs/verification/topology_check.py
```

Set `TOP_QUIET=1` to print only failures and the summary. The command exits non-zero if any check disagrees.

The test suite adds these automated checks (`src/tests/topology.test.ts`, `benches.test.ts`, `notes.test.ts`, `practicals3.test.ts`): the 19 topics match the catalog outline; each topic has six questions (the last three concept, transfer and interpretation) and two numeric guided steps; every formula parses in KaTeX; every lab game is winnable; every experiment plays through for every condition and several seeds.

## 2. Every topic is mapped to textbook chapters

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/topRefs.ts`.

- **S. Schlicker, *Topology: An Inquiry-Based Approach*** (Grand Valley State University, 2023), free online at https://gvsuoer.github.io/topology/. The licence is Creative Commons Attribution-NonCommercial-ShareAlike, but the version is stated inconsistently: the HTML preface says 4.0 and links to 3.0, and the ScholarWorks page says 3.0. The app therefore names the licence without a version. Chapter and section titles were read from the HTML contents.
- **A. Hatcher, *Algebraic Topology***, free online from the author at https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html. The pages read state that the book remains available online; they carry no licence statement, so the app says only “free online from the author”. Chapter 0 and the sections of chapter 1 were read from the table of contents.

| Unit | Sources |
|---|---|
| 1 Topological spaces | Schlicker 12 Topological Spaces; 13 Closed Sets in Topological Spaces (with its section on separation axioms); 10 Closed Sets in Metric Spaces |
| 2 Continuity and homeomorphism | Schlicker 14 Continuity and Homeomorphisms; 6; 15 Subspaces; 20 Products; 16 Quotient Spaces |
| 3 Compactness and connectedness | Schlicker 17 Compact Spaces; 18 Connected Spaces; 19 Path Connected Spaces |
| 4 Metric spaces | Schlicker 3 Metric Spaces; 7 Open Balls; 9 Sequences; 10; 4 Applications of Metric Spaces (Hamming and Levenshtein metrics) |
| 5 The fundamental group | Hatcher §1.1 Basic Constructions; §1.3 Covering Spaces; ch. 0 and §1.2 for surfaces |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No topologist outside the project has reviewed them.
- **Sources are matched by chapter title.** I did not read the chapter texts. In particular, Schlicker’s contents show no section on completeness or the contraction mapping theorem (topic 4.2 cites its chapters on sequences and closed sets by subject), and the Euler characteristic and classification of surfaces (topic 5.4) are matched to Hatcher’s chapter 0 and §1.2 by subject; Hatcher treats the Euler characteristic more fully in chapter 2, which I did not read.
- **Many statements are standard theorems, not computations.** The checker cannot compute fundamental groups. The values π₁ of the disc, torus, projective plane, figure eight and ℝ³ minus a point, the path components of the topologist’s sine curve, the classification of surfaces, Heine–Borel, Brouwer, invariance of domain, Tychonoff, Kuratowski’s 14-set theorem and the line with two origins are stated from standard knowledge and marked as such in the script. Compactness counts use a hand-entered table of “closed” and “bounded” together with Heine–Borel.
- **Interval openness is checked by a rule.** Openness of intervals in the standard and lower-limit topologies is decided by an endpoint rule written for the checker, not by a general topology engine.
- **Historical remarks are general.** The coffee-mug joke, Brouwer’s name on invariance of domain, the Khalimsky topology and the uses in robotics, video games, cartography and DNA alignment are stated without sources.
