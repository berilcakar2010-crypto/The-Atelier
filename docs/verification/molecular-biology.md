# Molecular Biology: verification report

Date: 2026-12-05. Scope: the 17 topics of the built-in Molecular Biology course. That covers:
- the notes in `src/data/seed/notes/molbA.ts` and `molbB.ts`;
- the lab games in `src/bench/specs/molb1.ts` and `molb2.ts`;
- the three hands-on experiments in `src/practicals/experiments/molb.tsx`.

The catalog lists eight units for this course but no topics, so each unit was given two topics.

## 1. Every numeric answer was recomputed independently

`docs/verification/molecular_biology_check.py` loads the course from the app itself (through `dump_molb_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **DNA and replication.**
  - Base composition and the Wallace and Marmur–Doty rules are evaluated on explicit sequences built to the stated composition.
  - Replication times root-find the moment the forks meet; origins at birth are counted round by round over C + D.
- **Repair and recombination.**
  - Error-free probabilities use SciPy’s binomial and Poisson laws, and lesion removal is integrated as a differential equation.
  - Haldane’s map function is rebuilt by summing the odd terms of the Poisson crossover distribution, and inverted by root-finding.
- **Transcription and processing.**
  - Steady-state mRNA is integrated to equilibrium; promoter occupancy solves the binding equilibrium.
  - The telegraph model’s mean and Fano factor come from the stationary distribution of the truncated chemical master equation (a linear solve), not from the closed forms in the note.
  - Isoform counts enumerate every exon choice; tail and decay times root-find or integrate.
- **Translation.**
  - Codon counts, the stop share and four-codon families are read from an explicit standard genetic-code table.
  - Open-reading-frame lengths use the geometric law and its series mean; protein accuracy uses the binomial law.
- **Gene regulation.**
  - Repression solves the binding equilibrium for the bound share.
  - Feedback steady states and response times integrate dP/dt = k/(1 + P/K) − γP; the two-stage mRNA and protein model is integrated with LSODA.
- **Techniques.**
  - PCR cycles are iterated and threshold cycles root-found; the efficiency for a C_t shift of 3.5 is root-found on those.
  - Gel sizes come from a least-squares ladder; coverage gaps use the Poisson law.

It covers:
- **All numeric answers.** That is 32 guided-step answers and 48 numeric questions, 80 in all. The script fails if any numeric answer is left uncovered.
- **66 prose statements.** Among them a 3.6 nm pitch, 38 minutes to copy *E. coli* and about 1100 origins for a human S phase, an overall 10⁻¹⁰ error rate, 31.6 % for 50 cM and 25.5 cM for 20 %, about 2250 chance TATAAT sites and 26 mRNAs, a Fano factor near 17, 65.8 kDa for a poly(A) tail, 61 sense codons with six for Leu, Ser and Arg, 0.8 % of 100-codon stretches without a stop, about 90 % error-free 1000-residue proteins, 16.6 nM repressor, about 1660-fold repression and 600-fold induction, 248 with feedback and half-way in 12 instead of 30 minutes, 32 million nucleosomes and a 9.6 nm superhelix, about 60 000 proteins, 1.8 × 10⁹ copies after 25 cycles, 93 % for a slope of −3.5, a band of about 2510 bp and 0.034 % uncovered at 8×.
- **Lab-game list items.** 68 list checks. 8 are decided by computation: the stop and sense codons (read from the code table), the order of protein response times (integrated) and the order of λ fragments on a gel (by size). The other 60 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 16 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not (48 checks).
- **Every experiment model** (50 checks).
  - **qPCR standard curve.** An exact Python port of the seeded run reproduces every fitted efficiency (80.12, 90.14, 94.98 and 100.00 % for true 80, 90, 95 and 100 %). The expected C_t shift equals the root-found difference, an independent NumPy ensemble of 200 binomial dilution series is unbiased, and each run lies within 3 standard deviations of the truth (the largest is +0.98 sd).
  - **Transcriptional bursting.** An exact port of the seeded Gillespie simulation reproduces every mean and Fano factor. The model values equal the master-equation solution, a NumPy ensemble drawn from the exact stationary beta-Poisson law agrees with them, and each run lies within 3 standard deviations of both (the largest is +2.16 sd, for the mean at k_on = 0.3 per minute).
  - **Shotgun coverage.** An exact port reproduces every read count, uncovered share and contig count. e^(−c) agrees with the exact miss probability (1 − L/G)^N within 1 %, a NumPy ensemble of 300 genomes agrees with it, and each run lies within 3 standard deviations (at 8× the run leaves 0.061 % uncovered against 0.033 % expected, +0.87 sd, because the few gaps are long and few).
  - The two prediction notes (the Fano factor falls from about 19 to about 6; 4× to 8× cuts gaps about fiftyfold) are checked against the model.

- **Cancer and gene regulation.** CpG sites are counted by walking the island, steady-state mRNA levels are obtained by integrating dM/dt = k − γM to equilibrium (including the 90-fold rise, as a ratio of two integrated steady states), the surviving silencing is iterated division by division, and the share of cells losing both alleles comes from the binomial law.

Result: **324 of 324 checks agree** (85 numeric answers, 70 prose statements, 51 slider checks, 68 list checks and 50 experiment checks).

### Noted while writing
- **A lab-game explanation was too short** for the app’s rules (“2⁶ = 64.”) and now says that each cassette exon doubles the count.
- **The bursting experiment’s prediction** first said the Fano factor falls “towards 10”; the model gives 19.0 to 5.7 over these settings, so it now says “from about 19 to about 6”.
- **One methylation question** first spoke of an inhibitor; it now describes a laboratory knockout of the maintenance methyltransferase, keeping drugs out of scope.
- **Repression ignores depletion.** The lac numbers treat the free repressor as equal to the total (16.6 nM), as the note’s formula does; with one operator in 1 fL the bound repressor is a small correction that the note does not model.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/molbRefs.ts`.

- **Mary Ann Clark, Matthew Douglas and Jung Choi, *Biology 2e*,** OpenStax, https://openstax.org/books/biology-2e/pages/preface. The preface says CC BY-NC-SA 4.0. Section titles for chapters 14, 16 and 17 were read from each chapter’s summary page on openstax.org, and those for chapter 15 from its outline and the section pages. Chapter titles are not shown on those pages, so sections are cited by number and title only.

| Unit | Sections |
|---|---|
| 1 DNA Structure and Replication | 14.2–14.5 |
| 2 DNA Repair and Recombination | 14.6 |
| 3 Transcription | 15.2, 15.3 |
| 4 RNA Processing | 15.4 |
| 5 Translation | 15.1, 15.5 |
| 6 Gene Regulation in Prokaryotes | 16.1, 16.2 |
| 7 Gene Regulation in Eukaryotes | 16.3, 16.5, 16.6, 16.7 |
| 8 Molecular Techniques | 17.1, 17.3 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No molecular biologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Biology 2e is an introductory text, so it covers these topics only in outline. Four topics cite the nearest sections with a note saying so: homologous recombination and mapping, the telegraph model of bursting, attenuation and autoregulation, and quantitative PCR.
- **Measured constants and data are taken as given:** N_A; 0.34 nm, 650 g/mol and 10.5 bp per turn for B-DNA; the Wallace and Marmur–Doty rules; fork, polymerase and ribosome speeds; the 10⁻⁵, 99 % and 99.9 % accuracy steps; 1 cM per Mb; 329.2 g/mol per AMP residue; four high-energy bonds per amino acid; ten lac repressors and the operator affinities; 147 bp per nucleosome and a 200 bp repeat; the λ HindIII fragment sizes.
- **Quoted facts are not recomputed:** the −10 and −35 consensus boxes, the roles of the three eukaryotic polymerases and of TFIID and Mediator, GU–AG splice sites and the branch point, the steps of replication, recombination repair, mRNA processing and elongation, the lac and trp logic, which histone marks go with activity or silence, and the components of a PCR mix.
- **Models stated in the notes:** independent errors (Poisson and binomial), Haldane’s no-interference map function, a two-state promoter with constant rates, first-order decay, single-site binding without repressor depletion, simple and autoregulated synthesis with dilution, constant PCR efficiency before a plateau, and uniformly random sequencing reads.
- **Checked by classification or stated data, 60 list checks:** 7 sorts of 6 items (purines and pyrimidines, mismatch and excision repair, exon and intron features, lac conditions, activating and silencing marks, a PCR mix, and what raises or lowers a gene’s output in a tumour), 3 matches of 14 pairs in all (promoter elements, polymerases and factors, post-transcriptional regulators), and 4 orders (replication, recombination repair, mRNA processing and elongation).
- **The experiments use idealised models.** qPCR copies molecules independently at a fixed efficiency until a threshold, with no plateau or fluorescence noise; bursting uses a two-state promoter in cells that neither grow nor divide; coverage uses a circular genome, uniform read starts and perfect mapping.
- **Clinical material is mechanism, not medicine.** Unit 7 now ends with a topic on cancer and gene regulation, added after the rest of the course, built on section 16.7: epigenetic silencing and its decay with maintenance fidelity, amplification and message stability multiplying into a 90-fold rise, fusion genes, and the arithmetic of losing both alleles across a large tissue. It describes no diagnosis or treatment and makes no statement about any individual, and the note says so in the text. The methylation question elsewhere still describes a laboratory knockout rather than a drug.
