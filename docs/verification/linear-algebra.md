# Linear Algebra: verification report

Date: 2026-12-02. Scope: the 38 topics of the built-in Linear Algebra course. That covers the notes in `src/data/seed/notes/laA–laD.ts` and the lab games in `src/bench/specs/la1.ts` and `la2.ts`.

## 1. Every numeric answer was recomputed independently

`docs/verification/linear_algebra_check.py` restates each problem from scratch and solves it with NumPy (`solve`, `det`, `eig`, `svd`, `lstsq`, `qr`, `matrix_rank`). It does not reuse the formula given in the notes.

It covers:
- every numeric question;
- every guided-step answer;
- every worked example;
- the numeric claims inside multiple-choice options (inverses, eigenvalues, singular values, definiteness, orthogonality);
- the answers of the lab games (crossing points, singular parameters, coordinates, ranks, characteristic polynomials, steady states, least-squares slope, smallest rank above 90% energy).

**Result: 216 of 216 checks agree.** To rerun:

```
python3 docs/verification/linear_algebra_check.py
```

The command exits non-zero if any check disagrees.

Other automated checks in the test suite:
- Every tune-round target in the lab games is reachable on its slider, and the start position does not already win.
- Every formula in the notes and in the lab games parses in KaTeX.

## 2. Every topic is mapped to textbook sections and lectures

Each topic now lists its sources in the app's References box. The full mapping is in `src/data/seed/notes/laRefs.ts`.

The section titles were copied from the sources themselves, not from memory:

- **Strang, *Introduction to Linear Algebra*, 6th ed. (2023).** Titles come from the publisher's contents PDF, linked from https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html.
- **Hefferon, *Linear Algebra* (free; LaTeX source dated 2021-10-12).** Titles were read from the `\chapter`, `\section`, `\subsection` and `\topic` commands in the official source at https://gitlab.com/jim.hefferon/linear-algebra.
- **MIT OCW 18.06 video lectures.** Titles come from the lecture list at https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/.

| Unit | Strang 6th ed. | Hefferon | 18.06 lectures |
|---|---|---|---|
| 1 Systems | §1.1, 1.3, 2.1, 3.2, 3.3 | One.I–III | 1, 2, 7, 8 |
| 2 Matrix operations | §1.4, 2.2, 2.3, 3.5 | Three.IV; Topic: Accuracy of Computations | 3, 4, 10 |
| 3 Vector spaces | §3.1–3.5, 8.2–8.3 | Two.I–III; Three.II.2, Three.V.1 | 5, 6, 7, 9, 10, 31 |
| 4 Determinants | §5.1–5.3 | Four.I–III; Topic: Cramer’s Rule | 18, 19, 20 |
| 5 Linear transformations | §3.5, 8.1–8.3 | Three.II, III, V; Five.II.1 | 10, 28, 30 |
| 6 Eigenvalues | §6.1, 6.2, 6.4; Appendix 8 | Five.I, II; Topics: Markov Chains, Stable Populations, Page Ranking, Linear Recurrences | 21, 22, 24, 26 |
| 7 Orthogonality | §1.2, 4.1–4.4 | One.II.2, Three.VI; Topics: Inner Product, Line of Best Fit | 14–17 |
| 8 Symmetric matrices, SVD, PCA | §6.3, 7.1–7.3, 9.1, 10.3 | (not covered in the main text) | 25, 27, 29, 31 |

## 3. Claims beyond the textbooks, with their sources

| Claim in the notes | Source |
|---|---|
| A truncated SVD is the best low-rank approximation (Eckart–Young), topic 8.4 | C. Eckart & G. Young, *Psychometrika* 1 (1936), https://www.doi.org/10.1007/BF02288367 |
| Randomised SVD for very large matrices, topic 8.4 | Halko, Martinsson & Tropp, *SIAM Review* 53 (2011), https://arxiv.org/abs/0909.4061 |
| Recommender systems factor the rating matrix into latent factors, topics 3.2, 8.3 | Koren, Bell & Volinsky, *IEEE Computer* 42(8) (2009) |
| PCA of European genotypes reproduces the map of Europe, topic 8.5 | Novembre et al., *Nature* 456, 98–101 (2008), https://pubmed.ncbi.nlm.nih.gov/18758442/ |
| Neural population activity is often low-dimensional, topic 8.4 | Cunningham & Yu, *Nature Neuroscience* 17 (2014), https://pmc.ncbi.nlm.nih.gov/articles/PMC4433019 |
| Sparse signals can be recovered from far fewer measurements than unknowns (compressed sensing), topic 5.4 | Candès, Romberg & Tao, *IEEE Trans. Inf. Theory* 52 (2006), https://arxiv.org/abs/math/0409186 |
| PageRank is an eigenvector with eigenvalue 1; Leslie stable populations; Markov steady states; Fibonacci growth ratio φ | Hefferon, Topics “Page Ranking”, “Stable Populations”, “Markov Chains” and “Linear Recurrences”; Strang Appendix 8. φ is also recomputed in the script. |

## 4. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier. They were checked by computation and against the sources above, but no mathematician outside the project has reviewed them. The app keeps saying so on every lesson.
- **Section pointers were matched by title.** I matched Strang 6th ed. sections from the contents page; I did not compare them page by page. Cramer’s rule is cited as §5.2–5.3 because the 6th-edition contents do not name it.
- **Hefferon’s main text has no spectral theorem, SVD or PCA.** Unit 8 therefore cites Strang, the 18.06 lectures and the original papers.
- **Conceptual statements have no numeric check.** Definitions, theorems and misconceptions were compared with the cited sections. Only numbers can be recomputed.
- **The lab games use idealised models.** Examples are the two-stage Leslie matrix and the synthetic point cloud for PCA, whose sample covariance is exactly [[1, 0.8], [0.8, 1]] by construction. The games say so on screen.

## 5. Hands-on experiments (added 2026-12-03)

The course now has three hands-on experiments in the Laboratory: `power-iteration`, `hilbert-condition` and `pagerank-surfer`. Their models are recomputed independently with NumPy and SciPy in `docs/verification/math_practicals_check.py`, and the report is `docs/verification/math-practicals.md`.
