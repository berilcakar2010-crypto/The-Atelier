# Cosmology: verification report

Date: 2026-12-05. Scope: the 12 topics of the built-in Cosmology course. That covers:
- the notes in `src/data/seed/notes/cosA.ts` and `cosB.ts`;
- the lab games in `src/bench/specs/cos1.ts` and `cos2.ts`;
- the three hands-on experiments in `src/practicals/experiments/cos.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/cosmology_check.py` loads the course from the app itself (through `dump_cos_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Expansion.**
  - Ages, comoving distances and luminosity distances integrate the Friedmann equation numerically instead of using closed forms.
  - The deceleration parameter and the onset of acceleration use the second Friedmann equation, q = ½ Σ Ωᵢ(1 + 3wᵢ), solved by root-finding.
  - The critical density and the Hubble time use H₀ in SI units.
- **The early universe and the CMB.**
  - The neutron–proton mass difference comes from the particle masses (1.29333 MeV).
  - Helium fractions count nucleons instead of using the formula.
  - Wien peaks maximise Planck’s law numerically, both per wavelength and per frequency. The 58.79 GHz/K factor comes out of the same maximisation.
  - The photon number density (410.7 cm⁻³) and the energy density integrate the Planck spectrum.
  - The dipole uses the relativistic Doppler temperature T₀/(γ(1 − β cos θ)).
  - The sound speed differentiates p = ρc²/3.
- **Dark matter and dark energy.**
  - The light-bending angle integrates the transverse pull along the path.
  - Virial and rotation-curve masses use SI units.
- **Structure.**
  - Growth factors solve the linear growth equation as an ODE: in a matter-only universe, and in ΛCDM (0.779).

It covers:
- **All numeric answers.** That is 24 guided-step answers and 36 numeric questions, 60 in all. The script fails if any numeric answer is left uncovered.
- **56 prose statements.** Among them:
  - 14.0 and 14.5 Gyr Hubble times, the 4300 Mpc Hubble distance, and 54 km/s of Hubble flow at Andromeda’s distance;
  - 9.20 × 10⁻²⁷ kg/m³ (5.5 hydrogen atoms per m³), a 9.3 Gyr matter-only age, and equality near z ≈ 3300;
  - a particle horizon of about 14 000 Mpc (13 887 computed with radiation);
  - n/p ≈ 0.20 at 0.8 MeV, ordinary matter about 5 % of critical, and 1.6 × 10⁹ photons per proton;
  - 2970 K and about 970 nm at last scattering, and about 380 000 years (372 000 computed with Planck values and radiation);
  - 1.06 mm, 160 GHz and 4.2 × 10⁻¹⁴ J/m³ for today’s CMB, a 3.4 mK dipole and 27 μK ripples;
  - 7 × 10¹⁴ M☉ for a cluster, 84 % of matter dark, and 2 × 10⁷ M☉ for a dwarf galaxy;
  - 12 % farther for 0.25 mag, acceleration from z ≈ 0.67 about 6 billion years ago (6.1 computed);
  - 13.47 and 13.8 Gyr ages, growth of about 1100 since recombination, and a 4.5° BAO angle at z = 0.5.
- **Lab-game list items.** 40 list checks. 12 are decided by computation:
  - recession speeds, the sign of Ωk and dilution exponents;
  - CMB energy densities, ages of five universes (by integration) and masses of comoving spheres.

  The other 28 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 12 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Friedmann integration.**
    - SciPy’s adaptive DOP853 solver, started at a = 10⁻⁸, agrees with the app’s fixed-step Runge–Kutta to 10⁻⁶ Hubble times.
    - The Runge–Kutta ages are within 10⁻⁵ of the exact formula.
    - The assumptions are confirmed: radiation changes the age by 0.04 %, and Λ is negligible at the starting point a = 0.01.
  - **Freeze-out and helium.**
    - The seeded neutron counts and survivors are reproduced exactly.
    - Each Y lies within 4 binomial errors of its expectation.
    - The observed 0.245 lies between the results for 0.7 and 0.8 MeV.
  - **CMB fit.**
    - The seeded spectra are rebuilt and refitted with SciPy; the temperatures agree to 10⁻⁶ K.
    - The app’s error from the χ² curvature equals the Fisher-matrix error within 2 %.
    - Every fit lies within 4 errors of 2.7255 K, and every χ² is consistent with 39 degrees of freedom.
    - The error grows in proportion to the noise.

Result: **246 of 246 checks agree** (60 numeric answers, 56 prose statements, 36 slider checks, 40 list checks and 54 experiment checks).

### Noted while writing
- **The neutron ratio when helium forms.** The note quotes the textbook “about 1/7”. The course’s own simple model (freeze-out at 0.8 MeV, then 180 s of decay) gives about 1/6.4 and Y ≈ 0.27. Detailed calculations follow the reaction rates through time and reach about 1/7; the experiment states its simplification.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/cosRefs.ts`.

- **Andrew Fraknoi, David Morrison and Sidney Wolff, *Astronomy 2e*,** OpenStax, https://openstax.org/books/astronomy-2e/pages/preface. The preface says the book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0. Section titles come from the Open Textbook Library’s table of contents, https://open.umn.edu/opentextbooks/textbooks/390.
- **Rishi Khatri, *Lecture notes on cosmology*** (Tata Institute of Fundamental Research), https://theory.tifr.res.in/~khatri/lecturenotes/cosmology/cosmology.pdf. Marked “All rights reserved”, so it is linked only and nothing is copied. Chapter titles were read from the notes themselves.

| Unit | Sources |
|---|---|
| 1 Cosmological Expansion | OpenStax ch. 26 (26.5), ch. 29 (29.1, 29.2); Khatri ch. 1 |
| 2 The Early Universe | OpenStax ch. 29 (29.3, 29.4); Khatri ch. 2, ch. 4 |
| 3 Cosmic Microwave Background | OpenStax ch. 29 (29.4); Khatri ch. 4, ch. 7 |
| 4 Dark Matter and Dark Energy | OpenStax ch. 28 (28.4), ch. 29 (29.2, 29.5); Khatri ch. 1 |
| 5 Structure Formation | OpenStax ch. 28 (28.3, 28.5); Khatri ch. 7 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No cosmologist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter or section was read in full.
  - OpenStax section titles come from the Open Textbook Library’s table of contents and may differ slightly from the OpenStax pages.
  - Eight topics are not named in any title, and cite the nearest sections with a note saying so: Hubble’s law, the Friedmann equations, the scale factor, nucleosynthesis (a subsection of Khatri ch. 2), recombination, accelerating expansion, ΛCDM and the growth of perturbations.
- **Measured constants and data are taken as given:**
  - G, c, the megaparsec, the year, Boltzmann’s constant and the solar mass;
  - T₀ = 2.7255 K, H₀ = 70 and 67.4 km/s/Mpc, the Planck 2018 parameters and Ωr ≈ 9 × 10⁻⁵;
  - the neutron lifetime (879.4 s) and the 1.293 MeV mass difference;
  - the 147 Mpc sound horizon, the 13 900 Mpc distance to last scattering and the 370 km/s solar motion;
  - r₀ = 5h⁻¹ Mpc with slope −1.8, and the abundances of the light elements.
- **Quoted results are not recomputed.** These are taken as given:
  - the observed helium fraction 0.245 and the deuterium abundance;
  - the first peak at ℓ ≈ 220, the COBE spectral limits, σ₈ ≈ 0.8 and the collapse threshold 1.686;
  - the Hubble tension values (67.4 ± 0.5 and 73.0 ± 1.0);
  - historical facts: Zwicky in the 1930s, Rubin in the 1970s, Penzias and Wilson in 1965, COBE in 1990 and 1992, the 1998 supernova results and the 2011 Nobel Prize.
- **Models stated in the notes.**
  - Freeze-out is treated as sudden, with the equilibrium ratio.
  - Cluster masses use the virial estimate 3σ²R/G, which assumes an isotropic, relaxed system.
  - Collapse uses the linear threshold of a spherical model.
  - The redshift–distance relation d ≈ cz/H₀ is used only at small redshift.
- **Checked by classification or stated data, 28 list checks:**
  - the before-or-after-recombination sort, from stated redshifts (8 items, in 2.2);
  - the baryonic or non-baryonic sort, by classification (8 items, in 4.1);
  - the matching of CMB features (5 pairs, in 3.2) and of ΛCDM parameter values (5 pairs, in 4.3);
  - the order of light-element abundances (2.1) and of structure sizes (5.2), from stated values, one check each.
- **The experiments use idealised models.**
  - The Friedmann integration is for flat universes without radiation.
  - Nucleosynthesis uses a sudden freeze-out and a fixed 180 s delay, and puts every surviving neutron into helium-4.
  - The CMB spectrum has a known overall scale, white noise and no foregrounds or calibration errors.
