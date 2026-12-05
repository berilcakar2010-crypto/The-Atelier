# Astronomy: verification report

Date: 2026-12-05. Scope: the 14 topics of the built-in Astronomy course. That covers:
- the notes in `src/data/seed/notes/astA.ts` and `astB.ts`;
- the lab games in `src/bench/specs/ast1.ts` and `ast2.ts`;
- the three hands-on experiments in `src/practicals/experiments/ast.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/astronomy_check.py` loads the course from the app itself (through `dump_ast_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Orbits and the sky.**
  - Kepler’s third law is evaluated in SI units with G and the masses, not as P² = a³.
  - Escape speeds integrate the work done against gravity.
  - The noon altitude of the Sun is the angle between a zenith vector and a solar direction vector.
  - The synodic month is the root of the Moon’s angle relative to the Sun.
- **Light and telescopes.**
  - Wien peaks maximise Planck’s law numerically.
  - Flux ratios integrate the Planck spectrum. The same integral reproduces σ to four figures.
  - Photon energies use h, c and e. The Doppler speed uses the relativistic formula.
  - Diffraction limits use the first zero of the Airy pattern (Bessel J₁, a factor of 1.2197) instead of the rounded 1.22.
- **Planets.**
  - Equilibrium temperatures solve the energy balance by root-finding, with the Sun’s luminosity found from its radius and temperature.
  - Decay ages use e^(−λt) instead of powers of one half.
- **Stars.**
  - Parallax distances use AU/tan p.
  - Magnitude distances use inverse-square flux ratios.
  - Radii and luminosities use L = 4πR²σT⁴ in SI units. Binary masses use Newton’s form of Kepler’s law.
- **Stellar evolution.**
  - Fusion uses atomic masses. Lifetimes divide energy by power in SI units.
  - Remnant densities, the Schwarzschild radius and escape speeds use SI constants.
  - Spin-up uses the moment of inertia of a uniform sphere.
- **Galaxies.**
  - Enclosed masses, orbit times and Keplerian speeds use SI units.
  - The Hubble time is 1/H₀ in seconds. Cepheid distances use flux ratios.
- **Exoplanets.**
  - Transit depths are ratios of disc areas.
  - The Sun’s wobble uses the two-body reduced orbit.
  - Habitable-zone distances are roots of equal flux.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **45 prose statements.** Among them:
  - 29.8 km/s for Earth’s orbit, 11.2 km/s escape speed, and about 1 km/s and 7.7 km/s for the Moon and low orbits;
  - the Moon and the Sun both spanning about half a degree, and 2.2 times more noon sunlight in an Istanbul summer;
  - 502 nm for the Sun’s peak, the 1.22 Airy factor, and 0.138″/D at 550 nm;
  - 278 K and 255 K at 1 AU, the 33 K greenhouse warming, and the two density ranges of the planets;
  - Proxima at 1.30 pc, 2.512 per magnitude, 3.26 light-years per parsec, and Sirius about 24 times brighter than Polaris;
  - 0.71 % of the mass released by fusion, about 10 Gyr for the Sun, and 0.3 Gyr for 4 M☉;
  - 2.95 km per solar mass, 0.59c and about 4 × 10¹⁷ kg/m³ for a neutron star;
  - 10¹¹ M☉ and 21 laps for the Galaxy, and about 14 Gyr for the Hubble time;
  - 1 % and 84 ppm transits, the Sun’s 9 cm/s wobble from Earth, and a 30-day year around a red dwarf.
- **Lab-game list items.** 35 list checks. 26 are decided by computation:
  - circular speeds and the lit fraction of a sphere;
  - Planck peaks and photon energies;
  - planet densities from a table of masses and radii;
  - fluxes from magnitudes and stellar radii from L and T;
  - lifetimes and mean densities;
  - supernova distances, transit depths and equal-flux distances.

  The other 9 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 14 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Transit light curve.**
    - The seeded readings are reproduced to 10⁻⁹.
    - The scatter outside the transit is within 10 % of 300 ppm.
    - Every measured depth lies within 4 errors of (R_p/R⋆)².
    - The error formula 300√(1/120 + 1/280) is confirmed.
    - An Earth-size planet is detected only at 2.4σ, and an 11.2 R⊕ planet at over 300σ.
  - **Parallax.**
    - The seeded mean parallaxes are reproduced.
    - Each lies within 4 errors of the truth.
    - The relative error grows from 0.2 % at 10 pc to 28 % at 1000 pc.
  - **Hubble diagram.**
    - A NumPy least-squares slope equals the app’s fit.
    - Every fit lies within 4 errors (plus 1 for the distance-error bias) of 70.
    - The 300 Mpc sample is about nine times more precise than the 10 Mpc one.
    - The 1 % bias quoted in the assumptions is confirmed.

Result: **237 of 237 checks agree** (70 numeric answers, 45 prose statements, 42 slider checks, 35 list checks and 45 experiment checks).

### Corrected while writing
- **Potassium-40.** The dating game first treated potassium-40 as having a single daughter without saying so. Its introduction now says that only about 11 % becomes argon-40, and that the game simplifies this.
- **Rounding.** The checker found no wrong number in the notes; the note’s “12-year” wobble of the Sun is checked as “about 12 years” (computed 11.87).

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/astRefs.ts`.

- **Andrew Fraknoi, David Morrison and Sidney Wolff, *Astronomy 2e*,** OpenStax, https://openstax.org/books/astronomy-2e/pages/preface. The preface says the book is licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0. The Open Textbook Library record says “Attribution”; the course follows OpenStax’s own statement.
- **How the titles were read.** Chapter titles come from the OpenStax preface. Section titles come from the Open Textbook Library’s table of contents for the same book, https://open.umn.edu/opentextbooks/textbooks/390.

| Unit | Sources |
|---|---|
| 1 The Sky and Celestial Motions | ch. 3 (3.1, 3.3); ch. 4 (4.2, 4.5, 4.7) |
| 2 Light and Telescopes | ch. 5 (5.2, 5.6); ch. 17 (17.2); ch. 6 (6.1, 6.5) |
| 3 The Solar System | ch. 7 (7.1, 7.2, 7.3); ch. 13 (13.1); ch. 14 (14.3) |
| 4 Stars: Properties and Spectra | ch. 19 (19.2); ch. 17 (17.1, 17.3); ch. 18 (18.2, 18.4) |
| 5 Stellar Evolution | ch. 16; ch. 22 (22.1); ch. 23 (23.1, 23.4); ch. 24 (24.5) |
| 6 Galaxies | ch. 25 (25.3, 25.5); ch. 26 (26.4, 26.5) |
| 7 Exoplanets | ch. 21 (21.4, 21.5) |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No astronomer outside the project has reviewed them.
- **Sources are cited by title only.** No chapter or section was read in full.
  - Section titles come from the Open Textbook Library’s table of contents, not the OpenStax pages, and may differ slightly.
  - Chapter 16 is cited without a section, because its section titles were not read.
  - Five topics are not named in any title, and cite the nearest section with a note saying so: blackbody radiation (2.1), equilibrium temperature (3.1), white dwarfs (5.2), Hubble’s law (6.2) and habitable zones (7.2).
- **Measured constants and data are taken as given:**
  - G, the solar mass, radius, temperature and luminosity, the AU and the parsec;
  - Earth’s mass and radius, planetary masses and radii, and the atomic masses of hydrogen and helium;
  - half-lives, the 1361 W/m² solar constant and the albedos;
  - Proxima’s parallax, the magnitudes of Sirius and Polaris, and the Sun’s absolute magnitude;
  - the Galactic rotation speed and the Sun’s distance from the centre, H₀ = 70 km/s/Mpc, and M = −19.3 for type Ia supernovae.
- **Quoted results are not recomputed.** These are taken as given:
  - Earth’s 288 K average and Venus’s 740 K surface;
  - the 4.56 Gyr age of meteorites and 4.4 Gyr for the oldest Earth minerals;
  - the Chandrasekhar limit, and the masses that separate neutron stars from black holes;
  - the central black hole of about four million solar masses;
  - historical facts: Hubble in the 1920s, 51 Pegasi b in 1995, LIGO in 2015, DART in 2022, and the 2020 Nobel Prize;
  - survey statistics of exoplanets;
  - the two values in the Hubble tension.
- **Models stated in the notes.**
  - The mass–luminosity relation L ∝ M^3.5 and lifetime ∝ M^−2.5 are rough scalings.
  - The equilibrium temperature assumes a fast-rotating blackbody.
  - Hubble’s law is used only at small redshift.
- **Checked by classification or stated data, 9 list items:**
  - the stellar-population sort (8 items, in 6.1);
  - the order of solar-system regions, which uses typical distances stated in the game (3.2).
- **The experiments use idealised models.**
  - The transit is box-shaped, with white noise only and a perfectly known star.
  - The parallax errors are random, with no zero-point offset, and 1/p is used directly.
  - The Hubble diagram uses a linear law with no cosmological corrections, Gaussian peculiar velocities and 10 % distance errors.
