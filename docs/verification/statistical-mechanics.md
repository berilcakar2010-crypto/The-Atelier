# Statistical Mechanics: verification report

Date: 2026-12-04. Scope: the 15 topics of the built-in Statistical Mechanics course. That covers:
- the notes in `src/data/seed/notes/smA.ts` and `smB.ts`;
- the lab games in `src/bench/specs/sm1.ts` and `sm2.ts`;
- the three hands-on experiments in `src/practicals/experiments/sm.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/statistical_mechanics_check.py` loads the course from the app itself (through `dump_sm_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Microstates** are counted by brute-force enumeration (`itertools`), not from binomial coefficients.
- **Canonical averages** (populations, ⟨E⟩, S, F, C) are explicit Boltzmann-weighted sums over the levels. ⟨E⟩ and C are also found as finite differences of ln Z.
- **The barometric scale height** comes from integrating dP/dz = −mgP/kT with `solve_ivp`.
- **Speeds and the thermal wavelength** come from quadrature over the Maxwell–Boltzmann distribution, not from √(3kT/m) or h/√(2πmkT).
- **Fluctuations** come from the gamma distribution of a classical gas’s energy and the Poisson distribution of particle number (SciPy), not from 1/√N.
- **Blackbody results** come from Planck’s law: Wien’s peak by maximising it, σT⁴ by integrating it.
- **Degenerate gases:** the Fermi energy and mean energy come from integrating the density of states. The Bose condensation temperature comes from the Bose integral g₃/₂(1), itself integrated.
- **Ising and mean field:**
  - 1D correlations come from the eigenvalues of the transfer matrix;
  - Onsager’s T_c is the root of sinh(2J/kT) = 1;
  - mean-field magnetisations are roots of m = tanh(m/t), and the susceptibility is a numerical derivative of m(h);
  - mean-field exponents come from log–log fits.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **47 statements in prose.** Among them:
  - Stirling’s 360.5 against ln 100! ≈ 363.7, and 0.080 for 50 heads of 100;
  - 79 % of electron moments aligned at 1 T and 1 K, x ≈ 0.0022 at 300 K, and the Schottky peak at x ≈ 2.40 (kT ≈ 0.417Δ);
  - about 3 × 10⁻⁵ of hydrogen in n = 2 at 10 000 K, and nλ³ ≈ 3 × 10⁻⁶ for helium at room conditions;
  - Fermi–Dirac 0.119, Maxwell–Boltzmann 0.135 and Bose–Einstein 0.157 at ε − μ = 2kT;
  - the Sun’s 502 nm peak, Earth’s 10.1 μm, 63 MW/m², the factor 16, and about 10 000 K for a 290 nm peak;
  - copper’s T_F ≈ 81 600 K, mean energy 4.22 eV and Fermi speed 1.57 × 10⁶ m/s;
  - about 400 nK for rubidium-87 and about 3.1 K for an ideal Bose gas at liquid helium’s density;
  - m ≈ 0.958 and 0.525 at t = 0.5 and 0.9, m ≈ √(3(1 − t)) near T_c, and the factor 0.75 for β = 1/8;
  - the answers revealed by 15 lab games.
- **Lab-game list items.** 79 list checks, including a check that each of the 5 matching rounds has distinct answers. Items decided by computation:
  - microstate counts, by enumeration;
  - entropy statements, checked on enumerated examples;
  - aligned or random spins, from Boltzmann weights;
  - level populations at 300 K;
  - partition-function formulas, evaluated against direct sums on a three-level system;
  - Einstein-solid divisions, by enumeration;
  - filled or empty sites, from Fermi–Dirac occupancies;
  - fermions and bosons, from the parity of the number of quark and lepton constituents;
  - blackbody temperatures;
  - quantum or classical gases, from nλ³;
  - Ising critical temperatures (the 1D chain from its finite correlation length);
  - mean-field order;
  - critical exponents (mean field by fits, 2D β from Yang’s formula).

  The 13 items listed in section 3 are checked against a classification written out in the script.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers:
  - **Einstein solids sharing energy.** The mean, spread and peak are rebuilt exactly with `math.comb` and fractions for N = 10, 30, 100 and 300. The mean is exactly N, the relative spread falls with N, and √N times the relative spread is within 3 % of 1.
  - **Ising Metropolis.** The same seeded Park–Miller generator and sweep order give the same |m| to 10⁻¹² at T = 1.5, 2.0, 2.5 and 3.5. The Onsager–Yang values match. Below T_c the simulation is within 0.01 of the exact value. Above T_c the 16 × 16 lattice keeps a finite-size |m| below 0.45.
  - **Maxwell speeds.** The seeded samples, means, rms speeds and histograms are reproduced. The theoretical mean speed matches ⟨v⟩ by quadrature, and the sample mean and rms are within 1 % of theory.

Result: **290 of 290 checks agree** (75 numeric answers, 47 prose statements, 45 slider checks, 79 list checks and 44 experiment checks).

### Corrected while writing
- A Curie–Weiss question first had an awkward answer (2.18). It was rewritten as m = h/(k(T − T_c)), which gives a ratio of 2.
- The checker’s first runs failed twice, both times in the checker itself:
  - its root finder used an absolute tolerance far larger than energies in joules, so the Fermi energy and Bose temperature are now solved in eV and nK;
  - it inverted the critical-isotherm slope, giving 1/3 instead of δ = 3.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/smRefs.ts`.

- **Daniel Arovas, *Thermodynamics and Statistical Mechanics*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Thermodynamics_and_Statistical_Mechanics_(Arovas). The page’s licence tag reads CC BY-NC-SA; the footer sentence was not read. Cited by chapter: 1 Fundamentals of Probability, 4 Statistical Ensembles, 5 Noninteracting Quantum Systems, 6 Classical Interacting Systems, 7 Mean Field Theory of Phase Transitions.
- **David Tong, *Lectures on Statistical Physics*,** University of Cambridge, https://davidtong.org/teaching/statistical-physics/. No licence is stated. Cited by chapter: 1 Fundamentals of Statistical Mechanics, 2 Classical Gases, 3 Quantum Gases, 5 Phase Transitions.

Neither licence restricts the course. The course only cites the sources and links to them. No text from either is copied.

| Unit | Sources |
|---|---|
| 1 Microstates and macrostates | Arovas 1, 4; Tong 1 |
| 2 Boltzmann statistics | Arovas 4; Tong 1, 2 |
| 3 Ensembles | Arovas 4; Tong 1 |
| 4 Quantum statistics | Arovas 5; Tong 3 |
| 5 Phase transitions | Arovas 6, 7; Tong 5 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by chapter only.** No chapter was read in full. Three topics have no chapter or topic named after them, and cite the nearest with a note saying so:
  - counting states (1.1);
  - the Boltzmann factor (2.1);
  - degenerate gases (4.3).
- **Quoted physical data are not recomputed.** The course quotes some measured or tabulated values, and these are taken as given:
  - N₂’s vibrational quantum (ħω ≈ 0.29 eV);
  - copper’s electron density (8.47 × 10²⁸ m⁻³);
  - liquid helium’s density and its 2.17 K superfluid transition;
  - the simple-cubic Ising value kT_c/J ≈ 4.51, which comes from simulations;
  - the 3D Ising exponents in topic 5.3;
  - the temperatures in the blackbody ordering game.
- **Rounded constants.** The course uses rounded constants (for example k = 1.381 × 10⁻²³ J/K and R = 8.314 J/(mol K)). Planck’s law is integrated with CODATA values, which agree with the course’s σ = 5.67 × 10⁻⁸ and b = 2.898 mm K to their stated digits.
- **General results are checked on examples.** The equal a priori probability postulate, equipartition, the equivalence of ensembles, Onsager’s solution and the scaling relations are checked on the course’s examples, not proved.
- **13 list items are checked by classification:**
  - which C_V/R each substance has at room temperature (6 items);
  - which variables each ensemble fixes (4);
  - that an isolated system settles in its macrostate of largest Ω (1);
  - the simple-cubic simulation value 4.51 (1);
  - the 2D Ising γ = 7/4 (1).
- **The experiments use seeded randomness or exact sums.** “Rebuilt in Python” means the same arithmetic gives the same numbers. The Ising run is one seeded 16 × 16 simulation, so its |m| above T_c reflects the lattice’s finite size, not the infinite-lattice zero, and the experiment says so.
