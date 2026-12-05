# Immunology: verification report

Date: 2026-12-05. Scope: the 13 topics of the built-in Immunology course. That covers:
- the notes in `src/data/seed/notes/immA.ts` and `immB.ts`;
- the lab games in `src/bench/specs/imm1.ts` and `imm2.ts`;
- the three hands-on experiments in `src/practicals/experiments/imm.tsx`.

The catalog lists six units for this course but no topics, so each unit was given two topics, and the unit on immune disorders a third, so that transplantation and tumour immunology are covered rather than left out.

## 1. Every numeric answer was recomputed independently

`docs/verification/immunology_check.py` loads the course from the app itself (through `dump_imm_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Innate defence.**
  - Hydrogen-ion ratios are built from two concentrations, 10^(−pH) each, rather than from a pH difference.
  - Clearance times are integrated as dt = dx/v and the mucus volume by integrating a thickness over an area, rather than multiplied out.
  - The decay of a neutrophil cohort is integrated as dN/dt = −kN, and the Q₁₀ rate factor is root-found on its logarithm rather than raised to a power.
- **Antibodies and binding.**
  - Molecule counts come from SciPy's value of Avogadro's number; molarity is root-found on the mass concentration.
  - Occupancy is solved from the mass-action ratio θ/(1 − θ) = L/K_d rather than evaluated from the hyperbola, and a complex's lifetime is integrated to a half rather than taken from ln2/k_off.
  - Epitope and peptide windows are enumerated by position rather than counted with L − k + 1.
- **The repertoire.**
  - Segment combinatorics are obtained by enumerating `itertools.product`, not by multiplying the counts.
  - Clonal expansion is computed by doubling one division at a time.
  - The unmutated share of a V region comes from SciPy's Poisson law.
- **Presentation and T cells.** Copies per peptide, the class I allele count and the share of surface MHC are exact fractions or enumerations.
- **Memory and vaccines.**
  - Titre decay is integrated and then inverted by root-finding for the number of days.
  - Vaccine efficacy and the herd-immunity threshold are exact fractions of attack rates; the coverage needed is root-found on R_eff rather than taken from (1 − 1/R₀)/VE.
- **Disorders.**
  - The wheal area ratio is built from two disc areas rather than squared.
  - Thymocyte export and deletion, prevalences, concordance ratios and the arithmetic of a treatment cycle are exact fractions.
  - The number of siblings needed for a 95 % chance of an HLA-identical match is found by iterating one sibling at a time, not by inverting a logarithm.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **73 prose statements.** Among them 251 times the hydrogen ions at skin pH against blood, nine minutes to clear a particle 9 cm down the trachea, 4340 neutrophils per microlitre and an eighth of a cohort left after a day, a rate factor of 1.23 at 40 °C, 293 eight-residue windows in a 300-residue protein, serum IgG at 66.7 μM, K_d of 10 nM from k_on 10⁵ and k_off 10⁻³ with a 693-second complex, 75 % and 10 % occupancy at 3 K_d and K_d/9, a detection limit of 0.052 absorbance and 0.60 ng/mL, 6000 heavy chains and 1.92 million pairs rising to 5.8 × 10¹⁰, 300 cells per clone and 4096 descendants from twelve doublings, 0.35 mutations per division leaving 6.1 % of V regions untouched, a 250-fold and a thousand-fold affinity gain, 1.73 × 10⁸ antibody molecules a day, 100 copies of each of a thousand peptides, 292 nine-mers of which 1.46 are presented, six class I molecules and 0.1 % of surface MHC, 1.5 × 10⁶ specific naive cells expanding 2.1 million-fold over 21 divisions, 500 killers for 10⁴ targets, a titre falling 32-fold in 105 days, 80 % and 87.5 % efficacy, thresholds of 80 % and 91.7 % with 88.9 % coverage needed at R₀ = 5 and over 100 % at R₀ = 12, IgG 200 000 times IgE, 192-fold slower at 48 hours than at 15 minutes, 0.75 ng of histamine and 5000 receptors at 1 %, a ninefold wheal area, one million thymocytes exported and 49 million deleted, 50 per 100 000, a six-fold twin signal, 3000 cases in 3.6 million births, a quarter for one sibling and 68.4 % for four, eleven siblings for 95 %, 182.5-fold slower chronic rejection, and one cell left after three cycles at 99.9 %.
- **Lab-game list items.** 53 list checks, all of them checked by classification or stated data rather than computation (see section 3), since no list round in this course is ordered by a quantity.
- **Every lab-game slider.** For each of the 13 sliders the script recomputes the target and finds the position that solves it, independently of the app's own function. That position must score full marks on the game's own grid, and the starting position must not (39 checks).
- **Every experiment model** (72 checks).
  - **An ELISA standard curve.** An exact Python port of the seeded run reproduces every fitted dissociation constant, blank standard deviation and detection limit. A Levenberg–Marquardt fit by SciPy agrees with the app's grid search to within 2 % at every condition, the fitted constant is within 15 % of the value set, the blank's standard deviation falls inside the 0.1 to 99.9 percentile band for eight draws of the noise put in and within 3 standard deviations of a NumPy ensemble of 600 plates, the limit in concentration inverts the fitted hyperbola exactly, and it lies below the dissociation constant at every condition.
  - **Sampling a B cell repertoire.** An exact port reproduces the distinct clones, the singletons and the largest clone at every depth. The expected counts equal S(1 − (1 − 1/S)^N) and N(1 − 1/S)^(N−1), the observed clone count lies within 3 standard deviations of the exact occupancy variance and within 3 standard deviations of a NumPy ensemble of 40 resamplings, and the reported coverage is exactly the clone count as a share of the repertoire.
  - **A randomised vaccine trial.** An exact port reproduces every mean, standard deviation and hit rate. The scatter agrees with the delta-method prediction from the log relative risk, the mean estimate is close to the truth within its standard error, it lies within 3 standard deviations of a NumPy ensemble of 4000 binomial trials, a true efficacy of zero excludes zero in no more than a tenth of trials, and every non-zero efficacy excludes zero in at least half of them.

Result: **302 of 302 checks agree** (65 numeric answers, 73 prose statements, 39 slider checks, 53 list checks and 72 experiment checks).

### Noted while writing
- **The estimate of efficacy is skewed, not symmetric.** At a true efficacy of 90 % the vaccinated arm averages ten cases, so the ratio a/b has a long left tail and the scatter is smaller in percentage points than at 0 % efficacy even though the relative uncertainty is larger. The practical says so, and the delta-method check is done on the log relative risk rather than on the efficacy itself.
- **A trial with no cases in the vaccinated arm is a special case.** The run records an efficacy of 100 % and counts it as excluding zero, which is the usual convention but is not what the log relative risk would give. At the sizes used this happens in a small minority of trials at 90 % efficacy and never below that; the run reports how often it occurred.
- **The modelled repertoire is uniform and small.** Two hundred thousand equally likely rearrangements is four to five orders of magnitude below a real naive repertoire, and a real one is dominated by a minority of frequent rearrangements. What the experiment demonstrates — that sampling returns diminishing numbers of new clones, by an exact law — is unaffected, but the coverage figures are not estimates of any real study's.
- **The detection limit is only as good as the blank.** With eight blanks the standard deviation of the blank is itself uncertain by about 25 %, so the detection limit moves with it. That is a property of the method rather than a defect of the model, and the practical's first step is choosing the rule rather than reading a number.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app's References box. The mapping is in `src/data/seed/notes/immRefs.ts`.

- **Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster, *Microbiology*,** OpenStax, https://openstax.org/books/microbiology/pages/preface. The preface states CC BY-NC-SA 4.0. Section titles for chapters 17 to 20 were read from each chapter's outline page on openstax.org; those pages show only “Introduction” as a chapter heading, so chapters are not cited by title.

| Unit | Sections |
|---|---|
| 1 Innate Immunity | 17.1, 17.2, 17.3, 17.4, 17.5 |
| 2 Antigens and Antibodies | 18.1, 18.4, 20.2, 20.3, 20.4 |
| 3 B Cells and Humoral Immunity | 18.1, 18.4 |
| 4 T Cells and Cell-Mediated Immunity | 18.2, 18.3 |
| 5 Immunological Memory and Vaccines | 18.1, 18.4, 18.5 |
| 6 Immune Disorders | 19.1, 19.2, 19.3, 19.4, 19.5 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No immunologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Four topics cite the nearest sections with a note saying so: affinity and avidity, V(D)J recombination, affinity maturation and class switching, and immunological memory are not named in any section title, though each is covered inside the sections cited.
- **The clinical material is mechanism, not medicine.** Hypersensitivity, autoimmunity, immunodeficiency, transplant rejection and tumour immunology are taught with the numbers attached. Nothing in them is advice about any individual's illness or treatment, no prescribing or diagnostic guidance is given, and each of those three notes says in its own text that it is not advice for any individual.
- **Measured constants and data are taken as given:** skin at about 1.8 m² renewing every 14 days, a mucociliary escalator near 1 cm per minute, skin pH 5 and gastric pH 2, about 7000 leukocytes per microlitre with 62 % neutrophils and an eight-hour half-life, IgG at 150 kDa and 10 mg/mL of serum with a 21-day half-life, IgE at about 0.05 μg/mL, about 5 × 10⁵ IgE receptors and 500 granules of 1.5 pg per mast cell, roughly 40 V, 25 D and 6 J heavy-chain segments with 320 light-chain combinations and a junctional factor near 3 × 10⁴, a hypermutation rate near 10⁻³ per base per division over a 350 bp V region, about 10⁵ class I molecules carrying a thousand peptides, a precursor frequency near 1 in 2 × 10⁵ among 3 × 10¹¹ T cells, serial killing near four targets per hour, 5 × 10⁷ thymocytes produced daily with about 2 % exported, a primary immunodeficiency rate near 1 in 1200 births, and twin concordances of 30 % and 5 %.
- **Quoted facts are not recomputed:** which defences are physical and which chemical, the order of the steps of phagocytosis, what each isotype is and where it acts, the order of the steps of a sandwich ELISA, which sources of diversity act before and after an antigen is met, what each germinal-centre process changes, which statements describe MHC class I and which class II, the stages from a naive T cell to a memory cell, which features belong to a primary and which to a secondary response, which changes raise and which lower the effective reproduction number, the mechanism of each of the four hypersensitivities, which tolerance mechanisms are central and which peripheral, and the order of the three forms of graft rejection.
- **Models stated in the notes:** single-site binding with no cooperativity and no depletion of free antigen, a Poisson model of hypermutation, uniform peptide binding at one in two hundred, exponential clonal expansion at a fixed doubling time, exponential antibody decay with a single half-life, a homogeneously mixing population for R₀ and the herd-immunity threshold, independent participants in a trial with no indirect protection, free and independent inheritance of two HLA haplotypes, and a constant kill fraction per treatment cycle.
- **Checked by classification or stated data, 53 list checks:** 5 sorts of 6 items each (physical against chemical defences, class I against class II, sources of diversity before and after antigen, what raises and lowers R_eff, and central against peripheral tolerance), 4 matches of 19 pairs in all (isotypes to what distinguishes them, germinal-centre processes to what they change, features to primary or secondary response, and hypersensitivity types to their mechanisms), and 4 orders (the steps of phagocytosis, the steps of a sandwich ELISA, the stages from a naive to a memory T cell, and the forms of graft rejection).
- **The experiments use idealised models.** The ELISA assumes a single-site hyperbola with Gaussian, concentration-independent reader noise; the repertoire sampling assumes every rearrangement is equally likely and every draw independent; the trial assumes independent participants, a fixed attack rate and a confidence interval from the log relative risk, which is approximate at small case counts.
