# Condensed Matter Physics: verification report

Date: 2026-12-04. Scope: the 14 topics of the built-in Condensed Matter Physics course. That covers:
- the notes in `src/data/seed/notes/cmpA.ts` and `cmpB.ts`;
- the lab games in `src/bench/specs/cmp1.ts` and `cmp2.ts`;
- the three hands-on experiments in `src/practicals/experiments/cmp.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/condensed_matter_physics_check.py` loads the course from the app itself (through `dump_cmp_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Crystals.** Atoms per cell, nearest-neighbour distances, coordination numbers and packing fractions come from enumerating lattice points. Plane spacings come from reciprocal vectors (a matrix inverse), and allowed reflections from structure factors summed over the basis. Lattice constants are roots.
- **Phonons.** Frequencies are eigenvalues of the dynamical matrices of rings of atoms. The speed of sound is the slope of the lowest ring mode.
- **Heat capacity.** The Einstein heat capacity differentiates the mean oscillator energy numerically. The Debye heat capacity integrates the full Debye function with `quad`, not the T³ law.
- **Free electrons.**
  - The Hall coefficient solves the Drude force balance in crossed fields.
  - The Lorenz number and the electronic heat capacity integrate Fermi–Dirac derivatives.
  - Fermi energies are roots of the integrated density of states.
- **Bands.** Zone-edge energies and gaps are eigenvalues of the two-wave central equation. Effective masses and bandwidths come from tight-binding ring Hamiltonians.
- **Semiconductors.** Carrier densities and built-in voltages come from charge neutrality solved for the chemical potential. The depletion width is the root of the potential drop across two charged slabs.
- **Magnetism.**
  - Moments and magnetisations are Boltzmann sums over m_J.
  - The mean-field magnetisation is a fixed-point iteration.
  - Onsager’s T_c is a root of sinh(2J/T) = 1.
- **Superconductivity.** The BCS ratio 1.764 is π e^(−γ) from the weak-coupling gap equation. The field inside a superconductor integrates dB/dx = −B/λ.

It covers:
- **All numeric answers.** That is 28 guided-step answers and 42 numeric questions, 70 in all. The script fails if any numeric answer is left uncovered.
- **69 prose statements.** Among them:
  - copper’s 8.93 g/cm³, the packing fractions 0.524, 0.680 and 0.340, coordination 6, 8 and 12, and the reflections of bcc, fcc and diamond;
  - the 13.2 meV phonon, 3R = 24.94 J/(mol K), 0.921 at T = Θ_E and the T³ law against the full Debye integral;
  - τ = 2.5 × 10⁻¹⁴ s, a quarter of a metre per hour, a mobility of 44 cm²/(V s), k_F, T_F, g(E_F) = 3N/2E_F, the 1.2 % electronic heat capacity and the 40 nm mean free path;
  - the 4.18 and 4.78 eV band edges, m* = 0.42 mₑ and the 14 ps Bloch period;
  - silicon’s 6.7 × 10⁹ cm⁻³, the 26 meV donor, 0.714 V, 0.43 μm and 59.5 mV per decade;
  - χ = 2.6 × 10⁻⁴, 93 % alignment, the 0.2 K dipole energy in iron, 0.958 and 0.525 in mean field, the exponent ½ near T_c and Onsager’s 2.269;
  - lead’s 52.9 mT and 2.6 kJ/m³, λ_L = 53 nm, Φ₀, niobium’s 1.41 meV gap, 483.6 MHz per μV and aluminium’s coherence length above 1 μm.
- **Lab-game list items.** 61 list checks, including a check that each of the 4 matching rounds has distinct answers. 11 items are checked by classification (see section 3); the rest are decided by computation:
  - packing fractions and fcc reflections;
  - diatomic modes from the 2 × 2 dynamical matrix;
  - Debye heat capacities at 100 K;
  - Fermi energies from the integrated density of states;
  - metals and insulators from electron counts;
  - tight-binding energies;
  - donors and acceptors from the group number;
  - LED wavelengths;
  - paramagnetic ions from Hund’s rule;
  - coordination numbers of five lattices by enumeration;
  - BCS gaps.
- **Every lab-game slider.** For each of the 14 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Drude drift.**
    - The seeded flights are reproduced exactly at all four mean free times.
    - Because every electron starts at rest, the expected ratio to eτE/m is 1 − 1/200 = 0.995 (the integral of 1 − e^(−t/τ) over 200 τ). Each run is within 3 statistical errors of it (|z| ≤ 1.15).
    - The drift grows with τ.
  - **Diatomic chain.**
    - All 48 squared frequencies match NumPy to a relative 10⁻¹².
    - The gap equals the zone-edge splitting of the 2 × 2 dynamical matrix and widens with M/m.
  - **Ising magnet.**
    - The seeded Metropolis runs are reproduced exactly.
    - Below T_c the magnetisation is within the larger of 3 block errors and 0.01 of Onsager’s value: 0.9868 against 0.9865 at T = 1.5, and 0.9153 against 0.9113 at T = 2.
    - Above T_c it falls to 0.227 at T = 2.5 and 0.117 at T = 3, against Onsager’s 0 for an infinite lattice.

Result: **297 of 297 checks agree** (70 numeric answers, 69 prose statements, 42 slider checks, 61 list checks and 55 experiment checks).

### Corrected while writing
- **A susceptibility off by ten.** The Curie susceptibility of 10²⁸ spins per m³ at 300 K was first written as 2.6 × 10⁻⁵. The checker’s Boltzmann sum gave 2.6 × 10⁻⁴, and the note and its question were corrected.
- **The dipole energy in iron.** The note first said the magnetic dipole energy between spins “corresponds to about 1 K”. For neighbouring iron moments it is 0.2 K, and the note now says so.
- **A lab-game explanation that was too short.** The test suite requires explanations longer than 10 characters, so “V = hf/2e.” was expanded.
- **A diatomic-chain explanation.** It first gave about 1.4 × 10¹³ rad/s for the acoustic mode at k = π/2a; the correct value is 1.18.
- **The Drude experiment.** It now states the 0.995 start-up value, which the checker derived.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/cmpRefs.ts`.

- **OpenStax, *University Physics Volume 3*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax). The LibreTexts footer says “CC BY 4.0”. Chapter 9 “Condensed Matter Physics”, numbered as on LibreTexts: 9.4 Bonding in Crystalline Solids; 9.5 Free Electron Model of Metals; 9.6 Band Theory of Solids; 9.7 Semiconductors and Doping; 9.8 Semiconductor Devices; 9.9 Superconductivity.
- **OpenStax, *University Physics Volume 2*,** LibreTexts edition (CC BY 4.0): chapter 12 “Sources of Magnetic Fields”, section 12.8 “Magnetism in Matter”.
- **David Tong, *Solid State Physics*,** Cambridge lecture notes, https://davidtong.org/teaching/solid-state-physics/. No licence is stated, so the course only links to it. Chapters: 1 Particles in Magnetic Fields; 2 Band Structure; 3 Electron Dynamics in Solids; 4 Phonons.

| Unit | Sources |
|---|---|
| 1 Crystal Structure | OpenStax UP3 9.4; Tong ch. 2 |
| 2 Lattice Vibrations and Phonons | Tong ch. 4 |
| 3 Free-Electron Model | OpenStax UP3 9.5; Tong ch. 3 |
| 4 Band Theory | OpenStax UP3 9.6; Tong ch. 2, 3 |
| 5 Semiconductors | OpenStax UP3 9.7, 9.8 |
| 6 Magnetism | OpenStax UP2 12.8; Tong ch. 1 |
| 7 Superconductivity | OpenStax UP3 9.9 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No section was read in full. Tong’s notes list chapters only, so they are cited as whole chapters. Four topics have no title that names them, and cite the nearest with a note saying so:
  - the reciprocal lattice and diffraction (1.2);
  - the heat capacity of solids (2.2);
  - the Drude model (3.1);
  - the Josephson effects (7.2).
- **Quoted material data are not recomputed.** These are taken as given:
  - lattice constants and densities (Cu, Al, Fe, Si), molar masses and Cu Kα’s 1.5406 Å;
  - Debye temperatures (Pb, Na, Cu, Fe, diamond) and the electron densities of Cs, K, Na, Cu and Al;
  - copper’s resistivity 1.68 × 10⁻⁸ Ω m and aluminium’s Fermi velocity 2.03 × 10⁶ m/s;
  - silicon’s E_g, N_c, N_v, ε_r, m* and mobilities; the band gaps of GaN, GaP, GaAs and InP;
  - iron’s T_c, moment and atom density; the ionic configurations;
  - critical temperatures and lead’s 80.3 mT critical field.
- **Models stated in the notes.** The intrinsic-carrier formula uses temperature-independent E_g and m*, which is why it gives 6.7 × 10⁹ rather than the measured 1.0 × 10¹⁰ cm⁻³; the note says so. The critical field is the parabolic approximation, and the BCS ratio is the weak-coupling value, which MgB₂ does not strictly obey.
- **Checked by classification, 11 list items:**
  - the five Drude formulas (3.1);
  - which six superconductors are type I or type II (7.1).
- **The experiments use idealised models.**
  - The Drude electrons stop dead at each collision and leave out the thermal or Fermi velocity, which averages to zero.
  - The chain has equal nearest-neighbour harmonic springs in one dimension.
  - The Ising lattice is 24 × 24 with one seeded run per temperature. Finite size keeps |m| well above zero just above T_c (0.23 at T = 2.5), and the T = 2 value sits 2.2 block errors above Onsager, which may be partly finite-size.
