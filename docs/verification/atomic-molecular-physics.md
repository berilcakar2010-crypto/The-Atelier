# Atomic & Molecular Physics: verification report

Date: 2026-12-04. Scope: the 13 topics of the built-in Atomic & Molecular Physics course. That covers:
- the notes in `src/data/seed/notes/ampA.ts` and `ampB.ts`;
- the lab games in `src/bench/specs/amp1.ts` and `amp2.ts`;
- the three hands-on experiments in `src/practicals/experiments/amp.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/atomic_molecular_physics_check.py` loads the course from the app itself (through `dump_amp_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Hydrogen levels** are eigenvalues of the radial Schrödinger equation on a grid (three-point differences on two grids, Richardson-extrapolated), never 13.606/n². Line wavelengths, ionisation energies and the Moseley prefactor come from these levels. Orbit sizes are read from where the grid eigenvector of the l = n − 1 state peaks.
- **Fine structure** comes from the exact Dirac energy formula, not the α² expansion the note uses.
- **Shells, subshells, microstates and terms** are counted by enumerating quantum numbers. Ground terms are found by peeling terms off the (M_L, M_S) microstate table and then applying Hund’s rules.
- **Landé g-factors and the interval rule** come from explicit angular momentum matrices: the coupled basis is found by diagonalising J², and g is ⟨L_z + 2S_z⟩/M_J.
- **The Stark effect.** ⟨2s|z|2p₀⟩ = −3a₀ is integrated with `quad` from the hydrogen wavefunctions, and the n = 2 shift is an eigenvalue of the resulting matrix. The polarisability 4.5 a₀³ is integrated with `quad` from the Dalgarno–Lewis function.
- **Morse levels.** D₀, the 17 bound levels of H₂ and the HCl term values (fundamental, overtone, zero-point energy) are eigenvalues of the Morse Schrödinger equation on a grid. ħω and force constants come from numerical second derivatives of the potential. The Birge–Sponer estimate is a discrete sum of the vibrational gaps plus the grid G(0).
- **Rotational spectra.** B̃ is computed from the moment of inertia in SI units; the most populated level is an argmax over J; the HCl bond length is a root of B̃(r).
- **Light and matter.** Stimulated over spontaneous emission is the mean of the geometric (Bose–Einstein) photon-number distribution, summed term by term, and 69.2 μm is a root of n̄ = 1. Doppler widths are the half-maximum points of the Maxwell velocity distribution, found by root search. The 9 allowed d → p components are enumerated.
- **Bonds.** Coulomb energies use SI constants rather than the note’s 1.440 eV nm.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **42 prose statements.** Among them:
  - −54.4 eV for He⁺, a₀ = 0.0529 nm, 13.6 eV and the 1.890 eV H-α example;
  - 10.9 GHz for the n = 2 fine-structure splitting, α² = 5.325 × 10⁻⁵ and 5.87 μeV for the 21 cm line;
  - the 54.7° spin angle, 32 electrons for n = 4, and ³P + ¹D + ¹S = 15 states for p²;
  - 10.20 eV, 17.2 keV and (Z − 1)² ≈ 627 for Moseley’s law;
  - 57.9 μeV, 14.0 GHz and 20.1 pm per tesla; 4.5 a₀³, 3a₀, 2.3 μeV, 1.59 meV and 6.3 MV/m for the Stark effect;
  - 1.440 eV nm, 3.78 × 10⁻²⁹ C m and 96.485 kJ/mol per eV;
  - ħω ≈ 0.545 eV, E₀ ≈ 0.2684 eV, 35.8 eV/Å², 432 kJ/mol and v_max = 16 for H₂;
  - I(CO) = 1.449 × 10⁻⁴⁶ kg m², kT/hc = 208.5 cm⁻¹, the HCl fundamental and overtone, 42 360 cm⁻¹ and the grid G(0);
  - hν/kT ≈ 9.59, τ(2p) ≈ 1.59 ns, 2.9 × 10⁻⁵, 7.13 × 10⁻⁵ and the factor of about 300 between Doppler and natural widths for Lyman-α.
- **Lab-game list items.** 59 list checks, including a check that each of the 3 matching rounds has distinct answers. 28 items are checked by classification (see section 3); the rest are decided by computation:
  - the wavelength order of six hydrogen lines, from grid levels;
  - the Madelung filling order;
  - the ground terms of boron to fluorine, from microstates and Hund’s rules;
  - the Kα order of five elements, from Moseley’s law with grid levels;
  - five g-factors, from angular momentum matrices;
  - that hydrogen n = 2 shifts linearly with the field;
  - the six Morse statements, from grid levels;
  - the rotational-constant order of H₂, HCl, CO and I₂;
  - A₂₁/B₂₁ = 8πhν³/c³, by checking detailed balance with Planck’s law;
  - which hydrogen transitions obey Δl = ±1.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not. The Stern–Gerlach slider is solved by integrating the atom’s motion through the magnet with `solve_ivp`.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Morse levels.**
    - The app’s two lowest eigenvalues (Sturm-sequence bisection) match `eigh_tridiagonal` on the same grid to 10⁻⁹ eV at all four grid sizes.
    - The exact Morse E₀ agrees with a fine Richardson-extrapolated grid to 10⁻⁶ eV.
    - The ground-state error falls by a factor between 3.5 and 4.5 each time N doubles (measured 3.96, 3.97 and 3.98).
  - **Rotational thermometry.**
    - The seeded line counts are reproduced exactly at all four temperatures, and so is the weighted fit.
    - Each fitted temperature is within 3 standard errors of the truth (|z| ≤ 1.21), and the brightest line moves from J = 1 to J = 12 as T rises.
  - **Einstein rates.**
    - The seeded simulation is reproduced exactly at all four temperatures.
    - The step probabilities have exactly the Boltzmann ratio as their stationary state.
    - Each simulated N₂/N₁ is within 3 batch-mean standard errors of e^(−hν/kT), and none is inverted.

Result: **251 of 251 checks agree** (65 numeric answers, 42 prose statements, 39 slider checks, 59 list checks and 46 experiment checks).

### Corrected while writing
- **A lab-game explanation that was too short.** The test suite requires explanations longer than 10 characters, so “λ = c/f.” was expanded.
- **Checker bugs fixed during its first run.** The app’s numbers were not changed for either.
  - The Birge–Sponer check first summed only the vibrational gaps, which gives D₀ (5.07 eV), not D_e. It now adds the grid G(0), giving 5.25 eV as the note says.
  - The 21 cm slider was first solved with the exact speed of light, which put the solving position 0.0005 cm from the game’s. The game uses c = 2.998 × 10¹⁰ cm/s, so the checker now does too.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/ampRefs.ts`.

- **OpenStax, *University Physics Volume 3*,** LibreTexts edition (CC BY 4.0 on LibreTexts), https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax).
  - Chapter 8 “Atomic Structure”: 8.2 The Hydrogen Atom; 8.3 Orbital Magnetic Dipole Moment of the Electron; 8.4 Electron Spin; 8.5 The Exclusion Principle and the Periodic Table; 8.6 Atomic Spectra and X-rays; 8.7 Lasers.
  - Chapter 9 “Condensed Matter Physics”: 9.2 Types of Molecular Bonds; 9.3 Molecular Spectra.
- **Richard Fitzpatrick, *Introductory Quantum Mechanics*,** University of Texas at Austin, LibreTexts edition (CC BY-NC-SA 4.0), https://phys.libretexts.org/Bookshelves/Quantum_Mechanics/Introductory_Quantum_Mechanics_(Fitzpatrick). Chapter 11 “Time-Independent Perturbation Theory”: 11.4 Quadratic Stark Effect; 11.6 Linear Stark Effect; 11.7 Fine Structure of Hydrogen; 11.8 Zeeman Effect; 11.9 Hyperfine Structure.
- ***Physical Chemistry*,** LibreTexts (CC BY-NC-SA 4.0; no individual author named), https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts). Chapter 13 “Molecular Spectroscopy”: 13.2 Rotations Accompany Vibrational Transitions; 13.3 Unequal Spacings in Vibration-Rotation Spectra; 13.4 Unequal Spacings in Pure Rotational Spectra; 13.5 Vibrational Overtones; 13.7 The Franck-Condon Principle; 13.11 Time-Dependent Perturbation Theory; 13.12 The Selection Rule for the Rigid Rotor; 13.13 The Harmonic Oscillator Selection Rule.

| Unit | Sources |
|---|---|
| 1 Hydrogen atom and fine structure | OpenStax 8.2, 8.4; Fitzpatrick 11.7, 11.9 |
| 2 Multi-electron atoms | OpenStax 8.4 to 8.6 |
| 3 Atoms in fields | OpenStax 8.3; Fitzpatrick 11.4, 11.6, 11.8 |
| 4 Molecular bonding | OpenStax 9.2, 9.3; Physical Chemistry 13.5 |
| 5 Rotational and vibrational spectra | OpenStax 9.3; Physical Chemistry 13.2 to 13.5, 13.12, 13.13 |
| 6 Light–matter interaction | OpenStax 8.6, 8.7; Physical Chemistry 13.7, 13.11 to 13.13 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No section was read in full. Four topics have no section title that names them, and cite the nearest with a note saying so:
  - term symbols and Hund’s rules (2.2);
  - the Morse potential (4.2);
  - Einstein coefficients (6.1);
  - line shapes and broadening (6.2).
- **Quoted physical data are not recomputed.** These are taken as given:
  - ionisation energies (Na 5.14, K 4.34 eV) and the Cl electron affinity (3.61 eV);
  - bond lengths (NaCl 0.236, H₂ 0.0741, HCl 0.1275, CO 0.1128, I₂ 0.2666 nm) and reduced masses;
  - the H₂ Morse parameters (D_e = 4.75 eV, a = 1.94 Å⁻¹, r_e = 0.741 Å);
  - the HCl constants ω̃_e = 2990.9 and ω̃_ex_e = 52.8 cm⁻¹, and B̃ = 10.59 cm⁻¹;
  - the measured CO line at 115.271 GHz and Cu Kα at 8.05 keV;
  - the 21 cm frequency 1420.406 MHz;
  - the hydrogen 2p decay rate 6.27 × 10⁸ s⁻¹ and the 2s lifetime of about 0.12 s;
  - the Madelung constant 1.748 and the bond-energy ranges for hydrogen and van der Waals bonds.
- **Rounded constants.** The course uses 13.606 eV, hc = 1239.84 eV nm, α = 1/137.036, μ_B = 5.788 × 10⁻⁵ eV/T and k_B = 8.617 × 10⁻⁵ eV/K. The checker uses CODATA values elsewhere; answers agree to the stated digits.
- **Checked by classification, 28 list items:**
  - the six fine and hyperfine items (1.2);
  - the six linear and quadratic Stark items (3.2); for hydrogen n = 2 the linear shift is also checked by computation;
  - the six bond types (4.1);
  - the six infrared-activity items (5.2);
  - four Einstein-coefficient matches (6.1).
- **The experiments use idealised models.**
  - The Morse experiment ignores rotation and puts hard walls at 0.2 and 3.0 Å, which are far outside the turning points of the two levels it reports.
  - The rotational counts are Boltzmann populations with Gaussian √n noise. CO is treated as a rigid rotor, and line strengths and centrifugal distortion are ignored.
  - The two-level atoms have equal statistical weights and see a Planck photon number at one frequency. Each condition is one seeded run.
