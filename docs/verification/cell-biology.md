# Cell Biology: verification report

Date: 2026-12-05. Scope: the 20 topics of the built-in Cell Biology course. That covers:
- the notes in `src/data/seed/notes/cbioA.ts` and `cbioB.ts`;
- the lab games in `src/bench/specs/cbio1.ts` and `cbio2.ts`;
- the three hands-on experiments in `src/practicals/experiments/cbio.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/cell_biology_check.py` loads the course from the app itself (through `dump_cbio_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Cell organisation.**
  - Volumes and surface areas are integrated from cross-sections and surface elements rather than taken from formulas.
  - The Rayleigh factor 0.61 comes from the first zero of the Bessel function J₁, and centrifugal force from ω²r/g.
- **Membranes.**
  - Mean-square displacements integrate the Gaussian (Rayleigh) distance distribution, and diffusion times root-find it.
  - Transmembrane topology is followed helix by helix; Stokes–Einstein and Arrhenius values use the constants directly.
- **Transport.**
  - Nernst potentials balance Boltzmann factors by root-finding, and free energies integrate RT dc/c.
  - Channel currents count elementary charges; vesicle areas, volumes and capacitance steps are integrated.
- **Cytoskeleton.**
  - Dynamic-instability drift averages growth and shrinkage over the time spent in each state, and run lengths integrate the exponential distribution of times to catastrophe.
  - Motor speeds and efficiencies follow Michaelis–Menten stepping and the free energy of ATP.
- **Signalling.**
  - Receptor occupancy solves the binding equilibrium; Hill ratios root-find the 10 % and 90 % points.
  - Dissociation and degradation times integrate first-order decay.
- **Cell cycle and death.**
  - Phase fractions integrate the age distribution 2 ln2/T · 2^(−a/T) of a growing population.
  - Growth, decay and clearance are integrated as differential equations by SciPy.

It covers:
- **All numeric answers.** That is 38 guided-step answers and 57 numeric questions, 95 in all. The script fails if any numeric answer is left uncovered.
- **54 prose statements.** Among them 4190 μm³ for a 20 μm cell (about 2700 bacteria), the Rayleigh factor 0.61 and about 1000 g at 3000 rpm, 87 000 lipids in a 100 nm vesicle and 0.59 μF/cm², 6.3 μm in 10 s and 109 μm²/s in water, 7.5 million ions per second, 23.7 and 13.5 kJ/mol for Ca²⁺ pumping, 13.2 kJ/mol per Na⁺ and up to 2.8 × 10⁴-fold glucose accumulation, 3.14 pF for a 10 μm cell, the critical concentration 0.12 μM and 3.5 μm per minute, a 2.5 μm run before catastrophe, 58 % kinesin efficiency, 9K_d for 90 % occupancy, 81-fold and 9-fold Hill ranges, 2.93 % corrected mitotic index, 15.9 μm daughters and 139 days to double.
- **Lab-game list items.** 76 list checks. 2 orders are decided by computation: microtubule drift for pairs of catastrophe and rescue frequencies (time-weighted) and the range of ligand needed for Hill coefficients 0.5 to 8 (root-found). The other 74 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 19 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not (57 checks).
- **Every experiment model** (49 checks).
  - **Membrane random walk.** An exact Python port of the seeded 400-particle walk reproduces every fitted D (0.094, 0.507, 1.004 and 1.943 μm²/s for D = 0.1 to 2). The expected MSD equals the Rayleigh integral 4Dt, an independent NumPy ensemble of 300 experiments is unbiased, and each app run lies within 3 standard deviations of the truth (−1.43 to +0.34 sd).
  - **Kinesin stepping.** An exact port reproduces the seeded speeds and randomness parameters. The expected speed is the Michaelis–Menten step rate times 8 nm, a NumPy Poisson ensemble of 4000 motors gives that speed and randomness 1, and each run lies within 3 standard deviations of both (the largest is +1.87 sd for randomness at 200 μM).
  - **Receptor binding.** An exact port reproduces the seeded data. SciPy’s non-linear least squares finds the same K_d as the app’s grid and golden-section search to 10⁻⁵, every fit lies within 20 % of the true K_d and 5 % of B_max (K_d 0.512, 1.064, 1.928 and 5.560 nM for 0.5, 1, 2 and 5), and the true bound count at 2 nM is checked.

- **Cancer and the cell cycle.** The number of doublings to 10⁹ and 10¹² cells is root-found on 2ˣ rather than taken from a logarithm, the time to a detectable tumour is obtained by integrating a constant growth rate, and the multi-step exponent is root-found on (80/40)^a = 100.

Result: **345 of 345 checks agree** (100 numeric answers, 60 prose statements, 60 slider checks, 76 list checks and 49 experiment checks).

### Noted while writing
- **The glucose accumulation was recomputed with the exact Na⁺ energy.** With 13 177 J/mol per Na⁺ at 310 K the limit is 2.76 × 10⁴, so the note’s “2.8 × 10⁴” and the question’s 27.6 thousand stand; the worked answer now shows 13 177 J/mol rather than a rounded 13.17 kJ/mol, which gave 27 480.
- **The liposome lab game’s answer is 106.6 nm.** The inner leaflet sits 5 nm inside the outer one, which gives 100 000 lipids at an outer diameter of 106.6 nm; the reveal says “about 107 nm”.
- **The sodium potential uses 310.15 K.** E_Na for 145 mM outside and 12 mM inside is +66.6 mV at 37 °C.
- **Seeded runs are described from the actual runs.** The kinesin experiment’s randomness at 200 μM came out 1.19 (theory 1, 1.87 sd away), and the binding fit at K_d = 5 nM is 11 % high; the experiment text does not promise closer agreement.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/cbioRefs.ts`.

- **Mary Ann Clark, Matthew Douglas and Jung Choi, *Biology 2e*,** OpenStax, https://openstax.org/books/biology-2e/pages/preface. The preface says CC BY-NC-SA 4.0. Section titles were read from each chapter’s outline on openstax.org (chapters 4, 5, 9 and 10). Chapter titles could not be confirmed, so sections are cited by number and title only.

| Unit | Sections |
|---|---|
| 1 Cell Organisation | 4.1–4.4 |
| 2 Membrane Dynamics | 5.1 |
| 3 Molecular Transport Mechanisms | 4.4, 5.2–5.4 |
| 4 Cytoskeleton and Motility | 4.5 |
| 5 Cell Signalling | 9.1–9.3 |
| 6 Cell Cycle and Death | 9.3, 10.1–10.5 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No cell biologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Biology 2e is an introductory text, so it covers these upper-division topics only in outline. Eight topics cite the nearest sections with a note saying so: microscopy and fractionation, the three membrane topics, vesicular traffic, motor proteins, signal integration and apoptosis (only the “Cell Death” subheading of 9.3 names it).
- **Measured constants and data are taken as given:** k_B, R, F, N_A, e, ε₀, g; 0.65 nm² per lipid and a 5 nm bilayer; the actin rate constants (11.6 μM⁻¹ s⁻¹ on, 1.4 s⁻¹ off) and 2.7 nm per subunit; 1625 tubulin dimers per μm; kinesin’s 8 nm step, 6 pN stall force and the ATP free energy of about 83 pN·nm; the 16 569 bp human mitochondrial genome and 3.2 × 10⁹ bp haploid genome; and 1 μF/cm² for membrane capacitance.
- **Quoted facts are not recomputed:** cell and organelle sizes, sedimentation coefficients and the forces at which fractions pellet, lysosomal pH, the Na⁺/K⁺ pump’s 3 : 2 stoichiometry and cycle, the steps of the secretory and GPCR–cAMP pathways, the order of cell-cycle phases and mitotic stages, and the features that distinguish apoptosis from necrosis.
- **Models stated in the notes:** ideal 2-D Brownian motion in a uniform membrane, Michaelis–Menten transporters and motors, single-site binding and the Hill equation, two-state dynamic instability, a steadily growing asynchronous population, and first-order decay.
- **Checked by classification or stated data, 74 list checks:** 9 sorts of 6 items (prokaryote/eukaryote, lipid head/tail, integral/peripheral, fluidity up/down, endocytosis/exocytosis, actin/microtubule, surface/intracellular receptors, apoptosis/necrosis, oncogene/tumour suppressor); 3 matches of 14 pairs in all (organelles to jobs, transporters to kinds, motors to tracks and directions); and 6 orders (pellets, the pump cycle, the secretory pathway, the GPCR–cAMP steps, cell-cycle phases and mitotic stages).
- **The experiments use idealised models.** The walk uses independent Gaussian steps with no obstacles or corrals; kinesin steps are a Poisson process with Michaelis–Menten dependence on ATP and no load; binding data are single-site with 4 % proportional noise and no non-specific binding.
- **Clinical material is mechanism, not medicine.** Unit 6 now ends with a topic on cancer and the cell cycle, added after the rest of the course, which teaches the failure of the controls with the numbers attached: doublings to a detectable tumour, the cell loss factor and the multi-step exponent read off an incidence curve. It makes no statement about any individual's risk or treatment, no treatment is described beyond what a change in the cell loss factor does to a growth rate, and the note says so in the text. Apoptosis elsewhere is still taught as normal development and tissue turnover.
