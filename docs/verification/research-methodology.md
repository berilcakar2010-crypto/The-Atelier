# Research Methodology: verification report

Date: 2026-12-03. Scope: the 35 topics of the built-in Research Methodology course:
- the notes in `src/data/seed/notes/rmA–rmE.ts`;
- the per-topic references in `src/data/seed/notes/rmRefs.ts`;
- the lab games in `src/bench/specs/rm1.ts` and `rm2.ts`;
- the three experiments in `src/practicals/experiments/rm.tsx`.

## 1. Every piece of code and every number was checked

`docs/verification/research_methodology_check.py` uses the same method as the Programming Fundamentals, Scientific Computing and Machine Learning checks, and reuses their block runner.

1. `dump_rm_notes.ts` exports the note specs as JSON through `vite-node`, so the script sees exactly the text the app shows.
2. Every fenced Python block is executed in a fresh namespace inside a scratch folder. This covers the core text, worked examples, pitfalls, extensions, guided steps and questions. Every topic has at least one block; several topics use SciPy and statsmodels (for example statsmodels’ power calculations and `multipletests` for Bonferroni and Benjamini–Hochberg). Then:
   - a block ending in `# Output:` must print exactly the lines shown;
   - a block in a guided step or numeric question must print the answer as its last line.
3. Numeric answers with no code are recomputed by separate code (the `MANUAL` list, 98 entries): critical paths, recruitment funnels, design effects, NNT, pooled estimates and their SE, I², AIC differences, risk and odds ratios, margins of error, kappa, disattenuated correlations, the E-value, sample sizes, the rule of three and so on. One entry (APA 7’s “three or more authors” rule) is a style rule, not a computation, and is marked as such.
4. Every lab-game dial is recomputed independently in Python (SciPy’s normal distribution for power and margins of error): the intended setting must land within a quarter of the tolerance of the target. Facts quoted in the lab-game explanations (the χ² critical value 3.84, the 393 per group for d = 0.2, the ≈6,000 people needed to see a 1-in-2,000 event with 95% probability, power 0.18 at 25 per group) are recomputed too.
5. The experiments’ models are checked independently with NumPy:
   - **power-n**: the theoretical power of the two-sided z-test (0.145, 0.244, 0.516, 0.807, 0.979 for n = 10–200 per group), and a separate 20,000-study simulation that reproduces the power and the winner’s curse (exaggeration about 2.7 at n = 10, about 1.0 at n = 200);
   - **peeking**: a separate 40,000-study simulation of optional stopping under a true null gives false-positive rates 0.051, 0.083, 0.142, 0.195 and 0.247 for 1, 2, 5, 10 and 20 looks;
   - **reliability-r**: 200,000 simulated people confirm that with both reliabilities ρ the observed correlation is 0.5ρ.
6. The script fails if any numeric answer is not covered, or if it does not find exactly 35 topics.

**Result: 254 of 254 checks agree; 35 topics parsed; 0 numeric answers uncovered.**

To rerun:

```
python3 docs/verification/research_methodology_check.py
```

It needs Node and Python 3.10+ with NumPy, SciPy, pandas and statsmodels. It was run with Python 3.13, statsmodels 0.15.0, NumPy 2.5.3, SciPy 1.18.1 and pandas 3.0.5.

Authoring used `docs/verification/fill_outputs.py`, which runs each block whose output is still a placeholder and writes the real printed output into the source. Every filled output was then read and the surrounding text checked against it.

### What the checks caught

These were found while the course was written, and fixed before this report:

- **2.3 (design effect).** A question’s effective sample size is 208 (800 / 3.85), and its solution was rewritten to match.
- **2.3 (ICC simulation).** The simulated clusters have a true ICC of 0.1; the sample estimate printed is 0.07, and the text now says so instead of claiming 0.1.
- **3.2 (triage).** The time budget question’s answer is 1,280 minutes.
- **6.2 (notebooks).** The file-naming solution was rewritten, and a backup calculation’s printed rounding fixed.
- **7.1 (choosing an analysis).** A multiple-choice stem now quotes the p-value the code prints (0.45).
- **7.4 (visualising).** The SD, SE and CI half-width in the text now match the printout (0.74, 0.23, 0.53).
- **9.4 (posters).** A column width is 24.67 cm, and the font-size text matches the rule of thumb’s numbers.
- **Two-number prints.** Three blocks printed two numbers on their last line, which the checker cannot compare. They now print a single answer (the confounding question prints naive − adjusted; the agreement question prints on two lines; the moderation check prints one value).

The experiments are also tested in `src/tests/practicals3.test.ts`, the lab games in `src/tests/benches.test.ts`, and the course structure and references in `src/tests/researchmethodology.test.ts`. A Playwright run opened all 35 lab games, the three experiments (played up to their dial step), a lesson and the course page with no page errors, and the phone layout had no horizontal scroll.

## 2. Sources for every topic

Every topic cites original papers, 72 in all, each DOI checked against Crossref (author, title, journal, volume, pages and year) on 2026-12-03. Volumes and pages in the references are Crossref’s. Topics on reporting also link the EQUATOR Network’s guideline library, and the analysis topics 7.1 and 7.2 link the statsmodels documentation.

The papers include:
- Ioannidis 2005, Open Science Collaboration 2015, Simmons et al. 2011, Button et al. 2013, Munafò et al. 2017, Baker 2016, Smaldino and McElreath 2016, Head et al. 2015, Rosenthal 1979 and Gelman and Loken 2014;
- Platt 1964, Chamberlin (1965 reprint), Box 1976, Hill 1965, Tversky and Kahneman 1971, Kerr 1998, Chalmers and Glasziou 2009 and Wild and Pfannkuch 1999;
- Cohen 1960 and 1992, Cronbach 1951, Landis and Koch 1977, Messick 1995, Campbell 1957, Stevens 1946, Schwarz 1999, Krosnick 1999, Bland and Altman 1986, Neyman 1934, Goodman 1961 and Faul et al. 2007;
- Wasserstein and Lazar 2016, Greenland et al. 2016, Cumming 2014, Lakens 2013, Benjamini and Hochberg 1995, Altman and Bland 1995 and 2011, Sackett 1979 and VanderWeele and Ding 2017;
- Braun and Clarke 2006, Hsieh and Shannon 2005, Tracy 2010 and Guest et al. 2006;
- Grant and Booth 2009, Page et al. 2021 (PRISMA 2020), DerSimonian and Laird 1986, Higgins and Thompson 2002, Egger et al. 1997, Gusenbauer and Haddaway 2020, Guyatt et al. 2008 (GRADE), Keshav 2007, Greenhalgh 1997 and Bornmann and Mutz 2015;
- Schulz et al. 1995, Schulz et al. 2010 (CONSORT), von Elm et al. 2007 (STROBE), Percie du Sert et al. 2020 (ARRIVE) and the Declaration of Helsinki (2013);
- Schnell 2015, Michener 2015, Wilkinson et al. 2016 (FAIR), Sandve et al. 2013, Weissgerber et al. 2015, Rougier et al. 2014, Crameri et al. 2020 and Cleveland and McGill 1984;
- Mensh and Kording 2017, Bik et al. 2016, Bourne 2007, Erren and Bourne 2007, Nosek et al. 2015 and 2018, Piwowar et al. 2018, McKiernan et al. 2016, Fanelli 2009, Steneck 2006 and Allen et al. 2014 (CRediT).

Crossref details worth noting:
- Crossref gives only a start page for Landis and Koch 1977 (p. 159), Neyman 1934 (p. 558), Schulz et al. 1995 (p. 408) and the Declaration of Helsinki (p. 2191), so the references show only the start page.
- Page et al. 2021 has no volume in Crossref, and Lakens 2013 no article number; the references show what Crossref has.
- For McKiernan et al. 2016 the journal (eLife), article number (e16800) and year were read from a summary of the record rather than its verbatim text.

No guideline or documentation text was copied. All wording and code in the course are original.

## 3. What was not verified

- **No expert review.** The notes were checked by running and recomputing them. No instructor has reviewed them.
- **Versions and platform.** The code was run once, with the versions above, on Linux. Seeded outputs depend on NumPy’s random streams and library defaults.
- **Works named without a checked DOI.** These are cited from general knowledge: Popper’s falsifiability, Kuhn’s paradigms, the Belmont Report (1979), Gibbs’s reflective cycle, Lincoln and Guba’s trustworthiness criteria, the SPIRIT guideline, the FINER and PICO frameworks, the Many Labs projects, DORA and the APA 7th-edition rules.
- **Figures quoted from verified papers but not re-read in their full text.** The DOIs were checked, but these numbers come from general knowledge of the papers: the Open Science Collaboration’s 36% of replications significant, Baker’s “more than 70%” who failed to reproduce another’s experiment, Fanelli’s ≈2% admitting fabrication or falsification, Bik et al.’s ≈4% of papers with duplicated images, Piwowar et al.’s 28% open access, Chalmers and Glasziou’s ≈85% avoidable waste, Guest et al.’s saturation after about twelve interviews, and the Landis–Koch kappa labels.
- **Rules of thumb.** The signage rule for poster text (1 inch per 10 feet, point size ≈ 1.4 × capital height) and the 5% yearly link-loss rate in one lab game are illustrations, not measured values.
- **The experiments are simulations.** They use the browser’s seeded generator; no real participants, trials or questionnaires are involved. The power experiment uses a z-test with known SD so that its theoretical curve is exact; a t-test would have slightly lower power at small n.
- **Ethics content is educational.** The ethics topics describe principles and common requirements; they are not a substitute for an ethics committee’s or institution’s own rules.
