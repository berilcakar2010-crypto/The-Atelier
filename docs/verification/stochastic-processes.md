# Stochastic Processes: verification report

Date: 2026-12-04. Scope: the 18 topics of the built-in Stochastic Processes course. That covers:
- the notes in `src/data/seed/notes/spA–spC.ts`;
- the lab games in `src/bench/specs/sp1.ts` and `sp2.ts`;
- the three hands-on experiments in `src/practicals/experiments/sp.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/stochastic_processes_check.py` loads the course from the app itself (through `dump_sp_notes.ts`). Wherever possible a number is recomputed by a different route from the formula the note teaches:

- **Markov chains** with NumPy: matrix powers, stationary distributions from the null space, gambler’s-ruin probabilities and durations from the first-step equations solved as linear systems, periods from the return times of matrix powers, and return probabilities by listing every path.
- **Poisson processes** from SciPy’s distributions; thinning by summing over the total count; competing exponentials and mean functions by integration; compound sums by the law of total variance, summed over the count.
- **Continuous-time chains** with `scipy.linalg.expm` and null spaces of generators; the M/M/1 queue and the M/M/∞ system by solving chains truncated at hundreds of states.
- **Martingales** by listing every path of a walk and checking E[M_(n+1) | S_n] = M_n at every reachable state; Pólya’s urn by exact dynamic programming with fractions, and its limit from the beta-binomial distribution after 4,000 draws; stopping problems by linear systems.
- **Brownian motion** from SciPy’s normal, Lévy (hitting-time) and lognormal distributions; covariances from the increment construction; two-barrier problems from fine random walks.
- **Stochastic calculus** from normal moments, SymPy derivatives and limits, an ODE solver for the Ornstein–Uhlenbeck variance, and a left-endpoint sum along a 4-million-step Brownian bridge.

It covers:
- **All numeric answers.** That is 36 guided-step answers and 54 numeric questions, 90 in all. The script fails if any numeric answer is left uncovered.
- **62 statements in prose.** Among them:
  - the return probabilities C(2n, n)/4ⁿ for n ≤ 6, i/N and i(N − i) for every start, and that a self-loop removes periodicity;
  - convergence of Pⁿ to π, π = deg/2|E| and the Ehrenfest binomial, and that the 2-cycle does not converge;
  - that the thinned Poisson streams are independent (the joint distribution factorises);
  - that P(t) = e^(tQ) solves the Kolmogorov equation, the M/M/1 geometric distribution and L = 9, 99 at ρ = 0.9, 0.99;
  - that the jump-chain weighting π(i) ∝ π̃(i)/qᵢ gives the right answer in the repair model;
  - that S_n² − n, (q/p)^(S_n) and S_n − n(p − q) are martingales, and that Kolmogorov’s bound holds against the exact maximum;
  - the reflection principle against the Lévy distribution, E T₁ = ∞ and the arcsine density;
  - the Brownian-bridge variance, the volatility-drag example, and E e^(B_t), E B_t⁴ and the Ornstein–Uhlenbeck variance.
- **93 lab-game list items.** 81 are decided by computation, as described above, including simulations with fixed seeds for the Poisson and Brownian lists. 12 are checked against a classification written out in the script: Pólya’s theorem for the walks on ℤ, ℤ² and ℤ³, the 6 stopping-time items, continuity and non-differentiability of Brownian paths, and that the Itô integral is a martingale.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each simulation is rebuilt in Python from the same Park–Miller generator and must give identical numbers. The results are then compared with exact answers: the first-step equations for the unfavourable game, the truncated chain for the queue, and the Lévy distribution for Brownian maxima. Each value is also checked against its chart range.

Result: **328 of 328 checks agree** (90 numeric answers, 62 prose statements, 54 slider checks, 93 list items and 29 experiment checks).

### Corrected while writing
- The first experiment was called “gambler’s ruin”, which Probability Theory already uses; the new one became “An Unfavourable Game”, with its own id.
- Two lab-game matching rounds had repeated answers (two quantities equal to 1); their questions were changed so every answer is distinct.
- Four failures in the first checker run were bugs in the checker (a malformed 2-cycle matrix, a singular system with absorbing states, an inverted recurrence test, and a sampling tolerance), not in the course.

## 2. Every topic is mapped to the source

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/spRefs.ts`.

- **Kyle Siegrist, *Probability, Mathematical Statistics, Stochastic Processes*** (“Random”), University of Alabama in Huntsville, https://www.randomservices.org/random/. Its “Rights and Permissions” page says the work is licensed under a Creative Commons licence and links CC BY 2.0; the LibreTexts edition states CC BY 2.0. Chapter and section titles were read from the site’s contents. Chapters cited: 13 “The Poisson Process”, 15 “Markov Processes”, 16 “Martingales”, 17 “Brownian Motion” (the LibreTexts edition numbers them one higher).

| Unit | Source |
|---|---|
| 1 Discrete-time Markov chains | ch. 15, discrete-time sections |
| 2 Poisson processes | ch. 13 |
| 3 Continuous-time Markov chains | ch. 15, continuous-time sections |
| 4 Martingales | ch. 16 |
| 5 Brownian motion | ch. 17 |
| 6 Introduction to stochastic calculus | ch. 17 (see section 3) |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No probabilist outside the project has reviewed them.
- **Unit 6 has the weakest sourcing.** Siegrist’s section list names no section on stochastic calculus. The LibreTexts summary of the Brownian Motion chapter says it studies the Itô stochastic integral, so Unit 6 cites that chapter, with a note saying so.
- **Sources are matched by chapter and section title.** The sections were not read in full.
- **General theorems are checked on cases, not proved.** Pólya’s recurrence theorem, the ergodic theorem, optional stopping, the martingale convergence theorem, Donsker’s theorem, non-differentiability of Brownian paths, the arcsine law, and the existence of the Itô integral and Itô’s formula are stated from standard knowledge; the script checks specific instances or simulates them.
- **Simulations and truncations are approximate.** Simulation checks use fixed seeds and tolerances, and infinite chains are truncated (with the truncation checked to be far from the answer).
- **Some lab-game lists are checked by classification only** (12 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: the dates (Brown 1827, Einstein 1905), the return probability of about 0.34 in three dimensions, and the application notes.
