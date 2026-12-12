# Cognitive Neuroscience: verification report

Date: 2026-12-12. Scope: the 16 topics of the built-in Cognitive Neuroscience course. That covers:
- the notes in `src/data/seed/notes/cognA.ts`, `cognB.ts`, `cognC.ts` and `cognD.ts`;
- the lab games in `src/bench/specs/cogn1.ts` and `cogn2.ts`;
- the three hands-on experiments in `src/practicals/experiments/cogn.tsx`.

The catalog lists eight units for this course but no topics. Each unit was given two topics, which follows the catalog's own unit titles exactly and keeps the course at the sixteen-topic size used by the other eight-unit courses in the catalog.

## 1. What the course is about, and why that shapes the numbers

Cognitive neuroscience is the part of this catalog where the gap between what a study claims and what its measurement can support is widest, so the course is organised around measurement rather than around regions. Every unit carries numbers that decide what a claim can mean: the temporal and spatial resolutions of the methods and the ratio of 2000 between an EEG sample and a scanner repetition; a haemodynamic peak at 5.0 s and a Bonferroni threshold of |z| > 4.892 over 50 000 voxels; a cone Nyquist limit of 60 c/deg against a measured foveal acuity that matches it; a cortical magnification that falls by 3.86 between two and ten degrees; a cueing effect of 60 ms and a search slope of 25 ms per item with an absent-to-present ratio of exactly 2; a sparse-code overlap of 1.0 unit in 100 and a capacity of 803 bits; a sensitivity of 1.989 and a criterion of zero; a Zipf share of 45.5 % for a hundred words and a frequency effect of 30 ms per log unit; a capacity of 5.6 items and an n-back sensitivity drop of 1.644; a diffusion error rate of 38.23 % at a decision time of 0.628 s; effect sizes with the sample sizes they demand, 129 per group at *d* = 0.35 and 176 at 0.3; and a 52 % awareness check whose interval admits a *d′* of 0.41.

Three things were deliberately not done. No number is quoted without the baseline it is measured against — a decoding accuracy always carries its chance level, a hit rate always carries its false alarm rate, an effect size always carries its power. No region is said to perform a function on the strength of an activation. And where a familiar figure is a convention or a contested estimate rather than a measurement — the canonical haemodynamic response, "seven plus or minus two", the localisation of a function to a region, the reported effect sizes of subtle priming — the course says so and gives the better estimate.

## 2. Clinical material is in scope and carries one disclaimer, verbatim

Following the standing instruction that clinical content belongs in these courses, eleven of the sixteen topics carry clinical material, taught as mechanism with numbers: pre-surgical language mapping, visual agnosia, hemispatial neglect and extinction, patient H. M., the recognition-memory profile after selective hippocampal damage, developmental dyslexia, dopaminergic drugs and the inverted-U, anxiety and depression as measurable biases, implicit bias measures and their individual-level limits, disorders of consciousness, and REM sleep behaviour disorder against sleep paralysis. Each of those notes contains the exact phrase "not advice for any individual", and `src/tests/cognitiveNeuroscience.test.ts` asserts the phrase appears in exactly those eleven and in no others, so neither a new clinical passage without the disclaimer nor a stray disclaimer can be added silently.

## 3. Every numeric answer was recomputed independently

`docs/verification/cognitive_neuroscience_check.py` loads the course from the app itself (through `dump_cogn_notes.ts`). Wherever possible a number is recomputed by a route the course does not take:

- **A different numerical basis for the whole of signal detection.** The application computes normal tail probabilities with the Abramowitz–Stegun 7.1.26 approximation and quantiles with Acklam's rational approximation. The checker uses SciPy's own `norm` throughout, so every *d′*, criterion, Bonferroni threshold, power figure and forced-choice conversion in the course is verified against an independent implementation rather than against the same arithmetic twice.
- **The exact t and noncentral t.** The Crawford–Howell statistic is checked against SciPy's `t` distribution for its p value as well as its value, and the power of a two-group test is computed from the noncentral t (0.152 at twenty per group for *d* = 0.3) rather than from the normal approximation the course quotes for sample size.
- **Harmonic numbers summed exactly.** The application uses the asymptotic expansion ln *N* + γ + 1/2*N* − 1/12*N*² for the Zipf normalisation; the checker sums 1/*i* term by term to 50 000. The two agree to better than 10⁻¹⁰, which is what the expansion is for, and the agreement is now a check rather than an assumption.
- **An exact integer binomial for the sparse-code capacity.** `math.comb(10000, 100)` is computed as an exact integer and then logged, where a log-gamma sum would have shared a failure mode with the course's own arithmetic. The dense comparison, 7213 bits for 2000 active, is obtained the same way.
- **Catalan numbers by the recurrence.** The 132 bracketings of a seven-word sentence and the 4862 of a ten-word one are obtained from the convolution recurrence *C*ₙ = Σ *Cᵢ C*ₙ₋₁₋ᵢ, not from the binomial form the note quotes.
- **The haemodynamic response from SciPy's gamma density.** The application expands Γ(6) and Γ(16) itself for integer shapes. The checker builds the same kernel from `scipy.stats.gamma.pdf` and compares all 32 samples term by term to 10⁻¹², as well as the peak at 5.0 s and the −8.891 % undershoot.
- **The diffusion by two independent routes.** The error rate is re-derived from the hitting probability of a drifted Wiener process, (1 − e^(−2vz/s²))/(1 − e^(−2va/s²)) evaluated at *z* = *a*/2, which reduces to 1/(1 + e^(−k)) by a different algebraic path. The mean decision time is obtained by solving the boundary-value problem (s²/2)*T*″ + *vT*′ = −1 with *T*(0) = *T*(*a*) = 0 on a 200 001-point tridiagonal system, rather than from the tanh closed form the course uses; the two agree to better than 10⁻⁶ s at every boundary separation.
- **Wilson intervals twice.** The closed form is written out and then cross-checked against SciPy's `binomtest(...).proportion_ci(method='wilson')`, agreeing to 10⁻⁹ on both 52 of 100 and 520 of 1000.

All **80 of 80** numeric answers — two guided checks and three numeric questions in each of sixteen topics — are covered. The script fails if any is not.

## 4. Prose was checked too

A course is read as prose, so 180 statements from the notes' main text, worked examples, pitfalls and extensions were recomputed: every t statistic and p value in the double-dissociation example, the odds ratio interval of 0.81 to 22.5, the voxel arithmetic at both thresholds, the cone and magnification figures including the thirteenfold comparison against the fovea, the tuning responses at 15° and 30°, the template combinatorics, the cueing and bisection numbers, the search slopes before and after training, the sparse and dense overlap and capacity comparison, both groups' sensitivities and criteria in the memory example, the Zipf shares and both frequency-effect predictions, the surprisal and perplexity figures, the capacity estimates, both diffusion conditions and their differences, the odds ratios at both delays, the power and standard-error arithmetic behind the winner's curse, every bound of both Wilson intervals and the sensitivities they correspond to, and the sleep and dose–response figures.

**Four prose errors were found and corrected**, all of them digits typed rather than computed:

1. The Crawford–Howell statistic for patient B on repetition was stated as −3.347 where the correct value is **−3.346**; the numeric answer carried the same slip, at −3.3474 against −3.34594, and both were corrected.
2. The Bonferroni threshold for 200 000 voxels was stated as 5.07 in a lab game's explanation where it is **5.158**; corrected to 5.16.
3. The worked example in the attention topic said the patient's overall latencies were about 1.25 times the control's, predicting a cueing effect near 75 ms. The ratio from the stated latencies is **1.48**, predicting **89 ms**. Both figures were corrected in the example and in the question that repeats them. The argument is unaffected — 89 ms against an observed 370 ms is still decisive — but the number was wrong.
4. The extrapolated intercept after training was stated as 470 ms where 500 − 6 × 4 is **476**.

None of the four changed a conclusion, which is the usual case and is exactly why they survive without a checker.

## 5. The lab games were solved independently

All 16 games have a slider round and a list round. For each slider the checker recomputes the target by the independent route above, locates the solving position, and requires that the nearest point on the game's own grid scores at least 0.9 under the application's scoring rule while the dial's starting position scores less than 0.9. All 48 slider checks pass. The 76 list items are checked by classification or by their stated data: a sort round must assign every item to a declared bin, a match round must have distinct right-hand values so that the answer is forced, and an order round must have distinct steps.

## 6. The experiments were rebuilt in Python

**`fmri-design-jitter-efficiency`.** The whole 140-event convolution is rebuilt: the same Park–Miller stream from seed 4242, the same interval rescaling so that the train always spans 560 s with exactly 140 events placed, the kernel from SciPy's gamma densities, NumPy's convolution, and the mean of 40 realisations. The browser and Python agree to better than 10⁻⁹ on the efficiency and on its spread at every jitter: 1.716203 (spread 0, because the periodic design is deterministic), 2.312208, 3.662567 and 6.876430, a gain of **4.0068** for a reordering of the same events.

**`recognition-criterion-shift`.** Hit and false alarm rates are rebuilt from SciPy's normal survival function and compared to the application's, which uses the Abramowitz–Stegun approximation. They agree to within 2 × 10⁻⁵ percentage points, and the recovered sensitivity sits on the true 1.5 to better than 10⁻⁶ at every criterion. The checker also verifies the two properties that carry the teaching: hits and false alarms move in the same direction, and accuracy is non-monotone in the criterion at fixed sensitivity, peaking at the neutral point (77.337 %) and symmetric about it (74.653 % on both sides, agreeing to 10⁻⁹).

**`drift-boundary-speed-accuracy`.** Error rates are checked against the hitting-probability route to 10⁻⁹ and decision times against the boundary-value solution to 10⁻⁶ s, at all four boundary separations. The monotonicity in both directions is asserted, and so are the two summary figures: tripling the boundary buys **11.289** percentage points of accuracy and costs a factor of **8.672** in time.

## 7. Sources, and what they do and do not support

Three open books, each cited verbatim:

- **O'Reilly, Munakata, Frank, Hazy and contributors, *Computational Cognitive Neuroscience*, 5th edition** (`book.compcogneuro.org`), which the site states is "Licensed under CC-BY-4.0". **Licence conflict, disclosed:** the README of the book's source repository carries both "Licensed under CC-BY-4.0" and the phrase "All rights reserved" in the same passage. This course follows the explicit grant, quotes only chapter and section titles, and records the conflict here, in `cognRefs.ts`, in the course spec's own reference note and in LIMITATIONS. The book numbers its chapters but not its sections, so it is cited as `chapter N "Chapter Title" section "Section Title"`, and the course test accepts that form alongside the usual numbered-section form. Chapter and section titles were read verbatim from the repository markdown on 2026-12-12. Two chapter 6 section titles carry markdown emphasis asterisks on the page (`*What*`, `*Where/How*`); the asterisks are stripped, and the course test asserts both the stripped titles and the absence of any asterisk in a citation.
- **Hove and Martinez, *Biological Psychology*** on Social Sciences LibreTexts, "shared under a CC BY-NC-SA 4.0 license", cited by numbered section. Chapters 4, 8 and 10 were used and their section titles read verbatim.
- **OpenStax *Psychology 2e***, whose preface states a CC BY-NC-SA 4.0 licence, cited by numbered section. Chapters 4, 5, 7, 8, 10 and 12 were used and their section titles read from each chapter's own outline page.

The most restrictive declaration, CC BY-NC-SA 4.0, governs the combination. Wording, examples and questions are original.

**Six of the sixteen topics carry a note saying that no source names the subject in a chapter or section title**: the canonical haemodynamic response and design efficiency; the divided-attention search slope; signal detection theory and the power law of forgetting; the two-boundary diffusion model; the statistics of effect sizes, power and shrinkage; and the no-report and signal-detection designs for consciousness. In each case the citation gives the surrounding science and the model is written out in full in the note and recomputed in the checker. This is the honest position for a course that is quantitative about a literature whose open textbooks are not: none of the three books is a problem book, and two of them are introductory.

## 8. Checks run

| Check | Result |
| --- | --- |
| `python3 docs/verification/cognitive_neuroscience_check.py` | **445 of 445 checks passed**; 80 of 80 numeric answers recomputed; 180 prose statements; 76 list items |
| `npx tsc --noEmit -p .` | clean |
| `npx vitest run src/tests/cognitiveNeuroscience.test.ts` | 12 passed |
| `npx vitest run` (whole suite) | see the CHANGELOG entry for the count at this pack |
| `npm run build` | clean |
| Playwright smoke over the course's routes at 1280 px and 390 px | no console errors |

## 9. What this report does not claim

The checker verifies that every number in the course is correct and that every model behaves as the course says it does. It does not verify the empirical claims those numbers describe: that foveal acuity really is 60 c/deg, that the replication rate of a hundred selected findings really was 36 %, that the implicit association test really correlates with behaviour at about 0.15. Those come from the literature, are quoted with the uncertainty the course states, and in several cases — the effect sizes in emotion and social cognition, the status of integrated information theory, the shape of the recognition curve after hippocampal damage — the course says explicitly that the question is open rather than settling it.
