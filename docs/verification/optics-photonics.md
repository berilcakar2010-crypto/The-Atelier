# Optics & Photonics: verification report

Date: 2026-12-04. Scope: the 17 topics of the built-in Optics & Photonics course. That covers:
- the notes in `src/data/seed/notes/optA.ts` and `optB.ts`;
- the lab games in `src/bench/specs/opt1.ts` and `opt2.ts`;
- the three hands-on experiments in `src/practicals/experiments/opt.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/optics_photonics_check.py` loads the course from the app itself (through `dump_opt_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Refraction** comes from Fermat’s principle: the least-time path is found numerically, not from Snell’s law. Critical angles are roots, and apparent depth is found by tracing a nearly vertical ray.
- **Imaging and instruments** use ray-transfer (ABCD) matrices. Image distance is where the B element vanishes, the lensmaker result comes from two refracting surfaces, and telescope magnification from the afocal matrix.
- **Intensities** are time averages of the field (`quad`). Interference is a sum of complex phasors from exact source positions, and coherence length is c/Δν.
- **Thin films and coatings** use the characteristic-matrix reflectance, maximised or minimised numerically.
- **Fabry–Pérot results:** the free spectral range and finesse are measured on the Airy transmission curve.
- **Diffraction:** single-slit patterns come from the Fraunhofer integral (`quad`), and the Rayleigh factor from the first zero of J₁. Grating angles are peaks of explicit N-slit phasor sums.
- **Fresnel coefficients** come from solving the boundary conditions as a linear system, and Brewster’s angle is the root of r_p.
- **Polarisers and wave plates** use Jones matrices. Unpolarised light is an average over the input polarisation angle, and output states are classified from Stokes parameters.
- **Lasers:**
  - gain comes from integrating dI/dz = gI;
  - mode spacing from successive round-trip resonances;
  - stability from the round-trip ABCD matrix;
  - Gaussian beams from the complex beam parameter q.
- **Fibres:** acceptance angle and modal delay come from ray geometry at the critical angle.

It covers:
- **All numeric answers.** That is 34 guided-step answers and 51 numeric questions, 85 in all. The script fails if any numeric answer is left uncovered.
- **74 statements in prose.** Among them:
  - critical angles of 41.8°, 48.8° and 24.4°, and the 1.5 m apparent depth;
  - 868 V/m, 2.9 μT, 3.3 μPa and a solar-sail push of about 9 μN/m²;
  - coherence lengths of about 400 m, 17 mm, 10 μm and 1 μm;
  - the oil-film 580 nm, the free spectral range of about 10 GHz and a finesse of 61;
  - the 4.7 % side maximum, the factor 1.22, 134 μrad and 11 km for headlights;
  - 983 lines in first order (492 in second) for the sodium doublet;
  - Brewster angles, 4 %, 2 % and 17 % reflectances, and r_s ≈ −0.303 at 45°;
  - wave-plate states;
  - a 500 MHz mode spacing, g₁g₂ = 2.25, a 4.1 mm beam at 10 m and the best 1.4 mm waist;
  - 68 ns/km of modal delay, V ≈ 3.6 at 850 nm, and 1.91 eV, 2.64 eV and 0.95 eV photons;
  - the answers revealed by 17 lab games.
- **Lab-game list items.** 81 list checks, including a check that each of the 3 matching rounds has distinct answers. Every item but one is decided by computation:
  - whether total internal reflection is possible, from the root of n₁ sin θ = n₂;
  - image types, from ABCD matrices;
  - telescope changes, from the afocal matrix;
  - wavelength order;
  - coherence lengths;
  - how two-slit fringe spacing changes, from the exact pattern;
  - bright or dark soap films, from transfer-matrix reflectance;
  - Fabry–Pérot peak widths;
  - Rayleigh resolution;
  - grating order;
  - polariser chains;
  - reflectance order;
  - wave-plate outputs, from Jones vectors;
  - laser wavelengths;
  - cavity stability;
  - V-numbers;
  - silicon’s cutoff.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Young’s two slits from Huygens wavelets.**
    - The NumPy rebuild gives the same first fringe to 10⁻⁷ mm (the 200-wavelet sum is accumulated in a different order).
    - The grid-and-parabola peak is within 10⁻⁴ mm of the continuous maximum.
    - Each fringe is within 1 % of λL/d. The ratio is the same at every wavelength, because the single-slit envelope scales with λ too.
  - **Grating doublet.**
    - The dip is rebuilt exactly.
    - The midpoint intensity equals an explicit sum of N phasors.
    - The lines merge for N = 250 and 500 and are resolved (dip below 0.81) for N = 1000 and 2000, as the Rayleigh limit of 982.2 predicts.
  - **Malus photon counts.**
    - The seeded counts are reproduced exactly, and I₀ is rebuilt by NumPy least squares.
    - Every fit is within 3 standard errors of N₀.
    - The standard error follows Poisson scaling.

Result: **334 of 334 checks agree** (85 numeric answers, 74 prose statements, 51 slider checks, 81 list checks and 43 experiment checks).

### Corrected while writing
- **The sodium-doublet example.** It said N ≥ 982 lines in first order and 491 in second. λ/Δλ is 982.2, so the example now says 983 and 492.
- **A solar-sail sentence.** A garbled draft was rewritten before the first check as about 9 μN/m² for a reflecting sail at 1361 W/m².
- **A Gaussian-beam question.** It asked for a beam that stays under 1 mm over 20 m at 633 nm, which is impossible: the best waist gives 2 mm at 10 m. The question was rewritten to ask for the waist that minimises the radius at 10 m.
- **Checker bugs fixed during its first runs:**
  - a degrees/radians mix-up;
  - a root search on R_p, which never changes sign (the signed r_p is used now);
  - comparing the wavelet sum to 10⁻⁹ mm, tighter than the summation order allows;
  - expecting the standard error to fall by exactly √10 per decade, when it also scales with the fitted I₀.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/optRefs.ts`.

- **OpenStax, *University Physics Volume 3*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax). The footer says it “is shared under a CC BY 4.0 license”. Cited by chapter: 1 The Nature of Light, 2 Geometric Optics and Image Formation, 3 Interference, 4 Diffraction. Chapter 1’s sections were read: 1.3 The Law of Reflection, 1.4 Refraction, 1.5 Total Internal Reflection, 1.6 Dispersion, 1.8 Polarization.
- **Justin Peatross and Michael Ware, *Physics of Light and Optics*,** BYU, https://optics.byu.edu/docs/opticsBook.pdf. The copyright notice says “All rights reserved” but allows free download and distribution with the notice. The course only cites and links it. Cited by chapter or section: 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, plus sections 9.8 “Stability of Laser Cavities” and 11.7 “Gaussian Laser Beams”.
- **Steven W. Ellingson, *Electromagnetics II*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_II_(Ellingson). The footer says it “is shared under a CC BY-SA license”. Cited sections:
  - 5.8 Angles of Reflection and Refraction;
  - 5.9 TE Reflection in Non-magnetic Media and 5.10 TM Reflection in Non-magnetic Media;
  - 5.11 Total Internal Reflection;
  - 6.1 Phase and Group Velocity;
  - chapter 8 Optical Fiber (8.1 to 8.3).
- **Andrea M. Mitofsky, *Direct Energy*,** LibreTexts edition, https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Direct_Energy_(Mitofsky). The footer says it “is shared under a CC BY-NC 4.0 license”. Cited sections:
  - 7.1 Absorption, Spontaneous Emission, Stimulated Emission;
  - 7.2 Devices Involving Spontaneous Emission;
  - 7.3 Devices Involving Stimulated Emission;
  - 7.4 Relationship Between Devices.

The NC and all-rights-reserved terms do not restrict the course. It only cites these sources and links to them, and no text is copied.

| Unit | Sources |
|---|---|
| 1 Geometric optics | OpenStax 1, 2; Ellingson 5.8, 5.11 |
| 2 Wave optics and superposition | Peatross–Ware 1, 2, 7, 8; Ellingson 6.1 |
| 3 Interference | OpenStax 3; Peatross–Ware 4, 12 |
| 4 Diffraction | OpenStax 4; Peatross–Ware 10, 11 |
| 5 Polarisation | OpenStax 1.8; Peatross–Ware 3, 5, 6; Ellingson 5.9, 5.10 |
| 6 Lasers | Mitofsky 7.1, 7.3; Peatross–Ware 9.8, 11.7 |
| 7 Fibre optics and photonic devices | Ellingson 8; Mitofsky 7.2, 7.4 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by chapter or section title only.** No chapter was read in full. OpenStax chapters 2 to 4 were cited without reading their section lists. Several topics have no title that names them, and cite the nearest with a note saying so:
  - optical instruments (1.3);
  - interferometers (3.3);
  - Brewster’s angle (5.2);
  - V-number and decibel loss (7.1);
  - photodetectors (7.2).
- **Quoted physical data are not recomputed.** The course quotes some measured or tabulated values, and these are taken as given:
  - refractive indices (water 1.33, glass 1.5, diamond 2.42, sapphire 1.77, silicon 3.5);
  - birefringences of quartz (0.0092) and calcite (0.172);
  - MgF₂’s index of 1.38;
  - band gaps of GaAs (1.42 eV) and silicon (1.12 eV);
  - laser photon energies;
  - air’s index (n − 1 = 2.93 × 10⁻⁴);
  - fibre losses of 0.2 dB/km;
  - the solar constant of 1361 W/m².
- **Rounded constants and models.**
  - The course uses c = 2.998 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J s and e = 1.602 × 10⁻¹⁹ C, so hc ≈ 1240 eV nm.
  - The Rayleigh factor 1.22 is the rounded 1.2197; with it, answers agree to the stated digits.
  - Thin-film and Fresnel results assume normal or plane-wave incidence on ideal, lossless interfaces.
  - Gaussian beams are ideal TEM₀₀.
- **One list item is checked by classification:** that a wider objective of the same focal length does not raise a telescope’s magnification. Diameter does not enter the paraxial matrices.
- **The experiments use simplified models.**
  - The two-slit sum uses scalar point sources with no obliquity factor.
  - The grating ignores the single-slit envelope over its tiny angular range.
  - Malus counts use a rounded normal approximation to Poisson noise, which is poor at very small means; at N₀ = 100 the dimmest angles have means below 10. One seeded run per condition means errors scatter around the standard error.
