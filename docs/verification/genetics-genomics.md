# Genetics & Genomics: verification report

Date: 2026-12-05. Scope: the 16 topics of the built-in Genetics & Genomics course. That covers:
- the notes in `src/data/seed/notes/ggenA.ts` and `ggenB.ts`;
- the lab games in `src/bench/specs/ggen1.ts` and `ggen2.ts`;
- the three hands-on experiments in `src/practicals/experiments/ggen.tsx`.

The catalog lists seven units for this course but no topics, so each unit was given two topics.

## 1. Every numeric answer was recomputed independently

`docs/verification/genetics_genomics_check.py` loads the course from the app itself (through `dump_ggen_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Mendelian genetics.**
  - Offspring probabilities are found by enumerating every gamete combination: the four outcomes of `Aa × Aa`, the 64 outcomes of a trihybrid cross, the 16 gamete kinds of a four-gene heterozygote and the 27 F2 genotype classes of a trihybrid.
  - Family sizes use SciPy's binomial survival function; chi-square values and the 5 % critical points come from SciPy.
- **Chromosomes and linkage.**
  - X-linked crosses are enumerated offspring by offspring, and female frequencies come from the binomial law rather than from q².
  - The three-point cross is rebuilt from its four crossover states, which is what makes a double crossover look parental at the outer markers.
- **Quantitative genetics.**
  - Phenotypic classes, class shares and the genetic variance are read off the full enumeration of allele configurations (2²ⁿ of them), not from 2n + 1 or 2npqa².
  - The selection differential of the top fifth is obtained by integrating the normal tail.
- **Population genetics.**
  - Genotype frequencies and carriers come from the binomial law; goodness of fit from SciPy's chi-square; the effective size from SciPy's harmonic mean.
  - Heterozygosity under drift is iterated generation by generation, and Kimura's fixation probability is computed as the ratio of two integrals of e^(−4N_e s x), not from the closed form in the note.
- **Genome structure.**
  - Divergence times and transposon growth are root-found.
  - Jukes–Cantor distances come from the matrix exponential of the substitution-rate matrix, inverted by root-finding; unchanged sites use the Poisson law; the steady number of young duplicate pairs is integrated as a differential equation.
- **Sequencing and genomics.**
  - N50, k-mer counts and the smallest unique k are computed by their own algorithms; contig counts use SciPy's Poisson law.
  - Multiple-testing answers use the binomial mean and survival function.
- **Gene editing.**
  - The PAM frequency is obtained by enumerating all 64 three-mers; mismatch counts by enumerating the mismatch sets; the frameshift share by enumerating indel lengths; drive frequencies by iterating the recursion.

It covers:
- **All numeric answers.** That is 32 guided-step answers and 48 numeric questions, 80 in all. The script fails if any numeric answer is left uncovered.
- **74 prose statements.** Among them the 3 : 1 and 9 : 3 : 3 : 1 ratios, 10.4 children for 95 % confidence, Mendel's χ² of 0.47 against the 7.81 critical value, 0.64 % of females at q = 0.08, 20 expected double crossovers and an interference of 0.5, seven phenotypic classes and 1/256 at one extreme, a top fifth 1.40 standard deviations above the mean, an M frequency of 0.5425 with 496.4 heterozygotes, N_e = 250 through a bottleneck, 138.6 generations to halve heterozygosity, a 1.98 % fixation chance at s = 0.01, 935 genes per Mb in *E. coli* and 46.5 Mb of human coding DNA, 3.35 pg per haploid genome, K = 0.383 for a 30 % difference with 68 % of sites never hit, 694 generations of 1 % growth, about 1154 young duplicate pairs, 120 31-mers per read and k = 17 for a unique match, 45 contigs at 10×, a 64 % family-wise error over 20 tests, 125 PAMs per kb and one every 16 bp, 1710 two-mismatch variants and 0.62 near-matches, and a drive reaching 0.093 in one generation and passing 0.99 in eight.
- **Lab-game list items.** 61 list checks. 5 are decided by computation: the order of dihybrid results by χ², of breeding programmes by h²S, of new alleles by fixation probability, and of assemblies by N50, and of screening settings by predictive value. The other 55 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 16 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game's own grid, and the starting position must not (42 checks).
- **Every experiment model** (55 checks).
  - **Power to detect linkage.** An exact Python port of the seeded run reproduces every power, mean recombination fraction and mean χ². The model's expected χ² equals the exact binomial mean N(1 − 2r)² + 4r(1 − r), the exact power computed from the binomial law over recombinant counts is 5.6, 31.1, 82.6 and 100 % at r = 0.5, 0.45, 0.4 and 0.3, and each run lies within 3 standard deviations of it (the largest is −0.95 sd, at r = 0.4).
  - **Truncation selection.** An exact port reproduces every selection differential, response and realised heritability. Each run's selection differential is within 0.1 of the integrated truncated mean 1.3998, a NumPy ensemble of 200 populations recovers the true heritability (0.204, 0.401, 0.600 and 0.798 for 0.2, 0.4, 0.6 and 0.8), and each run lies within 3 standard deviations of that ensemble (the largest is −1.21 sd, at h² = 0.2).
  - **Gene drive spread.** An exact port reproduces every mean frequency and fixation share. The model's deterministic value equals the iterated recursion, a NumPy Wright–Fisher ensemble of 400 populations agrees with it (0.048, 0.659, 0.979 and 0.999), and each seeded run agrees with that ensemble.
  - The three prediction notes (linkage needs r near 0.4; the top fifth lies about 1.4 sd above the mean; without conversion the allele stays near 0.05) are checked against the model.

- **Inherited disorders and clinical genomics.** Carrier frequencies come from the binomial law, the share of affected children and the 2/3 carrier probability for an unaffected sibling are obtained by enumerating the Aa × Aa cross and conditioning on it, penetrance is applied to the enumerated Aa × aa cross, predictive values are obtained by counting a cohort of 10⁹ people rather than from Bayes' formula, and the chance of at least one uncertain variant comes from the binomial survival function.

Result: **317 of 317 checks agree** (80 numeric answers, 74 prose statements, 48 slider checks, 61 list checks and 55 experiment checks).

### Noted while writing
- **The expected mean χ²** in the linkage experiment first used 1 + N(1 − 2r)², the non-central approximation. The exact mean of N(1 − 2r̂)² is N(1 − 2r)² + 4r(1 − r), which differs by up to 0.16 over these settings, so the experiment now states and checks the exact mean.
- **The gene-drive experiment first ran 15 generations**, at which every efficiency above 0.5 had already fixed and the conditions could not be told apart. It now runs eight, which is also the number of generations the note computes.
- **The realised heritability is noisy.** With 400 offspring one run can sit over a standard deviation from the truth (0.16 against 0.2 at h² = 0.2); the ensemble check is what shows the estimator is unbiased.
- **Repression of the drive is not modelled.** The drive has no fitness cost and no resistance alleles, which is what makes it spread so cleanly; the practical says so.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app's References box. The mapping is in `src/data/seed/notes/ggenRefs.ts`.

- **Mary Ann Clark, Matthew Douglas and Jung Choi, *Biology 2e*,** OpenStax, https://openstax.org/books/biology-2e/pages/preface. The preface says CC BY-NC-SA 4.0. Section titles were read from the chapter outlines and summary pages on openstax.org. Chapter titles are not shown on those pages, so sections are cited by number and title only.

| Unit | Sections |
|---|---|
| 1 Mendelian Genetics | 12.1, 12.3 |
| 2 Chromosomes and Linkage | 13.1, 13.2 |
| 3 Quantitative Genetics | 12.3, 19.1 |
| 4 Population Genetics | 19.1, 19.2, 19.3 |
| 5 Genome Structure | 17.2, 17.5 |
| 6 Sequencing and Genomics | 17.3, 17.4, 17.5 |
| 7 Gene Editing | 17.1 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No geneticist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Biology 2e is an introductory text, so it covers these topics only in outline. Six topics cite the nearest sections with a note saying so: sex linkage, polygenic traits, heritability, genome size, gene families and transposons, and both gene-editing topics. CRISPR–Cas9, gene drives and the C-value paradox are not named in any section title.
- **Measured constants and data are taken as given:** N_A; 650 g/mol per base pair; about 3100 Mb, 20 000 protein-coding genes and a 1.5 % coding fraction for the human genome; 4.6 Mb, 4300 genes and 88 % gene coverage for *E. coli*; the dominance of Mendel's pea traits and his published F2 counts; the white-eye allele of *Drosophila*; mutation rates of 10⁻⁸ and 10⁻⁹ per site; the NGG motif of Cas9 and its cut 3 bp away.
- **Quoted facts are not recomputed:** which pea and fly phenotypes are dominant, Morgan's discovery of X linkage, dosage compensation, what makes a pseudogene, the difference between DNA transposons and retrotransposons, the steps of a Cas9 cut, the two repair pathways and what base editing does.
- **Models stated in the notes:** independent segregation and independent offspring (binomial and Poisson laws), Haldane-free additive map distances with interference measured rather than modelled, purely additive polygenic inheritance with no dominance or epistasis, Hardy–Weinberg with no selection, drift, mutation or migration, the diffusion approximation behind Kimura's formula, Jukes–Cantor substitution with equal rates and base frequencies, a constant molecular clock, uniformly random sequencing reads for the Lander–Waterman model, independent tests for the multiple-testing corrections, and a drive with no fitness cost or resistance.
- **Checked by classification or stated data, 55 list checks:** 9 sorts of 6 items (dominant and recessive pea traits, X-linked and autosomal patterns, autosomal recessive against X-linked pedigree patterns, genetic and environmental variance, Hardy–Weinberg assumptions, repetitive and unique sequence, choices that raise or lower false positives, and the two repair pathways), 1 match of 5 pairs (kinds of duplicated and mobile sequence), and 2 orders (the classes of a three-point cross by frequency, and the steps of a Cas9 cut).
- **The experiments use idealised models.** The linkage test assumes independent offspring and a test cross that reveals every gamete; truncation selection assumes additive genetics, a shared environment for parents and offspring and random mating among the selected; the drive runs in a single closed population with no fitness cost, no resistance and non-overlapping generations.
- **Clinical material is mechanism, not medicine.** The course now carries two clinical topics, added after the rest: inherited disorders and pedigrees (section 13.2) and clinical genomics and genetic testing (section 17.4). Both teach the probability arithmetic — carrier frequencies, conditional probabilities in a pedigree, penetrance, predictive values and the chance of an uninterpretable result — and neither gives advice for any individual or family, which the notes say in the text. No diagnosis, test choice or treatment is recommended. Gene drives are still treated as a laboratory and population-genetics model under containment rather than as a field intervention.
