# Mathematical Modeling: verification report

Date: 2026-12-04. Scope: the 16 topics of the built-in Mathematical Modeling course. That covers:
- the notes in `src/data/seed/notes/modA–modC.ts`;
- the lab games in `src/bench/specs/mod1.ts` and `mod2.ts`;
- the three hands-on experiments in `src/practicals/experiments/mod.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/mathematical_modeling_check.py` loads the course from the app itself (through `dump_mod_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Differential equations** (cooling, exponential decay, logistic growth, m′ = m) are integrated numerically with SciPy’s `solve_ivp` instead of read from their closed forms. Half-lives and doubling times are found by root-finding on the numerical solution.
- **Fixed points, equilibria and stability** come from SymPy (`solve` and `diff`). The stable equilibrium under harvesting is the root where the derivative is negative.
- **Linear systems** use NumPy eigenvalues, traces and determinants. The predator–prey period comes from the imaginary part of the Jacobian’s eigenvalues.
- **Dimensional analysis** counts dimensionless groups as the number of variables minus the rank of the dimension matrix (M, L, T). Each combination in the sorting game is tested by summing exponent vectors.
- **Extinction probabilities** are the smallest root in [0, 1] of q = G(q), where G is the offspring generating function of the embedded jump chain.
- **Random walks** are handled by enumerating all 2ⁿ paths. **Rule 90 and the Game of Life** are run as automata.
- **Least squares** uses NumPy’s `polyfit`. **AIC** is computed from its definition n ln(SSE/n) + 2k, and **relative sensitivities** from central differences of log y.

It covers:
- **All numeric answers.** That is 32 guided-step answers and 48 numeric questions, 80 in all. The script fails if any numeric answer is left uncovered.
- **21 statements in prose.** Among them:
  - the bench answers h = 44.1 m, 90 km/h, L ≈ 0.993 m, k ≈ 0.125, a harvest of 36 to keep 900, and the AIC tie at SSE ≈ 36.19;
  - the unit counts 525 600, 876 000 and 36 792 000;
  - the scaled peak (time 1, height ½) of a thrown ball;
  - τ² − 4Δ = −16 in the phase-plane example;
  - the unstable harvested equilibrium 200;
  - the iterates 0.632, 0.718 and 0.762 towards the SIR final size;
  - the Rule 90 counts after 1 and 2 steps.
- **88 lab-game list items,** plus a check that each of the 3 matching rounds has distinct answers. 75 items are decided by computation:
  - the sizes of counts against a million;
  - dimensionless combinations by exponent sums;
  - logistic-map stability by 20 000 iterates;
  - equilibrium stability by SymPy derivatives;
  - matrix types by eigenvalues;
  - survival under harvesting by integrating for 200 years;
  - the order of the Lotka–Volterra cycle from the extrema of a numerical solution started at a prey peak;
  - initial epidemic growth from the sign of I′;
  - random-walk statements by enumerating paths;
  - certainty of extinction by the generating-function root;
  - Game of Life cells by running one step;
  - least-squares statements from `polyfit`;
  - sensitivities by numerical log-derivatives.

  The other 13 items, listed in section 3, are checked against a classification written out in the script.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not. The √n slider is also compared with the enumerated walk for n = 1 to 12.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers:
  - **Logistic map.** The orbit, period and Lyapunov exponent at r = 2.8, 3.2, 3.5 and 3.9 match value for value. The periods 1, 2 and 4 and their exponents agree with theory: ln|2 − r|, ln|4 + 2r − r²|/2, and ln|multiplier|/4 of the 4-cycle. At r = 3.9 the orbit has no short cycle and the exponent is positive.
  - **Random walks.** The seeded Park–Miller streams give the same RMS and mean absolute distance. The mean of S² is within 3 standard deviations of n for every length.
  - **Birth–death.** The seeded runs give the same number of extinctions. Each fraction is within 3 standard deviations of the exact gambler’s-ruin probability (μ − μ¹⁰⁰)/(1 − μ¹⁰⁰) for absorbing barriers at 0 and 100.

Result: **280 of 280 checks agree** (80 numeric answers, 21 prose statements, 49 slider checks, 102 list checks and 28 experiment checks).

### Corrected while writing
- Two lab-game explanations were too short for the app’s own length test and were lengthened. No numbers changed.
- The checker passed on its first full run, so no course content was changed by it.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/modRefs.ts`.

- **Hiroki Sayama, *Introduction to the Modeling and Analysis of Complex Systems*,** LibreTexts edition, https://math.libretexts.org/Bookshelves/Applied_Mathematics/Book%3A_Introduction_to_the_Modeling_and_Analysis_of_Complex_Systems_(Sayama), CC BY-NC-SA 3.0. The contents page lists chapter titles only, so it is cited by chapter.
- **Jeffrey R. Chasnov, *Mathematical Biology*,** LibreTexts edition, https://math.libretexts.org/Bookshelves/Applied_Mathematics/Mathematical_Biology_(Chasnov), CC BY 3.0. Chapters 1 “Population Dynamics”, 3 “Stochastic Population Growth” and 4 “Infectious Disease Modeling” are cited, with section titles 4.1, 4.3 and 4.4 as listed.

| Unit | Sources |
|---|---|
| 1 The modelling cycle | Sayama 1, 2 |
| 2 Dimensional analysis and scaling | Sayama 2, 6; Chasnov 1 |
| 3 Discrete and continuous dynamical models | Sayama 3–9 |
| 4 Population and epidemic models | Chasnov 1, 4 (4.1, 4.3, 4.4); Sayama 6, 7 |
| 5 Stochastic and agent-based models | Sayama 10–12, 19; Chasnov 3 |
| 6 Fitting, validation and sensitivity | Sayama 1, 2 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No applied mathematician outside the project has reviewed them.
- **Some topics have no chapter named after them.** Neither source names estimation and units (1.2), dimensional analysis (2.1), nondimensionalisation (2.2), harvesting (4.1), random walks and Monte Carlo (5.1), least-squares fitting (6.1), validation and model selection (6.2) or sensitivity analysis (6.3) in its chapter titles. The sections of Chasnov’s chapter 1 were not read, so predator–prey models (4.2) are not confirmed by a section title. Those topics cite the nearest chapter, with a note saying so.
- **Sources are matched by title.** Only the contents pages were read; the cited chapters were not read in full.
- **Epidemic models are purely mathematical.** The SIR topic and its game use β, γ and R₀ as parameters of the equations only; there is no medical or disease-specific content.
- **General results are checked on examples.** The π theorem, the stability criteria, the extinction formula and the √n law are checked on the course’s examples and by simulation, not proved.
- **13 list items are checked by classification:** the order of the modelling cycle (6 items), the natural scales of four variables (4; the script does confirm that √(m/k) and v₀/g are times), and the three diagnoses of training and test error.
- **The experiments use seeded randomness.** “Rebuilt in Python” means the same Park–Miller streams give the same numbers. The walk and birth–death results are for one seed family and would shift slightly with others; the checks only require agreement with theory within 3 standard deviations.
- **Floating-point detail in the logistic map.** The period is counted as the number of distinct values to six decimals among 64 iterates. At r = 3.9 the value 64 means “no cycle of length below 64 was seen”, not a proven absence of cycles.
