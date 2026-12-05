# Structural Biology: verification report

Date: 2026-12-05. Scope: the 10 topics of the built-in Structural Biology course. That covers:
- the notes in `src/data/seed/notes/strbA.ts` and `strbB.ts`;
- the lab games in `src/bench/specs/strb1.ts` and `strb2.ts`;
- the three hands-on experiments in `src/practicals/experiments/strb.tsx`.

The catalog lists five units for this course but no topics, so each unit was given two.

## 1. Every numeric answer was recomputed independently

`docs/verification/structural_biology_check.py` loads the course from the app itself (through `dump_strb_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **The backbone.**
  - Conformational space is obtained by summing one logarithm per residue rather than raising 3 to a power.
  - The helical repeat is root-found on the accumulated twist rather than divided out of 360°, and the helix length by adding one rise per residue.
  - The 2n − 2 backbone torsions are obtained by enumerating which residues have a φ and which a ψ, not from the formula.
- **Stability.**
  - The equilibrium constant for unfolding uses SciPy's value of the gas constant and is root-found on ln K = −ΔG/RT rather than exponentiated; the 426-fold change is the ratio of two independently solved constants.
  - The hydrogen bonds of a helix are enumerated by donor, and the free energy of burial is integrated over the area rather than multiplied out.
- **Crystallography.**
  - Bragg angles and d-spacings are each solved from nλ = 2d sin θ by root-finding, in both directions, rather than rearranged.
  - The reflection count is obtained by integrating 4πr²V over the resolution sphere rather than from (4π/3)V/d³.
  - The rms displacement is solved from B = 8π²u², and the B-factor is then solved back from the same relation at a given displacement.
- **NMR.**
  - The field is root-found on the Larmor relation, and T₂ is root-found on the linewidth rather than inverted.
  - Distance ratios are root-found on the sixth power rather than taken as a sixth root.
  - The restraint count is obtained by adding twelve per residue, and the residue pairs by enumerating every combination with `itertools.combinations`.
- **Cryo-EM.**
  - The relativistic electron wavelength is computed from SciPy's values of e, mₑ, c and h through p = √(E(E + 2mc²))/c, independently of the fitted 12.2639 formula the note gives.
  - The first CTF zero is solved from d² = λΔf, and the particle numbers are root-found on the square-root law rather than squared.
  - Resolutions are root-found on the shell frequency, and the particle-number factor for a resolution improvement is obtained by multiplying the ratio four times.
- **Prediction.**
  - The empirical RMSD rule is root-found on its logarithm rather than evaluated.
  - The pairs separated by at least six positions are enumerated, as are the entries of the PAE matrix.
  - The means over the confident and low-confidence groups are exact fractions.

It covers:
- **All numeric answers.** That is 20 guided-step answers and 30 numeric questions, 50 in all. The script fails if any numeric answer is left uncovered.
- **59 prose statements.** Among them 47.71 orders of magnitude for a 100-residue chain, 298 defined torsions in 150 residues, 9 Ramachandran outliers in 450 residues at 98 % favoured, 3.6 residues per turn and a 63 Å helix from 42 residues, 32 i→i+4 bonds in a 36-residue helix, four domains in 620 residues, 450 kJ/mol from burying 4500 Å², K = 4.15 × 10⁻⁵ at 25 kJ/mol with about one molecule in twenty-four thousand unfolded and a 426-fold fall at 40 kJ/mol, sin θ = 0.22 and θ = 12.71° for copper Kα at 3.5 Å, d = 2.25 Å at θ = 20°, 1.46 Å resolution at 2θ = 40° with λ = 1.0 Å, 524 000 reflections for a 100 Å cube to 2 Å, a 16-fold intensity ratio from amplitudes of 120 and 30, the 0.77 Å ceiling of a 1.54 Å source, an R of 19 %, 3.19 times better than random, a 4.6-point R_free gap, 0.71 Å from B = 40 Å² and 19.74 Å² from 0.5 Å, 14.09 T for 600 MHz, 5100 Hz at 8.5 ppm and 96 Hz at 0.12 ppm on 800 MHz, T₂ = 12.73 ms from a 25 Hz line, τ_c = 2.7 ns at 45 kDa, a distance ratio of 2.0 from a 64-fold NOE and 1.47 from a tenfold one, 1320 restraints over 5995 pairs or 22 %, 0.85 Å pairwise from 0.6 Å to the mean, 1.969 pm at 300 kV and 78 times shorter than copper Kα, 10 % of a 40 e⁻/Å² exposure in the first 4, 1 e⁻/Å² per frame, a first zero at 14.04 Å, 10 000 particles for a hundredfold gain and 40 000 for SNR 10, a factor of 4.16 from 4.0 to 2.8 Å, 3.33 Å at 0.3 Å⁻¹ against 4.55 Å at 0.22 Å⁻¹ and the 0.97 Å difference, 30 % identity from 72 of 240, 1.23 Å at 40 % and 1.48 Å at 30 %, 18 915 pairs at least six apart in 200 residues, 1250 effective sequences for 250 residues, 15 % below pLDDT 50 and 62.5 % above 90, a rest mean of 89.76, 160 000 PAE entries, and 85 % of Cα atoms within 2 Å.
- **Lab-game list items.** 41 list checks, all of them checked by classification or stated data rather than computation (see section 3), since no list round in this course is ordered by a quantity.
- **Every lab-game slider.** For each of the 10 sliders the script recomputes the target and finds the position that solves it, independently of the app's own function. That position must score full marks on the game's own grid, and the starting position must not (30 checks).
- **Every experiment model** (69 checks).
  - **Whose map is it?** An exact Python port of the hand-written discrete Fourier transform reproduces every correlation. The transform is then checked term by term against NumPy's FFT; the hybrid map built from A's amplitudes and B's phases correlates above 0.6 with its phase donor and less with the structure whose amplitudes it used; the hybrid carries no noise and so is identical at every condition, which the script asserts; a map built from the amplitudes with the phases discarded altogether correlates less with the truth than the hybrid does with its phase donor; and the recovered map degrades monotonically as the phase error grows from 15° to 60°.
  - **Averaging a particle out of noise.** An exact port reproduces every signal-to-noise ratio and correlation. The measured ratio agrees with √N · SNR₁ to within 15 % at every count, the residual scatter falls inside the 0.1 to 99.9 percentile band of the chi law for 256 pixels at σ/√N and within 4 standard deviations of a NumPy ensemble of 200 averages, the signal scatter is exactly the standard deviation of the noiseless projection, and each step up in particle count raises the ratio by the square root of the count ratio to within a quarter.
  - **How good is a homology model?** An exact port reproduces every deviation and share. The per-condition target follows the empirical rule as independently solved, the realised RMSD falls inside the 0.1 to 99.9 percentile band of the chi law on 3 × 400 degrees of freedom, the share of atoms within 2 Å agrees with the chi-squared cumulative distribution on three degrees of freedom to within 3 binomial standard deviations and with a NumPy ensemble of 4000 models to within 3 standard deviations, and a closer template always gives a smaller deviation.

Result: **249 of 249 checks agree** (50 numeric answers, 59 prose statements, 30 slider checks, 41 list checks and 69 experiment checks).

### Noted while writing
- **The first CTF zero uses the course's own λ.** The notes quote λ = 0.0197 Å at 300 kV, which is the usual rounded figure, and compute the first zero as √(λΔf) = 14.04 Å from it. The relativistic calculation from SciPy's constants gives 1.9687 pm, so the rounded value is right to the digits quoted; the 78-fold ratio against copper Kα is 78.2 on the rounded value. Spherical aberration is neglected throughout, which the note says.
- **The noisy map is averaged over forty realisations.** A single noise realisation of 128 reflections gives a correlation that is not monotone in the phase error — the first version of this practical showed 0.63 at 45° and 0.72 at 60°, which would have taught the opposite of the point. The run now averages the correlation over forty independent realisations per condition, and the chart shows one of them. The Python port reproduces that average exactly.
- **The averaging experiment is deliberately easy.** Every image is of an identical particle and perfectly aligned, so the two hardest problems in real single-particle work — classification and orientation assignment — are absent. What the experiment demonstrates, that the ratio rises as √N, is exactly what the notes claim and nothing more.
- **The modelling experiment displaces atoms isotropically.** A real homology model is accurate in its core and wrong in its loops, so the realised distribution of per-atom errors is far from the isotropic Gaussian used here. The experiment's point — that the share of atoms inside a cutoff collapses much faster than the mean error grows — survives that, and the practical's assumptions say so.
- **The RMSD rule is a fit, not a law.** RMSD ≈ 0.4 e^(1.87(1−f)) is an empirical fit to observed template–target pairs. It is quoted as such in the notes and the practicals, and no claim is made about its scatter.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app's References box. The mapping is in `src/data/seed/notes/strbRefs.ts`.

- **Henry Jakubowski and Patricia Flatt, *Fundamentals of Biochemistry*,** LibreTexts, https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_%28Jakubowski_and_Flatt%29.
- **Pavan M. V. Raja and Andrew R. Barron, *Physical Methods in Chemistry and Nano Science*,** LibreTexts, https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Book:_Physical_Methods_in_Chemistry_and_Nano_Science_(Barron). Stated CC BY 4.0.

**Licence conflict in the first source, stated plainly.** The book's own page states CC BY-NC-SA 4.0; its Unit I page states CC BY-SA 4.0; the individual chapter pages declare no licence at all. The most restrictive of those, CC BY-NC-SA 4.0, is what `strbRefs.ts` records and what this project treats as binding. No text is copied from either book: every note is written for The Atelier, and the sources are cited for their section titles and for the facts and constants attributed to them.

| Unit | Sections |
|---|---|
| 1 Protein Structure Principles | Biochemistry 3.2, 4.1, 4.2, 4.3, 4.4, 4.8, 4.9 |
| 2 X-ray Crystallography | Physical Methods 7.1, 7.3; Biochemistry 3.4 |
| 3 NMR Spectroscopy | Physical Methods 4.7; Biochemistry 3.4 |
| 4 Cryo-Electron Microscopy | Physical Methods 8.2; Biochemistry 3.4 |
| 5 Structure Prediction | Biochemistry 4.13, 4.14 |

Every section title used was read from the book's own page on libretexts.org, not recalled.

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No structural biologist outside the project has reviewed them.
- **Sources are cited by section title only.** No section was read in full. Four topics cite the nearest sections with a note saying so: the phase problem with R- and B-factors, the nuclear Overhauser effect with distance restraints, electron imaging with the contrast transfer function, and single-particle averaging are not named in any section title, though each belongs to the method the cited sections cover.
- **Cryo-EM has no dedicated source section.** The best available section in either open book is *Transmission Electron Microscopy* (Physical Methods 8.2). The dose budget, defocus, the CTF, single-particle averaging and the Fourier shell correlation are therefore taught from the physics of electron imaging that section does cover, with the quantities named and the numbers checked, but the sources do not themselves describe cryo-EM practice. That is the weakest source mapping in the course and is the reason both cryo-EM topics carry an explanatory note in their references.
- **Measured constants and data are taken as given:** a peptide bond with about 40 % double-bond character, α-helical geometry of 1.5 Å rise and 100° twist per residue, domains of 100 to 200 residues, about 100 J/mol per Å² of buried hydrophobic surface, folding free energies of 20 to 60 kJ/mol, copper Kα at 1.54 Å, an R_free gap of 4 to 6 points as normal and R ≈ 0.59 for an unrelated structure, a proton gyromagnetic ratio of 42.58 MHz/T, a rotational correlation time rising at about 0.6 ns per 10 kDa, NOEs invisible beyond about 5 Å and 10 to 15 restraints per residue, electrons scattering about 10⁴ times more strongly than X-rays, λ = 0.0197 Å at 300 kV, high-resolution information surviving roughly the first 4 e⁻/Å², the 0.143 Fourier shell correlation threshold, resolution improving as N^(−1/4), RMSD ≈ 0.4 e^(1.87(1−f)), roughly 5L effective sequences for coevolution, and the pLDDT bands at 50, 70 and 90.
- **Quoted facts are not recomputed:** what each level of protein structure is defined by, which statements describe an α-helix and which a β-sheet, what each crystallographic term means, the order of the stages of a crystal structure determination, what each NMR observable reports, the order of the steps of an NMR structure determination, the order of the stages of a single-particle cryo-EM experiment, which changes improve and which limit the resolution of a reconstruction, which facts support a usable homology model and which warn against one, and what each confidence measure tells you.
- **Models stated in the notes:** three rough states per residue for the conformational count, a two-state folding equilibrium at 298 K, Bragg's law with no absorption or extinction, (4π/3)V/d³ reflections before symmetry, the first CTF zero at √(λΔf) with spherical aberration neglected, independent noise between images for the √N law, N^(−1/4) for the resolution gain, the empirical RMSD rule, and 5L effective sequences.
- **Checked by classification or stated data, 41 list checks:** 3 sorts of 6 items each (α-helix against β-sheet, what improves and what limits resolution, and what supports a usable model against what warns against one), 4 matches of 20 pairs in all (levels of protein structure, crystallographic terms, NMR observables, and confidence measures), and 3 orders (the stages of a crystal structure determination, the steps of an NMR structure determination, and the stages of a single-particle cryo-EM experiment).
- **The experiments use idealised models.** The Fourier experiment is one-dimensional with five Gaussian atoms per structure and Gaussian, unbiased phase error; the averaging experiment assumes identical, perfectly aligned particles with independent Gaussian pixel noise; the modelling experiment displaces every atom by an independent isotropic Gaussian error whose width comes from an empirical fit.
