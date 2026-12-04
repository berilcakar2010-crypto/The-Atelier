# Optimization & Operations Research: verification report

Date: 2026-12-04. Scope: the 14 topics of the built-in Optimization & Operations Research course. That covers:
- the notes in `src/data/seed/notes/orA–orC.ts`;
- the lab games in `src/bench/specs/or1.ts` and `or2.ts`;
- the three hands-on experiments in `src/practicals/experiments/or.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/optimization_check.py` loads the course from the app itself (through `dump_or_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Linear programs** with SciPy’s HiGHS solver (`linprog`), including its dual values. Vertices come from intersecting every pair of boundary lines. The simplex pivots are run as an explicit tableau with the minimum-ratio test.
- **Sensitivity ranges** from the optimal basis {x, y, s₃}: B⁻¹b ≥ 0 for right-hand sides, and nonnegative reduced costs for c_x. Re-solves with HiGHS confirm the new optima, and the basis is compared after each change.
- **Integer programs** by enumerating all subsets and with SciPy’s `milp`; the relaxation by HiGHS; the greedy heuristic by running it.
- **Networks** with NetworkX: Dijkstra, Bellman–Ford and preflow-push maximum flow. Cut capacities are found by enumerating every cut.
- **Convexity** with NumPy eigenvalues and determinants, SymPy derivatives, and 4000 random chord tests per function.
- **KKT conditions** with SciPy’s SLSQP. Multipliers come from finite differences of the optimal value as the constraint moves, not from the stationarity equation.
- **Gradient descent and SGD** by running the iterations. The stability limit and the best step are found from measured per-step factors, and the minibatch variance from 400,000 simulated batches.
- **Queues** by the M/M/1 formulas, and also by a discrete-event (Lindley-recursion) simulation of 400,000 customers combined with Little’s law.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered. Three answers (the minibatch variance 2, and L = 4 and W = 60 minutes for the help desk) are checked against simulations within a stated looser tolerance. They are also checked exactly against their closed forms.
- **39 statements in prose.** Among them:
  - the vertex values 0, 24, 28, 26, 18, and the alternative optimum 36 for z = 6x + 3y;
  - the allowable ranges b₁ ∈ [6, 9], b₂ ∈ [10, 16] and c_x ∈ [3, 6]; the new duals (1, 2, 0) when c_x = 5; and the plateau at 30 when b₁ = 11;
  - the branch value 18.5 with x_C = 1;
  - the cut capacities 18, 19, 20, 17, and 18, 19, 22, 19 with a wider outlet;
  - f″ = 4 at the minima of x⁴ − x², used in a pitfall;
  - the value 0.405 at b = 2.1 in the KKT example;
  - the M/M/1 values for λ = 2, μ = 5, and L = 9 at ρ = 0.9.
- **78 lab-game list items,** plus a check that each of the 4 matching rounds has distinct answers. 64 items are decided by computation:
  - linearity by SymPy polynomial degree;
  - feasibility by testing Ax ≤ b;
  - basis changes by HiGHS re-solves;
  - knapsack weights;
  - Dijkstra’s settling order from NetworkX distances;
  - cut capacities by enumeration;
  - convexity by chord tests;
  - the KKT statements from the SLSQP solution;
  - step-size behaviour from gradient-descent runs;
  - the Robbins–Monro conditions by SymPy series convergence tests;
  - the queue values by formula.

  The other 14 items, listed in section 3, are checked against a classification written out in the script.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers:
  - **Knapsack.** The seeded Park–Miller streams rebuild each instance. The optimum is confirmed by SciPy `milp` and by dynamic programming, the LP bound by HiGHS, and the branch-and-bound node count by a separate implementation.
  - **SGD.** All 20 runs of every batch size are repeated, and the excess loss is measured against NumPy’s least-squares line.
  - **Newsvendor.** The simulated profits are recomputed, and the critical-ratio order is checked as the maximiser of the exact expected profit.

Result: **277 of 277 checks agree** (70 numeric answers, 2 exact closed-form checks of the simulated ones, 39 prose statements, 42 slider checks, 82 list checks, 1 queue simulation and 41 experiment checks).

### Corrected while writing
All failures in the first checker runs were in the checker, not in the course:
- Grid searches for sensitivity ranges missed the exact endpoints, where the LP is degenerate. They were replaced by the basis computation above.
- A one-sided derivative of a bounded scalar minimiser was too inaccurate.
- SymPy returned ζ(3/4), the analytic continuation, for the divergent series Σk^(−3/4). That case now uses SymPy’s explicit convergence test.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/orRefs.ts`.

- **Christopher Griffin, *Linear Programming: Lecture Notes*,** version 1.8.3.1, Penn State MATH 484, https://roam.libraries.psu.edu/system/files/e-books/MATH484-Linear_Programming.pdf. The title page says “Licensed under a Creative Commons Attribution-Noncommercial-Share Alike 3.0 United States License”. Chapter and section titles are from its table of contents.
- ***Applied Combinatorics*,** Open Textbook Library record, https://open.umn.edu/opentextbooks/textbooks/applied-combinatorics. The record gives the licence as CC BY-SA 4.0 and lists chapter titles only. The authors are not named in full on the record, so the app does not name them.
- **Kyle Siegrist, *Probability, Mathematical Statistics, Stochastic Processes*,** https://www.randomservices.org/random/, CC BY 2.0. The same source and section titles as the Stochastic Processes course.

| Unit | Sources |
|---|---|
| 1 Modelling decisions | Griffin 1.1, 2.1 |
| 2 Linear programming | Griffin 2.2, 2.4–2.6, 5.1, 5.3–5.5, 5.7, 7.3, 8.4, 9.1–9.3, 9.5 |
| 3 Integer and network optimisation | Griffin 2.1, 9.6; *Applied Combinatorics* chapters 12–14 |
| 4 Convex optimisation | Griffin 4.1–4.3, 8.2, 8.3 |
| 5 Nonlinear and stochastic optimisation | Griffin 1.3; Siegrist chapter 15 (“Continuous Time Birth-Death Chains”, “Queuing Chains”) |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No operations researcher outside the project has reviewed them.
- **Some topics have no section named after them:**
  - Griffin’s contents list no section on sensitivity analysis (2.4), integer programming or branch and bound (3.1), gradient descent (5.1) or stochastic gradient descent (5.2);
  - no source used here covers SGD;
  - Little’s law and Monte Carlo standard errors (5.3) are not named in the Siegrist sections cited.

  Those topics cite the nearest sections, with a note saying so.
- ***Applied Combinatorics* is cited by chapter only.** Its record lists no sections. Dijkstra’s algorithm, Ford–Fulkerson and the max-flow min-cut theorem are not named in what was read.
- **Sources are matched by title.** The cited sections were not read in full; only Griffin’s front matter, table of contents and first chapter were read verbatim.
- **General theorems are checked on examples.** Duality, the KKT conditions, max-flow min-cut and the convergence rates are checked on the course’s examples, not proved.
- **14 list items are checked by classification:** the two order rounds on modelling and simplex steps (5 items each), and the four primal–dual correspondences.
- **The experiments use seeded randomness.** “Rebuilt in Python” means the same Park–Miller streams give the same numbers. The SGD and newsvendor results are for one seed family and would shift slightly with others; the tests only require the qualitative pattern (excess loss falling with the batch size, simulated order within 3 of Q*).
