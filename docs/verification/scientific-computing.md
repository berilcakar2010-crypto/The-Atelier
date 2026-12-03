# Scientific Computing (Python): verification report

Date: 2026-12-03. Scope: the 28 topics of the built-in Scientific Computing course:
- the notes in `src/data/seed/notes/sciA–sciD.ts`;
- the per-topic references in `src/data/seed/notes/sciRefs.ts`;
- the lab games in `src/bench/specs/sci1.ts` and `sci2.ts`;
- the three experiments in `src/practicals/experiments/sci.tsx`.

## 1. Every piece of code was run

`docs/verification/scientific_computing_check.py` uses the same method as the Programming Fundamentals check, and reuses its block runner.

1. `dump_sci_notes.ts` exports the note specs as JSON through `vite-node`, so the script sees exactly the text the app shows.
2. Every fenced Python block is executed in a fresh namespace inside a scratch folder. This covers the core text, worked examples, pitfalls, extensions, guided steps and questions, and the scratch folder means file, CSV, JSON, `.npz` and module examples really write and read files. Then:
   - a block ending in `# Output:` must print exactly the lines shown;
   - a block in a guided step or numeric question must print the answer as its last line (or, for “how many lines”, that many lines);
   - test functions in blocks marked `# pytest` are called.
3. Every Git session (topic 8.2) is replayed with `bash -e` in a scratch repository, and its output is compared.
4. Numeric answers with no code are recomputed by separate code (the `MANUAL` list).
5. Every lab-game target and practical model is recomputed independently in Python. Examples:
   - the trapezoid error that gives 10⁻³;
   - the Euler step count for an error of 0.01;
   - the Poisson mean giving a 20% extinction risk;
   - the least-squares slope and minimum RSS;
   - the AIC break-even RSS;
   - Monte Carlo π within 4 standard errors (with NumPy);
   - the Euler and RK4 error ratios against `solve_ivp`;
   - the scatter of a fitted decay rate growing in proportion to the noise, over 300 simulated data sets.
6. The script fails if any numeric answer is not covered, or if it does not find exactly 28 topics.

**Result: 224 of 224 checks agree; 28 topics parsed; 0 numeric answers uncovered.**

One block in topic 6.3 is marked `# not run` and only compiled, because it needs `h5py` and `xarray`, which were not installed.

To rerun:

```
python3 docs/verification/scientific_computing_check.py
```

It needs Node, Python 3.10+ with NumPy, SciPy, Matplotlib, pandas and pytest, and Git. It was run with Python 3.13, NumPy 2.5.3, SciPy 1.18.1, pandas 3.0.5 and Matplotlib 3.11.2.

### What the checks caught

These wrong answers and outputs were found while the course was written, and fixed before this report:

- **1.2.** Two question answers were wrong: 36, not 31; and 164, not 420, because an `int8` sum wraps to −56.
- **3.4.**
  - A least-squares answer is 5/3, not 11/6.
  - A guided answer is 9.4.
  - The Hilbert-matrix errors vary between machines, so the example now prints a size class (tiny, small, large) instead of digits.
- **4.1.** For 10⁻⁶ accuracy, Euler needs about 185,000 steps, not 18,000, and RK4 needs 8, not 15.
- **5.2.**
  - The antithetic variance reduction is about 62-fold, not 31-fold.
  - Two printed standard errors were corrected.
- **7.1–7.3.**
  - Every seeded fit was rerun and the printed values replaced.
  - The overfitting example now draws its test points inside the training range. Before, degree-12 “test errors” came from extrapolation.
  - The AICc remark was corrected: with k = deg + 1, the correction for degree 12 is 364.
  - An Akaike weight is 0.657, not 0.651.
- **Bench 7.1.** The minimum RSS is 0.1093, not 0.1073. The app computes it, so only the check’s expectation changed.
- **Practical `rk-order`.** The first test equation (y′ = −y + sin t) gave irregular RK4 error ratios, because the error changes sign near t = 2. It was replaced by y′ = y cos t, whose ratios are about 2 for Euler and 16 for RK4.
- **The checker itself.** NumPy booleans were not counted as failures. Both checkers now convert results to `bool`.

The experiments are also tested in `src/tests/practicals3.test.ts`, and the course structure and references in `src/tests/scientific.test.ts`.

## 2. A bug found on the way: saving had stopped

During the browser check every page showed “Browser storage is full”. The cause was pack 17 (Programming Fundamentals). It pushed the saved state, with all built-in lessons and questions, past Chromium’s localStorage limit, which was measured at 5,234,375 characters. Writing the content slice failed, and the progress slice, written after it, was never saved.

The fix (`src/store/persistence.ts`):

- Built-in items that the learner has not changed are saved as ids only. Created or edited items are saved in full.
- Progress, notes and settings are written first.
- Older saves in the full format are still read.

A fresh save is now about 0.74 million characters. `src/tests/persistence.test.ts` checks this against a storage stand-in with the same limit, and a Playwright run confirmed that the warning is gone and that a reload restores the state.

## 3. Sources for every topic

Each topic lists:

- **Official documentation sections**, by title, from the tables of contents fetched on 2026-12-02:
  - the NumPy user guide (NumPy 2.5 manual);
  - the SciPy User Guide (1.18);
  - Matplotlib’s “Using Matplotlib” (3.11);
  - the pandas User Guide (3.1).
- **Software Carpentry** lessons (CC BY 4.0) for Unit 8. This URL was not fetched page by page.
- **Original papers, 43 in all**, each DOI checked against Crossref (author, title, journal, volume, pages and year): 27 checked on 2026-12-02 for this course, the other 16 already checked for Programming Fundamentals. They include:
  - Harris et al. 2020 (NumPy) and Virtanen et al. 2020 (SciPy);
  - Hunter 2007 (Matplotlib) and McKinney 2010 (pandas);
  - Knuth 1974, Runge 1895, Curtiss and Hirschfelder 1952, Dahlquist 1963, Lotka 1920 and van der Pol 1926;
  - Fritsch and Carlson 1980, Matsumoto and Nishimura 1998, and L’Ecuyer and Simard 2007;
  - Metropolis and Ulam 1949, Metropolis et al. 1953, and Gillespie 1977 and 2001;
  - Wickham 2011 and 2014, Broman and Woo 2018, Rew and Davis 1990, and Wilkinson et al. 2016;
  - Levenberg 1944, Marquardt 1963, Efron 1979, Akaike 1974 and Schwarz 1978;
  - Anscombe 1973, Cleveland and McGill 1984, Weissgerber et al. 2015, Rougier et al. 2014 and Crameri et al. 2020;
  - Noble 2009, Wilson et al. 2014 and 2017, Sandve et al. 2013, Perez-Riverol et al. 2016, Taschuk and Wilson 2017, Bioconda 2018, and Ivie and Thain 2019.

Crossref gives Ivie and Thain’s print year as 2019, so the notes use 2019. Crossref has no page numbers for McKinney’s 2010 conference paper beyond 56–61, and none for article-numbered journals.

No documentation text or examples were copied. All wording and code in the course are original.

## 4. What was not verified

- **No expert review.** The notes were checked by running them. No instructor has reviewed them.
- **Versions and platform.** The code was run once, with the versions above, on Linux. Seeded random outputs depend on NumPy’s `default_rng` streams, which NumPy keeps stable but does not guarantee forever. Floating-point results that depend on BLAS or thread count were avoided in printed outputs, or reduced to coarse classes.
- **Libraries not installed.** HDF5 (`h5py`), netCDF (`netCDF4`, `xarray`) and Parquet (`pyarrow`) examples are only compiled, not run.
- **Claims cited but not recomputed.** These are cited from general knowledge, not checked against a source:
  - the history (RANDU’s 15 planes, Make in 1976, the removal of `np.float` in NumPy 1.24);
  - the stability boundary of RK45 (about 3.3);
  - the Okabe–Ito colours being colour-blind-safe;
  - “about 1 in 12 men” with a colour-vision deficiency.
- **No DOI for two sources.** O’Neill’s PCG report (2014) and Kutta (1901) are named in the text but have no DOI and were not checked.
- **Section-level mapping.** References cite documentation sections and papers; the notes were not compared with them line by line.
- **Practicals.** They run real computations, but with the browser’s own seeded generator (mulberry32 and Box–Muller), not NumPy’s, so individual numbers differ from Python runs while the statistics agree. Each first-step choice is scored by a stated rule, listed under “About this experiment”.
