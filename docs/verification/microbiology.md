# Microbiology: verification report

Date: 2026-12-05. Scope: the 15 topics of the built-in Microbiology course. That covers:
- the notes in `src/data/seed/notes/microA.ts` and `microB.ts`;
- the lab games in `src/bench/specs/micro1.ts` and `micro2.ts`;
- the three hands-on experiments in `src/practicals/experiments/micro.tsx`.

The catalog lists seven units for this course but no topics, so each unit was given two topics, and the unit on disease a third, so that antimicrobial drugs and resistance are covered rather than left out.

## 1. Every numeric answer was recomputed independently

`docs/verification/microbiology_check.py` loads the course from the app itself (through `dump_micro_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **The cell and the microscope.**
  - Cell, rod, wall-shell and capsid volumes are obtained by integration, not from the sphere and cylinder formulas, and the surface-to-volume ratio is built from those integrals.
  - DNA contour lengths are exact rational fractions; the Abbe limit and the numerical aperture needed for a given resolution are root-found.
- **Growth and its control.**
  - Generation counts are root-found on 2ⁿ rather than taken from a logarithm, and generation times follow from those roots.
  - Exponential killing is integrated as dN/dt = −kN with k = ln10/D, and the time for six decimal reductions is root-found on that integral.
- **Metabolism.**
  - ATP ratios and the nitrate yield as a share of the aerobic one are exact fractions.
  - The chemostat generation time comes from integrating dX/dt = DX with an event at a doubling, not from ln2/D.
- **Genetics.**
  - Expected mutants, empty cultures and the culture size for a 95 % chance of a mutant all come from SciPy's Poisson law, the last by root-finding on it.
  - Plasmid shares and packaging probabilities are exact fractions.
- **Viruses.**
  - Titres, multiplicities and burst sizes are recomputed from the counts; the uninfected share and the multiplicity for 99 % infection come from the Poisson law, the latter by root-finding.
- **Disease.**
  - The one-hit model is evaluated through the Poisson survival function rather than through 1 − e^(−rd), and the dose for 90 % infection is root-found on it.
  - The case fatality rate and the herd immunity threshold are exact fractions; the generations for a costly resistant strain to decline are obtained by iterating the frequency recursion generation by generation and interpolating in log odds.
- **Ecology.**
  - Shannon diversity comes from SciPy's entropy function and Simpson's index from exact fractions; residence times are integrated.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **70 prose statements.** Among them 6 μm⁻¹ against 0.3 for a 1 μm and a 20 μm cell, a wall that is 14.3 % of the volume, 1.56 mm of DNA in a 4.6 Mbp chromosome, 200 nm resolution at NA 1.25 and NA 1.39 for oil at 67°, 19.93 generations and a 30.1-minute generation time, 1.5 × 10⁹ CFU/mL from 150 colonies, nine minutes for six decimal reductions and 0.56 % surviving 45 seconds, 38 against 2 ATP per glucose and nitrate at 68 % of the aerobic yield, 399 g of cells per mole respired, a 2.31-hour generation time at a dilution rate of 0.3, maintenance at 3.4 % of the budget, 10 mutants in 10⁹ divisions and 90.5 % of small cultures with none, 1.20 × 10⁹ cells for a 95 % chance, 2.17 % packaging and 200 transformants, 420 capsid subunits and 17 μm of phage DNA compacted 283-fold, 7.2 × 10⁷ PFU/mL and an MOI of 4.61 for 99 % infection, 0.69 % infected at a dose of ten with an ID50 of 1000, 300 cases per 100 000 and a 66.7 % herd immunity threshold, an MIC of 4 μg/mL and 46.7 generations to clear a tenfold excess at a 5 % cost, 1.27 bacteria per human cell, a Shannon index of 1.33 with 3.79 effective species, and 4.02 × 10¹⁸ kg of atmospheric N₂ with a residence time of 29 million years.
- **Lab-game list items.** 62 list checks. 1 is decided by computation: the order of a two-fold dilution series by concentration. The other 61 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 15 sliders the script recomputes the target and finds the position that solves it. That position must score full marks on the game's own grid, and the starting position must not (45 checks).
- **Every experiment model** (56 checks).
  - **Serial dilution and plate counts.** An exact Python port of the seeded run reproduces every coefficient of variation and countable share. The model's predicted CV equals 100/√n, the share of plates in the countable range agrees with SciPy's Poisson distribution function, the mean estimate is unbiased within its standard error at every dilution, and each run's CV lies within 3 standard deviations of a NumPy ensemble of 400 experiments.
  - **One-step growth of a phage.** An exact port reproduces every burst size and latent period. Each measured burst is within 3 standard deviations of the value set (the largest deviation is 1.4 sd, at a burst of 400), agrees with a NumPy ensemble of 400 experiments, and every latent period is read within two sampling intervals of the 25-minute mean lysis time.
  - **Luria–Delbrück fluctuation test.** An exact port reproduces every variance-to-mean ratio and empty-culture share. The share of empty cultures matches exp(−μN) within 3 standard deviations at every rate, the rate estimated from that zero class recovers the rate set to within a half, the variance exceeds the mean by factors of 12 to 521, and a NumPy Poisson process with the same expected number of mutations gives a ratio of one, which is what makes the overdispersion the signal.
  - The three prediction notes (a tenfold greater dilution costs a factor of √10 in precision; the latent period does not move with the burst size; induced mutation would give a Poisson variance) are checked against the model.

Result: **308 of 308 checks agree** (75 numeric answers, 70 prose statements, 45 slider checks, 62 list checks and 56 experiment checks).

### Noted while writing
- **The mean of a fluctuation test is nearly useless.** With 200 cultures the mean mutant count swings far more than its apparent standard error allows, because the distribution has no finite variance in the limit. The checks therefore use the zero class and the variance-to-mean ratio, both of which are well behaved, and the practical reports the rate estimated from p₀ rather than from the mean.
- **Only the least dilute plate is countable.** At the true titre used, 10⁻⁵ puts every plate inside 30 to 300 colonies and every other dilution puts none of them there. That is the point of the experiment, but it does make the chart a step rather than a curve.
- **The latent period is read coarsely.** Sampling every five minutes against a lysis time of 25 ± 3 minutes means the read-off lands at 15 or 20 minutes rather than at 25; the check allows two sampling intervals and the practical says the resolution is the sampling interval.
- **Burst sizes are reported from a single seeded run.** Each is within 1.4 standard deviations of the value set, and the ensemble check is what shows the estimator is unbiased.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app's References box. The mapping is in `src/data/seed/notes/microRefs.ts`.

- **Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster, *Microbiology*,** OpenStax, https://openstax.org/books/microbiology/pages/preface. The preface states CC BY-NC-SA 4.0. Section titles were read from each chapter's outline page on openstax.org; those pages show only “Introduction” as a chapter heading, so chapters are not cited by title.

| Unit | Sections |
|---|---|
| 1 Microbial Cell Structure | 2.1, 2.3, 2.4, 3.3, 3.4 |
| 2 Microbial Growth | 9.1, 9.6, 13.1, 13.2, 13.4 |
| 3 Microbial Metabolism | 8.1, 8.2, 8.3, 8.4 |
| 4 Microbial Genetics | 11.5, 11.6, 12.1 |
| 5 Viruses | 6.1, 6.2, 6.3 |
| 6 Microbes and Disease | 14.2, 14.3, 14.5, 14.6, 15.1, 15.2, 15.3, 16.1, 16.2, 16.3 |
| 7 Microbial Ecology | 4.1, 4.6, 8.7 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No microbiologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. One topic, on energy yields and growth, cites the nearest sections with a note saying so: growth yield per mole of substrate, the chemostat and maintenance energy are not named in any section title.
- **The clinical material is mechanism, not medicine.** Pathogenicity, epidemiology and antimicrobial resistance are taught with the numbers attached. Nothing in them is advice about any individual's illness or treatment, no prescribing guidance is given, and each of those notes says so in its text.
- **Measured constants and data are taken as given:** a 1 μm coccus and a 20 μm eukaryotic cell, a 4.6 Mbp *E. coli* genome at 0.34 nm per base pair, a 25 nm wall, a refractive index of 1.515 for immersion oil, about 38 ATP per glucose in a prokaryote and 26 for nitrate respiration, Y_ATP of 10.5 g per mole, a spore D-value of 1.5 min at 121 °C and a z-value of 10 °C, a mutation rate near 10⁻⁸ per gene per division and 2 × 10⁻¹⁰ per base, a 50 kb phage genome in a 60 nm capsid, 3.8 × 10¹³ gut bacteria against 3.0 × 10¹³ human cells, 16 ATP per N₂ fixed, a fixed-nitrogen pool of 4.0 × 10⁹ Tg with a biological flux of 140 Tg per year, and an atmosphere of 5.15 × 10¹⁸ kg.
- **Quoted facts are not recomputed:** which structures a bacterium has and lacks, what each differential stain reveals, the order of the four phases of a batch culture, which treatments kill spores, the ranking of electron acceptors, the three routes of horizontal transfer, the difference between the lytic cycle and lysogeny, which virulence factors establish infection and which damage the host, what each epidemiological measure reports, and the order of the nitrogen cycle.
- **Models stated in the notes:** spherical and cylindrical cells, first-order killing with a single D-value and no shoulder or tail, a fixed ATP yield per glucose, a chemostat at steady state with a constant yield, Poisson mutation and Poisson plating, the one-hit model of infection with a single parameter, a homogeneously mixing population for R₀ and herd immunity, independent resistance to two drugs, and a constant per-generation fitness cost.
- **Checked by classification or stated data, 61 list checks:** 7 sorts of 6 items (what a bacterium has, what sterilises against spores, what raises or lowers chemostat biomass, what the fluctuation test supports, lytic against lysogenic, establishment against damage, and what survives into a pure culture), 3 matches of 15 pairs in all (stains to what they reveal, routes of transfer to what carries the DNA, and epidemiological measures to what they report), and 4 orders (the phases of a batch culture, electron acceptors by yield, the stages of a one-step experiment, and the steps of the nitrogen cycle).
- **The experiments use idealised models.** Plate counts assume one colony per cell and no merging, so the count is exactly Poisson; the one-step curve assumes every cell is infected once and never reinfected, with normal lysis times and Poisson bursts; the fluctuation test assumes synchronous deterministic growth with 2^(g−1) divisions in generation g, and mutants that neither revert nor grow at a different rate.
