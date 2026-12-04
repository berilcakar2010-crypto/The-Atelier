# Particle Physics: verification report

Date: 2026-12-04. Scope: the 13 topics of the built-in Particle Physics course. That covers:
- the notes in `src/data/seed/notes/ppA.ts` and `ppB.ts`;
- the lab games in `src/bench/specs/pp1.ts` and `pp2.ts`;
- the three hands-on experiments in `src/practicals/experiments/pp.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/particle_physics_check.py` loads the course from the app itself (through `dump_pp_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Kinematics.**
  - Lorentz factors, speeds, decay lengths and invariant masses come from explicit four-vectors.
  - Two-body decay momenta, production thresholds and beam energies are found by root-finding on energy conservation and on the invariant of beam plus target, not by the closed formulas in the notes.
  - Which quantities are Lorentz invariant is decided by boosting sample four-vectors and comparing.
- **Quarks and hadrons.**
  - Multiplet sizes enumerate quark triples.
  - Charges, baryon numbers and strangeness are summed from a quark table, including the anti-deuteron.
  - The water proton count uses atomic masses (H 1.008, O 15.999) rather than 18.015 g/mol.
- **Weak and electroweak.**
  - The muon lifetime integrates the Michel electron spectrum numerically; Sargent’s rule is the ratio of two such integrals.
  - The pion ratio uses decay momenta found by root-finding.
  - |V_ud| comes from the standard CKM parametrisation (c₁₂c₁₃), parameter counts from counting the real parameters of a unitary matrix, and the B mixing probability from integrating the time-dependent rate.
- **QCD.** R ratios sum quark charges; the Cornell zero is found by root-finding; pseudorapidity is the rapidity of a massless four-vector.
- **Detectors.** The transverse momentum uses SI constants (e, c) instead of 0.3; the sagitta uses exact circle geometry; the 5σ p-value is the normal tail from SciPy.
- **Neutrinos.** Survival probabilities evolve a two-flavour state with a matrix exponential, using ħc = 0.19733 GeV fm in place of the constant 1.267, and maxima are found by minimisation.
- **Dark matter.** Enclosed masses use G in SI units and the kiloparsec in metres; the Keplerian speed uses that mass.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **43 prose statements.** Among them:
  - βγ ≈ 94.6 for a 10 GeV muon, 77.4° for a 125 GeV diphoton pair, and 87 GeV from a 4 TeV fixed-target beam;
  - the 38 MeV released in Λ → pπ⁻ and the 5.63 GeV antiproton threshold;
  - Γ_μ ≈ 3.01 × 10⁻¹⁹ GeV and the 10⁵ rate factor for a tenfold mass;
  - y_e ≈ 3 × 10⁻⁶, the Cabibbo angle of 13°, and one CP phase for three generations but none for two;
  - R = 10/9 without colour, α_s ≈ 0.26 at 2 GeV at one loop, R ≈ 3.9 at 10 GeV with the QCD correction, and the 16-flavour limit of asymptotic freedom;
  - the pseudorapidities of 5°, 20° and 150°, and the Cherenkov thresholds of pions and kaons at n = 1.0014;
  - 5σ = 99.99997 %, about 54 signal events for 5σ over 100, and the trigger rejection of 40 000;
  - the first oscillation maxima at 298 km (0.6 GeV) and about 2 km (4 MeV reactor antineutrinos);
  - dark matter as about 85 % of matter and baryons as about a sixth.
- **Lab-game list items.** 61 list checks, including a check that the matching round has distinct answers. 8 items are checked by classification (see section 3); the rest are decided by computation:
  - invariance under a boost;
  - decays allowed by the mass table;
  - quark content against charge, baryon number and strangeness (each content fits only its own hadron);
  - conservation of charge, baryon number and lepton numbers from a particle table;
  - Yukawa couplings from masses;
  - CKM magnitudes;
  - R ratios, pseudorapidities and Cherenkov thresholds;
  - normal quantiles of the p-values;
  - L/E values and a mass table.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Z peak.**
    - The seeded events are reproduced to 10⁻⁹.
    - The mass spread lies within 8 % of σ/√2 at every resolution (0.3605 against 0.3536, 0.7161 against 0.7071, 1.406 against 1.414, 2.799 against 2.828).
    - The mean rebuilt mass lies within 0.6 GeV of M_Z, as expected for a truncated Breit–Wigner sample.
  - **Neutrino oscillation.**
    - The seeded survivor counts are reproduced exactly.
    - Each surviving fraction lies within 4 standard errors of the survival probability integrated over the log-normal spectrum by quadrature.
    - The fewest survive at 295 km.
  - **Muon lifetime.**
    - The seeded decay times are reproduced.
    - The app’s bisection fit equals a SciPy minimisation of the truncated-exponential likelihood to 10⁻⁶ μs.
    - Each fit lies within 3.5 errors of 2.197 μs; the pulls are −0.53, 1.34, −0.83 and −0.76.
    - The window bias quoted in the method choice (about 0.1 μs) is integrated: 0.107 μs.

Result: **246 of 246 checks agree** (65 numeric answers, 43 prose statements, 39 slider checks, 61 list checks and 38 experiment checks).

### Corrected while writing
- **Running coupling at low energy.** The note first said the one-loop five-flavour formula gives α_s ≈ 0.3 at 2 GeV. It gives 0.26; the note now says so and adds that the measured value there (with fewer active flavours and higher orders) is near 0.30.
- **R near 10 GeV.** A question first called the measured R “about 3.8”. With the leading QCD correction, 11/3 × (1 + α_s/π) ≈ 3.87, so the question now says “about 3.9”.
- **Beam spread in the oscillation experiment.** A first version used a log-normal spread of 0.35, which washed out the oscillation beyond the first maximum. It now uses 0.2, so the dip at 295 km is clear.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/ppRefs.ts`.

- **Niels Walet, *Nuclear and Particle Physics*,** LibreTexts (CC BY-NC-SA 2.0), https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet). Chapters and sections: 2 Experimental Tools; 6.4 Weak Nuclear Force; 7.6 CP Violation; 7.8 Symmetries and Selection Rules; 7.10 Broken Symmetries; 8.3 The quark model of strong interactions; 8.5 Color Symmetry; 8.7 Jets and QCD; 9 Relativistic Kinematics.
- **Particle Data Group, *Review of Particle Physics 2024*** (S. Navas et al., Phys. Rev. D 110, 030001). No licence is stated, so the course only links to it. Reviews are cited as “chapter N” with the review number: 9 Quantum chromodynamics; 10 Electroweak model and constraints on new physics; 11 Higgs boson physics, status of; 14 Neutrino masses, mixing, and oscillations; 27 Dark matter; 34 Passage of particles through matter; 35 Particle detectors at accelerators; 49 Kinematics.

| Unit | Sources |
|---|---|
| 1 Relativistic Kinematics | Walet ch. 9; PDG 49 |
| 2 Quarks and Hadrons | Walet 8.3, 7.8 |
| 3 Electroweak Theory | Walet 6.4, 7.10, 7.6; PDG 10, 11 |
| 4 Quantum Chromodynamics | Walet 8.5, 8.7; PDG 9 |
| 5 Detectors and Experiments | PDG 34, 35; Walet ch. 2 |
| 6 Beyond the Standard Model | PDG 14, 27 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No particle physicist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter or review was read in full. Three topics have no title that names them, and cite the nearest with a note saying so:
  - quark mixing (3.3);
  - parton distributions (4.2);
  - the statistics of discovery (5.2).
- **Measured constants are taken as given,** as quoted from the PDG tables: particle masses and lifetimes, G_F, M_W, M_Z, the CKM magnitudes, Δm_d and τ_B, f_π, X₀ and E_c of lead, the water radiation length (36 cm), the hadronic interaction length (about 17 cm), the oscillation parameters, the local dark matter density, Ω_DM h² and Ω_b h², and the Z invisible width.
- **Quoted results are not recomputed.** These are taken as given:
  - the measured values the notes compare with (μ_p/μ_n = −1.46, τ_μ = 2.197 μs, Γ(π⁰ → γγ) ≈ 7.8 eV, the 0.3 % pion-ratio agreement, sin 2β ≈ 0.70);
  - the Bethe minimum of about 2 MeV cm²/g, the μ → eγ limit of 10⁻¹², the Super-Kamiokande proton lifetime limit of 2.4 × 10³⁴ years and the xenon limits near 10⁻⁴⁷ cm²;
  - historical facts: the Ω⁻ in 1964, the Wu experiment in 1957, CP violation in 1964, three-jet events in 1979, the Higgs in 2012, Super-Kamiokande in 1998, SNO in 2001, and the 2004 and 2015 Nobel Prizes.
- **Models stated in the notes.**
  - Tree-level electroweak relations, the one-loop running coupling, the Cornell potential and the shower-maximum formula are approximations, as the notes say.
  - The quark-model magnetic-moment ratio uses moments proportional to constituent charges.
  - Two-flavour oscillations in vacuum ignore the third flavour and matter effects.
- **Checked by classification, 8 list items:** the parity sort (3.1), which follows from which interaction drives each process.
- **The experiments use idealised models.**
  - The Z events have no background, photon radiation or detector acceptance, and only momentum (not angle) is smeared.
  - The oscillation beam has a log-normal spectrum, two flavours and perfect detection, with no near detector.
  - The muon decay times are drawn from an exponential with no background or nuclear capture, and the error τ̂/√N is the large-sample estimate.
