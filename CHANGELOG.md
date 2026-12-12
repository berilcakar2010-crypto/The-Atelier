# Changelog

All notable changes to The Atelier. Dates are in Europe/Istanbul time.

## 2.0.0-m70 — 2026-12-12 (Cognitive Neuroscience at the full standard)

Adds the Cognitive Neuroscience course (`cogn`, content pack 77): 16 topics in eight units, at the full standard.

- **Notes.** `src/data/seed/notes/cognA.ts`, `cognB.ts`, `cognC.ts`, `cognD.ts` and `cognAll.ts`, with references in `cognRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units, two topics each: Methods: fMRI, EEG, MEG, Lesions; Perception; Attention; Memory; Language; Executive Function and Decision Making; Emotion and Social Cognition; Consciousness.
- **Measurement first.** The course is organised around what each instrument can support rather than around regions, so every claim carries its baseline: a decoding accuracy always with its chance level (0.595 % for 168 objects), a hit rate always with its false alarm rate, an effect size always with the sample it needs (129 per group at *d* = 0.35, 176 at 0.3). Where a familiar figure is a convention rather than a measurement — the canonical haemodynamic response, "seven plus or minus two", the reported effect sizes of subtle priming — the course says so and gives the better estimate.
- **Clinical material, with one disclaimer asserted.** Eleven of the sixteen topics carry clinical content taught as mechanism with numbers: pre-surgical language mapping, visual agnosia, neglect and extinction, patient H. M., recognition memory after selective hippocampal damage, developmental dyslexia, the dopaminergic inverted-U, anxiety and depression as measurable biases, implicit bias measures, disorders of consciousness, and REM sleep behaviour disorder against sleep paralysis. Each contains the exact phrase "not advice for any individual", and the course test asserts it appears in exactly those eleven and in no others.
- **Lab games.** 16 games in `src/bench/specs/cogn1.ts` and `cogn2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/cogn.tsx`: `fmri-design-jitter-efficiency` (exactly 140 events convolved with the canonical response over a ten-minute scan at four levels of interval jitter, with the intervals rescaled so the event count and the span never change, showing detection efficiency rise 1.716 → 2.312 → 3.663 → 6.876, a factor of **4.007** for a reordering of the same events), `recognition-criterion-shift` (an equal-variance observer whose criterion moves at a fixed true sensitivity of 1.5, showing the hit rate fall from 95.99 % to 59.87 % while *d′* does not move, a hit-rate-only estimate overstate memory by 71.8 % to 171.8 %, and accuracy rise and then fall) and `drift-boundary-speed-accuracy` (the closed-form first-passage statistics of an unbiased two-boundary diffusion at four boundary separations, showing 11.289 points of accuracy bought for a factor of 8.672 in time).
- **Sources.** O'Reilly, Munakata, Frank, Hazy and contributors, *Computational Cognitive Neuroscience* 5th edition (CC BY 4.0), cited by chapter number and named section because the book numbers its chapters but not its sections; Hove and Martinez, *Biological Psychology* on LibreTexts (CC BY-NC-SA 4.0), by numbered section; and OpenStax *Psychology 2e* (CC BY-NC-SA 4.0), by numbered section. All chapter and section titles were read verbatim on 2026-12-12. **A licence conflict is disclosed rather than smoothed over:** the first book's site says "Licensed under CC-BY-4.0" while its repository README carries both that and the phrase "All rights reserved" in the same passage; the course follows the explicit grant, quotes only titles, and records the conflict in `cognRefs.ts`, the course spec, the report and LIMITATIONS. Two of that book's chapter 6 section titles carry markdown emphasis asterisks, which are stripped; the course test asserts the stripped titles and the absence of any asterisk. Six of the sixteen topics carry a note saying no source names the subject in a chapter or section title.
- **Verification.** `docs/verification/cognitive_neuroscience_check.py` and `docs/verification/cognitive-neuroscience.md`: **445 of 445 checks passed**, 80 of 80 numeric answers recomputed, 180 prose statements, 76 list items. The whole of signal detection, the Bonferroni threshold and the power calculations are rebuilt on SciPy's own distributions rather than on the Acklam and Abramowitz–Stegun approximations the application uses, so they are verified against an independent implementation and not against the same arithmetic twice; power comes from the noncentral t rather than the normal approximation; the Zipf harmonic numbers are summed exactly against the application's asymptotic expansion; the sparse-code capacity comes from an exact integer binomial; the Catalan numbers from the convolution recurrence; the haemodynamic kernel from SciPy's gamma density, compared sample by sample; the diffusion error rate from the hitting probability of a drifted Wiener process and the mean decision time from a 200 001-point solution of (s²/2)*T*″ + *vT*′ = −1, both algebraically different from the closed forms the course uses; and the Wilson intervals from the closed form cross-checked against SciPy's binomial test. Four prose errors were found and corrected, all of them digits typed rather than computed: the Crawford–Howell statistic for the second patient (−3.346, not −3.347, with the matching numeric answer corrected from −3.3474 to −3.34594), the Bonferroni threshold at 200 000 voxels (5.16, not 5.07), the overall slowing in the attention example and the cueing effect it predicts (1.48-fold and 89 ms, not 1.25-fold and 75 ms) and an extrapolated search intercept (476 ms, not 470). None changed a conclusion.
- **Registered** in `src/data/seed/index.ts` (pack 77), `src/data/seed/notes/index.ts`, `src/catalog/data/life.ts`, `src/bench/registry.ts` (`cogn: ['Biology', 'lattice']`), `src/data/seed/links.ts`, `src/practicals/catalog3.ts` and the suite lists in `src/tests/benches.test.ts`, `engine.test.ts` and `enrich.test.ts`, with a new `src/tests/cognitiveNeuroscience.test.ts` and a `cognitive neuroscience practicals` block in `src/tests/practicals3.test.ts`.

## 2.0.0-m69 — 2026-12-12 (Biophysics at the full standard)

Adds the Biophysics course (`bphy`, content pack 76): 10 topics in five units, at the full standard.

- **Notes.** `src/data/seed/notes/bphyA.ts`, `bphyB.ts`, `bphyC.ts`, `bphyD.ts`, `bphyE.ts` and `bphyAll.ts`, with references in `bphyRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units, two topics each: Molecular Forces; Thermodynamics of Biomolecules; Membrane Biophysics; Molecular Motors; Single-Molecule Techniques.
- **One thermal energy everywhere.** The notes, lab games, experiments, course test and checker all use *k*ʙ*T* = 4.116404993500001 pN·nm, *RT* = 2.478957029602388 kJ/mol and *k*ʙ*T*/*e* = 25.69257912108585 mV at 298.15 K. The course test asserts the first bit for bit against the practicals' value, and the checker asserts all three against SciPy's constants, so no number in the course is quoted at two values.
- **Lab games.** 10 games in `src/bench/specs/bphy1.ts` and `bphy2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/bphy.tsx`: `gouy-chapman-linearisation` (the exact planar double layer against its Debye–Hückel linearisation at 601 points over six Debye lengths, showing the worst error climb from 0.32 % at 10 mV to 29.7 % at 100 mV and the linearisation overestimate at every single point), `motor-load-velocity` (a two-state stepper at four loads, showing 42 % of the stall force costs 6 % of the speed while the randomness parameter climbs from 1.02 to 14.8) and `wlc-fjc-persistence-bias` (noiseless worm-like-chain data fitted with the freely-jointed chain over four extension ranges, showing the recovered persistence length come out 20.5 % to 31.6 % too small and the bias saturate rather than improve, with fitting the worm-like chain to its own data recovering 50.000000 nm as the control).
- **Sources.** *Concepts in Biophysical Chemistry* by Andrei Tokmakoff (University of Chicago, CC BY-NC-SA 4.0), cited by numbered section, with the 23 chapters and their section titles read from the book's own compiled print edition because the long section URLs are refused by this environment's fetch proxy; and *Biophysics 241: Membrane Biology* (University of California, Davis, CC BY 4.0), cited by numbered section, whose chapter 5 numbers its sections with a leading zero (5.01–5.13) on the pages themselves — the course reproduces that and the test asserts it. Four of the ten topics carry a note saying the subject is not named in a section title.
- **Verification.** `docs/verification/biophysics_check.py` and `docs/verification/biophysics.md`: **285 of 285 checks passed**, 50 of 50 numeric answers recomputed. Screening is rebuilt through the Bjerrum length (κ² = 8π*l*_B*N*_A*I*), the Zimm–Bragg midpoint slope by numerical differentiation of the transfer-matrix eigenvalue rather than from the closed form, the two-state transition width by root-finding with `brentq`, the chain fit by SciPy's bounded minimiser against the browser's golden-section search, the Laplace pressure from the area strain rather than the stated tension, and the Marko–Siggia force against its own small-extension limit; water's molar mass is built from atomic masses and every physical constant comes from SciPy. Seven prose errors were found and corrected, the substantive one being the tension term of a budding vesicle (147 *k*ʙ*T* at 40 nm and 14 700 at 400 nm, not the 20 and 2000 the example stated — a factor of seven, which also removed the word "negligible"); the others were the diffusion-limited off-rate and residence time (74.3 s⁻¹ and 13.45 ms, not 74.7 and 13.4), the ratio between the two residence times (757, not 760), the randomness parameter near stall (14.8, not the 15.1 left over from a prototype that used a rounded 4.114 pN·nm), the supersaturation needed for 10 pN (706-fold, not 700) and the lamellipodial filament density (28.5 per micrometre, not 29). One convention is disclosed rather than smoothed over: the course quotes the Zimm–Bragg mean run length as σ^(−1/2) while the transfer-matrix count gives 1 + σ^(−1/2), a difference of exactly one residue depending on whether the nucleating residue is counted inside its run; the note, the checker, this entry and LIMITATIONS all say so.
- **Registered** in `src/data/seed/index.ts` (pack 76), `src/data/seed/notes/index.ts`, `src/catalog/data/life.ts`, `src/bench/registry.ts` (`bphy: ['Physics', 'atom']`), `src/data/seed/links.ts`, `src/practicals/catalog3.ts` and the suite lists in `src/tests/benches.test.ts`, `engine.test.ts` and `enrich.test.ts`, with a new `src/tests/biophysics.test.ts` and a `biophysics practicals` block in `src/tests/practicals3.test.ts`.

## 2.0.0-m68 — 2026-12-12 (Biochemistry at the full standard)

Adds the Biochemistry course (`bioc`, content pack 75): 16 topics in eight units, at the full standard.

- **Notes.** `src/data/seed/notes/biocA.ts`, `biocB.ts`, `biocC.ts`, `biocD.ts` and `biocAll.ts`, with references in `biocRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units, two topics each: Amino Acids and Proteins; Enzyme Kinetics and Mechanisms; Carbohydrates and Lipids; Nucleic Acids; Bioenergetics; Glycolysis and the Citric Acid Cycle; Oxidative Phosphorylation and Photosynthesis; Metabolic Regulation.
- **Lab games.** 16 games in `src/bench/specs/bioc1.ts` and `bioc2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/bioc.tsx`: `inhibition-mode-misdiagnosis` (2000 simulated kinetic experiments per substrate range, fitted by two linearisations, showing that the double-reciprocal fit errs by a median 57 % in V_max where the range tops out at half the apparent K_m and that a better-conditioned plot helps without rescuing it), `atp-yield-proton-stoichiometry` (the ATP yield per glucose recomputed at four assumed proton-per-ATP ratios, showing the familiar 38 and the modern 32 are both consequences of a stoichiometry) and `pathway-flux-control-scan` (a three-step pathway solved to steady state at four enzyme levels, showing the first step's flux control coefficient falling from 0.96 to 0.04 while the three always sum to one).
- **Source.** *Fundamentals of Biochemistry* by Henry Jakubowski and Patricia Flatt, on LibreTexts, cited by numbered section; this book renders its section lists, so citation is at section level. **Licence conflict, recorded rather than smoothed over:** the book's front page declares CC BY-NC-SA 4.0 while its unit pages declare CC BY-SA 4.0; the more restrictive declaration is followed. Two of the sixteen topics carry a note saying the subject is not named in a section title.
- **Verification.** `docs/verification/biochemistry_check.py` and `docs/verification/biochemistry.md`: **433 of 433 checks passed**, 80 of 80 numeric answers recomputed. Ionisation states come from the full multi-site partition function over every protonation microstate rather than a per-group Henderson–Hasselbalch sum; isoelectric points, melting midpoints, saturation points, Nernst ratios and cycle counts are root-found with SciPy; the apparent K_m under inhibition is recovered by fitting simulated data with `curve_fit`; elasticities come from central differences; molar masses are built from atomic masses; the zero-coverage probability comes from SciPy's Poisson distribution; and the summation theorem is checked against the course's own solved pathway rather than restated. Eight prose errors were found and corrected, three of them substantive: the lipid count of a 50 nm vesicle (about 22 000, not 23 000, with about 10 000 in the inner leaflet), how far a lipid travels in a second relative to its vesicle (forty diameters, not eighty) and the fraction of glucose's energy glycolysis captures (12.2 % counting its two NADH at 2.5 ATP each, not the 7 % the note stated, which had been computed at a different ATP cost from the 3.5 % beside it; the complement became 88 %).
- **Registered** in `src/data/seed/index.ts` (pack 75), `src/data/seed/notes/index.ts`, `src/catalog/data/life.ts`, `src/bench/registry.ts` (`bioc: ['Chemistry', 'flasks']`), `src/data/seed/links.ts`, `src/practicals/catalog3.ts` and the suite lists in `src/tests/benches.test.ts`, `engine.test.ts` and `enrich.test.ts`, with a new `src/tests/biochemistry.test.ts` and a `biochemistry practicals` block in `src/tests/practicals3.test.ts`.

## 2.0.0-m67 — 2026-12-12 (Inorganic Chemistry at the full standard)

Adds the Inorganic Chemistry course (`inor`, content pack 74): 14 topics in six units, at the full standard.

- **Notes.** `src/data/seed/notes/inorA.ts`, `inorB.ts`, `inorC.ts`, `inorD.ts` and `inorAll.ts`, with references in `inorRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units: Symmetry and Group Theory; Molecular Orbital Theory; Coordination Chemistry (four topics); Main-Group Chemistry; Organometallics; Solid-State Chemistry.
- **Lab games.** 14 games in `src/bench/specs/inor1.ts` and `inor2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/inor.tsx`: `orbital-mixing-energy-match` (the 2 × 2 secular problem solved exactly at four energy mismatches, showing the stabilisation and the sharing of the electron pair collapse together), `magnetic-moment-tip-bias` (2000 simulated variable-temperature magnetic runs per condition, analysed once at a single temperature and once from a Curie plot, showing which analysis a temperature-independent term biases) and `madelung-shell-convergence` (direct and Evjen lattice sums over cubes of up to 1330 points against the accepted Madelung constant).
- **Source.** *Inorganic Chemistry (LibreTexts)* by Kathryn Haas, cited by numbered section; this book renders its section lists, several to three levels, so citation is at section level. The book page declares CC BY 4.0 while its chapter pages declare no licence; the book-level declaration is followed and the conflict is recorded. Two of the fourteen topics carry a note saying the subject is not named in a section title.
- **Verification.** `docs/verification/inorganic_chemistry_check.py` and `docs/verification/inorganic-chemistry.md`: **356 of 356 checks passed**, 70 of 70 numeric answers recomputed. Point groups are built as matrix groups and closed under multiplication rather than counted off a list, representations are reduced numerically from the character table, bond orders come from filling an explicit orbital ladder, mixing energies and Hückel levels from NumPy's eigensolver, isomer counts from enumerating orbits of the labelled octahedron, and the radius-ratio limits are root-found from the geometry. Five content errors were found and corrected: the Ma₂b₂c₂ isomer count and its breakdown (six stereoisomers and five diastereomers, one all-*trans*, three with one *trans* pair, and a chiral all-*cis* pair), the d⁶ spin-state LFSE difference (2.0Δ_o, not 2.4), water's Cartesian and SALC characters (which belonged to the opposite mirror-plane convention from the decomposition stated beside them), silicon's intrinsic carrier count (the exponential multiplies the effective density of states, not the atom density — a factor of two thousand) and the Born-exponent range over *n* = 8 to 10 (under 3 %, not 2 %).

## 2.0.0-m66 — 2026-12-11 (Analytical Chemistry at the full standard)

Adds the Analytical Chemistry course (`anch`, content pack 73): 13 topics in six units, at the full standard.

- **Notes.** `src/data/seed/notes/anchA.ts`, `anchB.ts`, `anchC.ts` and `anchAll.ts`, with references in `anchRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units: Measurement, Error and Statistics (three topics); Equilibrium and Titrimetry; Spectroscopic Methods; Separations; Mass Spectrometry; Electroanalytical Methods.
- **Lab games.** 13 games in `src/bench/specs/anch1.ts` and `anch2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/anch.tsx`: `matrix-calibration-choice` (400 determinations per matrix by external calibration and by standard addition, showing the addition's bias to be the uncorrected blank and independent of the matrix), `detection-limit-error-rates` (200 000 blanks and 200 000 samples per k, counting false positives and the false negatives at and above the limit) and `resolution-integration-error` (two unequal Gaussian peaks integrated by perpendicular drop on a 200 001-point grid at four resolutions).
- **Source.** *Analytical Chemistry 2.1 (Harvey)* and *Instrumental Analysis (LibreTexts)*, both by David Harvey and both CC BY-NC-SA 4.0, cited by numbered section; both books render their section lists, so citation is at section level. Mass spectrometry comes from *Instrumental Analysis* because *Analytical Chemistry 2.1* has no such chapter. Three topics carry a note saying the subject is not named in a section title. *Physical Methods in Chemistry and Nano Science (Barron)* was checked and not used.
- **Verification.** `docs/verification/analytical_chemistry_check.py` → 359 of 359 checks passed; report in `docs/verification/analytical-chemistry.md`. It corrected five stated numbers before shipping: a triplicate confidence half-width given as 1.24 s instead of 2.48 s, a buffer capacity two pH units out called a hundredth of the total concentration instead of a fortieth, a transmitted dip of 1.5 % instead of 3.4 %, a guided check that asked for a finite 1 % change and answered the logarithmic derivative, and dinitrogen's exact mass rounded hard enough to move a resolving power.

## 2.0.0-m65 — 2026-12-11 (Physical Chemistry at the full standard)

Adds the Physical Chemistry course (`pchem`, content pack 72): 12 topics in six units, at the full standard.

- **Notes.** `src/data/seed/notes/pchemA.ts`, `pchemB.ts` and `pchemAll.ts`, with references in `pchemRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units: Chemical Thermodynamics; Chemical Equilibrium; Chemical Kinetics; Quantum Chemistry; Spectroscopy; Statistical Thermodynamics.
- **Lab games.** 12 games in `src/bench/specs/pchem1.ts` and `pchem2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/pchem.tsx`: `vant-hoff-range-fit` (400 noisy fits per temperature range against an exactly integrated ln K curve, separating a ΔCp bias from the random error), `diatomic-heat-capacity` (a rotational and vibrational level sum differentiated for C_V at four temperatures) and `franck-condon-progression` (vibrational overlaps of two displaced harmonic wells on a 20 001-point grid).
- **Source.** *Physical Chemistry (LibreTexts)* (CC BY-NC-SA 4.0), cited by numbered section; this book does render its section lists, so citation is at section level. Three topics carry a note saying the subject is not named in a section title. *Physical Chemistry (Fleming)* was read and rejected: it does not cover quantum chemistry, spectroscopy or statistical thermodynamics.
- **Verification.** `docs/verification/physical_chemistry_check.py` → 304 of 304 checks passed; report in `docs/verification/physical-chemistry.md`. It corrected a wrong free-electron-model claim about conjugated dyes, tightened seven slider targets from rounded prose figures to computed ones, and one practical design was abandoned before shipping for failing its own premise.

## 2.0.0-m64 — 2026-12-11 (Organic Chemistry at the full standard)

Adds the Organic Chemistry course (`orgc`, content pack 71): 16 topics in eight units, at the full standard. It is the catalog's first chemistry course, so the Laboratory now lists Chemistry as a discipline.

- **Notes.** `src/data/seed/notes/orgcA.ts`, `orgcB.ts`, `orgcC.ts` and `orgcAll.ts`, with references in `orgcRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units: Structure and Bonding; Stereochemistry; Substitution and Elimination; Alkenes and Alkynes; Aromatic Compounds; Carbonyl Chemistry; Spectroscopy for Structure Determination; Synthesis.
- **Lab games.** 16 games in `src/bench/specs/orgc1.ts` and `orgc2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/orgc.tsx`: `pka-buffer-fit` (400 titrations per noise level, pH from the full charge balance, pKa fitted across the buffer region), `substitution-order-kinetics` (parallel SN1 and SN2 pathways, apparent order from initial rates) and `ab-system-first-order` (the four-line AB spectrum at four spectrometer frequencies, first-order reading against the AB formula).
- **Source.** OpenStax *Organic Chemistry: A Tenth Edition* by John E. McMurry (CC BY-NC-SA 4.0), cited by numbered chapter. The book's pages do not render a section list to a fetch, so citation is at chapter level; five topics carry a note saying the subject is not named in a chapter title.
- **Verification.** `docs/verification/organic_chemistry_check.py` → 326 of 326 checks passed; report in `docs/verification/organic-chemistry.md`. It corrected two reduced masses stated in the prose, and two practical designs were abandoned before shipping for failing their own premise.

## 2.0.0-m63 — 2026-12-11 (Ecology at the full standard)

Adds the Ecology course (`eco`, content pack 70): 14 topics in seven units, at the full standard.

- **Notes.** `src/data/seed/notes/ecoA.ts`, `ecoB.ts`, `ecoC.ts` and `ecoAll.ts`, with references in `ecoRefs.ts`. Every topic has a note, two numeric guided checks and six questions (three numeric, then concept, transfer and interpretation). Units: Organisms and Environment; Population Ecology; Species Interactions; Community Ecology; Ecosystems and Energy Flow; Biogeochemical Cycles; Conservation and Global Change.
- **Lab games.** 14 games in `src/bench/specs/eco1.ts` and `eco2.ts`, one per topic, each a slider round plus a sort, match or order round.
- **Experiments.** Three in `src/practicals/experiments/eco.tsx`: `mark-recapture-precision` (2000 studies of a population of 500 at four numbers marked), `predator-prey-cycle-period` (RK4 on Lotka–Volterra, period measured from equilibrium crossings) and `species-area-aggregation` (nested quadrats on a clumped landscape, exponent fitted by least squares).
- **Source.** OpenStax *Biology 2e* (CC BY-NC-SA 4.0), chapters 44–47, cited by numbered section. Nine topics carry a note saying the subject is not named in a section title.
- **Verification.** `docs/verification/ecology_check.py` (328/328), with `dump_eco_notes.ts` and the report in `docs/verification/ecology.md`.
- **Fixed.** The mark–recapture practical now reports the median absolute percentage error rather than the coefficient of variation, which is not monotone across its conditions because the Chapman estimator is biased low at one expected recapture. One lab-game slider target was corrected from 22.1783 to 22.168744.

## 2.0.0-m62 — 2026-12-11 (Evolutionary Biology at the full standard)

### Added
- **Evolutionary Biology** is now a built-in course, with 7 units and 14 topics; the catalog gives units only, so each unit has two:
  - variation, heritability and the breeder's equation, and fitness, selection coefficients and the rate of change;
  - Hardy–Weinberg as a null model, and drift, effective population size and gene flow;
  - demonstrating adaptation and the comparative method, and trade-offs, constraint and sexual selection;
  - reproductive isolation and modes of speciation, and hybrid zones, reinforcement and rates;
  - characters, parsimony and counting trees, and molecular clocks and corrected distances;
  - fossils, dating and an incomplete record, and mass extinctions and diversification rates;
  - the hominin record and brain size, and genomes, admixture and recent selection.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - The human-genomics topic says in its own text that its statements are about populations over thousands of years, not about any untested individual, and that nothing there is advice for any individual.
  - The source is OpenStax *Biology 2e* (the preface states CC BY-NC-SA 4.0), cited by numbered section. It is a general introductory text, so ten of the fourteen topics say in their references that their subject is not named in a section title; the report explains what that citation does and does not claim.
- **14 lab games**: predict the response, tune the advantage, count the carriers, drift the heterozygosity away, spread a trait by chance alone, measure the mating gradient, stack the barriers, read selection off a transect, score the conflict, correct for the hidden hits, date the sample, rebuild a clade, scale the brain and time a sweep.
- **Three hands-on experiments**:
  - six hundred Wright–Fisher replicates at effective sizes of 10 to 100, against the (1 − 1/2Ne)^t decay of heterozygosity;
  - two thousand new beneficial alleles started from a single copy at advantages of 0 to 0.1, against Kimura's diffusion result;
  - a 121-deme transect iterated to equilibrium at selection coefficients of 0.002 to 0.05, measuring how cline width falls as roughly the inverse square root of selection.
- **Verified independently.** The checker recomputes all 70 numeric answers, 71 prose statements, the 59 lab-game list items (by classification or stated data), every slider and every experiment model; 285 of 285 checks agree (`docs/verification/evolutionary_biology_check.py`; report `docs/verification/evolutionary-biology.md`). It corrected two overclaims in the practicals: the cline's ratio to σ/√s drifts from 1.78 to 2.01 with a fitted exponent of −0.46 rather than being constant at −0.50, and the drift study needed 600 rather than 200 replicates for its smallest population to say anything at all.

## 2.0.0-m61 — 2026-12-05 (Human Physiology at the full standard)

### Added
- **Human Physiology** is now a built-in course, with 8 units and 16 topics; the catalog gives units only, so each unit has two:
  - set points, feedback and loop gain, and body fluid compartments and osmolarity;
  - the resting potential and the action potential, and synapses, summation and reflex timing;
  - sarcomeres and the length–tension curve, and motor units, recruitment and fatigue;
  - hormones, receptors and dose–response, and endocrine axes, feedback and clinical panels;
  - the cardiac cycle, stroke volume and cardiac output, and pressure, flow and resistance in the circulation;
  - ventilation, dead space and alveolar gas, and oxygen and carbon dioxide transport;
  - filtration, clearance and glomerular filtration rate, and concentrating the urine and acid–base balance;
  - motility, secretion and digestion, and absorption, metabolic rate and energy balance.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Clinical material — diabetes, thyroid disease, hypertension, kidney failure and acid–base disturbance — is taught as mechanism with numbers, and every clinical note says in its own text that it is not advice for any individual.
  - The source is OpenStax *Anatomy and Physiology 2e* (the preface states CC BY-NC-SA 4.0), cited by numbered chapter. The numbered section titles do not render on the pages this build could read, so no section-level citation is claimed; six of the sixteen topics say in their references that their subject is not named in a chapter title.
- **16 lab games**: set the gain, dilute the body, find the equilibrium, time the reflex, slide the sarcomere, recruit the pool, occupy the receptor, read the axis, eject the volume, narrow the vessel, subtract the dead space, saturate the haemoglobin, clear the plasma, balance the books, acidify the stomach and measure the metabolism.
- **Three hands-on experiments**:
  - a Hodgkin–Huxley membrane stimulated for 0.2 to 5 ms, with the threshold current found by bisection, tracing a strength–duration curve;
  - a clearance study repeated four hundred times with noisy samples at 1 to 8 collections, against the 1/√n law;
  - the oxygen cascade solved as a fixed point at shunt fractions of 0 to 30 %, since the shunted blood is the venous blood.
- **Verified independently.** The checker recomputes all 80 numeric answers, 93 prose statements, the 70 lab-game list items (by classification or stated data), every slider and every experiment model; 378 of 378 checks agree (`docs/verification/human_physiology_check.py`; report `docs/verification/human-physiology.md`). It found and fixed one error: the note on oxygen transport had a venous point giving up 5 mL/dL where the course's own Hill relation gives 4.57.

## 2.0.0-m60 — 2026-12-05 (Synthetic Biology at the full standard)

### Added
- **Synthetic Biology** is now a built-in course, with 4 units and 9 topics; the catalog gives units only, so each has two and the unit on circuits three:
  - parts, devices and assembly standards, and promoters, ribosome binding sites and expression strength;
  - repression, Hill functions and the toggle switch, oscillators, delay and period, and noise, bursting and logic gates;
  - pathway flux and stoichiometric balance, and yield, titre and productivity;
  - containment, kill switches and escape rates, and governance, dual use and responsible design.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Sources are LibreTexts *Computational Biology: Genomes, Networks, and Evolution* (Kellis et al.; the book page states CC BY-NC-SA 4.0, its chapter pages none) and OpenStax *Microbiology* and *Biology 2e* (CC BY-NC-SA 4.0), cited by numbered chapter or section. Seven of the nine topics say in their references that their subject is not named in a title; the report explains why no better open source exists.
- **9 lab games**: stock the registry, set the expression, sharpen the repression, time the ring, measure the burst, balance the carbon, cost the batch, contain the strain and screen the orders.
- **Three hands-on experiments**:
  - the symmetric toggle integrated from a 21 × 21 grid of starting points at α from 1.5 to 30, finding where one attractor becomes two;
  - four thousand cells receiving geometrically distributed bursts of mean size 5 to 100, read against the Fano law;
  - a chain of 3 to 12 reversible enzymes, each raised 1 % in turn, measuring flux control coefficients against the summation theorem.
- **Verified independently.** The checker recomputes all 45 numeric answers, 63 prose statements, the 40 lab-game list items (by classification or stated data), every slider and every experiment model; 253 of 253 checks agree (`docs/verification/synthetic_biology_check.py`; report `docs/verification/synthetic-biology.md`).

## 2.0.0-m59 — 2026-12-05 (Structural Biology at the full standard)

### Added
- **Structural Biology** is now a built-in course, with 5 units and 10 topics; the catalog gives units only, so each has two:
  - the backbone and Ramachandran space, and secondary structure, folds and stability;
  - crystals, lattices and Bragg diffraction, and phases, maps and refinement;
  - chemical shift, coupling and relaxation, and NOEs, restraints and structure calculation;
  - electron imaging, contrast and the CTF, and single-particle averaging and resolution;
  - homology modelling and coevolution, and deep learning prediction and model confidence.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of LibreTexts *Fundamentals of Biochemistry* (Jakubowski and Flatt) or *Physical Methods in Chemistry and Nano Science* (Barron); the four topics with no matching section title say so. The first book states conflicting licences on different pages, so the most restrictive, CC BY-NC-SA 4.0, is recorded and followed.
- **10 lab games**: count the conformations, pay for the fold, satisfy Bragg, spread the atom, tune the field, read the NOE, set the defocus, average the noise, model from a template and weigh the confidence.
- **Three hands-on experiments**:
  - a one-dimensional Fourier experiment that swaps the amplitudes of one structure onto the phases of another, at phase errors of 15° to 60°, each averaged over forty noise realisations;
  - averaging 100 to 3200 noisy projections of a 16 × 16 particle against the square-root law;
  - displacing 400 atoms by the error the empirical RMSD rule predicts at 20 to 80 % sequence identity, read against the chi-squared law for the share inside a 2 Å cutoff.
- **Verified independently.** The checker recomputes all 50 numeric answers, 59 prose statements, the 41 lab-game list items (by classification or stated data), every slider and every experiment model; 249 of 249 checks agree (`docs/verification/structural_biology_check.py`; report `docs/verification/structural-biology.md`).

## 2.0.0-m58 — 2026-12-05 (Immunology at the full standard)

### Added
- **Immunology** is now a built-in course, with 6 units and 13 topics; the catalog gives units only, so each has two topics and the unit on disorders a third:
  - barriers and chemical defenses, and phagocytes, recognition and inflammation;
  - antigens, epitopes and antibody structure, and affinity, avidity and binding assays;
  - B cell development and the repertoire, and affinity maturation and class switching;
  - MHC and antigen presentation, and T cell activation and effector function;
  - memory and the secondary response, and vaccines, efficacy and coverage;
  - hypersensitivities, autoimmunity and immunodeficiency, and transplantation and tumour immunology.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Microbiology* (CC BY-NC-SA 4.0, as its preface states), chapters 17 to 20; the four topics with no matching section title say so.
  - The clinical material is taught as mechanism with the numbers attached, and each of the three disorder notes says in its own text that it is not advice for any individual.
- **13 lab games**: clear the airway, raise the temperature, convert the titre, fill the sites, build the repertoire, mutate the V region, load the groove, expand the clone, watch the titre fall, reach the threshold, cross-link the receptors, delete in the thymus and find a donor.
- **Three hands-on experiments**:
  - an ELISA titration of ten threefold dilutions in triplicate against eight blanks, fitted by least squares over a grid, at dissociation constants of 0.1 to 100 nM;
  - sampling a model repertoire of 200 000 rearrangements at depths of 20 000 to 200 000 cells, read against the occupancy law;
  - 100 replicate two-arm vaccine trials of 5000 people per arm, at true efficacies of 0 to 90 %.
- **Verified independently.** The checker recomputes all 65 numeric answers, 73 prose statements, the 53 lab-game list items (by classification or stated data), every slider and every experiment model; 302 of 302 checks agree (`docs/verification/immunology_check.py`; report `docs/verification/immunology.md`).

## 2.0.0-m57 — 2026-12-05 (Microbiology at the full standard)

### Added
- **Microbiology** is now a built-in course, with 7 units and 15 topics; the catalog gives units only, so each has two topics and the unit on disease a third:
  - the prokaryotic cell, and microscopy and staining;
  - the growth curve and generation time, and controlling microbial growth;
  - respiration and fermentation, and energy yields and growth;
  - mutation and selection, and horizontal gene transfer;
  - viruses and the viral life cycle, and counting viruses;
  - pathogenicity and virulence, epidemiology and outbreaks, and antimicrobial drugs and resistance;
  - habitats, microbiomes and diversity, and biogeochemical cycles.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Microbiology* (CC BY-NC-SA 4.0, as its preface states); the one topic with no matching section title says so.
- **15 lab games**. Among them: shrink the cell, sharpen the lens, time the doubling, hold the disinfectant, weigh the yields, run the chemostat, find the mutant, spread the plasmid, pack the capsid, choose the multiplicity, raise the dose, reach herd immunity, pay the fitness cost, even the community and time the nitrogen.
- **Three hands-on experiments**:
  - 200 replicate plates from a serial dilution, with every colony count drawn from the Poisson law, at dilutions of 10⁻⁵ to 10⁻⁸;
  - a one-step growth experiment on 500 infected cells, each lysing at its own time and releasing its own burst, at burst sizes of 50 to 400;
  - a Luria–Delbrück fluctuation test over 200 parallel cultures grown from one cell for 30 generations, at mutation rates of 0.25 to 2 × 10⁻⁹.
- **Verified independently.** The checker recomputes all 75 numeric answers, 70 prose statements, the lab-game list items (61 by classification or stated data, the rest by computation), every slider and every experiment model; 308 of 308 checks agree (`docs/verification/microbiology_check.py`; report `docs/verification/microbiology.md`).

## 2.0.0-m56 — 2026-12-05 (clinical content added to the earlier Life-faculty courses)

### Added
- **Cell Biology** gains a fourth topic in unit 6, **Cancer and the Cell Cycle** (Biology 2e section 10.4): proto-oncogenes against tumour suppressors, the doublings between one cell and a detectable tumour, the cell loss factor, and the multi-step exponent read off an incidence curve. With its note, two guided steps, six questions and the lab game *Count the Doublings*. Checker now **345/345**.
- **Molecular Biology** gains a third topic in unit 7, **Cancer and Gene Regulation** (section 16.7): promoter hypermethylation and how fast silencing decays with maintenance fidelity, amplification and message stability multiplying into a 90-fold rise, fusion genes, and the arithmetic of losing both alleles across a tissue. With the lab game *Keep the Mark*. Checker now **324/324**.
- **Genetics & Genomics** gains two topics, **Inherited Disorders and Pedigrees** in unit 2 (section 13.2) and **Clinical Genomics and Genetic Testing** in unit 6 (section 17.4): carrier frequencies and the square law behind rare recessive conditions, conditional probabilities in a pedigree, penetrance, positive predictive value at low prevalence, and the chance of an uninterpretable variant on a large panel. With the lab games *Square the Carriers* and *Weigh the Positives*. Checker now **317/317**.

### Changed
- **Clinical and disease content is in scope across the Life faculty.** The three courses above said disease and medicine were out of scope; that wording is gone from their scope text, their verification reports and LIMITATIONS. In every case the material is taught as mechanism with the numbers attached, and each note says in its text that it is not advice for any individual, which is a matter for a clinician.

## 2.0.0-m55 — 2026-12-05 (Developmental Biology at the full standard, clinical topics included)

### Added
- **Developmental Biology** is now a built-in course, with 6 units and 14 topics; the catalog gives units only, so each has two topics and units 1 and 4 a third, where the clinical side of the subject belongs:
  - fertilisation and egg activation, cleavage and gastrulation, and assisted reproduction and fertility;
  - maternal determinants and cortical rotation, and the organizer and induction;
  - morphogen gradients, and positional information and the French flag;
  - somites and the segmentation clock, limb development, and human pregnancy and birth defects;
  - potency and the stem cell niche, and regeneration and reprogramming;
  - Hox genes and the genetic toolkit, and heterochrony, allometry and novelty.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered chapters of Ajna Rivera's *Evolutionary Developmental Biology* (CC BY-NC-SA 4.0, as its LibreTexts page states) or numbered sections of OpenStax *Biology 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching chapter or section title say so.
- **14 lab games**. Among them: sweep the egg, halve the cells, three cycles, turn the cortex, free the BMP, set the length scale, plant the flag, run the clock, read the Shh, time the window, hold the pool, reprogram a dish, combine the Hox genes and scale a body part.
- **Three hands-on experiments**:
  - a finite-difference morphogen gradient sampled with multiplicative noise, fitting the length scale at diffusion constants of 1 to 20 μm²/s;
  - a clock and wavefront laying down 20 somites at clock periods of 30 to 150 minutes, measuring the mean somite length and its scatter;
  - clone drift in a stem-cell niche of 4 to 32 cells over two generations, 200 replicates, measuring clone loss.
- **Clinical content is in scope.** Assisted reproduction and the critical periods of human pregnancy are taught as developmental biology with the numbers attached; the notes say in the text that the point is the mechanism, not advice for any individual.
- **Verified independently.** The checker recomputes all 70 numeric answers, 73 prose statements, the lab-game list items (43 by classification or stated data, the rest by computation), every slider and every experiment model; 292 of 292 checks agree (`docs/verification/developmental_biology_check.py`; report `docs/verification/developmental-biology.md`).

## 2.0.0-m54 — 2026-12-05 (Genetics & Genomics at the full standard)

### Added
- **Genetics & Genomics** is now a built-in course, with 7 units and 14 topics; the catalog gives units only, so each has two topics:
  - segregation and probability, and independent assortment with chi-square tests;
  - sex linkage, and three-point mapping with interference;
  - polygenic traits, and heritability and the response to selection;
  - Hardy–Weinberg equilibrium, and drift, selection and divergence;
  - genome size and content, and gene families and transposons;
  - assembly and alignment, and expression profiling with multiple testing;
  - CRISPR–Cas9 targeting, and editing outcomes and gene drives.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Biology 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching section title say so.
- **14 lab games**. Among them: count the children, reach the critical value, mind the hemizygotes, measure the interference, build a bell curve, predict the response, fill the equilibrium, drift a population down, pack the genome, read the clock, close the gaps, correct for many tests, aim a guide RNA and spread a drive.
- **Three hands-on experiments**:
  - 500 replicate test crosses of 200 offspring at recombination fractions of 0.5 to 0.3, scored for the power of a chi-square test;
  - truncation selection on 2000 individuals for heritabilities of 0.2 to 0.8, recovering h² from R/S;
  - 20 replicate Wright–Fisher populations carrying a homing drive at conversion efficiencies of 0 to 0.95.
- **Verified independently.** The checker recomputes all 70 numeric answers, 62 prose statements, the lab-game list items (49 by classification or stated data, the rest by computation), every slider and every experiment model; 282 of 282 checks agree (`docs/verification/genetics_genomics_check.py`; report `docs/verification/genetics-genomics.md`).

## 2.0.0-m53 — 2026-12-05 (Molecular Biology at the full standard)

### Added
- **Molecular Biology** is now a built-in course, with 8 units and 16 topics; the catalog gives units only, so each has two topics:
  - DNA structure, and the replication machinery;
  - mismatch and excision repair, and homologous recombination;
  - prokaryotic and eukaryotic transcription;
  - capping and polyadenylation, and splicing;
  - the genetic code and tRNA, and the ribosome and elongation;
  - the lac operon, and attenuation and feedback;
  - chromatin and epigenetics, and post-transcriptional regulation;
  - PCR and quantitative PCR, and gels, restriction maps and sequencing.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Biology 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching section title say so.
- **16 lab games**. Among them: melt the helix, race the forks, tune the proofreader, map the crossovers, switch a promoter, shorten the tail, mix the exons, hunt a reading frame, repress the operon, speed the response, keep the marks, calibrate the qPCR and cover the genome.
- **Three hands-on experiments**:
  - stochastic PCR of a tenfold dilution series in triplicate, read as a qPCR standard curve for efficiencies of 80 to 100 %;
  - an exact Gillespie simulation of a bursting promoter in 300 cells, for k_on of 0.05 to 1 per minute, against the telegraph model;
  - random 150 bp reads on a 100 kb genome at 1× to 8× coverage, against Lander–Waterman.
- **Verified independently.** The checker recomputes all 80 numeric answers, 66 prose statements, the lab-game list items (54 by classification or stated data, the rest by computation), every slider and every experiment model; 306 of 306 checks agree (`docs/verification/molecular_biology_check.py`; report `docs/verification/molecular-biology.md`).

## 2.0.0-m52 — 2026-12-05 (Cell Biology at the full standard)

### Added
- **Cell Biology** is now a built-in course, with 6 units and 19 topics, following the catalog’s units:
  - prokaryotic and eukaryotic cells, microscopy and cell fractionation, and organelles;
  - lipid bilayers, membrane proteins and membrane fluidity;
  - channels and transporters, active transport and pumps, vesicular traffic, and endocytosis and exocytosis;
  - actin filaments, microtubules and motor proteins;
  - receptors, second messengers and signal integration;
  - cell-cycle control, mitosis and cytokinesis, and apoptosis.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Biology 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching section title say so.
- **19 lab games**. Among them: spin the rotor, fill a liposome, wander the membrane, pump the calcium, bud a vesicle, feed a filament, tame the catastrophes, fuel a motor, sharpen a switch, time the mitosis and halve a cell.
- **Three hands-on experiments**:
  - a seeded random walk of 400 membrane particles over 200 steps, fitting D from the mean-square displacement for D of 0.1 to 2 μm²/s;
  - Poisson stepping of 200 kinesin motors at 10 to 1000 μM ATP, giving speed and the randomness parameter;
  - a non-linear fit of noisy receptor binding at nine ligand concentrations, for K_d of 0.5 to 5 nM.
- **Verified independently.** The checker recomputes all 95 numeric answers, 54 prose statements, the lab-game list items (68 by classification or stated data, the rest by computation), every slider and every experiment model; 325 of 325 checks agree (`docs/verification/cell_biology_check.py`; report `docs/verification/cell-biology.md`).

## 2.0.0-m51 — 2026-12-05 (General Biology at the full standard)

### Added
- **General Biology** is now a built-in course, the first of the Life & Chemical Sciences faculty, with 8 units and 16 topics, following the catalog’s units:
  - scientific inquiry and experimental design, and levels of organisation and scale;
  - atoms, water and carbon, and biological macromolecules;
  - cell size and structure, and membranes and transport;
  - energy, ATP and enzymes, and cellular respiration and photosynthesis;
  - Mendelian inheritance, and DNA replication and gene expression;
  - population genetics, and speciation and phylogeny;
  - plant form and water transport, and animal form and homeostasis;
  - population ecology, and ecosystems and energy flow.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites numbered sections of OpenStax *Biology 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching section title say so.
- **16 lab games**. Among them: size an experiment, grow a cell, date a bone, build a protein, focus a lens, balance a cell, saturate an enzyme, race the forks, hide an allele, correct a distance, widen a vessel, scale a mammal and double a population.
- **Three hands-on experiments**:
  - a seeded Wright–Fisher simulation of genetic drift in 200 populations of 10 to 100 individuals over 40 generations;
  - a Hanes–Woolf fit of noisy enzyme rates at seven substrate concentrations, for K_m of 0.5 to 4 mM;
  - a Runge–Kutta integration of logistic growth to half the carrying capacity, for r of 0.2 to 2 per year.
- **Verified independently.** The checker recomputes all 80 numeric answers, 53 prose statements, the lab-game list items (55 by classification or stated data, the rest by computation), every slider and every experiment model; 294 of 294 checks agree (`docs/verification/general_biology_check.py`; report `docs/verification/general-biology.md`).

## 2.0.0-m50 — 2026-12-05 (Gravitational Physics at the full standard)

### Added
- **Gravitational Physics** is now a built-in course, with 4 units and 12 topics, following the catalog’s units:
  - compact-binary inspirals, strain and radiated energy, and continuous-wave sources;
  - laser interferometers, noise and sensitivity, and matched filtering and parameter estimation;
  - horizon area and the area theorem, Bekenstein–Hawking entropy, and Hawking radiation and evaporation;
  - solar-system tests, binary pulsars, and strong-field tests.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites chapters of Benjamin Crowell’s *General Relativity* (LibreTexts, CC BY-SA 4.0) or Sean Carroll’s *Lecture Notes on General Relativity* (arXiv, linked only), or sections of OpenStax *Astronomy 2e*; topics with no matching title say so.
- **12 lab games**. Among them: tune a chirp, raise a mountain, stretch an arm, point the sky, spin off mass, match the sky, bend starlight, shrink an orbit and ring the bell.
- **Three hands-on experiments**:
  - a matched filter that recovers a sinusoid far weaker than the noise in 4000 seeded samples, for amplitudes 0.05 to 0.4;
  - a least-squares fit of a binary pulsar’s growing periastron shift over 5 to 40 years of seeded timings;
  - a Runge–Kutta integration of Hawking evaporation for black holes of 10¹⁰ to 10¹² kg, against M₀³/(3K).
- **Verified independently.** The checker recomputes all 60 numeric answers, 62 prose statements, the lab-game list items (26 by classification or stated data, the rest by computation), every slider and every experiment model; 246 of 246 checks agree (`docs/verification/gravitational_physics_check.py`; report `docs/verification/gravitational-physics.md`).

## 2.0.0-m49 — 2026-12-05 (Astrophysics at the full standard)

### Added
- **Astrophysics** is now a built-in course, with 6 units and 12 topics, following the catalog’s units:
  - radiative transfer, and line formation and broadening;
  - hydrostatic equilibrium, and energy generation and transport;
  - white dwarfs and degeneracy, and neutron stars and pulsars;
  - the phases of the interstellar medium, and the Jeans instability and star formation;
  - rotation curves and galaxy mass, and stellar encounters and relaxation;
  - accretion and the Eddington limit, and synchrotron radiation and jets.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter and section of OpenStax *Astronomy 2e* (CC BY-NC-SA 4.0, as its preface states) and, for Unit 1, chapters of Jeremy Tatum’s *Stellar Atmospheres* (LibreTexts, CC BY-NC 4.0); topics with no matching title say so.
- **12 lab games**. Among them: thin a beam, heat a line, squeeze the Sun, brake a pulsar, grow an HII region, collapse a cloud, weigh the Galaxy, feed a black hole and chase a blob.
- **Three hands-on experiments**:
  - a Runge–Kutta integration of the Lane–Emden equation for polytropes of index 1 to 4, giving their surfaces and central concentrations;
  - a seeded Monte Carlo of 5000 photons scattering through slabs of optical depth 0.5 to 5;
  - a least-squares fit of the apparent speed of a jet blob with Lorentz factor 10, seen at 2° to 30°.
- **Verified independently.** The checker recomputes all 60 numeric answers, 62 prose statements, the lab-game list items (17 by classification or stated data, the rest by computation), every slider and every experiment model; 233 of 233 checks agree (`docs/verification/astrophysics_check.py`; report `docs/verification/astrophysics.md`).

## 2.0.0-m48 — 2026-12-05 (General Relativity at the full standard)

### Added
- **General Relativity** is now a built-in course, with 5 units and 15 topics:
  - manifolds and coordinates, tensors and the covariant derivative;
  - the metric and geodesics, the equivalence principle and Riemann curvature;
  - the stress–energy tensor, the field equations and the Newtonian limit;
  - the Schwarzschild solution, event horizons and rotating black holes;
  - linearised gravity, gravitational waves and the FRW metric.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Benjamin Crowell’s *General Relativity* (LibreTexts, CC BY-SA 4.0) and of Sean Carroll’s *Lecture Notes on General Relativity* (arXiv, linked only); topics with no matching title say so.
- **15 lab games**. Among them: carry a vector round the globe, age the travelling twin, climb the tower, bend spacetime with matter, take a black hole’s temperature, spin up a black hole and tune into a merger.
- **Three hands-on experiments**:
  - a Runge–Kutta integration of orbits in the Schwarzschild metric at 10 to 100 GM/c², giving the perihelion shift;
  - light bending past the Sun at 1 to 10 solar radii, traced through the exact deflection integral;
  - a seeded, noisy gravitational-wave chirp fitted for the chirp mass, for binaries of 1.2 to 28.1 M☉.
- **Verified independently.** The checker recomputes all 75 numeric answers, 57 prose statements, the lab-game list items (12 by classification or stated data, the rest by computation), every slider and every experiment model; 258 of 258 checks agree (`docs/verification/general_relativity_check.py`; report `docs/verification/general-relativity.md`).

## 2.0.0-m47 — 2026-12-05 (Cosmology at the full standard)

### Added
- **Cosmology** is now a built-in course, with 5 units and 12 topics, following the catalog outline:
  - Hubble’s law, the Friedmann equations and the scale factor;
  - Big Bang nucleosynthesis and recombination;
  - the discovery and spectrum of the CMB, and its anisotropies;
  - the evidence for dark matter, the accelerating expansion and the ΛCDM model;
  - the growth of perturbations and large-scale structure.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter and section of OpenStax *Astronomy 2e* (CC BY-NC-SA 4.0, as its preface states) and, where it fits, a chapter of Rishi Khatri’s *Lecture notes on cosmology* (all rights reserved, linked only); topics with no matching title say so.
- **12 lab games**. Among them: ride the Hubble flow, freeze the neutrons, release the light, weigh a dark halo, start the acceleration, fit the age of the universe and measure with the BAO ruler.
- **Three hands-on experiments**:
  - a Runge–Kutta integration of the Friedmann equation for flat universes with 0 to 90 % dark energy, giving their ages;
  - seeded neutron decay after freeze-out at 0.6 to 0.9 MeV, giving the primordial helium fraction;
  - a χ² fit of the CMB temperature to a simulated 40-channel spectrum with 0.1 to 10 % noise.
- **Verified independently.** The checker recomputes all 60 numeric answers, 56 prose statements, the lab-game list items (28 by classification or stated data, the rest by computation), every slider and every experiment model; 246 of 246 checks agree (`docs/verification/cosmology_check.py`; report `docs/verification/cosmology.md`).

## 2.0.0-m46 — 2026-12-05 (Astronomy at the full standard)

### Added
- **Astronomy** is now a built-in course, with 7 units and 14 topics. It covers:
  - Kepler’s laws and orbits, and the seasons, lunar phases and eclipses;
  - blackbody radiation and the Doppler effect, and telescopes and resolution;
  - planetary temperatures and densities, and small bodies with the origin of the solar system;
  - distances and magnitudes, and spectra, radii and the H–R diagram;
  - stellar energy and lifetimes, and white dwarfs, neutron stars and black holes;
  - the Milky Way and its mass, and galaxies with the expanding universe;
  - finding exoplanets, and habitable zones.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter and section of OpenStax *Astronomy 2e* (CC BY-NC-SA 4.0, as its preface states); topics with no matching title say so.
- **14 lab games**. Among them: park a geostationary satellite, colour a star, sharpen the mirror, read the rock clock, size a red giant, squeeze a neutron star, weigh the Galaxy and find the habitable zone.
- **Three hands-on experiments**:
  - a noisy light curve of planets of 1 to 11 Earth radii transiting a Sun-like star;
  - parallaxes of stars at 10 to 1000 pc, measured 25 times each;
  - a Hubble diagram of 30 galaxies with random motions, for samples reaching 10 to 300 Mpc.
- **Verified independently.** The checker recomputes all 70 numeric answers, 45 prose statements, the lab-game list items (9 by classification or stated data, the rest by computation), every slider and every experiment model; 237 of 237 checks agree (`docs/verification/astronomy_check.py`; report `docs/verification/astronomy.md`).

### Fixed while writing
- The potassium-40 dating game now says that it treats the decay as having one daughter, while only about 11 % becomes argon-40.

## 2.0.0-m45 — 2026-12-05 (Computational Physics at the full standard)

### Added
- **Computational Physics** is now a built-in course, with 5 units and 13 topics. It covers:
  - Euler methods and truncation error, Verlet and symplectic integrators, and Runge–Kutta with adaptive steps;
  - random numbers and Monte Carlo integration, importance sampling and the Metropolis algorithm, and the Ising model;
  - finite differences for diffusion, Laplace’s equation by relaxation, and the wave equation with its stability limit;
  - interatomic potentials with periodic boundaries, and thermostats with measured properties;
  - bound states on a grid, and the time evolution of wave packets.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Konstantinos Anagnostopoulos’s *Computational Physics* (Creative Commons Attribution-ShareAlike, per the Open Textbook Library) or of Gould, Tobochnik and Christian’s *Introduction to Computer Simulation Methods* (linked only); topics with no matching title say so.
- **13 lab games**. Among them: tame the Euler drift, buy eight digits, pin down π, melt the magnet, over-relax the grid, resolve the wave, heat the argon and thicken the barrier.
- **Three hands-on experiments**, each running the real computation in the browser:
  - a pendulum integrated by velocity Verlet at four step sizes, testing the h² law of its energy error;
  - Laplace’s equation in a box solved by over-relaxation at four values of ω, counting sweeps;
  - the FTCS heat equation run either side of its stability limit r = 1/2.
- **Verified independently.** The checker recomputes all 65 numeric answers, 30 prose statements, every lab-game list item by computation, every slider and every experiment model; 223 of 223 checks agree (`docs/verification/computational_physics_check.py`; report `docs/verification/computational-physics.md`).

### Fixed while writing
- A transfer question said 0.04 % of particles tunnel through a width-4 barrier; the transmission is 0.13 %, and the question now says so.
- The second experiment was first a Metropolis Ising simulation, which repeated the Statistical Mechanics experiment; it is now over-relaxation for Laplace’s equation.

## 2.0.0-m44 — 2026-12-04 (Particle Physics at the full standard)

### Added
- **Particle Physics** is now a built-in course, with 6 units and 13 topics. It covers:
  - four-vectors and invariant mass, and decays, thresholds and collisions;
  - the quark model and hadron multiplets, and conservation laws and selection rules;
  - weak interactions and parity violation, the W, Z and the Higgs mechanism, and quark mixing with CP violation;
  - colour and asymptotic freedom, and jets, hadronisation and parton distributions;
  - particles passing through matter, and detectors, triggers and discoveries;
  - neutrino oscillations, and dark matter with the open questions.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter or section of Niels Walet’s *Nuclear and Particle Physics* (LibreTexts, CC BY-NC-SA 2.0) or a review of the Particle Data Group’s *Review of Particle Physics 2024* (linked only); topics with no matching title say so.
- **13 lab games**. Among them: find the Higgs angle, predict the Omega, weigh the tau, mix a B meson, run the strong coupling, open the Cherenkov cone, reach five sigma and place the far detector.
- **Three hands-on experiments**:
  - rebuilding the Z peak from 2000 Z → μ⁺μ⁻ decays with a momentum resolution of 0.5 to 4 %;
  - a muon-neutrino beam with a spread of energies sent to detectors at 150 to 810 km;
  - the muon lifetime fitted by maximum likelihood from 100 to 6400 decays in a 10 μs window.
- **Verified independently.** The checker recomputes all 65 numeric answers, 43 prose statements, the lab-game list items (8 by classification, the rest by computation), every slider and every experiment model; 246 of 246 checks agree (`docs/verification/particle_physics_check.py`; report `docs/verification/particle-physics.md`).

### Fixed while writing
- The note first said the one-loop five-flavour coupling is about 0.3 at 2 GeV; it gives 0.26, and the note now says so.
- A question called the measured R near 10 GeV “about 3.8”; with the QCD correction it is about 3.9.

## 2.0.0-m43 — 2026-12-04 (Quantum Information at the full standard)

### Added
- **Quantum Information** is now a built-in course, with 6 units and 13 topics. It covers:
  - qubits and the Bloch sphere, and single-qubit gates and measurement;
  - composite systems and Bell states, Bell inequalities and CHSH, and density matrices with entanglement entropy;
  - two-qubit gates and universality, and teleportation and superdense coding;
  - oracle algorithms and Grover’s search, and the quantum Fourier transform with Shor’s algorithm;
  - the bit-flip and Shor codes, and stabiliser codes with fault tolerance;
  - no-cloning and BB84, and entanglement-based key distribution with privacy amplification.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of John Preskill’s Caltech *Quantum Computation* notes or a section of the Open University’s OpenLearn *Introduction to quantum computing* (CC BY-NC-SA 4.0); topics with no matching title say so.
- **13 lab games**. Among them: tilt a qubit, beat the local bound, measure an ebit, teleport through noise, stop Grover in time, size a surface code, spot the eavesdropper and stretch the link.
- **Three hands-on experiments**:
  - a CHSH Bell test on 2500 sampled singlet pairs per setting, at four setting spacings;
  - a state-vector simulation of Grover’s search on 4 to 10 qubits;
  - 4000 rounds of BB84 with an intercept–resend eavesdropper, sifted and checked against f/4.
- **Verified independently.** The checker recomputes all 65 numeric answers, 42 prose statements, the lab-game list items (14 by classification, the rest by computation), every slider and every experiment model; 265 of 265 checks agree (`docs/verification/quantum_information_check.py`; report `docs/verification/quantum-information.md`).

### Fixed while writing
- The CHSH settings were first written with b′ = 3δ, which does not match the note’s formula; they are now b′ = −δ throughout.
- A Grover question said 0.2 % where the simulation gives 0.02 %.

## 2.0.0-m42 — 2026-12-04 (Quantum Field Theory at the full standard)

### Added
- **Quantum Field Theory** is now a built-in course, with 5 units and 13 topics. It covers:
  - Lagrangian field theory and the Klein–Gordon equation, and symmetries with Noether’s theorem;
  - the free scalar field as oscillators, particles and Fock space, and causality and the propagator;
  - the interaction picture and the S-matrix, Feynman rules, and cross-sections and decay rates;
  - the Dirac equation, quantising the Dirac field, and QED processes;
  - loops, divergences and regularisation, and running couplings and the renormalisation group.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of David Tong’s *Quantum Field Theory* notes or John Collins’ *Renormalization*, or section 9.1 of Arovas’ LibreTexts notes; topics with no matching title say so.
- **13 lab games**. Among them: weigh a force carrier, feel the vacuum push, count the contractions, tilt the scattering angle, make muon pairs, find the critical dimension and run the strong coupling.
- **Three hands-on experiments**:
  - a Klein–Gordon wave packet on a 480-site lattice, timed by its energy centroid and compared with the lattice group velocity;
  - the regulated zero-point energy of a cavity’s modes, with the cutoff-dependent bulk removed, approaching −π/24a;
  - zero-dimensional φ⁴ theory, where the exact integral is compared with the divergent diagram series order by order.
- **Verified independently.** The checker recomputes all 65 numeric answers, 38 prose statements, the lab-game list items (10 by classification, the rest by computation), every slider and every experiment model; 247 of 247 checks agree (`docs/verification/quantum_field_theory_check.py`; report `docs/verification/quantum-field-theory.md`).

### Fixed while writing
- The muon-pair cross-section was given as 86.8 nb/(s/GeV²); integrating dσ/dΩ gives 86.85, so the note and the lab game now say 86.9.

## 2.0.0-m41 — 2026-12-04 (Plasma Physics at the full standard)

### Added
- **Plasma Physics** is now a built-in course, with 6 units and 13 topics. It covers:
  - Debye shielding and the plasma parameter, and plasma oscillations and Coulomb collisions;
  - gyration, guiding-centre drifts, and magnetic mirrors with adiabatic invariants;
  - the two-fluid equations, and magnetohydrodynamics;
  - electron waves and cutoffs, and ion-acoustic and Alfvén waves;
  - the Vlasov equation and Maxwellian distributions, and Landau damping;
  - fusion power and the Lawson criterion, and magnetic and inertial confinement.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Richard Fitzpatrick’s *Plasma Physics* or Ian Hutchinson’s MIT OpenCourseWare notes, section 1.11 of Wevers’ *Physics Formulas*, or section 10.7 of OpenStax *University Physics Volume 3*; topics with no matching title say so.
- **13 lab games**. Among them: shrink the Debye sphere, set the gyrotron field, close the loss cone, hold the pressure, pluck a field line, damp the Langmuir wave, reach the triple product and keep the tokamak safe.
- **Three hands-on experiments**:
  - a charged particle pushed by the Boris algorithm through a field gradient, with its guiding-centre drift compared with W⊥/(qBL);
  - 400 seeded particles in a magnetic mirror, counted as they escape, compared with the loss cone;
  - a one-dimensional particle-in-cell plasma of 2048 electrons, timed from the zero crossings of its field and compared with ω_pe.
- **Verified independently.** The checker recomputes all 65 numeric answers, 42 prose statements, the lab-game list items (10 by classification, the rest by computation), every slider and every experiment model; 244 of 244 checks agree (`docs/verification/plasma_physics_check.py`; report `docs/verification/plasma-physics.md`).

### Fixed while writing
- The Landau-damping note gave only the small-kλ_D formula. The checker solved the full Vlasov dispersion relation, which gives rates about a third lower at kλ_D = 0.3 and 0.4; the note now shows both, and the questions say they use the formula.
- The energy of fusion fuel was compared with “about ten million” kilograms of oil; at 42 MJ/kg it is about eight million, and the note now says so.

## 2.0.0-m40 — 2026-12-04 (Condensed Matter Physics at the full standard)

### Added
- **Condensed Matter Physics** is now a built-in course, with 7 units and 14 topics. It covers:
  - lattices and unit cells, and the reciprocal lattice and X-ray diffraction;
  - vibrations of a chain, and the Einstein and Debye heat capacities;
  - the Drude model, and the Fermi gas;
  - Bloch’s theorem and band gaps, and tight binding with effective masses and holes;
  - carriers and doping, and the p–n junction;
  - diamagnetism and paramagnetism, and ferromagnetism in mean field and Onsager’s exact solution;
  - zero resistance and the Meissner effect, and BCS theory with the Josephson effects.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a section of chapter 9 of OpenStax *University Physics Volume 3*, section 12.8 of *Volume 2*, or a chapter of David Tong’s *Solid State Physics* lecture notes; topics with no matching title say so.
- **14 lab games**. Among them: size a copper cell, index iron’s first peak, freeze out the modes, time copper’s collisions, fill the Fermi sphere, weigh a band electron, warm up silicon, raise the barrier, melt the magnet and clock a Josephson junction.
- **Three hands-on experiments**:
  - 2000 seeded Drude electrons accelerated by a field and stopped at random collisions, compared with eτE/m;
  - the 48 normal modes of a ring with alternating masses, found by Jacobi diagonalisation, with the gap between acoustic and optical branches;
  - a 24 × 24 Ising magnet sampled by the Metropolis algorithm and compared with Onsager’s exact magnetisation.
- **Verified independently.** The checker recomputes all 70 numeric answers, 69 prose statements, the lab-game list items (11 by classification, the rest by computation), every slider and every experiment model; 297 of 297 checks agree (`docs/verification/condensed_matter_physics_check.py`; report `docs/verification/condensed-matter-physics.md`).

### Fixed while writing
- A Curie susceptibility was stated as 2.6 × 10⁻⁵; the checker gave 2.6 × 10⁻⁴, and the note and question were corrected.
- The dipole energy between iron moments was given as about 1 K; the checker gave 0.2 K, and the note now says so.

## 2.0.0-m39 — 2026-12-04 (Nuclear & Particle Physics at the full standard)

### Added
- **Nuclear & Particle Physics** is now a built-in course, with 6 units and 14 topics. It covers:
  - nuclear sizes and densities, binding energy and the semi-empirical mass formula, and the shell model;
  - the decay law and activity, and alpha, beta and gamma decay;
  - nuclear reactions and fission, and fusion;
  - the particle zoo, forces and Feynman diagrams, and accelerators and detectors;
  - conservation laws, and quarks and isospin;
  - colour and QCD, and electroweak theory.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a section of chapter 10 or 11 of OpenStax *University Physics Volume 3*, or a chapter (and, for chapter 3, a section) of Niels Walet’s *Nuclear and Particle Physics*; topics with no matching title say so.
- **14 lab games**. Among them: size a nucleus, weigh helium-4, date charcoal, reach Rutherford’s threshold, find the Gamow window, weigh Yukawa’s particle, make a neutral pion, weigh a constituent quark, run the strong coupling and time a heavy lepton.
- **Three hands-on experiments**:
  - 20 000 seeded parent nuclei decaying through an unstable daughter, compared with the Bateman equation;
  - alpha particles tunnelling out of uranium, with the Gamow factor integrated by Simpson’s rule;
  - 300 seeded charged tracks per momentum fitted with circles to measure a tracker’s momentum resolution.
- **Verified independently.** The checker recomputes all 70 numeric answers, 41 prose statements, the lab-game list items (15 by classification, the rest by computation), every slider and every experiment model; 264 of 264 checks agree (`docs/verification/nuclear_particle_physics_check.py`; report `docs/verification/nuclear-particle-physics.md`).

## 2.0.0-m38 — 2026-12-04 (Atomic & Molecular Physics at the full standard)

### Added
- **Atomic & Molecular Physics** is now a built-in course, with 6 units and 13 topics. It covers:
  - the hydrogen spectrum, and fine and hyperfine structure with the 21 cm line;
  - spin and the exclusion principle, term symbols and Hund’s rules, and X-ray spectra with Moseley’s law;
  - the Zeeman effect with Landé g-factors, and the linear and quadratic Stark effects;
  - ionic, covalent and weak bonds, and the Morse potential;
  - rotational spectra, and vibrational and rovibrational spectra;
  - Einstein coefficients, selection rules and line shapes.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a section of chapter 8 or 9 of OpenStax *University Physics Volume 3*, chapter 11 of Richard Fitzpatrick’s *Introductory Quantum Mechanics* or chapter 13 of the LibreTexts *Physical Chemistry* text; topics with no matching title say so.
- **13 lab games**. Among them: split a silver beam by 1 mm, tune a receiver to 21 cm, space a ³P triplet, find each atom’s ground term, shape the Morse well of H₂, measure CO from its 115 GHz line and narrow H-α to 40 pm.
- **Three hands-on experiments**:
  - the vibrational levels of a Morse model of H₂, solved on a grid by Sturm-sequence bisection and compared with the exact formula;
  - the temperature of CO gas read from seeded rotational line counts with a weighted Boltzmann plot;
  - 1000 two-level atoms in thermal light, jumping with Einstein’s absorption, stimulated and spontaneous rates.
- **Verified independently.** The checker recomputes all 65 numeric answers, 42 prose statements, the lab-game list items (28 by classification, the rest by computation), every slider and every experiment model; 251 of 251 checks agree (`docs/verification/atomic_molecular_physics_check.py`; report `docs/verification/atomic-molecular-physics.md`).

## 2.0.0-m37 — 2026-12-04 (Special Relativity at the full standard)

### Added
- **Special Relativity** is now a built-in course, with 4 units and 14 topics. It covers:
  - Einstein’s postulates, the relativity of simultaneity and spacetime diagrams with the Lorentz transformation;
  - time dilation, length contraction, velocity addition and the invariant interval;
  - four-vectors and the relativistic Doppler effect, relativistic momentum and energy, E = mc² and particle collisions;
  - index notation, the metric tensor and electromagnetism in covariant form.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a section of chapter 5 of OpenStax *University Physics Volume 3*, or a listed topic of chapter 7 of David Tong’s *Lectures on Dynamics and Relativity* or chapter 4 of his *Lectures on Electromagnetism*; topics with no matching title say so.
- **14 lab games**. Among them: design the Michelson–Morley arm, pull two lightning strikes 2 μs apart, send a muon 5 km, halve a ship, Doppler-shift red light to 500 nm, rebuild a neutral pion from two photons and grow a field to 1500 V/m by boosting.
- **Three hands-on experiments**:
  - 20 000 seeded cosmic-ray muons decaying with dilated lifetimes through 10 km of air;
  - a rocket at a steady 1 g, integrated by fourth-order Runge–Kutta in the crew’s proper time;
  - seeded neutral-pion decays boosted into the lab, measuring photon opening angles and invariant mass.
- **Verified independently.** The checker recomputes all 70 numeric answers, 75 prose statements, the lab-game list items (34 by classification, the rest by computation), every slider and every experiment model; 314 of 314 checks agree (`docs/verification/special_relativity_check.py`; report `docs/verification/special-relativity.md`).

## 2.0.0-m36 — 2026-12-04 (Optics & Photonics at the full standard)

### Added
- **Optics & Photonics** is now a built-in course, with 7 units and 17 topics. It covers:
  - reflection, refraction and total internal reflection, mirrors and thin lenses, and optical instruments;
  - light as an electromagnetic wave, superposition, phasors and coherence;
  - two-slit interference, thin films and interferometers;
  - single-slit, circular-aperture and grating diffraction;
  - polarisers and Malus’s law, the Fresnel equations and Brewster’s angle, birefringence and wave plates;
  - stimulated emission, laser cavities and Gaussian beams;
  - optical fibres, LEDs and photodetectors.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter or section of OpenStax *University Physics Volume 3*, Peatross and Ware’s *Physics of Light and Optics*, Ellingson’s *Electromagnetics II* or Mitofsky’s *Direct Energy*; topics with no matching title say so.
- **17 lab games**. Among them: bend a ray to 25° in glass, build a 60× telescope, space Young’s fringes 2 mm apart, tune a soap film to orange, count 500 Michelson fringes, set Brewster’s angle to 60°, cut a quartz half-wave plate, stabilise a cavity and find the single-mode edge of a fibre.
- **Three hands-on experiments**:
  - Young’s two-slit pattern built from 200 Huygens wavelets at exact distances;
  - resolving the sodium doublet with a grating as the number of illuminated lines grows;
  - Malus’s law fitted to seeded photon counts, with the error falling as 1/√N.
- **Verified independently.** The checker recomputes all 85 numeric answers, 74 prose statements, the lab-game list items (1 by classification, the rest by computation), every slider and every experiment model; 334 of 334 checks agree (`docs/verification/optics_photonics_check.py`; report `docs/verification/optics-photonics.md`).

## 2.0.0-m35 — 2026-12-04 (Statistical Mechanics at the full standard)

### Added
- **Statistical Mechanics** is now a built-in course, with 5 units and 15 topics. It covers:
  - counting microstates, Boltzmann’s entropy and two-state systems;
  - the Boltzmann factor, the partition function and equipartition;
  - the microcanonical, canonical and grand canonical ensembles;
  - Fermi–Dirac and Bose–Einstein statistics, blackbody radiation and degenerate Fermi and Bose gases;
  - the Ising model, mean-field theory and critical exponents.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Arovas’s *Thermodynamics and Statistical Mechanics* (LibreTexts) or Tong’s *Lectures on Statistical Physics*; topics with no matching chapter say so.
- **15 lab games**. Among them: align 90 % of electron moments, heat nitrogen to 600 m/s, fill an adsorption site 75 % of the time, make a blackbody peak at 700 nm, set copper-like electrons to a 5 eV Fermi energy and find where mean-field magnetisation halves.
- **Three hands-on experiments**:
  - two Einstein solids sharing energy, with the relative spread falling as 1/√N;
  - a seeded Metropolis simulation of the 2D Ising model, compared with Onsager’s exact magnetisation;
  - 20 000 nitrogen speeds drawn from seeded normal velocities, compared with the Maxwell–Boltzmann mean.
- **Verified independently.** The checker recomputes all 75 numeric answers, 47 prose statements, the lab-game list items (13 by classification, the rest by computation), every slider and every experiment model; 290 of 290 checks agree (`docs/verification/statistical_mechanics_check.py`; report `docs/verification/statistical-mechanics.md`).

## 2.0.0-m34 — 2026-12-04 (Thermodynamics at the full standard)

### Added
- **Thermodynamics** is now a built-in course, with 5 units and 15 topics. It covers:
  - temperature and the zeroth law, the first law with work and heat, the second law and the third law;
  - Clausius’s definition of entropy, entropy changes, and irreversibility with lost work;
  - the Helmholtz and Gibbs free energies, Maxwell relations and the chemical potential;
  - the Carnot cycle, refrigerators and heat pumps, and the Otto, Brayton and other real cycles;
  - phase diagrams with the phase and lever rules, and the Clausius–Clapeyron equation.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of OpenStax *University Physics Volume 2* (CC BY 4.0) or Tatum’s *Heat and Thermodynamics* (CC BY-NC 4.0); topics with no matching chapter say so.
- **15 lab games**. Among them: calibrate a gas thermometer, find the reservoir for 60 % efficiency, melt 500 J/K of ice, find where ice gives way, set an equilibrium constant to 1000, choose an Otto compression ratio and boil water at 120 °C in a pressure cooker.
- **Three hands-on experiments**:
  - heating through a ladder of 1 to 20 reservoirs, with the entropy generated falling as 1/N;
  - a Carnot cycle of an ideal gas integrated stroke by stroke;
  - the latent heat of water recovered from noisy vapour pressures by a Clausius–Clapeyron fit.
- **Verified independently.** The checker recomputes all 75 numeric answers, 69 prose statements, the lab-game list items (25 by classification, the rest by computation), every slider and every experiment model; 311 of 311 checks agree (`docs/verification/thermodynamics_check.py`; report `docs/verification/thermodynamics.md`).

## 2.0.0-m33 — 2026-12-04 (Electromagnetism at the full standard)

### Added
- **Electromagnetism** is now a built-in course, with 7 units and 23 topics. It covers:
  - Coulomb’s law, fields of continuous distributions, field lines and flux;
  - Gauss’s law in integral and differential form, with symmetric charge distributions;
  - the potential, Poisson’s and Laplace’s equations, conductors and capacitance;
  - the Lorentz force, the Biot–Savart and Ampère laws, and the vector potential;
  - Faraday’s law, inductance and magnetic energy;
  - the displacement current, Maxwell’s equations in vacuum and matter, and conservation laws;
  - the wave equation, plane waves and polarisation, the energy and momentum of light, and radiation.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of OpenStax *University Physics Volume 2* (CC BY 4.0) or Ellingson’s *Electromagnetics I* (CC BY-SA 4.0); topics with no matching chapter say so.
- **23 lab games**. Among them: find a ring’s peak field, turn a window in a field, relax a grid to 30 V, bend a proton into a 5 cm circle, wind a solenoid, tune a radio, slow light in a dielectric, sail on sunlight and find the wavelength that makes the sky bluer.
- **Three hands-on experiments**:
  - Gauss’s law checked by Monte Carlo flux through a cube;
  - Laplace’s equation relaxed on finer and finer grids;
  - a cyclotron orbit stepped by forward Euler, which gains energy, and by the Boris method, which does not.
- **Verified independently.** The checker recomputes all 115 numeric answers, 42 prose statements, 127 lab-game list items (106 by computation), every slider and every experiment model; 406 of 406 checks agree (`docs/verification/electromagnetism_check.py`; report `docs/verification/electromagnetism.md`).

## 2.0.0-m32 — 2026-12-04 (Mathematical Modeling at the full standard)

### Added
- **Mathematical Modeling** is now a built-in course, with 6 units and 16 topics. It covers:
  - the modelling cycle, estimation and units;
  - dimensional analysis with the Buckingham π theorem, and scaling;
  - difference equations, differential-equation models, and the phase plane;
  - logistic growth with harvesting, predator–prey models and SIR models (purely mathematical);
  - random walks and Monte Carlo, stochastic population models, and cellular automata and agent-based models;
  - least-squares fitting, validation and model selection with AIC, and sensitivity analysis.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Sayama’s *Introduction to the Modeling and Analysis of Complex Systems* (CC BY-NC-SA 3.0) or Chasnov’s *Mathematical Biology* (CC BY 3.0); topics with no matching chapter say so.
- **16 lab games**. Among them: drop a stone for 3 seconds, tune a two-second pendulum, find the first period doubling, set a harvest quota, tune R₀, grow Rule 90 to eight live cells and decide whether an extra parameter is worth its AIC.
- **Three hands-on experiments**:
  - orbits and Lyapunov exponents of the logistic map from a fixed point to chaos;
  - how far 2000 random walks spread compared with √n;
  - how often a growing birth–death population still dies out, compared with μ/λ.
- **Verified independently.** The checker recomputes all 80 numeric answers, 21 prose statements, 88 lab-game list items (75 by computation), every slider and every experiment model; 280 of 280 checks agree (`docs/verification/mathematical_modeling_check.py`; report `docs/verification/mathematical-modeling.md`).

## 2.0.0-m31 — 2026-12-04 (Optimization & Operations Research at the full standard)

### Added
- **Optimization & Operations Research** is now a built-in course, with 5 units and 14 topics. It covers:
  - decision variables, constraints and objective functions;
  - the geometry of linear programs, the simplex method, duality and sensitivity analysis;
  - integer programming with branch and bound, shortest paths and maximum flows;
  - convex sets and functions and the KKT conditions;
  - gradient descent, stochastic gradient descent, and queues and simulation.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter of Griffin’s *Linear Programming* lecture notes (CC BY-NC-SA 3.0 US), *Applied Combinatorics* (CC BY-SA 4.0) or Siegrist’s *Random* (CC BY 2.0); topics with no matching section say so.
- **14 lab games**. Among them: tilt the profit line until two vertices tie, run the ratio test, slide along the dual to its minimum, buy more of a resource inside its range, widen a network outlet, find the edge of convexity and choose the best gradient-descent step.
- **Three hands-on experiments**:
  - branch and bound against the LP bound and the greedy answer on knapsacks of 10 to 25 items;
  - minibatch size and the noise floor of stochastic gradient descent;
  - a newsvendor solved by simulation and by the critical ratio.
- **Verified independently.** The checker recomputes all 70 numeric answers, 39 prose statements, 78 lab-game list items (64 by computation), every slider and every experiment model; 277 of 277 checks agree (`docs/verification/optimization_check.py`; report `docs/verification/optimization.md`).

## 2.0.0-m30 — 2026-12-04 (Numerical Analysis at the full standard)

### Added
- **Numerical Analysis** is now a built-in course, with 7 units and 28 topics. It covers:
  - floating-point arithmetic, round-off and truncation error, conditioning and stability, and error propagation;
  - bisection, fixed-point iteration, Newton’s and the secant method, and orders of convergence;
  - polynomial interpolation in Lagrange and Newton form, cubic splines, and Runge’s phenomenon with Chebyshev nodes;
  - finite differences, the trapezoidal and Simpson’s rules, Gaussian quadrature and Richardson extrapolation;
  - Gaussian elimination with pivoting, Jacobi and Gauss–Seidel iterations, and power and inverse iteration;
  - Euler’s and Runge–Kutta methods, stiffness and implicit methods, and adaptive step size;
  - gradient descent, Newton’s method for optimisation, line searches and convergence rates.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites named sections of Kaw’s *Numerical Methods with Applications* (CC BY-NC-SA 4.0), Driscoll and Braun’s *Fundamentals of Numerical Computation* or Persson et al.’s *Programming for Mathematical Applications*.
- **28 lab games**. Among them: find the step where round-off meets truncation, tune a fixed-point iteration to Newton speed, aim a Newton tangent, crowd Chebyshev nodes towards the ends, place the two Gauss nodes, choose a shift for inverse iteration, balance explicit Euler on the edge of stability and find the best gradient-descent step.
- **Three hands-on experiments**:
  - bisection, the secant method and Newton’s method racing to tolerances from 10⁻² to 10⁻¹²;
  - the Runge function interpolated at equispaced and Chebyshev nodes up to degree 16;
  - explicit and implicit Euler on a stiff equation, against its exact solution.
- **Verified independently.** The checker recomputes all 140 numeric answers, 81 prose statements, 153 lab-game list items (117 by computation), every slider and every experiment model; 495 of 495 checks agree (`docs/verification/numerical_analysis_check.py`; report `docs/verification/numerical-analysis.md`).

## 2.0.0-m29 — 2026-12-04 (Stochastic Processes at the full standard)

### Added
- **Stochastic Processes** is now a built-in course, with 6 units and 18 topics. It covers:
  - transition matrices, recurrence, periodicity and stationary distributions of Markov chains;
  - Poisson processes, thinning and superposition, and compound and time-varying Poisson processes;
  - generators, birth–death chains, the M/M/1 queue and stationary distributions in continuous time;
  - martingales, stopping times, optional stopping, Wald’s identity, Doob’s inequality and Pólya’s urn;
  - Brownian motion, the reflection principle, hitting times, the Brownian bridge and geometric Brownian motion;
  - quadratic variation, the Itô integral and Itô’s formula.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a chapter and sections of Siegrist’s *Probability, Mathematical Statistics, Stochastic Processes* (CC BY 2.0).
- **18 lab games**. Among them: forecast two days of weather, set a gambler’s target, thin a call stream, tune a queue’s service rate, make a price a martingale, settle Pólya’s urn, touch a level with Brownian motion and find the volatility that flattens a stock’s median.
- **Three hands-on experiments**:
  - 4,000 seeded games of an unfavourable gambler’s ruin against the exact formulas;
  - an M/M/1 queue simulated event by event for 50,000 time units against ρ/(1 − ρ);
  - 2,000 seeded Brownian paths whose maxima test the reflection principle.
- **Verified independently.** The checker recomputes all 90 numeric answers, 62 prose statements, 93 lab-game list items (81 by computation), every slider and every experiment model; 328 of 328 checks agree (`docs/verification/stochastic_processes_check.py`; report `docs/verification/stochastic-processes.md`).

## 2.0.0-m28 — 2026-12-03 (Mathematical Statistics at the full standard)

### Added
- **Mathematical Statistics** is now a built-in course, with 6 units and 17 topics. It covers:
  - statistics and sampling distributions, and the χ², t and F distributions;
  - the method of moments, maximum likelihood, bias, variance and MSE, and sufficiency;
  - pivotal quantities and asymptotic intervals (Wald, Wilson, the delta method);
  - the Neyman–Pearson lemma, likelihood-ratio tests and power;
  - least squares, inference in regression and one-way ANOVA;
  - priors and posteriors, conjugacy and credible intervals.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites a section of Penn State’s STAT 415 notes (CC BY-NC 4.0).
- **17 statistics lab games**. Among them: shrink a standard error, find the MLE on a likelihood curve, count the sequences behind a sufficient statistic, size a study for 80% power, fit a slope by least squares, run an ANOVA and update a coin’s posterior.
- **Three hands-on experiments**:
  - the exact coverage of Wald and Wilson intervals for a proportion, summed over every possible count;
  - 20,000 seeded uniform samples comparing the estimators 2X̄ and (n + 1)/n · max;
  - the exact power curve of a binomial test.
- **Verified independently.** The checker recomputes all 85 numeric answers, 60 prose statements, 77 lab-game list items (58 by computation), every slider and every experiment model, with SciPy, SymPy, exact fractions and numerical integration; 303 of 303 checks agree (`docs/verification/mathematical_statistics_check.py`; report `docs/verification/mathematical-statistics.md`).

## 2.0.0-m27 — 2026-12-03 (Advanced Graph Theory at the full standard)

### Added
- **Advanced Graph Theory** is now a built-in course, with 6 units and 18 topics. It covers:
  - augmenting paths and maximum matchings, Hall’s and König’s theorems, and Tutte’s theorem;
  - vertex and edge connectivity, Menger’s theorem, and maximum flows and minimum cuts;
  - bounds on the chromatic number (Brooks, Mycielski), edge colouring (Vizing, König) and chromatic polynomials;
  - Turán’s theorem, Ramsey numbers, and graphs without 4-cycles;
  - adjacency spectra, the Laplacian and the matrix-tree theorem, and expansion with Cheeger’s inequality;
  - the Erdős–Rényi model, thresholds, and the giant component.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Units 1–4 and 6 cite chapters of Diestel’s *Graph Theory*; unit 5 cites Spielman’s draft *Spectral and Algebraic Graph Theory*.
- **18 graph-theory lab games**. Among them:
  - pair everyone in Kₙ, count bipartite matchings and domino tilings;
  - budget a k-edge-connected network, count corner-to-corner routes in a cube, and count cuts;
  - grow Mycielski graphs, schedule a league and colour a ring;
  - find Mantel’s extremal graph, bound R(k, k) and count incidences of projective planes;
  - tune eigenvalues of K₄,ₙ, count spanning trees of K₂,ₙ and meet the Ramanujan bound;
  - count triangles in G(n, ½), move through the connectivity window and grow the giant component.
- **Three hands-on experiments**:
  - seeded random graphs G(1500, c/n) built in the browser, with the largest component measured by union–find and compared with ζ(c);
  - greedy matching against a maximum matching found by augmenting paths, on random bipartite graphs;
  - the Laplacian of cycles diagonalised by Jacobi rotations next to an exhaustive search for the Cheeger constant.
- **Verified independently.** The checker recomputes all 90 numeric answers, 72 prose statements, 87 lab-game list items (78 by computation), every slider and every experiment model, mostly by exhaustive search; 331 of 331 checks agree (`docs/verification/advanced_graph_theory_check.py`; report `docs/verification/advanced-graph-theory.md`).

### Fixed while verifying
- The expansion note gave h(Kₙ) = ⌊n/2⌋; exhaustive search shows ⌈n/2⌉ (the two agree for even n). The note now says ⌈n/2⌉.

## 2.0.0-m26 — 2026-12-03 (Discrete Mathematics at the full standard)

### Added
- **Discrete Mathematics** is now a built-in course, with 5 units and 17 topics. It covers:
  - propositional and predicate logic, proof strategies, and induction and recursion;
  - permutations and combinations, the pigeonhole principle, inclusion–exclusion and generating functions;
  - recurrence relations, solving linear recurrences, and divide-and-conquer recurrences with the master theorem;
  - graph terminology, paths, cycles and connectivity, trees, and planarity and colouring;
  - sample spaces, expectation and the probabilistic method.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Units 1–4 cite chapters of Levin’s *Discrete Mathematics: An Open Introduction* (CC BY-SA 4.0); unit 5 cites Grinstead & Snell’s *Introduction to Probability*.
- **17 discrete-mathematics lab games**. Among them:
  - count truth-table rows, build squares from odd numbers and stack the Tower of Hanoi;
  - count handshakes, crowd birth months, derange letters and read coefficients of generating functions;
  - double savings, solve a recurrence with roots 2 and −1 and sort by halves;
  - count hypercube edges, walks in K₄, labelled trees and the edges a planar graph allows;
  - meet the birthday surprise, collect every coupon and colour Kₙ at random.
- **Three hands-on experiments**:
  - every permutation of 3, 4, 6 and 8 objects listed, with the share of derangements approaching 1/e;
  - every binary string of length 4 to 16 tested for adjacent 1s, with the ratio of counts approaching the golden ratio;
  - every set of n − 1 edges of K₃ to K₆ tested for cycles, matching Cayley’s formula nⁿ⁻².
- **Verified independently.** The checker recomputes all 85 numeric answers, 55 prose statements, 80 lab-game list items (70 by computation), every slider and every experiment model, mostly by brute-force enumeration; 284 of 284 checks agree (`docs/verification/discrete_mathematics_check.py`; report `docs/verification/discrete-mathematics.md`).

## 2.0.0-m25 — 2026-12-03 (Functional Analysis at the full standard)

### Added
- **Functional Analysis** is now a built-in course, with 5 units and 15 topics. It covers:
  - normed spaces, Banach spaces and completeness, and how finite and infinite dimensions differ;
  - inner products, orthogonal projections, orthonormal bases and Fourier series with Parseval’s identity;
  - bounded operators and operator norms, dual spaces with the Riesz representation theorem, and adjoints;
  - the Hahn–Banach theorem, Baire category with uniform boundedness, and the open mapping and closed graph theorems;
  - the spectrum, compact operators and the spectral theorem for compact self-adjoint operators.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites chapters of Axler’s open-access *Measure, Integration & Real Analysis*.
- **15 functional-analysis lab games**. Among them:
  - shrink ℓᵖ norms, bring ramps close to a step and watch equivalence constants grow with dimension;
  - find the angle between functions, the best line through a parabola and the energy in the first Fourier terms;
  - stretch a shear, measure a functional, pair the Volterra operator with its adjoint;
  - extend a functional without raising its norm, grow the Lebesgue constants and bound an inverse;
  - approach the spectral radius by Gelfand’s formula, truncate a compact operator and maximise a Rayleigh quotient.
- **Three hands-on experiments**:
  - the best polynomial approximation to |x| in L²[−1, 1] for degrees 0, 2, 4 and 8, by Gram–Schmidt;
  - the share of a square wave’s energy carried by its Fourier terms up to N = 1, 3, 9 and 27;
  - the top eigenvalue of the min(x, y) integral operator by power iteration, approaching 4/π² with error about 1/(12n²).
- **Verified independently.** The checker recomputes all 75 numeric answers, 45 prose statements, 70 lab-game list items (45 by computation), every slider and every experiment model; 250 of 250 checks agree (`docs/verification/functional_analysis_check.py`; report `docs/verification/functional-analysis.md`).

### Fixed while verifying
- The “Energy in the first terms” game said twelve sine terms carry 95.13% of the energy; the exact share is 95.14%.
- The “Bounding the inverse” game said s ≈ 0.45 gives ‖T⁻¹‖ = 2; the exact value is s = √(19/60) ≈ 0.563, and the slider step is now 0.001 so it can be reached.

## 2.0.0-m24 — 2026-12-03 (Measure Theory at the full standard)

### Added
- **Measure Theory** is now a built-in course, with 6 units and 15 topics. It covers:
  - σ-algebras, measures and continuity of measure, and outer measure with Carathéodory’s construction;
  - Lebesgue outer measure, Lebesgue measurable sets, the Cantor set and the Vitali set;
  - measurable functions, simple-function approximation and modes of convergence with Egorov’s theorem;
  - the Lebesgue integral and the monotone and dominated convergence theorems;
  - product measures and the Tonelli and Fubini theorems;
  - Lᵖ norms, Hölder’s inequality, completeness and inclusions.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites chapters of Axler’s open-access *Measure, Integration & Real Analysis*.
- **15 measure-theory lab games**. Among them:
  - count the measurable sets, toss until heads and cover two intervals;
  - stretch an interval, add up disjoint pieces and remove middle thirds;
  - round down to dyadic levels and make convergence uniform off a small set;
  - integrate a simple function, fill in a singularity and watch mass pile up;
  - find areas by slices and see when the order of integration matters;
  - push Lᵖ norms towards the maximum and find where a singularity stops being integrable.
- **Three hands-on experiments**:
  - the Cantor construction built to stages 1, 2, 4 and 8, with total length (2/3)ⁿ;
  - ∫₀¹ n²x e^(−nx) dx tending to 1 while the functions tend to 0;
  - ∫∫|(x² − y²)/(x² + y²)²| on [ε, 1]² growing like ln(1/ε), the reason Fubini fails.
- **Verified independently.** The checker recomputes all 75 numeric answers, 52 prose statements, 74 lab-game list items (49 by computation), every slider and every experiment model; 258 of 258 checks agree (`docs/verification/measure_theory_check.py`; report `docs/verification/measure-theory.md`).

## 2.0.0-m23 — 2026-12-03 (Complex Analysis at the full standard)

### Added
- **Complex Analysis** is now a built-in course, with 5 units and 14 topics. It covers:
  - the complex plane and polar form, elementary functions and mappings;
  - complex differentiability, the Cauchy–Riemann equations and harmonic functions;
  - contour integrals, Cauchy’s theorem and Cauchy’s integral formula;
  - Taylor and Laurent series and the classification of singularities;
  - the residue theorem, real integrals by residues and the argument principle.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites chapters of Beck, Marchesi, Pixton and Sabalka’s free *A First Course in Complex Analysis*.
- **14 complex-analysis lab games**. Among them:
  - turn by angles, find Euler’s turn and turn the plane inside out;
  - approach from every side, balance the Cauchy–Riemann equations and find steady heat in a ring;
  - grow a loop integral, move a loop and recover values from the boundary;
  - find hidden singularities and order the poles;
  - tune a residue, set the width of a resonance and count zeros by turning.
- **Three hands-on experiments**:
  - Cauchy’s integral formula evaluated by sampling 2 to 6 points on a circle, with error 1/N! + 1/(2N)! + …;
  - zeros of z⁵ + 15z + 1 counted by the winding of its image curve;
  - ∫ dx/(1 + x⁴) on [−R, R] approaching the residue value π/√2, with tail about 2/(3R³).
- **Verified independently.** The checker recomputes all 70 numeric answers, 32 prose statements, 66 lab-game list items, every slider and every experiment model; 223 of 223 checks agree (`docs/verification/complex_analysis_check.py`; report `docs/verification/complex-analysis.md`).

## 2.0.0-m22 — 2026-12-03 (Real Analysis at the full standard)

### Added
- **Real Analysis** is now a built-in course, with 6 units and 22 topics. It covers:
  - ordered fields, the completeness axiom, suprema and infima, and the Archimedean property;
  - convergence, the monotone convergence theorem, subsequences and Bolzano–Weierstrass, and Cauchy sequences;
  - ε–δ limits, continuity, the intermediate and extreme value theorems, and uniform continuity;
  - the derivative as a limit, the mean value theorem and Taylor’s theorem;
  - Darboux sums, integrability criteria and the fundamental theorem of calculus;
  - pointwise and uniform convergence, power series and Weierstrass approximation.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Every topic cites sections of Lebl’s free *Basic Analysis I: Introduction to Real Analysis*.
- **22 real-analysis lab games**. Among them:
  - minimise x + 1/x, trap √2 by bisection, find a least upper bound and a fraction in a gap;
  - find N, run the Babylonian square root, hunt subsequential limits and measure the harmonic gap;
  - choose δ, fill a hole, bisect for a root and watch δ shrink near 0;
  - shrink a secant, find the parallel tangent and count the terms for e;
  - squeeze Darboux sums, move a step and find the Fresnel peak;
  - see where xⁿ lags, meet a uniform deadline, differentiate the geometric series and build Bernstein polynomials.
- **Three hands-on experiments**:
  - upper and lower Darboux sums trapping ∫₀¹ e^(−x²);
  - partial sums of the Leibniz series, with error about 1/N;
  - Bernstein polynomials rounding the corner of |x − ½|, with error about 1/√(2πn).
- **Verified independently.** The checker recomputes all 110 numeric answers, 39 prose statements, 85 lab-game list items, every slider and every experiment model; 313 of 313 checks agree (`docs/verification/real_analysis_check.py`; report `docs/verification/real-analysis.md`).

## 2.0.0-m21 — 2026-12-03 (Differential Geometry at the full standard)

### Added
- **Differential Geometry** is now a built-in course, with 5 units and 18 topics. It covers:
  - arclength, curvature and torsion, and global results for curves;
  - surfaces, the first fundamental form and map projections;
  - the second fundamental form, Gaussian and mean curvature, the Theorema Egregium, geodesics and Gauss–Bonnet;
  - manifolds, tangent vectors, tensors and differential forms;
  - Riemannian metrics, the hyperbolic plane, parallel transport and the curvature tensors of general relativity.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Units 1–3 cite sections of Shifrin’s free *Differential Geometry: A First Course in Curves and Surfaces*; units 4–5 cite chapters of Carroll’s *Lecture Notes on General Relativity*.
- **18 differential-geometry lab games**. Among them:
  - measure a hanging chain, fit an osculating circle, twist a helix and fence a field;
  - shrink parallels, compare a doughnut with a ball, and strike the mapmaker’s bargain;
  - turn a cutting plane, walk round a torus, use an ant’s tape measure, unroll a cylinder and draw triangles on a globe;
  - project the circle, find a level direction and measure with a 2-form;
  - climb the hyperbolic half-plane, time Foucault’s pendulum and count curvature components.
- **Three hands-on experiments**:
  - inscribed polygons measuring an ellipse, against the arclength integral;
  - spherical triangles weighed with 20,000 random points, against their angle excess;
  - parallel transport round circles of latitude, against the enclosed area.
- **Verified independently.** The checker recomputes all 90 numeric answers, 52 prose statements, 62 lab-game list items, every slider and every experiment model; 276 of 276 checks agree (`docs/verification/differential_geometry_check.py`; report `docs/verification/differential-geometry.md`).

## 2.0.0-m20 — 2026-12-03 (Topology at the full standard)

### Added
- **Topology** is now a built-in course, with 5 units and 19 topics. It runs from open sets, bases, closure and the separation axioms, through continuous maps, homeomorphisms, subspaces, products and quotients, compactness, Heine–Borel, connectedness and cut points, to metric spaces, completeness and the contraction mapping theorem, Hamming and edit distances, and finally homotopy, the fundamental group, winding numbers, covering spaces and the classification of surfaces.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Units 1–4 cite chapters of Schlicker’s free *Topology: An Inquiry-Based Approach*; unit 5 cites chapter 0 and the sections of chapter 1 of Hatcher’s free *Algebraic Topology*.
- **19 topology lab games**. Among them:
  - count the topologies on a small set, probe closures and separate points;
  - mend a jump, stretch an interval onto the line and glue squares into surfaces;
  - find a maximum, build the Cantor set, bisect for a root and cut a circle;
  - reshape unit balls, iterate to a fixed point and correct errors;
  - shrink loops, count zeros by winding, stack covering sheets and take an Euler census.
- **Three hands-on experiments**:
  - every topology on a 1- to 4-point set, enumerated and checked for T₀;
  - the Cantor set built by the chaos game, with its box-counting dimension;
  - the [7, 4] Hamming code over a noisy channel, against the exact error rate.
- **Verified independently.** The checker recomputes all 95 numeric answers, the prose statements and lab-game lists, every slider and every experiment model (`docs/verification/topology_check.py`; report `docs/verification/topology.md`).

## 2.0.0-m19 — 2026-12-03 (Number Theory at the full standard)

### Added
- **Number Theory** is now a built-in course, with 4 units and 14 topics. It runs from the division algorithm, Euclid’s algorithm, unique factorisation and the distribution of primes, through modular arithmetic, linear congruences, the Chinese remainder theorem and the theorems of Fermat, Euler and Wilson, to multiplicative functions, primitive roots and quadratic reciprocity, and finally Diophantine equations, continued fractions and RSA.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Each topic cites chapters of Raji’s free *Elementary Number Theory*, and of Judson’s *Abstract Algebra* where it covers the same ground.
- **14 number theory lab games**. Among them:
  - convert 2026 to base 7, climb Euclid’s staircase and sieve for divisor counts;
  - cast out nines, hunt modular inverses and open a Chinese-remainder lock;
  - search for perfect numbers, test generators mod 13 and find square roots mod 13;
  - pay with stamps, climb the Pell ladder and build a toy RSA key.
- **Three hands-on experiments**:
  - the prime race between the classes 1 and 3 mod 4, up to a million;
  - the chance that two random numbers are coprime, against 6/π²;
  - how often Fermat’s test is fooled by 91, 341 and the Carmichael numbers 561 and 1,105.
- **Verified independently.** The checker recomputes all 70 numeric answers, 92 statements in prose, every lab-game slider and every experiment model, using brute-force search, SymPy’s number theory and continued fractions, and a NumPy totient sieve. All 229 checks agree (`docs/verification/number_theory_check.py`; report `docs/verification/number-theory.md`).

## 2.0.0-m18 — 2026-12-03 (Abstract Algebra at the full standard)

### Added
- **Abstract Algebra** is now a built-in course, with 5 units and 20 topics. It runs from the group axioms, subgroups, cyclic and permutation groups and Lagrange’s theorem, through homomorphisms, normal subgroups, quotients and the isomorphism theorems, group actions, Burnside’s lemma, the Sylow theorems and finite abelian groups, to rings, ideals, polynomial rings, integral domains and unique factorisation, and finally field extensions, finite fields, the Galois correspondence and the insolvability of the quintic.
  - Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game.
  - Each topic cites chapters of Judson’s free *Abstract Algebra: Theory and Applications*.
- **20 algebra lab games**. Among them:
  - find element orders on a clock and count subgroups and generators;
  - restore a shuffled deck, run Fermat’s little theorem and forge homomorphisms;
  - sort conjugacy classes, build quotients, count necklaces and run a Sylow census;
  - find square roots mod 7, factor Gaussian integers and climb a tower of fields;
  - forge finite fields, match a Galois lattice, and chase a root of a quintic that has no formula.
- **Three hands-on experiments**:
  - counting necklaces by brute force against Burnside’s lemma;
  - hunting primitive roots mod p against φ(p − 1)/(p − 1);
  - measuring how often random elements of S₃, D₄, S₄ and S₅ commute against k(G)/|G|.
- **Verified independently.** The checker recomputes all 100 numeric answers, 42 statements in prose, every lab-game slider and every experiment model. It uses brute-force enumeration, SymPy permutation groups, polynomial factorisation over ℤₚ, minimal polynomials and a hand-built GF(81). All 230 checks agree (`docs/verification/abstract_algebra_check.py`; report `docs/verification/abstract-algebra.md`).

## 2.0.0-m17 — 2026-12-03 (Foundations of Mathematics at the full standard)

### Added
- **Foundations of Mathematics** is now a built-in course: 4 units and 17 topics. They run from propositions, quantifiers and the main proof methods (direct, contrapositive, contradiction, induction) through sets, relations, functions and cardinality, the number systems from the integers to the complex numbers, and a review of polynomials, exponentials, logarithms, trigonometry and sigma notation. Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game. Each topic cites chapters of Hammack’s free *Book of Proof* or sections of OpenStax *Precalculus 2e*.
- **17 foundations lab games**. In them you size truth tables, hunt counterexamples, find where $n^2+n+41$ stops being prime, apply the pigeonhole principle, balance a Venn diagram, count partitions and injections, walk Cantor’s diagonal, run Euclid’s algorithm, find repeating decimals, bisect towards √2, rotate complex numbers, find the roots of a cubic, set a doubling rate, read the unit circle and sum geometric series.
- **Three hands-on experiments**:
  - the sieve of Eratosthenes up to 100,000, against the prime number theorem’s density 1/ln N;
  - the average number of steps of Euclid’s algorithm on 2,000 random pairs, against the logarithmic law (12 ln 2/π²) ln N;
  - compound interest approaching e as the compounding gets finer, with the gap shrinking like e/(2n).
- **Verified independently.** The script recomputes all 85 numeric answers, 21 numbers in prose, every lab-game slider and every experiment model. It uses truth tables, brute-force enumeration, SymPy, exact fractions, complex arithmetic and an independent simulation. All 193 checks agree (`docs/verification/foundations_of_mathematics_check.py`; report `docs/verification/foundations-of-mathematics.md`).

## 2.0.0-m16 — 2026-12-03 (Probability Theory at the full standard)

### Added
- **Probability Theory** is now a built-in course: 8 units and 28 topics, from sample spaces, counting and Bayes’ theorem through random variables, the standard distributions, joint distributions, expectation, moment-generating functions and conditional expectation, to the limit theorems and Markov chains. Every topic has a study note, a two-step guided activity, six questions (three numeric, then concept, transfer and interpretation) and a lab game. Each topic cites chapters of Grinstead & Snell’s free *Introduction to Probability* and, where it applies, MIT 18.05 readings.
- **28 probability lab games**: count the outcomes of two dice, balance a Venn ledger, find the birthday crossover, tune a fault detector until half its flags are real, normalise mass functions and densities, shade normal tails, mix beta priors, balance a PMF on a fulcrum, set Chebyshev half-widths, and forecast the weather with a Markov chain.
- **Three hands-on experiments**: shared birthdays in 2,000 simulated rooms against the exact product; the central limit theorem with dice, against the continuity-corrected normal and the exact convolution; and the gambler’s ruin for fair and biased bets, against the ruin formula and the expected game length.
- **Verified independently.** All 140 numeric answers, 12 numbers in prose, every lab-game slider and every experiment model are recomputed by enumeration, SciPy, numerical integration, Markov-chain linear algebra and simulation (279/279 agree, `docs/verification/probability_theory_check.py`; report `docs/verification/probability-theory.md`).

## 2.0.0-m15 — 2026-12-03 (hands-on experiments for the mathematics courses)

### Added
- **Nine hands-on experiments**, three for each mathematics course. Each runs a real computation in the browser.
  - **Linear Algebra**:
    - count power-iteration steps against the eigenvalue ratio;
    - watch correct digits vanish when solving with Hilbert matrices as the condition number grows;
    - send a random surfer through a small web and compare it with the PageRank eigenvector.
  - **Multivariable Calculus**:
    - estimate the volume of two crossed cylinders by Monte Carlo against 16/3;
    - tune gradient descent in a stretched bowl and see the condition number slow it down;
    - check Green’s theorem around polygons and watch them close in on the disc.
  - **Differential Equations**:
    - measure predator–prey cycles against the linearised period;
    - sweep a driven oscillator through resonance;
    - follow an SIR outbreak to its final size and test the final-size equation.
- **Verified independently.** Every model is recomputed with NumPy and SciPy from the same seeded inputs (343/343 agree, `docs/verification/math_practicals_check.py`; report `docs/verification/math-practicals.md`).

### Fixed
- On a phone, long linked-topic names on an experiment page and long answer options in an experiment step no longer run off the screen; they wrap.

## 2.0.0-m14 — 2026-12-03 (History of Philosophy at the full standard)

### Added
- **History of Philosophy** is now a built-in course: 12 units and 51 topics, read as a world conversation. It runs from the Presocratics, Socrates, Plato, Aristotle and the Hellenistic schools; through the Upanishads, Buddhism, Jainism, Nyāya–Vaiśeṣika and Vedānta; Confucius, Mencius, the Daoists, Mohists and Legalists, and Neo-Confucianism; al-Kindī, al-Fārābī, Ibn Sīnā, al-Ghazālī, Ibn Rushd and Ibn Khaldūn; Augustine, Boethius, Anselm, Aquinas and Ockham; Descartes, Spinoza, Leibniz and the British empiricists; and the social contract, Rousseau, Kant and Wollstonecraft. It continues with Fichte, Schelling, Hegel, Schopenhauer and Marx; Kierkegaard, Nietzsche, Sartre, Beauvoir and Camus; Husserl, Heidegger and Merleau-Ponty; Frege, Russell, Wittgenstein, the logical positivists, Quine and ordinary-language philosophy; and ends with philosophy of mind, feminist philosophy, Africana and decolonial philosophy, and applied ethics. Every topic is studied under the same seven headings (context, central question, key ideas, an argument, primary texts, objections and debates, connections). Each also has a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **51 philosophy lab games**: put thinkers in order of birth, set a year on a dial, match ideas to thinkers, sort sayings into schools and judgements into Kant’s classes, test syllogisms, rebuild arguments step by step, and work the numbers behind the ideas. These include Jain combinations, the well-field share, Fortune’s wheel, Laplace’s rule, Bayes’ rule, the jury theorem, surplus value, truth tables and QALYs.
- **Three hands-on experiments**:
  - check 500 random argument forms row by row and watch validity become rare as atoms are added;
  - run a prisoner’s dilemma tournament to see when tit for tat beats always defect (Hobbes’s state of nature);
  - simulate 2,000 juries to test Condorcet’s jury theorem (Rousseau’s general will).
- **Verified against sources.** Every date used in a numeric answer or a lab game (82 people and events) was checked on 2026-12-03 against named pages. All 255 numeric answers, every chronology round, every dial and the three experiment models are recomputed (518/518 agree, `docs/verification/history_of_philosophy_check.py`). Each topic cites its Stanford Encyclopedia of Philosophy entries by title and address (111 entries, each confirmed), as well as the pages used to check its dates. Dates and details in the prose that were not checked are listed in the report, `docs/verification/history-of-philosophy.md`.
- The catalog course *History of Philosophy* now opens the live course, so every priority course in the catalog is now built. Content pack 22 adds it to saved data without touching existing progress.

## 2.0.0-m13 — 2026-12-03 (World History at the full standard)

### Added
- **World History** is now a built-in course: 8 units and 33 periods, from human evolution, migration out of Africa and the Neolithic, through Mesopotamia, Egypt, the Indus, early China and ancient Africa, Greece, Rome, the ancient Americas, classical India and the great religious traditions, medieval Africa, Asia and Europe, the Islamic Golden Age, the Mongols and the trade networks, the Renaissance, the Scientific Revolution, the early modern empires, colonialism and the Enlightenment, industrialisation, the Atlantic revolutions and imperialism, to the two world wars, the Cold War, decolonisation and the world since 1991. Every period is read through the same nine lenses (regional context, political systems, economic structures, social organisation, science and technology, culture and art, primary sources, historical debates and multiple perspectives) and has a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game. The topics on the slave trade and on the Second World War and the Holocaust carry a content note.
- **33 history lab games**: order events, place them on a timeline dial, match texts, scholars and states, sort evidence and institutions, and work the numbers historians use (radiocarbon half-lives, the Mesoamerican Calendar Round, the toll of the Middle Passage, compound growth in the Industrial Revolution).
- **Three hands-on experiments on historical method**: date samples with carbon-14 and watch precision fall with age, cross-date a beam against a tree-ring chronology and see how often short samples are dated wrongly, and follow a model society’s documents through the centuries to measure how the surviving archive over-represents its elite.
- **Verified against sources.** Every date used in a numeric answer (137 of them) was checked on 2026-12-03 against named Wikipedia pages, and all 165 numeric answers, the lab-game targets and the experiment models are recomputed (409/409 agree, `docs/verification/world_history_check.py`). Each period cites OpenStax World History Volume 1 or 2 by title (CC BY-NC-SA 4.0, no text copied) and the pages used to check its dates. Dates that appear only in the prose and were not checked are listed in the report, `docs/verification/world-history.md`.
- The catalog course *World History* now opens the live course, and the Laboratory has a **History** shelf. Content pack 21 adds it to saved data without touching existing progress.

## 2.0.0-m12 — 2026-12-03 (Research Methodology at the full standard)

### Added
- **Research Methodology** is now a built-in course: 10 units and 35 topics, from kinds of research, the research cycle and paradigms of evidence, through turning a topic into an answerable question (FINER, PICO) and statistical investigative questions, searching databases, reading papers in passes, systematic reviews and meta-analysis and source management, hypotheses, variables (confounders, mediators, moderators) and models, experimental, observational and qualitative designs, sampling and power, validity and reliability, measurement and survey design, protocols and lab notebooks, data management plans and FAIR data, choosing an analysis, p-values, effect sizes and multiple testing, thematic and content analysis, honest figures, results against discussion, limitations and the E-value, drawing conclusions, writing the paper, figures and tables, citation, talks and posters, to ethics approval and consent, reproducibility, open science, and integrity and reflection. Every topic has study notes with runnable Python, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **35 research methods lab games**, most with a live plot: size a sample for a standard error or a margin of error, find the prior odds that make a significant result believable, see losses compound across the research cycle, recruit within a deadline, set an effect size for 80% power, inflate a sample for clustering, trade recall against precision in a search, pool two studies, control false positives, split a total effect into direct and indirect paths, correct agreement for chance, lengthen a scale until it is reliable, plan backups and storage, watch familywise error grow, read a p-value off a confidence interval, compute an E-value, make a trivial effect “significant” with a huge sample, size figures and poster text, see how many people a trial needs to notice a rare harm, and size a replication.
- **Three hands-on experiments that simulate real studies**: run 400 studies at five sample sizes and watch power rise while significant small studies exaggerate the effect; run 2,000 studies of an effect that does not exist and see peeking at the data push false positives from 5% to about 25%; and measure two correlated traits with unreliable instruments to see the correlation shrink, then correct it.
- **Verified by running it.** Every code block is executed and its output compared, and every numeric answer, lab-game target and experiment model is recomputed independently (254/254 agree, `docs/verification/research_methodology_check.py`). Each topic cites original papers, 72 of them with DOIs checked against Crossref, plus the EQUATOR Network library for reporting guidelines. Report: `docs/verification/research-methodology.md`.
- The catalog course *Research Methodology* now opens the live course, and the Laboratory has a **Research** shelf. Content pack 20 adds it to saved data without touching existing progress.

## 2.0.0-m11 — 2026-12-03 (Machine Learning at the full standard)

### Added
- **Machine Learning** is now a built-in course: 10 units and 36 topics, from supervised and unsupervised learning, training, validation and test sets, loss functions and the bias–variance trade-off, through dataset exploration, preprocessing pipelines, feature engineering and missing data, linear regression, gradient descent, ridge and lasso, logistic regression, k-nearest neighbours, decision trees and naive Bayes, cross-validation, precision and recall, ROC curves and model comparison, support vector machines, kernels and Gaussian processes, random forests and boosting, k-means, hierarchical clustering, Gaussian mixtures and PCA, the perceptron, multilayer networks, backpropagation and training dynamics, to fairness, interpretability and data ethics and privacy. Every algorithm is written once from scratch and then used from scikit-learn. Every topic has study notes with runnable code, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **36 machine learning lab games**, many with a live plot: size a test set for a given standard error, find the minimiser of squared and absolute loss, pick the complexity at the bottom of a U-shaped curve, tune a gradient-descent rate, set a ridge penalty, choose a polynomial degree from a validation curve, hit a target probability, measure the curse of dimensionality, set a cost-based threshold, reach an AUC, pass McNemar’s test, size an SVM margin, read a GP’s uncertainty, plan a forest, place a k-means centre, cut a dendrogram, set a GMM responsibility, count network weights, choose He initialisation and set a differential-privacy budget.
- **Three hands-on experiments that run real learners**: choose k for nearest neighbours on noisy half-moons and watch validation accuracy rise and fall, run gradient descent at five learning rates from crawling to divergence, and sweep a decision threshold to trade recall for precision on imbalanced data.
- **Verified by running it.** Every code block in the notes is executed and its output compared, and every numeric answer, lab-game target and experiment model is recomputed, many with scikit-learn (291/291 agree, `docs/verification/machine_learning_check.py`). Each topic cites its sections of the scikit-learn User Guide and original papers, 79 of them with DOIs checked against Crossref. Report: `docs/verification/machine-learning.md`.
- The catalog course *Machine Learning* now opens the live course. Content pack 19 adds it to saved data without touching existing progress.

## 2.0.0-m10 — 2026-12-03 (Scientific Computing at the full standard; saving fixed)

### Fixed
- **Progress is saved again.** With content pack 17 the built-in lessons and questions grew past the browser’s storage limit (about 5.2 million characters in Chrome), so saving stopped with “Browser storage is full”, and progress made after that update was not stored. Built-in content is now saved as a list of unchanged item ids plus the full text of anything you created or edited, about 0.7 MB in all, and progress, notes and settings are written first. Older saves are still read.

### Added
- **Scientific Computing (Python)** is now a built-in course: 8 units and 28 topics, from notebooks and scripts, NumPy arrays, vectorisation, broadcasting and performance, through Matplotlib figures, plots and publication-quality figures, root finding, quadrature, interpolation and linear algebra with SciPy, Euler and Runge–Kutta by hand, solve_ivp, stiff systems and phase portraits, random numbers and seeds, Monte Carlo integration and stochastic simulation (random walks, branching processes, the Gillespie algorithm), pandas, data cleaning and scientific file formats, to least-squares fitting, parameter uncertainty, model comparison, project structure, version control for research, environments and testing scientific code. Every topic has study notes with runnable code, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **28 scientific computing lab games**, many with a live plot: choose linspace points, use Amdahl’s law, size a figure, read a half-life from a semilog slope, count bisection halvings, choose trapezoid intervals, budget Euler steps, find the stability edge of a stiff decay, place a predator–prey equilibrium, plan darts for π, find the offspring mean for a 20% extinction risk, minimise a residual sum of squares by hand and break even on AIC.
- **Three hands-on experiments that run real computations**: estimate π with up to a million seeded darts and watch the standard error fall like 1/√N, measure the orders of Euler’s method and RK4 against an exact solution, and fit a decay curve by least squares at four noise levels.
- **Verified by running it.** Every code block and Git session in the notes is executed and its output compared, and every numeric answer, lab-game target and experiment model is recomputed (224/224 agree, `docs/verification/scientific_computing_check.py`). Each topic cites its sections of the NumPy, SciPy, Matplotlib and pandas user guides and original papers, with every DOI checked against Crossref. Report: `docs/verification/scientific-computing.md`.
- The catalog course *Scientific Computing (Python)* now opens the live course. Content pack 18 adds it to saved data without touching existing progress.

## 2.0.0-m9 — 2026-12-02 (Programming Fundamentals at the full standard)

### Added
- **Programming Fundamentals (Python)** is now a built-in course: 8 units and 33 topics, from what a program is, running Python and notebooks, values, types and variables, through Booleans, conditionals, while and for loops, functions, parameters, scope and recursion, strings, lists, tuples, dictionaries, sets and comprehensions, files, CSV data, exceptions and debugging, classes, methods, modules and the standard library, testing, assertions, PEP 8 style and Git, to NumPy arrays, Matplotlib plots, simulating logistic growth and writing up results. Every topic has study notes with runnable code, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **Code blocks in lessons.** Lessons, questions and guided steps can now show fenced code blocks, rendered verbatim.
- **33 programming lab games**, most with a live plot: size a halving search, trace the Fibonacci swap, set a pass mark, double money with a while loop, count range passes, watch naive recursion explode, slice a word, filter with a comprehension, fix an off-by-one bug, add vectors with special methods, find where Euler’s method overshoots, choose linspace points, size a figure, match an exact solution and plan the number of simulation runs.
- **Computing** is a new discipline in the Laboratory, with **three hands-on experiments that run real computations**: watch rounding error pile up as 0.1 is added up to a million times (the same doubles as Python), count the comparisons of linear and binary search on lists of up to a million items, and show that Euler’s method converges with error proportional to the step.
- **Verified by running it.** Every code block in the notes is executed and its output compared, every Git session is replayed in a scratch repository, and every numeric answer, lab-game target and experiment model is recomputed (260/260 agree, `docs/verification/programming_fundamentals_check.py`). Each topic cites its sections of the official Python Tutorial, *Think Python* chapter titles, PEP 8 and original papers, 27 of them checked against Crossref. Report: `docs/verification/programming-fundamentals.md`.
- The catalog course *Programming Fundamentals (Python)* now opens the live course. Content pack 17 adds it to saved data without touching existing progress.

## 2.0.0-m8 — 2026-12-02 (Computational Neuroscience at the full standard)

### Added
- **Computational Neuroscience** is now a built-in course: 20 units and 40 topics, from neurons as computing elements, RC membranes and cable theory, the Nernst and GHK equations and the Hodgkin–Huxley model, through integrate-and-fire models, synaptic conductances, short-term plasticity and the Tsodyks–Markram model, Hebbian learning, STDP and homeostasis, neural and population coding, Fisher information, rate networks, Hopfield attractors, phase planes and synchrony, Poisson and channel noise, TD learning and the Bayesian brain, to network neuroscience and connectomics, models of neurodegeneration, neural data analysis (spike sorting, PCA, GLMs), numerical integration and simulators, and model fitting and comparison. Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **40 Computational Neuroscience lab games**, most with a live plot: build a logic neuron, charge the membrane, set the resting potential, open the sodium gate, watch Euler break, tune a firing rate, wait for synaptic recovery, fit U, find the principal component with Oja’s rule, explore the STDP window, find the most likely rate, cross the Hopf point, lock two rhythms, choose how far ahead TD looks, diffuse pathology on a connectome, set a spike threshold, fit a GLM weight and break even on AIC.
- **Three hands-on computational neuroscience experiments** in the Laboratory: measure the f–I curve of a model neuron with current steps, measure paired-pulse ratios at a depressing synapse across six intervals, and choose a spike-detection threshold that balances missed spikes against noise crossings.
- **Safety.** The two topics on neurodegeneration open with a safety notice (not medical advice; models cannot diagnose; 112 and UZEM 114).
- **Verified against sources.** Every numeric answer, worked example and lab-game target was recomputed independently (278/278 agree, `docs/verification/computational_neuroscience_check.py`): LIF, HH gating, synapses and Tsodyks–Markram trains by integrating the ODEs, the GHK potential by finding the zero of the total current, the cable by finite differences, and noise, Oja’s rule, TD learning and GLM fitting by simulation. A parser confirms that no note answer is left unchecked. Each topic cites section titles in Gerstner et al., *Neuronal Dynamics*, Neuromatch Academy tutorials (CC BY 4.0) and original papers, with 42 DOIs checked against Crossref. Report: `docs/verification/computational_neuroscience.md`.
- The catalog course *Computational Neuroscience* now opens the live course. Content pack 16 adds it to saved data without touching existing progress.

## 2.0.0-m7 — 2026-12-02 (Neuroscience at the full standard)

### Added
- **Neuroscience** is now a built-in course: 8 units and 33 topics, from the history and methods of neuroscience, the organisation of the nervous system, neurons, glia and neuroanatomy, through resting and action potentials, ion channels and myelination, synapses, transmitter release, receptors and transmitter systems, the senses (transduction, vision, hearing and balance, touch and pain, taste and smell), motor systems (reflexes, motor cortex, basal ganglia, cerebellum), development and plasticity (induction, axon guidance, critical periods, LTP and STDP), hormones, sleep, emotion and memory, to attention, language, decision making and consciousness. Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **33 Neuroscience lab games**, most with a live plot: time Helmholtz’s nerve impulse, set the potassium battery, open the K⁺ gates, find a channel’s 90% voltage, count quanta by failures, add up EPSPs, aim a population vector, release the basal ganglia brake, adapt the vestibulo-ocular reflex, read a growth-cone gradient, explore the STDP window, build sleep pressure, learn a reward, measure d′ and set a decision bound for 95% accuracy.
- **Three hands-on neuroscience experiments** in the Laboratory: measure the resting potential against extracellular K⁺ with a null galvanometer, measure ulnar nerve conduction velocity at four limb temperatures, and find two-point discrimination thresholds across the body with catch trials.
- **Safety.** Topics on transmitter systems, pain and the basal ganglia open with a safety notice (not medical advice; 112 and UZEM 114) and describe drugs only by mechanism.
- **Verified against sources.** Every numeric answer, worked example and lab-game target was recomputed independently (232/232 agree, `docs/verification/neuroscience_check.py`): the GHK potential by finding the zero of the total current, passive decay by solving the cable equation, summation, clearance and sleep pressure by integrating the ODEs, occupancy by mass-action kinetics, and drift–diffusion by Monte Carlo. Each topic lists its chapter and sections in Purves et al., *Neuroscience* (NCBI Bookshelf), OpenStax *Biology 2e* section titles, and the original papers, all 42 checked against Crossref. Report: `docs/verification/neuroscience.md`.
- The catalog course *Neuroscience* now opens the live course. Content pack 15 adds it to saved data without touching existing progress.

## 2.0.0-m6 — 2026-12-02 (Quantum Mechanics at the full standard)

### Added
- **Quantum Mechanics** is now a built-in course: 8 units and 33 topics, from blackbody radiation, the photoelectric effect, matter waves and the double slit, through wave functions, the Schrödinger equation (wells, the oscillator, wave packets, tunnelling), Dirac notation, Hermitian operators and commutators, angular momentum and hydrogen, spin, identical particles, perturbation theory and the variational principle, to measurement, density matrices, Bell’s theorem and interpretations. Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **33 Quantum Mechanics lab games**, most with a live plot: heat a star until it peaks in the green, find a stopping voltage, tune an electron’s wavelength, space two slits, normalise a wave function, squeeze an electron, size a box to glow orange, find the least-spreading packet, thicken a barrier to 1% transmission, fit carbon monoxide’s bond length from its microwave lines, tilt a spin on the Bloch circle, make a singlet, screen helium, time a π/2 pulse, freeze a state by watching it, and beat the Bell bound.
- **Three hands-on quantum experiments** in the Laboratory: measure h from stopping voltages with four LEDs, measure electron wavelengths in a graphite diffraction tube, and count single photons through two polarisers.
- **Verified against sources.** Every numeric answer, worked example and lab-game target was recomputed independently (237/237 agree, `docs/verification/quantum_mechanics_check.py`): energy levels by diagonalising finite-difference Hamiltonians, tunnelling by integrating the Schrödinger equation through the barrier, wave-packet spreading by FFT evolution, Rabi oscillations and the Zeno effect by direct simulation, and spin, Bell and density-matrix results with explicit matrices. Each topic lists its sections in OpenStax *University Physics Volume 3*, David Tong’s Cambridge notes and MIT 8.04/8.05/8.06, plus original papers checked against Crossref. Report: `docs/verification/quantum-mechanics.md`.
- The catalog course *Quantum Mechanics* now opens the live course. Content pack 14 adds it to saved data without touching existing progress.

## 2.0.0-m5 — 2026-12-02 (Classical Mechanics at the full standard)

### Added
- **Classical Mechanics** is now a built-in course: 7 units and 32 topics, from vector kinematics, Newton’s laws, drag and rotating frames through conservation laws and collisions, central forces and Kepler’s laws, rigid bodies and Euler’s equations, oscillations and normal modes, to Lagrangian mechanics (calculus of variations, constraints, Noether’s theorem) and Hamiltonian mechanics (phase space, Poisson brackets, Liouville’s theorem, canonical transformations). Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **32 Classical Mechanics lab games**, most with a live plot: aim a projectile, tilt a ramp until a block slips, place a Foucault pendulum, release a cart for a loop, steer an alpha particle past a nucleus, find the fast point on a rolling wheel, tune a body until it flips (the tennis-racket effect), spin a gyroscope, read a damped decay curve, find a resonance’s half-power point, couple two pendulums, bend light by least time, spin a bead up a hoop, launch a pendulum on its phase portrait and shear a patch of phase space.
- **Physics** is a new discipline in the Laboratory.
- **Three hands-on physics experiments** in the Laboratory: measure g by timing ten swings of a pendulum (and see what a large release angle does), find a spring constant from a balance and a ruler and compare the bounce period with 2π√(m/k), and tilt a ramp until a block slips to get μₛ, then time its slide to get μₖ for wood, rubber, felt and PTFE. Each states its model assumptions and links to its topics.
- **Verified against sources.** Every numeric answer, worked example and lab-game target was recomputed independently (290/290 agree, `docs/verification/classical_mechanics_check.py`): motion was integrated numerically, equations of motion were derived from Lagrangians with SymPy, and brackets and canonical maps were computed symbolically. Each topic lists its sections in OpenStax *University Physics Volume 1* and David Tong’s Cambridge lecture notes, plus original papers (Rutherford 1911, Noether 1918). Report: `docs/verification/classical-mechanics.md`.
- The catalog course *Classical Mechanics* now opens the live course. Content pack 13 adds it to saved data without touching existing progress.

## 2.0.0-m4 — 2026-12-02 (Differential Equations at the full standard)

### Added
- **Differential Equations** is now a built-in course: 7 units and 34 topics, from modelling and direction fields through separable, linear and exact equations, oscillators and resonance, linear systems and the matrix exponential, phase portraits, linearisation, Lyapunov functions and limit cycles, Laplace transforms, Fourier series, and the heat, wave and Laplace equations. Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **34 Differential Equations lab games**, most with a live plot. For example: walk Euler’s method towards the exact curve, damp an oscillator until it stops ringing, hunt the resonance peak, find an eigenvector line, shrink a spiral, build a rotation from the exponential series, set an epidemic’s doubling time, grow a limit cycle, slide a convolution window, find the Gibbs peak, shoot for an eigenvalue and tune a guitar string.
- **Verified against sources.** Every numeric answer, worked example and lab-game target was recomputed independently (317/317 agree, `docs/verification/differential_equations_check.py`). The checks used numerical ODE solutions, transforms from their definitions, finite-difference PDE solvers and series sums, and avoided the closed forms in the notes. Each topic lists its sections in Lebl’s *Notes on Diffy Qs* and its MIT 18.03SC sessions, plus original papers for applied claims. Report: `docs/verification/differential-equations.md`.
- The catalog course *Differential Equations* now opens the live course. Content pack 12 adds it to saved data without touching existing progress.

## 2.0.0-m3 — 2026-12-02 (Multivariable Calculus at the full standard)

### Added
- **Multivariable Calculus** is now a built-in course: 8 units and 37 topics, from vectors in space through partial derivatives, the Jacobian and Hessian, optimisation and Lagrange multipliers, multiple integrals and change of variables, to line and surface integrals and the theorems of Green, Stokes and Gauss. Every topic has study notes, a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **37 Multivariable Calculus lab games**, most with a live plot: turn a compass to the direction of steepest ascent, slide along a circle until a level line touches it (Lagrange), split a hill’s volume in polar coordinates, balance a tetrahedron, ride a whirlpool field, make a field conservative, tilt a net in a stream, size a loop with Stokes’ theorem.
- **Verified against sources**: every numeric answer, worked example and lab-game target recomputed independently with SymPy, NumPy and SciPy, using a different route from the notes wherever possible (310/310 agree, `docs/verification/multivariable_calculus_check.py`). Each topic lists its sections in OpenStax *Calculus Volume 3* and its MIT 18.02SC sessions, plus original papers for applied claims. Report: `docs/verification/multivariable-calculus.md`.
- The catalog course *Multivariable Calculus* now opens the live course. Content pack 11 adds it to saved data without touching existing progress.

### Fixed
- The Linear Algebra verification report and per-topic sources (commit after PR #11 was merged) are now included.

## 2.0.0-m2 — 2026-12-02 (Linear Algebra, the first university course at the full standard)

### Added
- **Linear Algebra** is now a built-in course: 8 units and 38 topics, from row reduction to the SVD and principal component analysis. Every topic has study notes (core idea, key terms, formulas, a worked example, a common mistake, a “going further” extension), a two-step guided activity, six questions (including a transfer and an interpretation question) and a lab game.
- **38 Linear Algebra lab games**, 15 of them with a live plot: turn a vector until it becomes an eigenvector, close a spiral of complex eigenvalues, set a fecundity so a population is stable, fit a least-squares line by hand, find the direction of greatest stretch (σ₁) and the first principal component of a point cloud.
- **Verified against sources**: every numeric answer recomputed independently with NumPy (216/216 agree, `docs/verification/linear_algebra_check.py`), and every topic lists its sections in Strang (6th ed.), Hefferon and the MIT 18.06 lectures, plus original papers for applied claims. Report: `docs/verification/linear-algebra.md`.
- The catalog course *Linear Algebra* now opens the live course. Content pack 10 adds it to saved data without touching existing progress.

### Changed
- Lesson extensions are labelled “Beyond AP” only on AP courses; other courses show “Going further”.

## 2.0.0-m1 — 2026-12-02 (The Encyclopedic Academy, Milestone 1: the academic catalog)

### Added
- **Academic Catalog**: eight faculties, 34 departments and 208 courses (24 AP, 44 advanced pathways) as data, with faculty, department, course, concept and depth-level pages. Audit, plan and full report: `docs/V2-AUDIT-AND-PLAN.md`.
- **Topic-level curricula** for the priority courses: Linear Algebra, Multivariable Calculus, Differential Equations, Classical Mechanics, Quantum Mechanics, Neuroscience, Computational Neuroscience (20 modules), Programming Fundamentals and Scientific Computing in Python, Machine Learning, Research Methodology, World History (33 periods) and History of Philosophy. Unit outlines for every other course.
- **Add to My Academy**: copies any catalog course into an ordinary, fully editable subject. Department pages let you create your own course there.
- **Six depth levels** (Foundation to Research Level) on every course, with filters.
- **AP Academy** page: every AP course with its framework version and status.
- **Cross-course relations** (prerequisite, counterpart, goes further, applied in, draws on) shown both ways, and five concept bridges (neural dynamics, entropy, optimisation, consciousness, membrane transport).
- **Catalog search** across faculties, departments, courses, units, topics, concepts and your own subjects’ topics, with a depth filter.
- Four new engraving emblems (neural lattice, gear, balance, quill); the sidebar gains Academic Catalog and AP Academy.

### Changed
- **AP Statistics now follows the five-unit 2026–27 framework.** All 80 topics, lessons, questions and your progress move with it; topics removed from the exam become optional extensions. Content pack 9 migrates saved data and keeps your renames, notes and own topics.

## 0.10.0 — 2026-12-02 (every topic ready to master: AP Biology, AP Calculus BC, AP Statistics, Botany and Philosophy)

### Added
- **AP Biology, all 65 topics completed** to the same standard: key terms, a worked example, a common misconception, a “going deeper” extension, a step-by-step guided activity with hints, and two new questions (one application, one transfer). Every topic now has at least six questions, including a transfer question, so every mastery condition can be met from the topic’s own material.
- **AP Calculus BC, all 116 topics completed** the same way: key terms, a worked example, a common mistake, a "beyond AP" extension, a step-by-step activity and two new questions per topic, from pre-calculus foundations to the Lagrange error bound and power series.
- **AP Statistics, all 80 topics completed** the same way, from describing data to chi-square tests and inference for regression slopes.
- **Botany, all 38 topics completed** with worked examples, extensions, step-by-step activities and two new questions each. The pharmacognosy and toxicology units stay educational only: identification, chemistry, mechanisms, symptoms and safety, with no preparation or dosing.
- **Philosophy, all 46 topics completed**: each gains a “going deeper” extension, another guided step and two new questions, one of them applying the idea to a new case.
- Every study topic in every subject now meets the full standard (checked by the test suite).
- Lesson terms, example titles, misconception claims and extension titles now render maths.
- Content pack 8 merges this into saved data. Built-in lessons you never edited are refreshed; lessons you edited are kept and only gain the new questions.
- Tests: `src/tests/enrich.test.ts`.

## 0.9.0 — 2026-12-02 (25 new hands-on experiments)

### Added
- **25 new hands-on practicals** (30 in total), each a step-by-step bench game whose data come from your own technique:
  - Biology: floating leaf discs (light and photosynthesis), yeast respirometer, onion root-tip squash and mitotic index, fruit-fly crosses with χ², agar cubes and SA:V, bacterial transformation, mark–recapture.
  - Botany: leaf-pigment chromatography and Rf, bubble potometer, stomatal peels, gibberellin germination assay, a dichotomous key to four families.
  - Calculus: Newton’s law of cooling, the open box (optimisation), Euler’s method by hand, a Taylor polynomial tuner with the Lagrange bound, a ball on a ramp (s, v, a).
  - Statistics: ruler-drop reaction time (a real measurement of you, with a two-sample t-test), paper helicopters with regression, a sweet-colour χ² test, Buffon’s needle, arm span against height.
  - Philosophy: a truth-table workbench for five argument forms, the trolley laboratory, the veil of ignorance.
- New step types in the kit: **tune** (focus a microscope, set an angle, fit a coefficient by eye), **sort** (classify items into bins), **react** (catch a falling ruler after a random delay) and free stops; tap steps can draw custom specimens (cells, beetles, stomata, needles) and be blurred by poor focus.
- Every new practical is linked to 2–4 topics, so it shows in those topics’ Visual exploration tab. Content pack 7 merges the links into saved data.
- Tests: `src/tests/practicals2.test.ts` plays every condition of every new practical perfectly with three seeds and checks the data rows, plus model checks.

### Changed (all practicals, old and new)
- **Predict first**: most practicals ask for a prediction before the first run and check it once three conditions have data.
- **Bench objectives**: run every condition, repeat one three times, earn a gold run, commit a prediction, save to the notebook.
- **Replicate summary**: mean and SD per condition once a condition has been repeated.
- **Redo a step once** per run when it went badly, and short vibration feedback on tablets.
- Each run keeps one random specimen across its steps (a run seed), so what you count is what the outcome uses.
- Laboratory: hands-on experiments can be filtered by subject; the planned-bench lists now show only what is still to come.

## 0.8.0 — 2026-12-01 (Philosophy)

### Added
- **Philosophy**, a fifth built-in subject with nine units and 46 topics: the philosopher’s toolkit (branches, arguments, fallacies, thought experiments); ancient philosophy (Presocratics, Socrates and the Sophists, Plato, Aristotle, Stoics, Epicureans and Sceptics); medieval, Islamic and Renaissance philosophy (Augustine, Boethius, al-Kindi, al-Farabi, Ibn Sina, al-Ghazali, Ibn Rushd, Aquinas, Ockham, Machiavelli, Montaigne); early modern philosophy (rationalists, empiricists, Kant, the social contract); the modern movements (Hegel and Marx, utilitarianism, Schopenhauer, Kierkegaard and Nietzsche, existentialism, phenomenology, analytic philosophy, pragmatism, critical theory to postmodernism); metaphysics, free will, personal identity, knowledge, scepticism, mind and religion; ethics, metaethics, applied ethics, political philosophy and aesthetics; logic, philosophy of science and language, AI, and Chinese and Indian philosophy; and a reference room with a 59-term lexicon (plus Latin phrases) and a timeline of 64 philosophers.
- Short biographies of the philosophers inside the lessons where their ideas are taught (dates, places, a few facts of life, key works and views).
- 184 questions (four per topic, each with a transfer item), so every topic can reach Mastered.
- A topic bench for every Philosophy topic (46): argument workshops, fallacy hunts, philosopher–view matching, sorting ideas into schools, ordering arguments and histories, and slider rounds (Zeno’s paradox, Hume’s turkey, Bentham’s calculus, Singer’s challenge, the ship of Theseus, the difference principle, truth-table size).
- Twelve engraving-style philosophy plates as original SVG (tree of branches, argument map, the cave, square of opposition, Kant’s grid, dialectic, ship of Theseus, knowledge Venn, theories of mind, trolley, veil of ignorance, timeline) and an owl-of-Minerva emblem.
- Each lesson cites the Stanford Encyclopedia of Philosophy and Internet Encyclopedia of Philosophy entries it draws on (linked through each encyclopedia’s search), plus standard books.
- Content pack 6, so Philosophy merges into saved data without losing progress or edits.
- Tests: `src/tests/philosophy.test.ts` checks the structure, one note per topic, questions and benches, plates, sources, and that named philosophers, schools and branches are covered.

### Changed
- Tables written into lessons now show in full instead of inside a 260 px scroll box (the lexicon and timeline are long).

## 0.7.0 — 2026-12-01 (Botanics)

### Added
- **Botanics**, a fourth built-in subject with seven units and 38 topics: plant cells and tissues; roots, stems, leaves, flowers, fruits and seeds; photosynthesis, transport, nutrition, hormones, tropisms and defences; diversity, reproduction and taxonomy; pharmacognosy (crude drugs, biosynthesis, alkaloids, glycosides, phenolics, terpenoids, quality control); phytopharmacology (plant to medicine, mechanisms, herb–drug interactions, evidence and safety); and medicinal and poisonous plants.
- A detailed lesson for every Botanics topic, with key terms, worked examples, misconceptions, extensions and a quick check, plus 152 questions (four per topic, each including a transfer or interpretation item), so every topic can reach Mastered.
- A topic bench for every Botanics topic: 38 new games with sorting, ordering, matching, picking and slider rounds (Rf values, potometer rates, stomatal density, ash values, oil yield, therapeutic index, dose per body mass).
- Eighteen new engraving-style plates drawn as original SVG: plant cell, whole plant and meristems, tissue systems, root and stem sections, leaf section, guard cells, flower section, seed and fruit types, xylem and phloem transport, the land-plant tree, alternation of generations, biosynthetic routes, foxglove, willow, deadly nightshade, poppy capsule and a look-alike comparison.
- A `safety` lesson block, shown as a bordered notice. Every pharmacognosy, pharmacology and toxicology lesson opens with it: educational content, not medical advice, with emergency numbers (112; UZEM 114).
- Content pack 5: `applySeedPack` now merges a whole new built-in subject into saved data, so Botanics appears without losing existing progress or edits.
- Tests: `src/tests/botanics.test.ts` checks the subject structure, one note per topic, four questions with a transfer item per topic, that every plate referenced exists and is used, that the safety block is first on Units 5–7, and that no lesson contains preparation, extraction or dosing instructions. 655 tests pass.

### Notes
- Toxic-plant content is limited to identification, mechanism, symptoms, history and safety. It gives no method for preparing, extracting or dosing anything, and no human lethal doses.
- Sources are cited by name (OpenStax *Biology 2e*, *Raven Biology of Plants*, *Trease and Evans Pharmacognosy*, Heinrich's *Fundamentals of Pharmacognosy and Phytotherapy*, Dewick's *Medicinal Natural Products*, Nelson's *Handbook of Poisonous and Injurious Plants*). Lessons keep the "Authored · not independently verified" label.

## 0.6.0 — 2026-12-01 (Statistics)

### Added
- A topic bench for every AP Statistics topic (80). New slider rounds: drag a cut-off along a normal or χ² curve until a tail holds a target area (percentiles, p-values, critical values), dial a sample size until a standard error, margin of error or power hits a target while the sampling distribution narrows, and tilt a line through (x̄, ȳ) until the sum of squared residuals is smallest.
- 232 new Statistics questions. Every Statistics topic now has at least four independent questions, including a transfer or interpretation item. Numeric answers are computed in code from the data in the question.
- Tests now cover all three subjects: every topic has a bench, a lesson, four or more questions and a transfer item, and reaches Mastered for a simulated learner.

## 0.5.0 — 2026-12-01 (Calculus)

### Added
- A topic bench for every AP Calculus BC topic (116). Maths benches add three new kinds of slider round: slide a point along a graph to an answer (a root, an extremum, an inflection point, the Mean Value Theorem point), tilt a line until it is tangent, and drag an endpoint until an area or accumulation hits a target. Others build Riemann sums, Euler paths, partial sums, Taylor polynomials, slope fields and polar sweeps live as you move the slider.
- About 360 new Calculus questions. Every Calculus topic now has at least four independent questions, including a transfer or interpretation item. Numeric answers are computed in code (closed forms, Simpson's rule, Euler steps, partial sums), and non-integer answers state the decimal places expected.
- Tests now cover Calculus too: every topic has a bench, a lesson, four or more questions and a transfer item, and reaches Mastered for a simulated learner; every round is well formed and winnable.

## 0.4.0 — 2026-12-01 (Biology)

### Added
- Topic benches: a short hands-on game for every AP Biology topic (65). Each bench has three rounds of sorting cards into bins, putting steps in order, matching pairs, picking every correct card, or tuning a slider until a measured quantity hits a target, often with a live graph. Rounds are scored, explained afterwards, and give a bronze, silver or gold medal. Benches open first in each topic's Visual exploration tab, and the Laboratory lists them by unit with your medals.
- AP Biology 7.11 Extinction, which was missing, with a study note, quick check and four questions. Later Unit 7 topics are renumbered 7.12 and 7.13; their ids are unchanged, so progress is kept.
- 126 new Biology questions. Every Biology topic now has at least four independent questions, including at least one transfer or interpretation item, so Mastered needs the full four correct answers, a transfer item and a delayed retention check.
- Content pack 4: saved data gains the new topic (placed after Speciation), the new questions and the benches, without overwriting your edits or your own topic numbering.
- Tests: every Biology topic has a bench, a lesson, four or more questions and a transfer item; a simulated learner reaches Mastered on each topic, and answering only two questions does not; every bench round is well formed and winnable (a perfect score is reachable on each slider and the start position does not already win); the Extinction merge for older saves.

## 0.3.0 — 2026-12-01

### Added
- Study notes for every remaining topic: 255 new lessons across AP Biology, AP Calculus BC and AP Statistics (core idea, key terms, formulas, a worked example or common mistake where useful, and a short quick check), plus 319 new assessment items. Every study topic now has a lesson.
- OpenStax references for each subject (Biology for AP Courses, Calculus Volumes 1–2, Introductory Statistics 2e).
- Markdown tables and numbered lists in lessons.
- Content pack 3, so saved data picks up the new notes on next load.
- 6 tests: notes target real topics without replacing a full lesson, every topic has a lesson, unique question ids with valid answers, answer positions are spread, all maths parses in KaTeX, and no table row is split by a pipe inside maths.

## 0.2.0 — 2026-12-01

### Added
- Hands-on practicals: step-by-step bench games where every action (pour to a line, hold a water bath in range, grind, drag, time, read an instrument, count) is played with touch or mouse, scored, and fed into the measured result.
- Five practicals: Catalase Foam Tower, Potato Osmosis, Gel Electrophoresis, Bead Jar Sampling, Filling the Flask. Each builds a data set across runs, with a chart, analysis and notebook export.
- Content packs: new built-in lessons, questions and lab links are merged into existing saved data on load without overwriting the learner's edits.
- 8 tests for the practical models and the content-pack merge.

## 0.1.0 — 2026-12-01

First implementation (spec section 17).

### Added
- Visual identity: palette tokens, Cormorant Garamond headings with IBM Plex Sans body, SVG engraving defs (hatch patterns, rough-line filter), emblems and figure plates per page.
- Ten-section navigation with hash routing.
- Domain model and local persistence in split `localStorage` slices (`atelier.v1.*`) with schema version, undo stack, full JSON export / restore and per-subject export / import.
- Curriculum engine: editable six-level hierarchy, prerequisites with cycle checks, move / reorder / archive, outline paste-in that becomes a draft for review.
- Seed structures for AP Biology, AP Calculus BC (with a prerequisite Unit 0 and an ε–δ extension) and AP Statistics: 260 study topics.
- Five full lessons (derivative definition, Riemann sums, enzyme catalysis, central limit theorem, confidence intervals) with guided activities, and 32 assessment items with per-answer feedback.
- Mastery engine: six states derived from recorded evidence (independent accuracy, transfer items, delayed retention, review lapse). Reading a lesson never produces mastery.
- Recommendation engine (due reviews, unblocked next topics, weak spots).
- Five laboratory simulations that record trials to the notebook.
- Assessment sessions (diagnostic, topic, mixed review) with numeric tolerance, multiple choice, multi-select and self-assessed explanations scored against a rubric.
- Analytics page and configurable mastery criteria in Settings.
- 27 engine tests (seed integrity, numeric answer correctness, grading, mastery, curriculum operations, import/export).
- README, ARCHITECTURE, LIMITATIONS.
