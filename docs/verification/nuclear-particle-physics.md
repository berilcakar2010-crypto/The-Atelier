# Nuclear & Particle Physics: verification report

Date: 2026-12-04. Scope: the 14 topics of the built-in Nuclear & Particle Physics course. That covers:
- the notes in `src/data/seed/notes/npA.ts` and `npB.ts`;
- the lab games in `src/bench/specs/np1.ts` and `np2.ts`;
- the three hands-on experiments in `src/practicals/experiments/np.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/nuclear_particle_physics_check.py` loads the course from the app itself (through `dump_np_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Sizes and Coulomb energies.** Radii are roots of the constant-density volume, integrated with `quad`. Coulomb energies, force ratios and closest approaches use SI constants rather than the note’s 1.440 MeV fm.
- **Shells.** Oscillator capacities are counted by enumerating the quanta (n_x, n_y, n_z) with spin, and level capacities by enumerating m_j. Ground-state spins come from filling the standard level sequence nucleon by nucleon, and the magic numbers 2 to 126 are recovered from the same sequence.
- **Decay.** The decay law is integrated as an ODE (`solve_ivp`), ages and the 1 % time are its roots, and the mean lifetime is the mean of the decay-time density.
- **Sharing energy.** Alpha, recoil and neutron energies solve momentum balance numerically.
- **Thresholds and collisions.** Thresholds are roots of the invariant mass of explicit four-vectors. That gives 1.533 MeV for ¹⁴N(α,p)¹⁷O relativistically, against the note’s non-relativistic 1.53. Fixed-target and collider energies are invariant masses too.
- **Tracks.** Track momenta come from the SI Lorentz force, p = qBρ.
- **Quarks.** Charges, baryon numbers and strangeness are summed as exact fractions over the quarks. The decuplet is counted by enumerating multisets. The 8 gluons are the rank of the traceless Hermitian 3 × 3 matrices.
- **Couplings and lifetimes.** The running coupling integrates the one-loop renormalisation-group ODE. The muon lifetime integrates the electron energy spectrum of muon decay with `quad`.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **41 prose statements.** Among them:
  - uranium 3.9 times wider than helium, 0.138 nucleons per fm³, gold’s 7 fm radius, μ_B/μ_N ≈ 1836 and the factor 2.15;
  - 7.07 MeV per nucleon for ⁴He, each term of the mass formula for iron and its 0.4 % agreement;
  - oscillator closures up to 70 and the seven magic numbers;
  - τ = 1.443 t½, 2.66 × 10²¹ radium atoms and λ = 1.373 × 10⁻¹¹ s⁻¹;
  - the 28 MeV uranium barrier and 72 keV recoil;
  - Q = −1.192 MeV, the coal comparison, the 3.54 MeV alpha, 3.24 fm contact and about 10³⁸ pp chains per second in the Sun;
  - the muon’s 659 m, the virtual Z’s 7.2 × 10⁻²⁷ s and 1.24 × 10³⁶;
  - 76.96 MeV, the 148 MeV decuplet spacing and −0.685 against −2/3;
  - R = 2/3 without colour, 4/3 added by charm and 5 above top;
  - Γ_μ ≈ 3.01 × 10⁻¹⁹ GeV, e ≈ 0.30 and cos²θ_W = 0.777.
- **Lab-game list items.** 65 list checks, including a check that each of the 6 matching rounds has distinct answers. 15 items are checked by classification (see section 3); the rest are decided by computation:
  - neutron numbers;
  - the B/A order from masses;
  - four shell-model spins from the level sequence;
  - the five decay-law values;
  - decay types from the changes in A and Z;
  - exothermic and endothermic reactions from masses;
  - Coulomb barriers at contact;
  - centre-of-mass energies;
  - seven processes tested against charge, baryon and lepton numbers, strangeness and (for decays) energy;
  - hadron quark contents from charge, baryon number and strangeness;
  - the R order;
  - sin²θ_W and the neutrino count.
- **Every lab-game slider.** For each of the 14 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Decay chain.**
    - The seeded daughter counts are reproduced exactly at all four half-life ratios.
    - The Bateman prediction is rebuilt by integrating the two coupled rate equations, and its maximum is found numerically.
    - Each simulated count at t_max is within 3 binomial errors (|z| ≤ 1.66). The peak time lies within 0.15 h of t_max and moves later as the daughter lives longer.
  - **Alpha tunnelling.**
    - The app’s Simpson Gamow factor matches `quad` to 10⁻⁶ and the closed form matches `quad` to 10⁻⁹.
    - The half-lives are rebuilt to 10⁻⁵ decades.
    - log t½ is linear in Z/√Q with R² = 0.99998 (Geiger–Nuttall).
    - The ²³⁸U estimate is 10^9.67 years, against the measured 4.47 × 10⁹ years (10^9.65).
  - **Track momentum.**
    - The seeded circle fits are reproduced to 10⁻⁹ with NumPy least squares.
    - Each measured spread agrees with linear error propagation through the same fit within 3 sampling errors (|z| ≤ 2.07).
    - The spread grows with p. The Gluckstern formula overestimates it at low momentum (ratio 0.86 at 0.5 GeV/c), because it assumes a nearly straight track; the experiment says so.

Result: **264 of 264 checks agree** (70 numeric answers, 41 prose statements, 42 slider checks, 65 list checks and 46 experiment checks).

### Corrected while writing
- **Three numbers in a draft note.** These were fixed before the checker first ran:
  - The mass-formula breakdown for iron had the wrong surface and Coulomb terms; it is now 884.8 − 267.9 − 121.3 − 6.6 + 1.6.
  - The uranium barrier was given as 30 MeV; it is now 28 MeV.
  - A neutron star was given as 12 km across; that is its radius, so it is now about 24 km across.
- **A lab-game explanation that was too short.** The test suite requires explanations longer than 10 characters, so “N = A − Z.” was expanded.
- **An experiment explanation made more precise.** The track experiment’s comparison step now says why the Gluckstern formula overestimates the spread for slow tracks, after the checker’s error propagation showed the cause.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/npRefs.ts`.

- **OpenStax, *University Physics Volume 3*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax). The LibreTexts footer says “CC BY 4.0”; openstax.org states CC BY-NC-SA 4.0 for the book. The course only cites and links it. Sections are numbered as on LibreTexts, one above openstax.org.
  - Chapter 10 “Nuclear Physics”: 10.2 Properties of Nuclei; 10.3 Nuclear Binding Energy; 10.4 Radioactive Decay; 10.5 Nuclear Reactions; 10.6 Fission; 10.7 Nuclear Fusion. (10.8, on medical applications, is outside the course.)
  - Chapter 11 “Particle Physics and Cosmology”: 11.2 Introduction to Particle Physics; 11.3 Particle Conservation Laws; 11.4 Quarks; 11.5 Particle Accelerators and Detectors; 11.6 The Standard Model.
- **Niels Walet, *Nuclear and Particle Physics*,** University of Manchester, LibreTexts edition (“CC BY-NC-SA 2.0”), https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet).
  - Chapters: 1 A History of Particle Physics; 4 Nuclear Models; 6 The Four Fundamental Forces; 7 Symmetries and Particle Physics; 8 Symmetries of the theory of strong interactions; 9 Relativistic Kinematics.
  - Chapter 3 “Nuclear Masses”, by section: 3.4 Nuclear mass formula; 3.5 Stability of Nuclei.

| Unit | Sources |
|---|---|
| 1 Nuclear structure | OpenStax 10.2, 10.3; Walet 3.4, 3.5 and ch. 4 |
| 2 Radioactive decay | OpenStax 10.4; Walet 3.5 |
| 3 Fission and fusion | OpenStax 10.5 to 10.7 |
| 4 Particles and interactions | OpenStax 11.2, 11.5, 11.6; Walet ch. 1, 6, 9 |
| 5 Symmetries and conservation laws | OpenStax 11.3, 11.4; Walet ch. 7, 8 |
| 6 The Standard Model | OpenStax 11.4, 11.6; Walet ch. 6, 8 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No section was read in full. Walet’s sections were listed only for chapter 3, so other chapters are cited as whole chapters. Four topics have no title that names them, and cite the nearest with a note saying so:
  - the shell model (1.3);
  - Feynman diagrams (4.2);
  - colour and QCD (6.1);
  - electroweak theory (6.2).
- **Quoted physical data are not recomputed.** These are taken as given:
  - atomic masses of ¹H, n, ²H, ³H, ³He, ⁴He, ⁶Li, ¹⁴C, ¹⁴N, ¹⁷O, ⁵⁶Fe, ²²²Rn, ²²⁶Ra, ²³⁴Th, ²³⁵U and ²³⁸U, and u = 931.494 MeV;
  - particle masses (e, μ, τ, π±, π⁰, K⁰, p, n, Λ, Σ⁰, the decuplet, W, Z and Higgs);
  - lifetimes and half-lives (¹⁴C, ²²⁶Ra, π±, μ, Λ, the free neutron, ²³⁸U), the tau branching ratio 0.1782 and the Z widths 499.0 and 167.2 MeV;
  - G_F, α_s(M_Z) = 0.118, the string tension 0.9 GeV/fm, the mass-formula coefficients, R₀ = 1.2 fm and the shell spacing 41A^(−1/3) MeV;
  - μ_p = 2.793 μ_N and μ_n/μ_p = −0.685;
  - the 200 MeV per fission, 0.8 MeV per nucleon gain and the solar luminosity.
- **Models stated in the notes.** The Gamow peak uses E_G = 1182.4 keV for D–T, the threshold slider uses the non-relativistic formula, and the alpha recoil uses mass numbers. All three agree with exact treatments to the stated digits.
- **Checked by classification, 15 list items:**
  - the six lepton and hadron items (4.1);
  - the five force carriers (4.2);
  - the three quoted electroweak masses (6.2);
  - the ²⁰⁹Bi spin, because the standard level sequence used for light nuclei puts 2f₇/₂ before 1h₉/₂, while heavy nuclei reverse them.
- **The experiments use idealised models.**
  - The decay chain has one seeded run per half-life ratio. Its peak time is read on a 0.02 h grid, so it scatters by a few grid steps around t_max.
  - The alpha model assumes a preformed alpha hitting a sharp surface, with no centrifugal barrier or deformation. Its match to uranium-238 within 0.02 decades is partly luck.
  - The tracks start at a known point and direction, with no multiple scattering or energy loss, and the algebraic circle fit is slightly biased for short arcs (−0.44 % at 5 GeV/c).
