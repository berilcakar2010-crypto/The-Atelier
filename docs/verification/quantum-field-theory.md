# Quantum Field Theory: verification report

Date: 2026-12-04. Scope: the 13 topics of the built-in Quantum Field Theory course. That covers:
- the notes in `src/data/seed/notes/qftA.ts` and `qftB.ts`;
- the lab games in `src/bench/specs/qft1.ts` and `qft2.ts`;
- the three hands-on experiments in `src/practicals/experiments/qft.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/quantum_field_theory_check.py` loads the course from the app itself (through `dump_qft_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Units and classical fields.**
  - ħc is built from the SI constants, and Compton wavelengths come from it.
  - Wave energy and momentum densities integrate T⁰⁰ and T⁰¹ over a period.
  - Group velocities differentiate ω(k) numerically.
- **Canonical quantisation.**
  - Mode counts integrate the density of states.
  - The Casimir pressure differentiates the energy per area.
  - Fock-space norms use explicit truncated ladder matrices.
  - Boson and fermion state counts enumerate every occupation.
  - Thermal occupations sum the Boltzmann series term by term.
- **Interactions.**
  - Wick pairings and the symmetry factors 8 and 2 are enumerated pairing by pairing.
  - Mandelstam variables come from explicit four-vectors.
  - The π → μν momentum is a root of energy conservation.
  - Cross-sections integrate dσ/dΩ over the sphere.
- **Dirac fields and QED.**
  - Gamma-matrix traces, the count of σ^μν and the span of the 16 Clifford matrices use explicit Dirac matrices.
  - R = 11/3 is summed in exact fractions.
- **Renormalisation.**
  - Superficial degrees count loops and propagators.
  - Couplings’ mass dimensions count field dimensions.
  - α_s and 1/α are run by integrating the one-loop RG equation (`solve_ivp`). For QED, each lepton switches on at its mass.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **38 prose statements.** Among them:
  - ħc = 197.327 MeV fm and the electron’s 386 fm;
  - 16.9 modes, the 1.30 mPa Casimir pressure, the 0.433 nJ/m² energy, and that the regulated mode sum approaches −π/24a;
  - the CMB’s 0.064 photons per mode at 160 GHz, 0.050 at r = 3/m, the W’s 2.46 × 10⁻³ fm, and 1 % at 6.51 fm;
  - 8317 GeV² near the Z mass, the Z and ρ lifetimes, 3.87 μb, and a 50 pb process once a second at 2 × 10³⁴ cm⁻² s⁻¹;
  - Γ(Z → νν̄) ≈ 0.17 GeV per neutrino species, from G_F M_Z³/(12√2π);
  - μ_B, the Zitterbewegung frequency, 86.9 nb/(s/GeV²), σ_T = 0.665 b and r_e = 2.82 fm;
  - 1/√G_F ≈ 300 GeV, 1/α = 132.2 with leptons only, and α_s = 0.100, 0.088 and 0.26 at 318 GeV, 1 TeV and 2 GeV.
- **Lab-game list items.** 55 list checks, including a check that each of the 3 matching rounds has distinct answers. 10 items are checked by classification (see section 3); the rest are decided by computation:
  - Compton wavelengths, Casimir pressures and force ranges;
  - Fock states allowed for fermions;
  - Wick pairings by enumeration;
  - lifetimes from widths;
  - gamma-matrix traces with explicit matrices;
  - boson or fermion from the stated spin;
  - integrated cross-sections;
  - renormalisability from the coupling’s mass dimension;
  - α_s by integrating the RG equation.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Klein–Gordon packet.**
    - The leapfrog lattice runs are reproduced to 10⁻⁹.
    - The lattice group velocity, from differentiating cos(ω dt) = 1 − (dt²/2)(m² + 4 sin²(k/2)), matches the app’s.
    - The energy centroid moves within 0.25 % of it at every mass (ratios 0.9979, 0.9991, 0.9998 and 0.9993).
    - The lattice is 2 to 3 % slower than the continuum k/√(k² + m²), which the experiment says.
  - **Casimir modes.**
    - The regulated sums are reproduced and match the geometric-series closed form.
    - The gap to −π/24 is the O(Λ⁻²) term π²/20Λ² within 5 %, and shrinks as Λ grows.
  - **Zero-dimensional φ⁴.**
    - All 17 series coefficients match exact fractions (1, −1/2, 2/3, −11/8, 34/9, …) to 10⁻¹².
    - The Simpson integrals match adaptive quadrature on the whole line to 10⁻¹⁰.
    - The best truncation orders 14, 6, 4 and 2 are reproduced; they fall as λ grows, and the coefficients grow factorially.

Result: **247 of 247 checks agree** (65 numeric answers, 38 prose statements, 39 slider checks, 55 list checks and 50 experiment checks).

### Corrected while writing
- **Muon-pair cross-section.** The note and the lab game said σ ≈ 86.8 nb/(s/GeV²). Integrating dσ/dΩ gives 86.85, so they now say 86.9.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/qftRefs.ts`.

- **David Tong, *Quantum Field Theory*,** Cambridge lecture notes, https://davidtong.org/teaching/quantum-field-theory/. No licence is stated, so the course only links to it. Chapters: 1 Classical Field Theory; 2 Canonical Quantization; 3 Interacting Fields; 4 The Dirac Equation; 5 Quantizing the Dirac Field; 6 Quantum Electrodynamics.
- **John C. Collins, *Renormalization*,** Cambridge University Press, open access (CC BY-NC-ND 4.0). Chapters: 2 Quantum field theory; 4 Dimensional regularization; 5 Renormalization; 7 Renormalization group.
- **Daniel Arovas, *Thermodynamics and Statistical Mechanics*,** LibreTexts edition: chapter 9 “Renormalization”, section 9.1 “The Program of Renormalization”. Its licence is tagged CC BY-NC-SA on LibreTexts; the page footer was not checked.

| Unit | Sources |
|---|---|
| 1 Classical Field Theory | Tong ch. 1 |
| 2 Canonical Quantisation | Tong ch. 2, 3 |
| 3 Interactions and Feynman Diagrams | Tong ch. 3; Collins ch. 2 |
| 4 Quantum Electrodynamics | Tong ch. 4, 5, 6 |
| 5 Renormalisation | Collins ch. 4, 5, 7; Arovas 9.1 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter was read in full. Three topics have no title that names them, and cite the nearest with a note saying so:
  - Noether’s theorem (1.2);
  - propagators (2.3);
  - cross-sections and decay rates (3.3).
- **Quoted data are not recomputed.** These are taken as given:
  - particle masses and widths (PDG values), α_s(M_Z) = 0.118, G_F and the measured 1/α(M_Z) = 128.9;
  - the LHC luminosity, Lamoreaux’s 1997 measurement, the part-per-billion agreement of a_e, and the dates of Yukawa’s prediction, Anderson’s positron and the 2004 Nobel prize;
  - grand unification near 10¹⁵–10¹⁶ GeV;
  - the spins in the boson-or-fermion round.
- **Models stated in the notes.**
  - Running couplings are one-loop, with sharp thresholds for QED; the note says one loop fails below about 1 GeV for α_s.
  - The e⁺e⁻ → μ⁺μ⁻ formula neglects the muon mass and the Z.
  - The Casimir formulas assume perfect conductors at zero temperature.
- **Checked by classification, 10 list items:**
  - the five symmetries and their conserved quantities (1.2);
  - the five QED processes and their channels (3.2).
- **The experiments use idealised models.**
  - The Klein–Gordon field is classical, on a one-dimensional lattice; its quantum particles are not simulated.
  - The Casimir sum is a massless scalar in one dimension with an exponential cutoff, not the electromagnetic field between plates.
  - The zero-dimensional “path integral” is an ordinary integral; it shows the asymptotic series but not loops in spacetime.
