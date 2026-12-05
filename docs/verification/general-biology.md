# General Biology: verification report

Date: 2026-12-05. Scope: the 16 topics of the built-in General Biology course. That covers:
- the notes in `src/data/seed/notes/gbioA.ts` and `gbioB.ts`;
- the lab games in `src/bench/specs/gbio1.ts` and `gbio2.ts`;
- the three hands-on experiments in `src/practicals/experiments/gbio.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/general_biology_check.py` loads the course from the app itself (through `dump_gbio_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Inquiry and scale.**
  - Standard deviations, standard errors and χ² use NumPy and SciPy’s own routines; the critical values 3.84 and 7.81 come from the χ² distribution.
  - Surface-to-volume ratios take the surface as dV/dr, and volumes integrate cross-sections.
- **Chemistry and molecules.**
  - Carbon-14 decay is integrated as a differential equation, and dating root-finds the integrated curve.
  - Polymer masses are rebuilt from the atomic masses of the C₆H₁₀O₅ repeating unit, and tripeptides are enumerated.
- **Cells and energy.**
  - Diffusion times root-find the RMS displacement √(2Dt); the potassium potential balances concentrations with a Boltzmann factor.
  - Michaelis–Menten rates, equilibrium constants and photon energies are found by root-finding or from the constants directly.
- **Genetics and evolution.**
  - Mendelian probabilities enumerate gametes and Punnett squares; codon counts enumerate the standard genetic-code table.
  - Selection and drift iterate genotype frequencies generation by generation.
  - Tree counts enumerate bipartitions of labelled taxa; Jukes–Cantor distances come from the matrix exponential of the substitution model.
- **Form, function and ecology.**
  - Poiseuille ratios integrate the parabolic flow profile; tensions integrate ρg over height.
  - Exponential and logistic growth are integrated by SciPy’s DOP853 solver, and doubling times root-find the integrated curve.
  - Residence time integrates first-order outflow.

It covers:
- **All numeric answers.** That is 32 guided-step answers and 48 numeric questions, 80 in all. The script fails if any numeric answer is left uncovered.
- **53 prose statements.** Among them the 3.84 and 7.81 critical values, 0.5 and 0.3 μm⁻¹ for 12 and 20 μm cubes, three half-lives in 17 190 years, a 10 000-fold pH difference, 162 kDa for 1000 glucose units, −0.245 MPa, −89 mV, 3K_m and 9K_m, ΔG ≈ −50 kJ/mol and K ≈ 1.4 × 10⁵, 32 % and 34 % efficiencies, 496 nm for 2.5 eV, 8 children for 90 %, 61 sense codons and the 6, 6 and 1 codons of Leu, Ser and Met, 0.083 and 0.18 after selection and drift, saturation near p = 0.75, 102 m per MPa, 650 g of water, Kleiber’s 37 W, 455 and 7.7, 19.8 years, rK/4, 6.3 % and 0.34 %.
- **Lab-game list items.** 58 list checks. 3 orders are decided by computation: the chance of an all-recessive offspring (enumerated), heterozygosity kept after drift (iterated) and doubling times (integrated). The other 55 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 16 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.**
  - **Genetic drift.** An exact Python port of the seeded Wright–Fisher runs reproduces every heterozygosity and loss count. Each run lies within 3 standard errors of H₀(1 − 1/2N)ᵗ, and an independent NumPy ensemble of 20 000 binomial populations agrees with the theory and with the share of populations that lost an allele.
  - **Enzyme kinetics.** An exact port reproduces the seeded rates and NumPy refits the same Hanes–Woolf line. SciPy’s non-linear least squares on the same data gives K_m within 25 % and V_max within 10 % of the truth.
  - **Logistic growth.** Every Runge–Kutta time to K/2 matches SciPy’s event time to 10⁻⁶ and the root of the exact solution; the maximum growth rate is found by maximising rN(1 − N/K).

Result: **294 of 294 checks agree** (80 numeric answers, 53 prose statements, 48 slider checks, 58 list checks and 55 experiment checks).

### Noted while writing
- **The potassium potential uses 310.15 K.** At 37 °C the answer is −89.1 mV with F = 96 485 C/mol; rounding T to 310 K would give −89.0 mV.
- **The drift prediction was reworded.** It first said heterozygosity “falls to about 0.06”. The seeded run at N = 10 gives 0.078 (theory 0.064, 1.1 standard errors away), so the explanation now gives the theory value and says about four in five populations lose an allele (79.5 % in the run, 82 % in the large ensemble).
- **Hanes–Woolf is not the best fit.** At K_m = 0.5 mM the linearised fit gives 0.61 mM (21 % high) while the non-linear fit gives 0.52 mM. The experiment keeps the classroom method and the test allows 25 %.
- **A lab-game explanation was too short** for the app’s rules (“λ = hc/E.”) and now says that shorter wavelengths carry more energy.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/gbioRefs.ts`.

- **Mary Ann Clark, Matthew Douglas and Jung Choi, *Biology 2e*,** OpenStax, https://openstax.org/books/biology-2e/pages/preface. The preface says CC BY-NC-SA 4.0 (the Open Textbook Library record says “Attribution”; the publisher’s statement is followed). Section titles were read from each chapter’s outline on openstax.org. Chapter titles could not be confirmed, so sections are cited by number and title only.

| Unit | Sections |
|---|---|
| 1 The Study of Life | 1.1, 1.2 |
| 2 Chemistry and Molecules of Life | 2.1–2.3, 3.1–3.5 |
| 3 Cells | 4.1–4.3, 5.1–5.4 |
| 4 Energy and Metabolism | 6.1, 6.2, 6.4, 6.5, 7.2, 7.4, 7.5, 8.1–8.3 |
| 5 Genetics | 12.1, 12.3, 14.2, 14.3, 15.1, 15.5 |
| 6 Evolution and Diversity | 19.1–19.3, 18.1–18.3 |
| 7 Plant and Animal Form and Function | 30.1, 30.5, 33.1–33.3 |
| 8 Ecology | 45.1, 45.3, 45.4, 46.1–46.3 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No biologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Four topics (experimental statistics, scale, molecular clocks and tree counting, metabolic scaling) are not named in any section title and cite the nearest sections with a note saying so.
- **Measured constants and data are taken as given:** R, F, N_A, h, c, the electron volt, g, atomic masses, the carbon-14 half-life, water’s specific heat, 110 Da per residue, 0.34 nm per base pair, 2870 kJ/mol for glucose, 30.5 kJ/mol for ATP, about 30 ATP per glucose and 8 photons per O₂, the E. coli genome size and fork speed, Mendel’s counts, and Kleiber’s 3/4 exponent with 70 W for 70 kg.
- **Quoted facts are not recomputed:** cell and organelle sizes, the error rate of replication, the 9 : 3 : 3 : 1 and 3 : 1 predictions as Mendel’s laws, the roughly 10 % ecological efficiency, the nitrogen-cycle statement about human fixation, and historical experiments (Mendel, Meselson–Stahl, Anfinsen).
- **Models stated in the notes:** ideal Hardy–Weinberg and Wright–Fisher populations, complete selection against a recessive, the Jukes–Cantor model, steady exponential diversification, Poiseuille flow in ideal tubes, and logistic growth with a fixed K.
- **Checked by classification or stated data, 55 list checks:** the hydrophilic/hydrophobic, prokaryotic/eukaryotic, exergonic/endergonic, cytosol/mitochondrion, prezygotic/postzygotic, negative/positive-feedback and adds/removes-CO₂ sorts (6 items each); matching monomers to bonds (4 pairs) and transport types to examples (5 pairs); and the orders of the scientific method, levels of organisation, gene-expression steps and the water path.
- **The experiments use idealised models.** Drift uses ideal Wright–Fisher populations with a neutral allele; enzyme rates follow Michaelis–Menten kinetics with 3 % proportional noise and no inhibition; logistic growth is deterministic with a fixed carrying capacity.
- **Scope.** Human disease and medicine are deliberately out of scope; the density-dependence example speaks only of a parasite in rabbits.
