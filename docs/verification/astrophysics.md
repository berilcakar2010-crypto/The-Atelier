# Astrophysics: verification report

Date: 2026-12-05. Scope: the 12 topics of the built-in Astrophysics course. That covers:
- the notes in `src/data/seed/notes/aphA.ts` and `aphB.ts`;
- the lab games in `src/bench/specs/aph1.ts` and `aph2.ts`;
- the three hands-on experiments in `src/practicals/experiments/aph.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/astrophysics_check.py` loads the course from the app itself (through `dump_aph_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Radiative processes.**
  - Transmission and slab intensities integrate the equation of transfer as an ODE.
  - The Thomson cross-section is built from the classical electron radius, and the Sun’s flux integrates the Planck spectrum.
  - Thermal speeds maximise the Maxwell distribution numerically. Level weights are enumerated from quantum numbers, and the 10.2 eV gap comes from the Bohr levels.
  - The natural width is the half-power point of the spectrum of a decaying oscillation.
- **Stars.**
  - The virial temperature integrates the gravitational energy shell by shell.
  - Fusion energy uses the mass excesses of ¹H and ⁴He instead of atomic masses.
  - The Chandrasekhar mass integrates the n = 3 Lane–Emden equation.
  - The Fermi energy root-finds the count of filled states. The spin-down power differentiates the rotational energy numerically, and the breakup period balances gravity and centripetal force.
- **Interstellar medium.**
  - The Strömgren radius root-finds the ionisation balance.
  - The Jeans mass root-finds the virial balance, and the free-fall time integrates the collapse.
  - The sound speed differentiates the equation of state.
- **Galaxies.**
  - Halo masses integrate the isothermal density.
  - The strong-encounter radius comes from the Rutherford deflection angle.
- **High-energy sources.**
  - The Eddington limit root-finds the force balance on an electron–proton pair.
  - Apparent jet speeds are measured from simulated light-travel times, and their maximum is found numerically.
  - Disk efficiencies use the innermost stable orbit of the Kerr metric.

It covers:
- **All numeric answers.** That is 24 guided-step answers and 36 numeric questions, 60 in all. The script fails if any numeric answer is left uncovered.
- **62 prose statements.** Among them:
  - 1361 W/m² at the Earth, a 1.5 cm mean free path and a diffusion time of a few thousand years;
  - 3 in 100 000 hydrogen atoms in level 2 at 10 000 K, a 16 MHz natural width and 0.028 nm for Hα;
  - a central pressure of order 10¹⁵ Pa, about 3 MK inside the Sun, half an hour and 30 million years as time scales, and central concentrations of 3.3 and 54;
  - 26.73 MeV and 0.71 % per helium nucleus, 4.3 billion kg of mass and 600 billion kg of hydrogen per second, and neutrinos leaving in about 2 s;
  - 4 × 10⁸ kg/m³ for a white dwarf (two tonnes per teaspoon) and the 1.46 M☉ limit;
  - 4 × 10¹⁷ kg/m³, half a millisecond, 1260 years, 4 × 10⁸ T and 4.5 × 10³¹ W for neutron stars and the Crab;
  - 21.1 cm, 5.9 μeV and 0.068 K for the hydrogen line, and a 3 pc Strömgren sphere;
  - a Jeans mass of about 5 M☉, 0.13 pc, 0.19 km/s and 340 000 years for a cloud core;
  - 9 × 10¹⁰ M☉ and 230 Myr for the Sun’s orbit, crossing times of 1 and 50 Myr, 18 AU, and relaxation in 10⁹ and 10¹⁶ years;
  - efficiencies of 0.17, 6 % and 42 %, 1.26 × 10³¹ W per solar mass, 8 × 10⁸ M☉ for a 10⁴⁰ W quasar, 2 × 10⁷ K and 1.8 M☉ per year;
  - 28 Hz, 4 GHz, almost 10c and 6.9c for synchrotron sources and jets.
- **Lab-game list items.** 29 list checks. 12 are decided by computation:
  - slab intensities, polytrope concentrations (by Lane–Emden integration), stellar lifetimes and pulsar ages;
  - free-fall times, rotation-curve slopes from integrated density profiles, relaxation times and accretion efficiencies.

  The other 17 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 12 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Polytropic stars.**
    - SciPy’s adaptive DOP853 solver agrees with the app’s Runge–Kutta surfaces to 10⁻⁶.
    - The surfaces match tabulated values (3.65375, 6.89685, 14.97155), and n = 1 gives π and π²/3 exactly.
  - **Photons through a slab.**
    - An exact Python port of the seeded simulation reproduces every count.
    - An independent NumPy Monte Carlo with 200 000 photons agrees within 4 standard errors at every optical depth.
    - The unscattered share is consistent with e^(−τ), transmission falls and scatterings grow with τ.
  - **A superluminal jet.**
    - The seeded positions are rebuilt and refitted with NumPy, matching the app to 10⁻⁹.
    - The model speeds equal the light-travel calculation, and every fit lies within 4 errors of them.
    - The Doppler factors are checked, and the model peaks near 5.7°.

Result: **233 of 233 checks agree** (60 numeric answers, 62 prose statements, 36 slider checks, 29 list checks and 46 experiment checks).

### Noted while writing
- **The Chandrasekhar mass depends on the mass unit.** With μₑ times the atomic mass unit per electron, the n = 3 polytrope gives 1.456 M☉, which is the 5.83/μₑ² of the note. Using the hydrogen-atom mass instead gives 1.433 M☉. The note uses m_u throughout.
- **Superscript parsing.** The checker first misread “10¹²” as the number 1012; it now reads superscript exponents explicitly.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/aphRefs.ts`.

- **Andrew Fraknoi, David Morrison and Sidney Wolff, *Astronomy 2e*,** OpenStax, https://openstax.org/books/astronomy-2e/pages/preface. The preface says the book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0. Section titles come from the Open Textbook Library’s table of contents, https://open.umn.edu/opentextbooks/textbooks/390.
- **Jeremy Tatum, *Stellar Atmospheres*,** LibreTexts, https://phys.libretexts.org/Bookshelves/Astronomy__Cosmology/Stellar_Atmospheres_(Tatum). The page states CC BY-NC 4.0. Chapter titles were read from that page.

| Unit | Sources |
|---|---|
| 1 Radiative Processes | Tatum ch. 4, 5, 8, 10; OpenStax ch. 5 (5.1, 5.5) |
| 2 Stellar Structure | OpenStax ch. 16 (16.2, 16.3), ch. 22 (22.1) |
| 3 Compact Objects | OpenStax ch. 23 (23.1, 23.4) |
| 4 Interstellar Medium | OpenStax ch. 20 (20.1, 20.2, 20.3), ch. 21 (21.1) |
| 5 Galactic Dynamics | OpenStax ch. 25 (25.3), ch. 22 (22.2) |
| 6 High-Energy Astrophysics | OpenStax ch. 23 (23.5), ch. 27 (27.1, 27.2) |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No astrophysicist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter or section was read in full.
  - OpenStax section titles come from the Open Textbook Library’s table of contents and may differ slightly from the OpenStax pages.
  - OpenStax is an introductory text; the quantitative formulas of Units 2–6 go beyond it, and the cited sections cover the subjects rather than every formula.
  - Eight topics are not named in any title, and cite the nearest sections with a note saying so: hydrostatic equilibrium, energy generation and transport, white dwarfs and degeneracy, the Jeans criterion, rotation curves, stellar encounters and relaxation, accretion and the Eddington limit, and synchrotron radiation and jets.
- **Measured constants and data are taken as given:**
  - G, c, h, k, the electron and proton masses, the solar mass, radius and luminosity, the parsec, the AU and the year;
  - the ¹H and ⁴He masses and mass excesses, the 1420.4 MHz line frequency, the recombination coefficient 2.6 × 10⁻¹⁹ m³/s;
  - the Crab pulsar’s P and Ṗ, the moment of inertia 10³⁸ kg m², the Sun’s orbital speed and distance, and Oort’s constants.
- **Quoted results are not recomputed.** These are taken as given:
  - the Sun’s detailed central pressure (about 2 × 10¹⁶ Pa), its convective outer 30 % and the photon escape time of order 10⁵ years;
  - the temperature scalings of the pp chain (T⁴) and CNO cycle (T¹⁷), the mass–luminosity exponent 3.5 and the 10-billion-year solar lifetime;
  - neutron-star radii and the 2–2.3 M☉ maximum mass, magnetar fields, the phases of the ISM and their densities, the 11-million-year 21-cm lifetime;
  - the factor 3.2 × 10¹⁵ in the dipole field formula, the Kerr ISCO formula and star-formation efficiencies;
  - historical facts: the supernova of 1054.
- **Models stated in the notes.**
  - Order-of-magnitude estimates (GM²/R⁴, the uniform-sphere virial temperature) and power-law scalings for lifetimes and white-dwarf radii.
  - Non-relativistic degeneracy for the Fermi energy (p_F ≈ 0.26 mₑc at the density used).
  - The Eddington limit for spherical accretion of ionised hydrogen, and the two-body relaxation estimate N/(8 ln N).
- **Checked by classification or stated data, 17 list checks:**
  - the matching of line-broadening causes (5 pairs, in 1.2) and of radiation mechanisms (5 pairs, in 6.2);
  - the electron-or-neutron support sort (6 items, in 3.1);
  - the order of interstellar phases by stated temperatures (one check, in 4.1).
- **The experiments use idealised models.**
  - Polytropes assume pressure depends on density alone.
  - The slab scatters isotropically and never absorbs, with photons entering straight up.
  - The jet blob moves uniformly in a straight line at a known distance, with independent Gaussian position errors.
