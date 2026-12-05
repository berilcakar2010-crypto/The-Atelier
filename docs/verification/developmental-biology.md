# Developmental Biology: verification report

Date: 2026-12-05. Scope: the 14 topics of the built-in Developmental Biology course. That covers:
- the notes in `src/data/seed/notes/devA.ts` and `devB.ts`;
- the lab games in `src/bench/specs/dev1.ts` and `dev2.ts`;
- the three hands-on experiments in `src/practicals/experiments/dev.tsx`.

The catalog lists six units for this course but no topics. Each unit was given two topics, and units 1 and 4 a third, so that the clinical side of the subject — assisted reproduction and the critical periods of human pregnancy — is covered rather than left out.

## 1. Every numeric answer was recomputed independently

`docs/verification/developmental_biology_check.py` loads the course from the app itself (through `dump_dev_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Fertilisation and cleavage.**
  - Egg, sperm and fertilisation-envelope volumes come from the sphere formula; cleavage is iterated division by division rather than taken from 2ⁿ, and the number of cleavages needed to reach a size or a count is found by counting them.
  - The calcium wave's crossing time is root-found on distance = vt; the polyspermy share comes from SciPy's Poisson law.
- **Assisted reproduction.**
  - The fertile window is obtained by enumerating the days of a 28-day cycle on which conception is possible, not by adding 5 and 1.
  - The share of sperm that arrive is an exact rational fraction; the expected number of blastocysts is a sum of per-oocyte expectations; the cumulative live birth rate and the twin share come from SciPy's binomial law rather than from 1 − (1 − p)³ and p².
- **Axis formation.**
  - The arc swept by the cortex is integrated as ∫R dθ rather than taken from Rθ.
  - Free BMP is solved from the mass-action equilibrium instead of from the 1/(1 + I/K_d) form in the note.
- **Morphogens and patterning.**
  - Gradients are built from a finite-difference solution of D C″ = k C (a linear solve); the length scale is fitted to that solution, and thresholds and boundary positions are root-found on it, not read from λ = √(D/k).
  - Settling times are integrated as an ODE.
- **Organogenesis.**
  - Somite numbers, clock periods and wavefront speeds are root-found against each other.
  - Shh concentrations and digit boundaries come from the same finite-difference gradient.
- **Human pregnancy.**
  - The embryonic age is computed from the two dating conventions; the fall in neural tube defects and the anomaly rate per 1000 are exact fractions.
  - Every critical window is obtained by integrating a unit rate over the window rather than dividing two numbers, which is also how the slider target of 13.3 days is found.
- **Stem cells and regeneration.**
  - Pool growth over 50 divisions is iterated division by division; the share of cells receiving all four reprogramming factors comes from SciPy's binomial law.
- **Evo-devo.**
  - Hox combinations are counted; allometric exponents are taken from log-log slopes and from root-finding on 2^a, not from log₂ of a ratio.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **73 prose statements.** Among them the egg being 64 000 times the sperm by volume, a twelvefold calcium rise and a 12 s wave, 18 % polyspermy at λ = 0.2, 4096 cells after 12 cleavages and 11.9 μm cells after ten, a six-day fertile window and about one sperm in a million arriving, 3.5 blastocysts from 10 oocytes, 66 % over three cycles and twins 12 % of the time, a 314 μm cortical arc at 0.75° per minute, a quarter of the BMP free at 3 nM Noggin, λ = 131.6 μm at D = 10 μm²/s and a 10 % boundary at 303 μm, 67 μm somites at a 60-minute clock, a 280-day pregnancy with a 266-day embryo, weeks three to eight as 15 % of it and days 21 to 35 as 5 % of the embryonic period, 30 anomalies per 1000 and a 44 % fall in neural tube defects, a pool kept steady at p = 0.5, 0.81 % of cells receiving all four factors, 2¹³ = 8192 combinations, and a part growing 2.83 times when the body doubles at a = 1.5.
- **Lab-game list items.** 48 list checks. 5 are decided by computation: the order of inhibitor concentrations by free BMP, of morphogens by length scale, of clocks by total segmentation time, of cultures by colony number, and of exponents by growth factor. The other 43 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 14 sliders, including the two clinical ones, the script recomputes the target and finds the position that solves it. That position must score full marks on the game's own grid, and the starting position must not (42 checks).
- **Every experiment model** (59 checks).
  - **Fitting a morphogen gradient.** An exact Python port of the seeded run reproduces every fitted length scale. The model's predicted λ = √(D/k) agrees with an independent finite-difference solve to four figures (41.61, 93.04, 131.58 and 186.08 μm at D = 1, 5, 10 and 20 μm²/s), a NumPy ensemble of 400 noise realisations centres on it, and each seeded fit lies within 3 standard deviations of that ensemble (the largest is +2.23 sd, at D = 20).
  - **Clock and wavefront.** An exact port reproduces every mean somite length and its scatter. The mean equals the wavefront speed times the clock period (36.0, 72.0, 108.0 and 180.0 μm at 30, 60, 90 and 150 min), the predicted coefficient of variation is σ√2/(2π√w), and both the mean and the scatter of each seeded run lie within 3 standard deviations of a 400-embryo ensemble.
  - **Clone drift in a niche.** An exact port reproduces every clone count, mean clone size and loss rate. The expectation from iterating the Moran transition matrix agrees with the seeded runs, and clone loss falls from 44 % of runs at N = 4 to none at N = 16 and above.
  - The three prediction notes (λ grows as the square root of D; somite length tracks the clock period; small niches lose clones) are checked against the model.

Result: **292 of 292 checks agree** (70 numeric answers, 73 prose statements, 42 slider checks, 48 list checks and 59 experiment checks).

### Noted while writing
- **The fitted λ is biased upward at large D.** At D = 20 μm²/s the seeded fit gives 198.8 μm against a true 186.1 μm, because the 500 μm sampling span is only 2.7 length scales and the noise is multiplicative. The ensemble check is what shows the estimator itself is nearly unbiased (187.1 μm); the practical says the fit needs several length scales of data.
- **The clock's coefficient of variation is noisy.** With 20 somites it ranges from 1.95 to 3.90 % over these settings against a predicted 2.81 %, which is why the test checks it against an ensemble rather than against the formula.
- **Clone drift saturates.** At N = 4 nearly half the runs lose a clone in two generations, at N = 32 none do; beyond that the experiment would show nothing, so it stops at N = 32.
- **The clinical topics were added after the rest.** The course first stopped short of assisted reproduction and of human pregnancy. Both are now full topics with their own notes, guided steps, questions and lab game, and the mechanism is what is taught: neither topic gives advice for any individual.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app's References box. The mapping is in `src/data/seed/notes/devRefs.ts`.

- **Ajna Rivera, *Evolutionary Developmental Biology*,** University of the Pacific, https://bio.libretexts.org/Bookshelves/Evolutionary_Developmental_Biology/Book%3A_Evolutionary_Developmental_Biology_(Rivera). The LibreTexts page states CC BY-NC-SA 4.0. The book has no numbered sections, so it is cited by numbered chapter.
- **Mary Ann Clark, Matthew Douglas and Jung Choi, *Biology 2e*,** OpenStax, https://openstax.org/books/biology-2e/pages/preface. The preface says CC BY-NC-SA 4.0. Cited by numbered section.

| Unit | Rivera chapters | Biology 2e sections |
|---|---|---|
| 1 Fertilisation and Early Development | 1, 2 | 43.2, 43.3, 43.4, 43.7 |
| 2 Axis Formation | 3, 4 | 43.7 |
| 3 Morphogens and Patterning | 5 | — |
| 4 Organogenesis | 6, 7 | 43.5, 43.6, 43.7 |
| 5 Stem Cells and Regeneration | 8 | — |
| 6 Evo-Devo | 9, 10 | — |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No developmental biologist outside the project has reviewed them.
- **Sources are cited by chapter or section title only.** No chapter or section was read in full. Rivera's book is a short evo-devo text and Biology 2e is introductory, so several topics cite the nearest chapter with a note saying so: the segmentation clock, the French flag model, the stem cell niche, reprogramming and allometry are not named in any chapter or section title.
- **The clinical topics are mechanism, not medicine.** Assisted reproduction and the critical periods of pregnancy are taught as developmental biology with numbers attached. Nothing in them is advice for any individual, no treatment protocol is given, and the notes say so in the text.
- **Measured constants and data are taken as given:** a 120 μm sea-urchin egg and 3 μm sperm head, a 10 μm/s calcium wave, a 600 μm *Xenopus* egg rotating 30° in 40 minutes, a K_d of 1 nM for Noggin against BMP, D of 1–50 μm²/s and half-lives of 10–40 minutes for morphogens, a 90-minute human somite clock and 30-minute mouse clock, a 1.2 μm/min wavefront, a 24-hour oocyte and five-day sperm survival, typical IVF rates of 30 % per transfer and 35 % per embryo, a 40-week pregnancy with the neural tube closing by day 28, a 3 % major anomaly rate and a fall from 1.6 to 0.9 neural tube defects per 1000 under folate programmes.
- **Quoted facts are not recomputed:** which blocks to polyspermy are electrical and which cortical, the order of the stages of early development, which determinants are maternal and which zygotic, what the organizer grafts do, the three axes of the limb and what the AER, ZPA and dorsal ectoderm each control, the two repair-free routes to a mirror-image limb, which tissues regenerate in which animals, the four reprogramming factors, the homeodomain, colinearity, and which toolkit genes are shared across phyla.
- **Models stated in the notes:** synchronous cleavage with no growth, a sphere for every cell and every egg, synthesis–diffusion–degradation at steady state in one dimension with a point source, sharp thresholds for fate boundaries, a clock and wavefront with a constant period and speed, exponential and allometric growth laws, a Moran niche of fixed size with neutral competition, independent IVF cycles and independently implanting embryos, and critical windows treated as fixed intervals of a fixed-length development.
- **Checked by classification or stated data, 43 list checks:** 6 sorts of 6 items (the two blocks to polyspermy, maternal against zygotic products, what widens or narrows a fate domain, the two periods of pregnancy, what keeps a stem-cell pool steady, and what is shared across animals against what differs), 1 match of 5 pairs (the limb's signalling centres and the axis each controls), and 2 orders (the stages of early development, and the stages of an IVF cycle).
- **The experiments use idealised models.** The gradient is one-dimensional with a fixed source and no advection or receptor binding; the clock has Gaussian noise with no feedback between somites; the niche has a fixed size, neutral competition and non-overlapping generations.
