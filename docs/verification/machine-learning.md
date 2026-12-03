# Machine Learning: verification report

Date: 2026-12-03. Scope: the 36 topics of the built-in Machine Learning course:
- the notes in `src/data/seed/notes/mlA–mlE.ts`;
- the per-topic references in `src/data/seed/notes/mlRefs.ts`;
- the lab games in `src/bench/specs/ml1.ts` and `ml2.ts`;
- the three experiments in `src/practicals/experiments/ml.tsx`.

## 1. Every piece of code was run

`docs/verification/machine_learning_check.py` uses the same method as the Programming Fundamentals and Scientific Computing checks, and reuses their block runner.

1. `dump_ml_notes.ts` exports the note specs as JSON through `vite-node`, so the script sees exactly the text the app shows.
2. Every fenced Python block is executed in a fresh namespace inside a scratch folder. This covers the core text, worked examples, pitfalls, extensions, guided steps and questions. Then:
   - a block ending in `# Output:` must print exactly the lines shown;
   - a block in a guided step or numeric question must print the answer as its last line.
3. Numeric answers with no code are recomputed by separate code (the `MANUAL` list, 36 entries).
4. Every lab-game target is recomputed independently, mostly with NumPy, SciPy and scikit-learn. Examples:
   - the GP distance where the predictive SD reaches 0.9, from scikit-learn’s `GaussianProcessRegressor`;
   - the single-linkage cut, from `scipy.cluster.hierarchy`;
   - the McNemar break-even count, the entropy of 0.5 bits and the AUC separation;
   - the mean Laplace error, by simulation.
5. The practicals’ models are checked against scikit-learn and theory:
   - k-NN on `make_moons` (same size and noise) memorises at k = 1 and peaks at a middle k;
   - the gradient-descent curvature of 2, which puts the divergence edge at η = 1;
   - the expected precision and recall of the threshold sweep, and its AUC Φ(√2) ≈ 0.921.
6. The script fails if any numeric answer is not covered, or if it does not find exactly 36 topics.

**Result: 291 of 291 checks agree; 36 topics parsed; 0 numeric answers uncovered.**

To rerun:

```
python3 docs/verification/machine_learning_check.py
```

It needs Node and Python 3.10+ with NumPy, SciPy, pandas and scikit-learn. It was run with Python 3.13, scikit-learn 1.9.1, NumPy 2.5.3, SciPy 1.18.1 and pandas 3.0.5.

Authoring used a helper, `docs/verification/fill_outputs.py`: it runs each block whose output is still a placeholder and writes the real printed output into the source. Every filled output was then read and the surrounding text checked against it.

### What the checks caught

These were found while the course was written, and fixed before this report:

- **4.2 (k-NN).** An example used k = 299, larger than a cross-validation training fold; it now uses 199.
- **6.1 (SVM).** The margin of the worked example is 5/√2 ≈ 3.54, and the pitfall about C was reversed: the smallest C underfits.
- **6.3 (GP).** The scikit-learn example was moved to x = 6.5 and 15, and the text now says that the fitted `WhiteKernel` standard deviation includes the noise.
- **8.1 (k-means).** A single run was stuck in a local minimum. The example now takes the best of 10 starts and explains the bad start. A silhouette question was changed to a seed whose answer (4) is stable, and the text explains why the elbow and the silhouette disagree.
- **8.3 (GMM).** A soft assignment is about 0.6, not the value first written.
- **9.3 (backpropagation).** A forward-pass value is 0.613.
- **9.4 (training dynamics).** The weight-decay demonstration did not show the effect claimed. It was replaced by an MLP on 100 moons points (alpha 1e-5 against 1.0: training accuracy 0.97 → 0.85, validation 0.862 → 0.88).
- **Bench 3.4.** The degree with the lowest validation error of 0.4/d + 0.004d² is 4 (0.164), not 5.
- **Bench 9.2.** A 20–h–3 network with h = 50 has 1,203 parameters, not 1,103.
- **Bench 3.3.** A matching round had two identical answers; it now has four different fits.
- **Printing.** Booleans, NumPy scalars and floating-point log counts were printed in forms the checker could not compare; they are now printed as plain numbers.

The experiments are also tested in `src/tests/practicals3.test.ts`, and the course structure and references in `src/tests/machinelearning.test.ts`. A Playwright run opened all 36 lab games, the three experiments, a lesson and the course page with no page errors, and the phone layout had no horizontal scroll.

## 2. Sources for every topic

Each topic lists:

- **scikit-learn User Guide sections**, by number and title, from the table of contents of release 1.9.1, fetched on 2026-12-03. Topic 10.3 (data ethics and privacy) has no matching section and cites papers only; topic 10.1 cites the classification-metrics section, because the guide has no fairness section.
- **Original papers, 79 in all**, each DOI checked against Crossref (author, title, journal, volume, pages and year) on 2026-12-02 and 2026-12-03. They include:
  - Stone 1974, Wolpert 1996, Geman et al. 1992, Vapnik 1999 and Belkin et al. 2019;
  - Huber 1964, Gneiting and Raftery 2007, Cox 1958 and Niculescu-Mizil and Caruana 2005;
  - Rubin 1976 and 1987, Kaufman et al. 2012, Ambroise and McLachlan 2002, Kapoor and Narayanan 2023, and Gebru et al. 2021;
  - Robbins and Monro 1951, Bottou 2010, Hoerl and Kennard 1970, Tibshirani 1996, Zou and Hastie 2005 and Meinshausen and Bühlmann 2010;
  - Fix and Hodges (1989 reprint), Cover and Hart 1967, Beyer et al. 1999, Quinlan 1986, Hyafil and Rivest 1976, and Domingos and Pazzani 1997;
  - Hanley and McNeil 1982, Fawcett 2006, Saito and Rehmsmeier 2015, Dietterich 1998, Nadeau and Bengio 2003, and Varma and Simon 2006;
  - Cortes and Vapnik 1995, Boser et al. 1992, Kimeldorf and Wahba 1971, Rasmussen and Williams, and Neal 1996;
  - Breiman 1996 and 2001, Strobl et al. 2007, Geurts et al. 2006, Schapire 1990, Freund and Schapire 1997, Friedman 2001, and Chen and Guestrin 2016;
  - Lloyd 1982, Rousseeuw 1987, Ward 1963, Dempster et al. 1977, Pearson 1901, Hotelling 1933, and Turk and Pentland 1991;
  - Rosenblatt 1958, Cybenko 1989, Hornik et al. 1989, Rumelhart et al. 1986, Bengio et al. 1994, He et al. 2015 and Zhang et al. 2021;
  - Obermeyer et al. 2019, Chouldechova 2017, Mitchell et al. 2019, Rudin 2019, Lapuschkin et al. 2019 and Ribeiro et al. 2016;
  - Dwork et al. 2006 and 2015, Narayanan and Shmatikov 2008, Shokri et al. 2017, Abadi et al. 2016, Abowd 2018 and Sweeney 2002.

Crossref corrected several details, which the references use: Cox 1958 is pp. 215–232; Stone 1974 pp. 111–133; Dempster et al. 1977 pp. 1–22; Galton 1886 starts at p. 246; Kaufman et al. 2012 is pp. 1–21; Sweeney 2002 pp. 557–570; Abowd 2018 is a one-page abstract (p. 2867). Crossref lists Rasmussen and Williams under 2005 (the MIT Press record); the book is dated 2006, and the reference says both.

No documentation text or examples were copied. All wording and code in the course are original.

## 3. What was not verified

- **No expert review.** The notes were checked by running them. No instructor has reviewed them.
- **Versions and platform.** The code was run once, with the versions above, on Linux. Seeded outputs depend on NumPy’s and scikit-learn’s random streams and on library defaults, which can change between releases.
- **Papers named in the text without a checked DOI.** These are cited from general knowledge, not checked against a source:
  - Kleinberg, Mullainathan and Raghavan 2017 (its Crossref record could not be fetched);
  - Mitchell 1997, Cauchy 1847, Novikoff 1962, Minsky and Papert 1969, MacQueen 1967, Sokal and Michener 1958, Breiman et al. 1984 (CART), Hochreiter 1991 and Schölkopf and Smola 2002;
  - Platt 1999, Ng and Jordan 2002, Cawley and Talbot 2010, Bengio and Grandvalet 2004, Recht et al. 2019, Rahimi and Recht 2007, Snoek et al. 2012, Fernández-Delgado et al. 2014, Grinsztajn et al. 2022 and Arthur and Vassilvitskii 2007;
  - Kingma and Ba 2015, Glorot and Bengio 2010, Glorot et al. 2011, Srivastava et al. 2014, Ioffe and Szegedy 2015 and Telgarsky 2016;
  - Buolamwini and Gebru 2018, Hardt et al. 2016, Barocas, Hardt and Narayanan 2023, Fisher, Rudin and Dominici 2019, Lundberg and Lee 2017, Molnar 2022, Wachter et al. 2018, Sweeney 2000 and Carlini et al. 2021;
  - Pedregosa et al. 2011 is linked to its JMLR page, which has no DOI.
- **Section-level mapping.** References cite documentation sections and papers; the notes were not compared with them line by line.
- **Fairness and privacy.** Topic 10 explains measures and their trade-offs. It is not legal advice, and which fairness criterion is right is a decision about the application, as the notes say.
- **Practicals.** They run real learners and real counting, but with the browser’s own seeded generator (mulberry32 and Box–Muller), not NumPy’s, so the moons and scores differ point by point from a Python run while the behaviour agrees. The threshold experiment’s scores are drawn from two normal distributions; no real classifier or patient data are involved. Each first-step choice is scored by a stated rule, listed under “About this experiment”.
