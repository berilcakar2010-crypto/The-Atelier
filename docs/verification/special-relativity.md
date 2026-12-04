# Special Relativity: verification report

Date: 2026-12-04. Scope: the 14 topics of the built-in Special Relativity course. That covers:
- the notes in `src/data/seed/notes/srA.ts` and `srB.ts`;
- the lab games in `src/bench/specs/sr1.ts` and `sr2.ts`;
- the three hands-on experiments in `src/practicals/experiments/sr.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/special_relativity_check.py` loads the course from the app itself (through `dump_sr_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Boosts** are explicit 4×4 matrices, built as the matrix exponential of the boost generator times the rapidity (`scipy.linalg.expm`), never from the γ formulas. γ is read off the matrix, and velocities are read from where a matrix sends the time axis.
- **Simultaneity, events and axes** come from applying these matrices to events. The tilt of the ct′ and x′ axes is the direction of the boosted basis vectors.
- **Time dilation** comes from the path length of a light clock (a root of (ct)² = (2D)² + (βct)²).
- **Length contraction** comes from intersecting the world lines of the rod’s ends with a line of constant time (a linear solve).
- **Velocity addition** comes from multiplying boost matrices. Fresnel drag is a numerical derivative of the composed speed.
- **Proper times** are integrals of √(1 − β²) along the world line (`quad`), and **intervals** are contractions with η = diag(1, −1, −1, −1).
- **The Michelson–Morley prediction** uses the exact ether-theory round-trip times of both arms, not the small-β formula.
- **Doppler shifts** come from boosting the photon’s four-vector.
- **Energies and momenta** come from boosting the rest four-momentum (m, 0, 0, 0). Speeds for a given energy are roots (`brentq`).
- **Decays and thresholds:** decay momenta are roots of the energy balance. The antiproton threshold is the beam energy at which the invariant mass reaches 4 m_p, found by root search.
- **Fields** are boosted as F′ = Λ F Λᵀ. The frame with no electric field is a root of E′ = 0.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **75 prose statements.** Among them:
  - the 0.44-fringe ether prediction, 499 s from the Sun, 9.46 × 10¹⁵ m per light-year and β ≈ 10⁻⁴ for the Earth;
  - 1.50 μs and 4.00 μs simultaneity gaps, c/3 and the 30.96° axes;
  - γ ≈ 10.01, 6.56 km muon range, about 660 m without dilation, 7.2 μs/day for GPS, 6 of 10 years for the twin and 64 μs for γ = 29.3 muons;
  - 80 m, 0.999 km, 43.9° and β = 0.661 for contraction;
  - 0.882, 0.976, 0.9945 and −0.5c for velocity addition, the 0.435 drag coefficient and the rapidity options 0.905, 1.39 and 0.462;
  - the Doppler factor 2, γ ≈ 7.089, 1938.27 MeV and 1696 MeV for the 1 GeV proton, the Newtonian 0.092 MeV, γ ≈ 2.957 and 0.02 % below c at 50 GeV;
  - 8.988 × 10¹³ J per gram (about 20 kilotons), 2.224 MeV, 1.45 × 10⁻⁸, 4.26 × 10⁹ kg/s and 1.1 × 10⁻¹¹ kg per MJ;
  - 29.79 MeV/c, 67.49 MeV, 141.42 MeV/c², 2.5 kg, the 7 m_p beam energy, 5.63 GeV and the collider’s 2 m_p;
  - 16, 10 and 6 tensor components, ΛᵀηΛ = η and ds² = 144;
  - E′ = 1250 V/m, B′ = −2.50 μT, 1.001 μT for a 300 V/m wave and the 0.200c frame;
  - the numbers in the experiments’ predictions and in the lab games’ answers.
- **Lab-game list items.** 79 list checks, including a check that each of the 3 matching rounds has distinct answers. 34 items are checked by classification (see section 3); the rest are decided by computation:
  - which statements every observer agrees on, tested under 39 boosts;
  - three world-line shapes, from slopes;
  - the length order of five ships;
  - the velocity-addition statements, from composed boosts (including a 60 × 60 grid showing no two sub-light speeds combine to c);
  - interval signs and four-vector norms;
  - four of the six “is it a four-vector?” items, by testing whether the components transform consistently under boosts;
  - what a sticky collision conserves;
  - δ^μ_μ = 4;
  - which field quantities survive three boosts unchanged.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Muons through the atmosphere.**
    - The seeded survivor counts are reproduced exactly at all four speeds.
    - Each surviving fraction is within 3 binomial standard errors of e^(−L/γβcτ), and it rises with speed.
    - Without time dilation the survival probability is below 10⁻⁶ at every speed.
  - **The 1 g rocket.**
    - The app integrates in the crew’s proper time with fourth-order Runge–Kutta.
    - The checker integrates in Earth time with `solve_ivp`, stopping when the proper time is reached.
    - Earth time and distance agree to 10⁻⁶ and the speed to 10⁻⁸.
  - **Neutral pions in flight.**
    - The seeded decays are rebuilt with boost matrices.
    - The smallest opening angle agrees to 10⁻⁷ degrees and is never below 2 arcsin(1/γ).
    - Every photon pair reconstructs the π⁰ mass to 10⁻⁶ MeV/c².

Result: **314 of 314 checks agree** (70 numeric answers, 75 prose statements, 42 slider checks, 79 list checks and 48 experiment checks).

### Corrected while writing
- **An unverified precision claim.** A draft said modern tests constrain the speed of light “to about one part in 10¹⁷”. No source was checked for that figure, so the sentence now says only that the precision is many orders of magnitude beyond Michelson and Morley.
- **A lab-game explanation that was too short.** The test suite requires explanations longer than 10 characters, so “m = E/c².” was expanded.
- **Checker bug fixed during its first run:** the Doppler helper boosted in the wrong direction, so it called an approaching source a receding one. The function now boosts into the observer’s frame correctly. The app’s numbers were not changed.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/srRefs.ts`.

- **OpenStax, *University Physics Volume 3*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax).
  - The licence statements disagree. The LibreTexts page is tagged “license:ccby” with version 4.0. openstax.org says the same book uses “a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY NC-SA) license”. The course only cites and links the book, so this does not matter here.
  - Chapter 5 “Relativity”, sections as numbered on LibreTexts:
    - 5.02 Invariance of Physical Laws;
    - 5.03 Relativity of Simultaneity;
    - 5.04 Time Dilation;
    - 5.05 Length Contraction;
    - 5.06 The Lorentz Transformation;
    - 5.07 Relativistic Velocity Transformation;
    - 5.08 Doppler Effect for Light;
    - 5.09 Relativistic Momentum;
    - 5.10 Relativistic Energy.
  - On openstax.org these sections are numbered one lower (for example 5.6 Relativistic Velocity Transformation). The course uses the LibreTexts numbers, because it links that edition.
- **David Tong, *Lectures on Dynamics and Relativity*,** University of Cambridge, https://davidtong.org/teaching/dynamics-and-relativity/ (the old damtp.cam.ac.uk address redirects there). The page states no licence. Chapter 7 “Special Relativity” lists these topics: Lorentz Transformations; Spacetime Diagrams; Simultaneity; Causality; Time Dilation; Length Contraction; Addition of Velocities; The Geometry of Spacetime; The Lorentz Group; Kinematics; Particle Physics; The Lorentz Group as SL(2,C); Terrell-Penrose Rotations; Spinors. The course cites these topic names, not numbered sections.
- **David Tong, *Lectures on Electromagnetism*,** University of Cambridge, https://davidtong.org/teaching/electromagnetism/. The page states no licence. Chapter 4 “Electromagnetism and Relativity” lists topics including: Review of Special Relativity; Indices; Continuity Equation; Magnetism and Relativity; Maxwell Equations in Covariant Form; Gauge Transformations in Covariant Form; Lorentz Force Law.

Benjamin Crowell’s *Special Relativity* was also checked. Its Internet Archive item gives CC BY-SA 4.0, but no table of contents was read, so it is not cited.

| Unit | Sources |
|---|---|
| 1 Postulates and spacetime | OpenStax 5.02, 5.03, 5.06; Tong D&R 7 |
| 2 Lorentz transformations | OpenStax 5.04 to 5.07; Tong D&R 7 |
| 3 Relativistic dynamics | OpenStax 5.08 to 5.10; Tong D&R 7 |
| 4 Tensor fundamentals | Tong EM 4; Tong D&R 7 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No section or chapter was read in full. Tong’s pages give topic lists, not numbered sections. Three topics have no title that names them, and cite the nearest with a note saying so:
  - the invariant interval (2.4);
  - four-vectors (3.1);
  - the metric tensor (4.2).
- **Quoted physical data are not recomputed.** These are taken as given:
  - the particle masses: electron 0.511, muon 105.66, charged pion 139.57, neutral pion 134.98, proton 938.27 (938.272), neutron 939.565, deuteron 1875.613 and hydrogen atom 938.783 MeV;
  - the muon lifetime of 2.197 μs;
  - the GPS orbital speed of 3874 m/s;
  - the solar luminosity of 3.828 × 10²⁶ W;
  - the Michelson–Morley apparatus (11 m, 500 nm) and the observed upper limit of 0.02 fringe;
  - the gravitational GPS gain of about 45 μs per day, which belongs to general relativity and is not computed;
  - the 20-kiloton comparison, which is checked only to 10 % using 4.184 × 10¹² J per kiloton.
- **Rounded constants.** The course uses c = 2.998 × 10⁸ m/s and a 365.25-day year. Answers agree with these to the stated digits.
- **Checked by classification, 34 list items:**
  - the six consequences of the postulates (1.1);
  - the proper-time clocks (2.1);
  - two world-line shapes (1.3);
  - two of the four-vector items, (ct, x, y, z) by definition and (ω/c, k);
  - the five rest energies, which are quoted data (3.2);
  - the six ways of changing a box’s mass (3.3);
  - charge conservation in two rounds;
  - “the formula applies only to light”;
  - four index-type matches (4.1).
- **The experiments use idealised models.**
  - The muons start at one height, fly straight down at one speed and lose no energy in the air. Each condition is one seeded run.
  - The rocket accelerates in a straight line with no fuel limit.
  - The pions all have one energy and the photons are measured perfectly. Because the opening-angle distribution piles up at its minimum, 4000 decays land within about 10⁻⁶ of the bound. The experiment shows the bound clearly but says little about sampling.
