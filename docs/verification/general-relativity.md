# General Relativity: verification report

Date: 2026-12-05. Scope: the 15 topics of the built-in General Relativity course. That covers:
- the notes in `src/data/seed/notes/grA.ts` and `grB.ts`;
- the lab games in `src/bench/specs/gr1.ts` and `gr2.ts`;
- the three hands-on experiments in `src/practicals/experiments/gr.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/general_relativity_check.py` loads the course from the app itself (through `dump_gr_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Geometry.**
  - Christoffel symbols and the Ricci scalar of the plane and the sphere are derived symbolically with SymPy from the metric.
  - Parallel transport round a circle of latitude is integrated as an ODE. The turn equals the enclosed solid angle 2π(1 − cos θ).
  - Tensor component counts (symmetric, antisymmetric, Riemann) are enumerated instead of taken from formulas.
  - Geodesic and path lengths integrate the line element.
- **Clocks and the equivalence principle.**
  - Proper times integrate √(1 − v²) along each path.
  - Gravitational shifts integrate GM/r² between the two heights instead of using gh/c².
- **Sources and the field equations.**
  - Energy densities and pressures use SI constants; the boosted dust density applies the Lorentz transformation to T^μν.
  - Curvature from density, Λ and compactness use G and c in SI units.
  - Perihelion and deflection use the exact integrals as well as the first-order formulas.
- **Black holes.**
  - Horizons, the ISCO, photon sphere and shadow come from the effective potential by root-finding.
  - The Kerr horizon and extractable energy use the irreducible mass; disk efficiencies use the ISCO energy.
  - Hawking temperatures and tidal stretches use SI constants.
- **Waves and cosmology.**
  - Chirp masses, frequencies and strains use the quadrupole formulas in SI units.
  - Matter-only and de Sitter expansion integrate the Friedmann equation; distances at z = 1 integrate the comoving distance.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **57 prose statements.** Among them:
  - 10 ms a year on the ISS, the GPS budget (45.7 μs gained, 7.2 μs lost, 38.5 μs net, about 11 km of drift a day) and 2.45 × 10⁻¹⁵ for Pound–Rebka;
  - 9.0 × 10¹⁹ J/m³ for water, 4.5 μPa of sunlight pressure, Λ ≈ 1.2 × 10⁻⁵² m⁻² and 1/√Λ about 3 Gpc;
  - compactness 7.0 × 10⁻¹⁰, 2.1 × 10⁻⁶ and 0.17 for the Earth, the Sun and a neutron star;
  - Mercury’s 0.1035″ per orbit and 43″ per century, and 1.75″ at the Sun’s edge;
  - Schwarzschild radii of 2.95 km and 8.9 mm, the ISCO at 6GM/c² (88.6 km for 10 M☉), the photon sphere at 3GM/c² and a shadow radius of √27 GM/c²;
  - 0.15 ms to the singularity, 6.2 × 10⁻⁸ K for the Sun’s Hawking temperature, and water density at 1.4 × 10⁸ M☉;
  - 15.3 % and 5.1 % extractable spin energy, 42 % and 5.7 % disk efficiencies;
  - a 124 μs Shapiro delay, GW150914’s chirp mass of about 28 M☉, 5.4 × 10⁴⁷ J radiated and a strain near 10⁻²¹;
  - 47 and 58.6 km/s/Mpc for matter-only and de Sitter universes.
- **Lab-game list items.** 37 list checks. 25 are decided by computation:
  - r² sin θ volumes, tensor and Riemann component counts, and Christoffel symbols of the plane (by SymPy);
  - proper times of paths, clock rates at several heights, equations of state, compactness, radii, densities, extracted energy, wave frequencies and distances at z = 1.

  The other 12 are checked by classification or stated data (see section 3).
- **Every lab-game slider.** For each of the 15 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Perihelion shift.**
    - SciPy integrates the orbit equation u″ + u = M/L² + 3Mu², and the shifts agree with the exact elliptic-integral result to 10⁻⁶ degrees.
    - The shift exceeds the first-order 6π/p and approaches it far out.
    - Every orbit is bound and stable (p > 6 + 2e).
  - **Light bending.**
    - The traced deflection equals the exact integral.
    - The excess over 4GM/(c²b) is the second-order term 15πm/16b.
  - **Chirp-mass fit.**
    - The seeded data are rebuilt and refitted with NumPy, matching the app to 10⁻⁶.
    - Every fit lies within 4 errors of the true chirp mass.
    - The bias from the unweighted fit is about 0.1 %.

Result: **258 of 258 checks agree** (75 numeric answers, 57 prose statements, 45 slider checks, 37 list checks and 44 experiment checks).

### Noted while writing
- **The sign of the holonomy.** The coordinate components of a transported vector turn by 2π cos θ; the turn relative to the local frame is 2π(1 − cos θ), the enclosed solid angle. The note and the game use the second, and the checker now measures it that way.
- **Integrals in SI units.** Integrating GM/r² from the Sun’s surface to infinity underflowed; the checker integrates in u = r₁/r instead.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/grRefs.ts`.

- **Benjamin Crowell, *General Relativity*,** LibreTexts, https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell). The LibreTexts page states Creative Commons Attribution-ShareAlike 4.0.
- **Sean M. Carroll, *Lecture Notes on General Relativity*,** arXiv gr-qc/9712019, https://arxiv.org/abs/gr-qc/9712019. No licence was stated on the pages read, so it is linked only and nothing is copied. Chapter titles come from the contents page of the NED copy.

| Unit | Sources |
|---|---|
| 1 Manifolds and Tensors | Carroll ch. 1, 2, 3; Crowell ch. 3, 4, 5 |
| 2 Metric, Equivalence and Curvature | Carroll ch. 3, 4; Crowell ch. 1, 3, 5 |
| 3 Field Equations | Carroll ch. 1, 4; Crowell ch. 6, 8 |
| 4 Black Holes | Carroll ch. 7; Crowell ch. 6 |
| 5 Waves and Cosmology | Carroll ch. 6, 8; Crowell ch. 9 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No relativist outside the project has reviewed them.
- **Sources are cited by chapter title only.** No chapter was read in full, and no section titles were read.
  - Eight topics are not named in any chapter title, and cite the nearest chapters with a note saying so: the covariant derivative, metrics and geodesics, the equivalence principle, the stress–energy tensor, the field equations, the Newtonian limit, rotating black holes and the FRW metric.
- **Measured constants and data are taken as given:**
  - G, c, ħ, Boltzmann’s constant, the solar mass and radius, the Earth’s mass and radius, the astronomical unit, the megaparsec and the year;
  - the GPS and ISS orbits, Mercury’s orbit, the masses of Sgr A* and GW150914, and the Hulse–Taylor period.
- **Quoted results are not recomputed.** These are taken as given:
  - the Pound–Rebka and Shapiro measurements as experiments, and the 1919 eclipse;
  - LIGO’s detection of GW150914 in 2015 and its 410 Mpc distance, and the Hulse–Taylor orbital decay;
  - the Kerr metric and the irreducible-mass formula, used as stated.
- **Models stated in the notes.**
  - The Newtonian limit, the weak-field metric and the quadrupole formula are first-order approximations.
  - Chirp formulas use the leading-order (Newtonian) inspiral and stop well before merger.
  - Cosmological examples use flat matter-only and de Sitter models.
- **Checked by classification or stated data, 12 list checks:**
  - the vacuum or non-vacuum sort, by classification (7 items, in 3.2);
  - the matching of gravitational-wave properties (5 pairs, in 5.1).
- **The experiments use idealised models.**
  - The perihelion experiment is a test particle in the Schwarzschild metric, with no other planets.
  - The light-bending experiment uses a point mass and ignores the Sun’s oblateness and corona.
  - The chirp signal is leading order, with white noise on the frequency only and no detector response.
