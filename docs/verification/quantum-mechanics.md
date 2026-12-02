# Quantum Mechanics: verification report

Date: 2026-12-02. Scope: the 33 topics of the built-in Quantum Mechanics course. That covers the notes in `src/data/seed/notes/qmA–qmD.ts`, the lab games in `src/bench/specs/qm1.ts` and `qm2.ts`, and the three experiments in `src/practicals/experiments/quantum.tsx`. Constants are CODATA 2018.

## 1. Every numeric answer was recomputed independently

`docs/verification/quantum_mechanics_check.py` restates each problem from scratch. Where the notes use a closed formula, the script reaches the number by a different route whenever it can:

- **Energy levels come from diagonalising finite-difference Hamiltonians**: the infinite well (in SI units, for the 1 nm electron box), the harmonic oscillator (level ratios, equal spacing, probability beyond the turning points, ⟨x⁴⟩) and the hydrogen radial equation for l = 0 and l = 1 (energies, the l-degeneracy, Hα, P(r < a₀), ⟨r⟩, the most probable radius).
- **Probabilities and expectation values** come from integrating the finite-difference or analytic wave functions numerically, or symbolically with SymPy (spherical-harmonic caps and bands, the Stark matrix element ⟨2s|z|2p₀⟩ = −3a₀).
- **Wien peaks** come from maximising Planck’s law, and the Stefan–Boltzmann factor from integrating it.
- **Fringe spacings** come from locating maxima of the full two-slit intensity pattern.
- **Tunnelling** comes from integrating the Schrödinger equation through the barrier (a numerical transfer matrix), not from the sinh formula.
- **Wave-packet spreading** comes from evolving a Gaussian with the free propagator in momentum space (FFT).
- **Norm conservation** is checked by evolving a packet with the exact propagator.
- **Rabi oscillations** come from integrating the driven two-level system; the **Zeno effect** from simulating repeated projections; **Larmor precession** from integrating the spin’s Schrödinger equation.
- **Spin, angular momentum, addition of angular momenta, density matrices and Bell correlations** come from explicit matrices and tensor products. The local CHSH bound is found by checking every deterministic strategy.
- **Variational energies** come from numerical minimisation (helium’s Z_eff; the Gaussian trial for hydrogen, with ⟨V⟩ checked by quadrature).
- **Lab-game targets** come from root finding or optimisation on the physics.

It covers:
- all numeric questions and guided-step answers;
- every worked example;
- the numeric claims in pitfalls and extensions;
- the targets and reveal texts of the lab games;
- the sorting rounds whose answers are computable (photon energies, wavelength order, parity, dipole selection rules, entangled or product states via Schmidt rank, Stern–Gerlach beam counts, Hermitian or not, commuting or not).

**Result: 237 of 237 checks agree.** To rerun:

```
python3 docs/verification/quantum_mechanics_check.py
```

It takes about 6 seconds and exits non-zero if any check disagrees.

**Error the check found, now fixed:**
- Lab game 2.1 (Where Is the Particle?): the reveal gave the boundary holding a quarter of the ground-state probability as 0.342L. Solving x − sin(2πx)/2π = 1/4 (and the finite-difference wave function) gives 0.368L; the text now says so. The game’s scoring was already right, because it uses the same function.

The three experiments are tested in `src/tests/practicals3.test.ts`: a perfect run recovers the stopping-voltage slope h/e, the de Broglie wavelength from the ring (within its 1% reading scatter) and cos²θ on average over many seeds.

## 2. Every topic is mapped to textbook sections and lectures

Each topic lists its sources in the app’s References box. The full mapping is in `src/data/seed/notes/qmRefs.ts`.

- **OpenStax, *University Physics Volume 3*** (S. J. Ling, J. Sanny, W. Moebs et al.; CC BY-NC-SA 4.0), https://openstax.org/details/books/university-physics-volume-3. Chapter 6 (Photons and Matter Waves) is cited by section **title** for unit 1. As for Volume 1, the book asks not to be ingested into generative AI without permission, so only titles are cited and all wording is original. Its chapter 7 (quantum mechanics) section titles could not be retrieved in this pass, so units 2–8 cite the sources below instead.
- **D. Tong, *Quantum Mechanics*** (Cambridge lecture notes), https://davidtong.org/teaching/quantum-mechanics/, numbered sections.
- **D. Tong, *Topics in Quantum Mechanics*** (Cambridge lecture notes, 2017 edition), https://davidtong.org/teaching/topics-in-quantum-mechanics/, numbered sections. Later editions may renumber.
- **MIT OpenCourseWare, B. Zwiebach**: 8.04 Quantum Physics I (Spring 2016), 8.05 Quantum Physics II (Fall 2013), 8.06 Quantum Physics III (Spring 2018), cited by lecture or chapter title.

| Unit | OpenStax UP3 ch. 6 | Tong, QM | Tong, Topics | MIT |
|---|---|---|---|---|
| 1 Wave–particle duality | 6.1–6.6 (by title) | §1.3, 4.4 | none | 8.04 L1–L4 |
| 2 Wave functions | Wave-Particle Duality | §1.1, 1.2.2, 2.1.3–2.1.4, 3.3.1, 3.4.1 | none | 8.04 L5–L9; 8.05 |
| 3 Schrödinger equation | none | §1.2, 2.1–2.4 | none | 8.04 L7–L18 |
| 4 States and operators | none | §3.1–3.4 | none | 8.04 L9; 8.05 |
| 5 Angular momentum | Bohr’s Model | §4.1, 4.3 | §3.1.5 | 8.04 L20–L22; 8.05 |
| 6 Spin | none | none | §3.1.3, 3.2, 3.3.2, 4.2.3 | 8.05; 8.06 ch. 8 |
| 7 Approximation methods | none | none | §2.1, 3.1.5, 4.1, 4.3 | 8.06 ch. 1, 2, 4 |
| 8 Measurement | none | §1.2.3, 3.3, 3.5 | §5.1, 5.3, 5.4, 5.5.2 | 8.05 |

## 3. Claims beyond the textbooks, with their sources

All eleven papers below were checked against their Crossref records (title, authors, journal, volume, pages, year); every record matched.

| Claim in the notes | Source |
|---|---|
| Planck’s quantum hypothesis (1.1) | M. Planck, *Ann. Phys.* 309, 553–563 (1901), https://doi.org/10.1002/andp.19013090310 |
| Einstein’s light quanta and the photoelectric equation (1.2) | A. Einstein, *Ann. Phys.* 322, 132–148 (1905), https://doi.org/10.1002/andp.19053220607 |
| Compton scattering (1.2 extension) | A. H. Compton, *Phys. Rev.* 21, 483–502 (1923), https://doi.org/10.1103/PhysRev.21.483 |
| Electron diffraction from nickel at 54 eV (1.3) | C. Davisson and L. H. Germer, *Phys. Rev.* 30, 705–740 (1927), https://doi.org/10.1103/PhysRev.30.705 |
| Single-electron build-up of interference (1.4) | A. Tonomura et al., *Am. J. Phys.* 57, 117–120 (1989), https://doi.org/10.1119/1.16104 |
| Stern–Gerlach experiment (6.2) | W. Gerlach and O. Stern, *Z. Phys.* 9, 349–352 (1922), https://doi.org/10.1007/BF01326983 |
| Quantum Zeno effect with trapped ions (8.1) | W. M. Itano et al., *Phys. Rev. A* 41, 2295–2300 (1990), https://doi.org/10.1103/PhysRevA.41.2295 |
| EPR argument (8.3) | A. Einstein, B. Podolsky and N. Rosen, *Phys. Rev.* 47, 777–780 (1935), https://doi.org/10.1103/PhysRev.47.777 |
| Bell’s theorem (8.3) | J. S. Bell, *Physics* 1, 195–200 (1964), https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195 |
| CHSH inequality (8.3) | J. F. Clauser et al., *Phys. Rev. Lett.* 23, 880–884 (1969), https://doi.org/10.1103/PhysRevLett.23.880 |
| Bell violation with time-varying analysers (8.3) | A. Aspect, J. Dalibard and G. Roger, *Phys. Rev. Lett.* 49, 1804–1807 (1982), https://doi.org/10.1103/PhysRevLett.49.1804 |
| Loophole-free Bell test (8.3) | B. Hensen et al., *Nature* 526, 682–686 (2015), https://doi.org/10.1038/nature15759 |
| Constants, a₀, Rydberg energy, Compton wavelength, α | CODATA 2018, recomputed in the script. |

## 4. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No physicist outside the project has reviewed them, and the app says so on every lesson.
- **Section pointers were matched by title**, not page by page.
- **Standard reference values are quoted, not recomputed from first principles**: the 21 cm line at 1420.4 MHz; the CO rotational spacing of 115.27 GHz and bond length of about 112.8 pm; the proton’s 42.6 MHz per tesla; the sodium D lines at 589.0 and 589.6 nm; hydrogen’s 2p and 2s lifetimes (about 1.6 ns and 0.12 s); helium’s measured ground energy of −79.0 eV (the script only adds the two ionisation energies, 24.587 and 54.418 eV); the measured Hα wavelength of 656.3 nm in air. The script uses them as given and checks only what follows from them.
- **Historical and descriptive remarks are not individually sourced** beyond the table above: interference of C₆₀ and heavier molecules; uranium-238 against polonium-212 half-lives (about 10²⁴ apart); quantum dots, flash memory, white-dwarf degeneracy pressure; Casimir force; the Lamb shift; experiments bounding collapse models.
- **The interpretations topic** summarises each view as its proponents would; the claims are conceptual and have no numeric check. Collapse models are described as testable in principle, which is the standard position.
- **Conceptual statements have no numeric check.** Definitions, theorems (spectral theorem, compatibility, Robertson’s relation, the variational principle, Bell’s theorem) and misconceptions were compared with the cited sections. Only numbers can be recomputed.
- **The lab games and experiments use idealised models**, stated under each: ideal polarisers and detectors, an illustrative work function of 2.1 eV, monochromatic LEDs, small-angle diffraction geometry with graphite’s 0.213 nm spacing, non-relativistic electrons, rigid-rotor CO, product-state helium.
