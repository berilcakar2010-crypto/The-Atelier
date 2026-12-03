# Mathematical Statistics: verification report

Date: 2026-12-03. Scope: the 17 topics of the built-in Mathematical Statistics course. That covers:
- the notes in `src/data/seed/notes/msA–msC.ts`;
- the lab games in `src/bench/specs/ms1.ts` and `ms2.ts`;
- the three hands-on experiments in `src/practicals/experiments/ms.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/mathematical_statistics_check.py` loads the course from the app itself (through `dump_ms_notes.ts`). Wherever possible a number is recomputed by a different route from the formula the note teaches:

- **Distributions** from SciPy (quantiles, means, variances and tails of the normal, t, χ², F, binomial, Poisson, Beta and gamma), not from printed tables.
- **Estimators** by solving the moment equations with SymPy, and maximum-likelihood estimates by maximising the log-likelihood numerically (including the uniform likelihood on a grid, and the invariance property by maximising directly in p²).
- **Bias and MSE** by integrating against the sampling distribution, by listing every sample from a small population with exact fractions, and Fisher information by differentiating with SymPy.
- **Sufficiency** by listing every Bernoulli sequence with exact fractions, at two values of p, and by checking that two samples with the same statistic have a likelihood ratio that does not depend on the parameter.
- **Intervals**: the Wilson interval by inverting the score test with Brent’s method, the delta method by a numerical derivative, and the pivots of the matching game by simulating 100,000 samples.
- **Tests**: likelihood-ratio statistics by maximising the likelihood numerically, sample sizes by searching for the first n with enough power, and the degrees of freedom of four likelihood-ratio tests by simulating −2 log Λ.
- **Regression and ANOVA** with `scipy.stats.linregress` and `f_oneway`.
- **Posteriors** by numerically integrating likelihood × prior, not by the conjugate update rules; conjugacy itself by checking that likelihood × prior is proportional to the claimed density on a grid, including the Dirichlet case.

It covers:
- **All numeric answers.** That is 34 guided-step answers and 51 numeric questions, 85 in all. The script fails if any numeric answer is left uncovered.
- **60 statements in prose.** Among them:
  - E X̄ = μ, Var X̄ = σ²/n, E S² = σ² and E σ̂² = (n − 1)σ²/n, exactly, over every sample of 3 from {0, 1, 5};
  - Var S² = 32/9 by simulation, t² ~ F(1, k) at the 95% points, and the mean of F;
  - the uniform-endpoint MSEs 0.0333, 0.0152 and 0.0083, and E M² = 10/12;
  - that X₁ given the total is binomial, in the Poisson Rao–Blackwell example;
  - the χ², t and F quantiles quoted in the notes, and that no binomial cutoff gives size exactly 0.05;
  - that the likelihood ratios in both Neyman–Pearson examples increase with the data;
  - the regression residuals, SST, SSR, F = t², and that the 95% interval for the slope contains 0;
  - F = t² for two groups, against SciPy’s pooled t test;
  - the posterior summaries, the equal-tailed interval of Beta(8, 4), and that its highest-density interval is shorter.
- **77 lab-game list items.** 58 are decided by computation, as described above. 19 are checked against a classification written out in the script: 8 Type I/Type II scenarios, 6 statements about credible and confidence intervals, 2 statements about when X̄ is normal, and 3 orderings of steps (maximum likelihood, the slope test, and Bayesian updating).
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Interval coverage is recomputed with SciPy’s binomial and independently coded Wald and Wilson intervals; the uniform simulation is rebuilt in Python from the same Park–Miller generator and compared with MSEs found by integration; the power of the binomial test is `scipy.stats.binom.sf`. Each value is also checked against its chart range.

Result: **303 of 303 checks agree** (85 numeric answers, 60 prose statements, 51 slider checks, 77 list items and 30 experiment checks).

### Corrected while writing
- The first draft of the course had five units, but the catalog outline lists a sixth, Bayesian Inference. The unit (priors and posteriors, conjugacy, credible intervals) was added before release, with its notes, lab games and sources.
- One error was in the checker, not the course: its first Wilson interval for 0 successes collapsed to a point. It was fixed, and the app’s values were confirmed.

## 2. Every topic is mapped to the source

Each topic lists its source in the app’s References box. The mapping is in `src/data/seed/notes/msRefs.ts`.

- **Penn State Eberly College of Science, STAT 415: Introduction to Mathematical Statistics**, https://online.stat.psu.edu/stat415/. The home page states “These notes are free to use under Creative Commons license CC BY-NC 4.0”. The pages read describe the course in sections rather than numbered lessons: estimation (point estimates and confidence intervals), hypothesis testing (including ANOVA and tests for a linear relationship), nonparametric methods, Bayesian estimation, and “More Theory & Practice” (sufficiency, power and likelihood-ratio tests).

| Unit | Section cited |
|---|---|
| 1 Sampling distributions | estimation |
| 2 Point estimation | estimation; “More Theory & Practice” for sufficiency |
| 3 Interval estimation | estimation |
| 4 Hypothesis testing | hypothesis testing; “More Theory & Practice” |
| 5 Linear models | estimation; hypothesis testing |
| 6 Bayesian inference | Bayesian estimation |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No statistician outside the project has reviewed them.
- **Sources are matched by section description only.** The STAT 415 pages read do not name the method of moments, maximum likelihood or the Neyman–Pearson lemma, and they list no lesson numbers. These topics are cited to the section whose description fits best.
- **General theorems are checked on cases, not proved.** The central limit theorem, the distribution of S², the factorisation and Rao–Blackwell theorems, the Cramér–Rao bound, the asymptotic normality of the MLE, the Neyman–Pearson lemma, Wilks’ theorem and the Gauss–Markov theorem are stated from standard knowledge; the script checks specific instances or simulates them.
- **Simulations have sampling error.** The checks that use simulation (Var S², the pivots, Wilks’ degrees of freedom, the uniform experiment) use fixed seeds and tolerances of a few per cent or less.
- **Some lab-game lists are checked by classification only** (19 items, listed in section 1).
- **Facts not computed.** These are stated from standard knowledge: the dates (Gosset 1908, Neyman–Pearson 1933, Wilks 1938, Legendre 1805, Fisher’s ANOVA in the 1920s), the historical and application notes, and the claim that underpowered studies tend to overestimate the effects they detect.
