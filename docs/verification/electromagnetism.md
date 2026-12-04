# Electromagnetism: verification report

Date: 2026-12-04. Scope: the 23 topics of the built-in Electromagnetism course. That covers:
- the notes in `src/data/seed/notes/emA–emD.ts`;
- the lab games in `src/bench/specs/em1.ts` and `em2.ts`;
- the three hands-on experiments in `src/practicals/experiments/em.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/electromagnetism_check.py` loads the course from the app itself (through `dump_em_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Electric fields of rings, rods, lines, discs, shells and balls** come from numerically integrating Coulomb’s law over the charge with SciPy (`quad`), not from the closed forms the notes quote. The ring’s peak is found by maximising the integrated field.
- **Fluxes** come from integrating E·n over spheres and over each face of a cube (`dblquad`), including a charge at a cube corner.
- **Divergence, curl and Laplacians** use SymPy.
- **Magnetic fields** come from numerical Biot–Savart integration over loops, straight segments and infinite wires. A solenoid is summed as loops along a 10 m coil.
- **Particle motion, RL and LC circuits** come from integrating the equations of motion with `solve_ivp`: orbit radii and periods are measured from the computed paths, an electron is pushed across a gap, and the LC frequency comes from the eigenvalues of the circuit equations.
- **Laplace’s equation** in one dimension uses a finite-difference linear solve.
- **Brewster’s angle** is the zero of the Fresnel coefficient r_p.
- **The Larmor power** comes from integrating the dipole pattern sin²θ over a sphere.

It covers:
- **All numeric answers.** That is 46 guided-step answers and 69 numeric questions, 115 in all. The script fails if any numeric answer is left uncovered.
- **42 statements in prose.** Among them:
  - 899 N/C, the ring peak at R/√2 and its 3178 N/C example, the rod and disc limits;
  - the sheet field 56.5 kN/C, about 180 N/C from a line and 450 N/C inside the ball;
  - 11.1 pF for a sphere and 17.7 nJ in a capacitor;
  - about 280 MHz for the electron, 25.1 μT and 1.13 × 10⁻⁵ T for the loops;
  - 63 % after one RL time constant, about 4 atmospheres of magnetic pressure per tesla², and ω ≈ 31 623 rad/s;
  - c ≈ 2.998 × 10⁸ m/s, 499 s for 1 AU, about 1328 W/m², and the factor 16 of blue-sky scattering;
  - the answers revealed by 15 lab games.
- **127 lab-game list items,** plus a check that each of the 6 matching rounds has distinct answers. 106 items are decided by computation:
  - the signs of Coulomb forces;
  - power laws from the log–log slopes of integrated fields;
  - flux statements from integrated fluxes;
  - enclosed charge;
  - SymPy divergences and curls;
  - integrated fields matched against the formulas they are paired with;
  - energy changes from ΔK = −qΔV;
  - properties of harmonic functions on a relaxed grid;
  - capacitance changes;
  - orbit statements from integrated orbits;
  - the forces between wires from I L × B;
  - SymPy dΦ/dt for simple models of each induction situation;
  - integrated RL currents;
  - LC energy exchange from an integrated circuit;
  - polariser stacks by Malus’s law;
  - radiation pressure by momentum balance;
  - radiation by the second derivative of position.

  The other 21 items, listed in section 3, are checked against a classification written out in the script.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not. The ring game’s target of 3460 N/C is also checked to be within 1 N/C of the integrated peak.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers:
  - **Laplace relaxation.** The sweep counts and centre values match exactly. A direct linear solve of the discrete problem gives exactly 25 V at the centre, and each relaxed centre is within 0.05 V of it.
  - **Cyclotron orbit.** Euler’s speed gain equals (1 + (2π/N)²)^(N/2) to 10⁻⁹, and the Boris speed equals 1. The radius mv/(qB) matches an orbit integrated with `solve_ivp`.
  - **Gauss flux.** The seeded Park–Miller samples give the same estimates and standard errors. `dblquad` over the faces gives 1 inside and 0 outside, and every estimate is within 3 standard errors of it.

Result: **406 of 406 checks agree** (115 numeric answers, 42 prose statements, 70 slider checks, 143 list checks and 36 experiment checks).

### Corrected while writing
- One lab-game explanation was too short for the app’s own length test and was lengthened. No numbers changed.
- All failures in the first checker runs were in the checker, not in the course:
  - an event that never fired when measuring an orbit’s period;
  - a parser that misread “Nothing inside, +5 nC just outside”;
  - sample values at which two field formulas happened to coincide.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/emRefs.ts`.

- **OpenStax, *University Physics Volume 2*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax). The page footer says it “is shared under a CC BY 4.0 license”. Cited by chapter: 5 Electric Charges and Fields, 6 Gauss’s Law, 7 Electric Potential, 8 Capacitance, 11 Magnetic Forces and Fields, 12 Sources of Magnetic Fields, 13 Electromagnetic Induction, 14 Inductance, 16 Electromagnetic Waves.
- **Steven W. Ellingson, *Electromagnetics I*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_I_(Ellingson). The page footer says it “is shared under a CC BY-SA 4.0 license”. Cited by chapter: 2 Electric and Magnetic Fields, 4 Vector Analysis, 5 Electrostatics, 7 Magnetostatics, 8 Time-Varying Fields, 9 Plane Waves in Lossless Media.

| Unit | Sources |
|---|---|
| 1 Electric fields | OpenStax 5, 6; Ellingson 5 |
| 2 Gauss’s law | OpenStax 6; Ellingson 4, 5 |
| 3 Electric potential | OpenStax 6, 7, 8; Ellingson 5 |
| 4 Magnetic fields | OpenStax 11, 12; Ellingson 2, 7 |
| 5 Electromagnetic induction | OpenStax 13, 14; Ellingson 8 |
| 6 Maxwell equations | OpenStax 16; Ellingson 8 |
| 7 Electromagnetic waves | OpenStax 16; Ellingson 9 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by chapter only.** The LibreTexts book pages list chapters, not sections, and no chapter was read in full. Several topics have no chapter named after them: the differential form of Gauss’s law (2.2), Poisson’s and Laplace’s equations (3.2), the vector potential (4.4), the displacement current (6.1), Maxwell’s equations in matter (6.2), conservation laws and Poynting’s theorem (6.3), and radiation and the Larmor formula (7.4). Those topics cite the nearest chapter, with a note saying so.
- **Rounded constants.** The course uses k = 8.99 × 10⁹, ε₀ = 8.85 × 10⁻¹², μ₀ = 4π × 10⁻⁷ and c = 3 × 10⁸, as stated in each topic. Answers computed with k and with 1/(4πε₀) differ by about 0.02 %, which is inside every stated tolerance.
- **General theorems are checked on examples.** Gauss’s, Ampère’s and Faraday’s laws, uniqueness, Earnshaw’s theorem and Poynting’s theorem are checked on the course’s examples, not proved.
- **21 list items are checked by classification:**
  - the order of the spectrum (6 items);
  - the names of Maxwell’s equations (4);
  - five of the six Poynting-direction items (the resistor is computed);
  - uniqueness and Earnshaw’s theorem in the Laplace pick;
  - two physical statements about the capacitor gap;
  - that flux is a scalar;
  - the toroid formula, which comes from Ampère’s law itself rather than an independent integration.
- **The experiments use seeded randomness or fixed grids.** “Rebuilt in Python” means the same arithmetic gives the same numbers. The Monte Carlo flux would shift slightly with other seeds; the check only requires agreement with the exact flux within 3 standard errors.
