# Plasma Physics: verification report

Date: 2026-12-04. Scope: the 13 topics of the built-in Plasma Physics course. That covers:
- the notes in `src/data/seed/notes/plaA.ts` and `plaB.ts`;
- the lab games in `src/bench/specs/pla1.ts` and `pla2.ts`;
- the three hands-on experiments in `src/practicals/experiments/pla.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/plasma_physics_check.py` loads the course from the app itself (through `dump_pla_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Plasma parameters.** The Debye length is found as v_th/ω_pe. The plasma frequency comes from integrating the equation of motion of a displaced electron slab and timing its zero crossings.
- **Particle motion.**
  - Cyclotron frequencies and Larmor radii come from integrating the Lorentz force (`solve_ivp`) and measuring the orbit.
  - E × B and gravitational drifts come from integrating orbits in crossed fields and measuring the guiding centre.
  - Loss-cone angles are roots of v∥ = 0 at B_max with μ conserved. The lost fraction integrates the isotropic solid angle with `quad`.
- **Waves.** Critical densities are roots of ω_pe(n) = ω. Refractive indices solve the dispersion relation for k.
- **Kinetic theory.**
  - Mean and rms speeds and the tail fractions integrate the Maxwellian numerically, not the closed forms.
  - The full Vlasov dispersion relation of Langmuir waves is solved with the plasma dispersion function, to test the damping formula the note uses.
- **Fusion.**
  - Q-values come from atomic masses (AME 2020).
  - The alpha’s share is a root of momentum and energy conservation.
  - The tokamak’s poloidal field integrates Biot–Savart along a straight current.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **42 prose statements.** Among them:
  - λ_D of 2.35 mm in the ionosphere and 74 μm in a fusion plasma, N_D = 5.4 × 10⁴, 116 million K for 10 keV;
  - 8.98 GHz at 10¹⁸ m⁻³, ln Λ = 21, the Spitzer resistivity within a factor 2 of copper;
  - 15.2 MHz per tesla for protons, 67 μm for a 10 keV electron in 5 T, 6 T for 170 GHz heating;
  - the 3.4 mm/s gravitational drift and the 6.5 % loss at R_m = 8;
  - 3.2 atm, 1.3 × 10⁵ A/m², β = 0.032, 0.5 T for 1 atm at β = 1 and τ_R = 45 s;
  - the 900-fold critical density of a 351 nm laser, λ = 0.31 m at 100 kHz and 49 km/s in the solar wind;
  - 57 %, 11 % and 1.9 % above k_BT, 3k_BT and 5k_BT;
  - the full Vlasov damping rates 5.5 × 10⁻⁵, 0.0126 and 0.066, and that the formula is about a third high at kλ_D = 0.3 and 0.4;
  - the 3.5 and 14.1 MeV shares, the D–D and D–³He Q-values, the 360 keV Coulomb barrier, eight million times oil and 2.1 MW/m³.
- **Lab-game list items.** 50 list checks, including a check that each of the 3 matching rounds has distinct answers. 10 items are checked by classification (see section 3); the rest are decided by computation:
  - Debye lengths and plasma frequencies;
  - Larmor radii from integrated orbits at 1 keV;
  - drift directions from the sign of F × B/(qB²) under q → −q;
  - pitch angles against the computed loss cone;
  - β, cutoffs, Alfvén speeds and integrated Maxwellian tails;
  - weak and strong damping by both the formula and the Vlasov root;
  - reaction energies from atomic masses.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Grad-B drift.**
    - The Boris orbits are reproduced to 10⁻¹², and |v|² stays 1 to 10⁻¹⁴.
    - The drift is within 1 % of W⊥/(qBL) at every L (ratios 1.0046, 1.0027, 1.0009 and 1.0003), and the error shrinks as L grows.
  - **Mirror losses.**
    - The seeded launch directions and the counts of lost particles are reproduced exactly.
    - The losses match the particles launched inside the loss cone: exactly at R_m = 2, 4 and 16, and within one particle in 400 at R_m = 8.
    - Against the isotropic expectation 1 − √(1 − 1/R_m), the z-scores are 0.86, −2.29, 0.24 and −0.77.
  - **Plasma oscillation.**
    - The particle-in-cell runs are reproduced to 10⁻⁹.
    - The measured ω is within 10⁻⁴ of the plasma frequency corrected for the grid (cloud-in-cell weighting, the Gauss solver and the leapfrog step), and within 0.2 % of √n₀.

Result: **244 of 244 checks agree** (65 numeric answers, 42 prose statements, 39 slider checks, 50 list checks and 48 experiment checks).

### Corrected while writing
- **Landau damping.** The note first gave only the small-kλ_D formula, as if it were exact. Solving the full Vlasov dispersion relation gave rates about a third lower at kλ_D = 0.3 and 0.4. The note now shows both columns, the questions say they use the formula, and the lab game names the full root (0.29) beside the formula’s (0.278).
- **Fuel against oil.** The note first said fusion fuel releases “about ten million” times more energy than oil. At 42 MJ/kg it is about eight million, and the note now says so.
- **The grad-B experiment.** The first version started the particle at x = 0, so its guiding centre sat at x = 1, where B is larger; the drift then differed from 1/(2L) by up to 27 %. The particle now starts at x = −1, gyrating about the axis where B = 1.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/plaRefs.ts`.

- **Richard Fitzpatrick, *Plasma Physics*,** lecture notes, https://farside.ph.utexas.edu/teaching/plasma/lectures1/index.html. No licence is stated, so the course only links to it. Chapters: 1 Plasma Parameters; 2 Charged Particle Motion; 3 Collisions; 4 Plasma Fluid Theory; 5 Waves in Cold Plasmas; 7 Waves in Warm Plasmas; 8 Magnetohydrodynamic Fluids.
- **Ian Hutchinson, *Introduction to Plasma Physics I*,** MIT OpenCourseWare lecture notes (CC BY-NC-SA 4.0). Chapters: 1 Introduction; 2 Motion of Charged Particles in Fields; 3 Collisions in Plasmas; 4 Fluid Description of Plasma; 5 Electromagnetic Waves in Plasmas.
- **Johan Wevers, *Physics Formulas*,** LibreTexts edition (CC BY 4.0): section 1.11 “Plasma physics”.
- **OpenStax, *University Physics Volume 3*,** LibreTexts edition (CC BY 4.0): section 10.7 “Nuclear Fusion”.

| Unit | Sources |
|---|---|
| 1 What Is a Plasma? | Fitzpatrick ch. 1, 3; MIT ch. 1, 3 |
| 2 Single-Particle Motion | Fitzpatrick ch. 2; MIT ch. 2 |
| 3 Plasma as a Fluid | Fitzpatrick ch. 4, 8; MIT ch. 4 |
| 4 Waves in Plasmas | Fitzpatrick ch. 5, 7, 8; MIT ch. 5 |
| 5 Kinetic Theory | Wevers 1.11; Fitzpatrick ch. 7 |
| 6 Controlled Fusion | OpenStax UP3 10.7; Fitzpatrick ch. 2 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter was read in full. Four topics have no title that names them, and cite the nearest with a note saying so:
  - magnetic mirrors (2.3);
  - the Vlasov equation (5.1);
  - Landau damping (5.2);
  - tokamaks and inertial confinement (6.2).
- **Quoted data are not recomputed.** These are taken as given:
  - the Spitzer coefficient 5.2 × 10⁻⁵ and the Bohm coefficient 1/16;
  - the D-T reactivity 3 × 10⁻²² m³/s near 15 keV and the ignition triple product 3 × 10²¹ keV s m⁻³;
  - ITER’s design figures (R = 6.2 m, a = 2 m, 5.3 T, 15 MA), the 0.3–3 g/cm² areal densities, and the dates of NIF’s gain and Alfvén’s prize;
  - solar-wind, ionospheric, coronal and magnetospheric parameters, used as typical values.
- **Models stated in the notes.** The Landau rate is the leading small-kλ_D formula; the full roots are shown beside it. The safety factor is the cylindrical estimate, and the note says shaping raises the real value. The ion sound speed neglects ion pressure.
- **Checked by classification, 10 list items:**
  - the five terms of the two-fluid momentum equation (3.1);
  - the five confinement concepts and their devices (6.2).
- **The experiments use idealised models.**
  - The grad-B field B_z = 1 + x/L is static and curl-free only in this one component; a real gradient comes with curvature or current.
  - The mirror has no collisions, so trapped particles stay trapped, and 400 particles give a sampling error of 1 to 2 percentage points.
  - The plasma is cold and one-dimensional with fixed ions, so it shows ω_pe but no Bohm–Gross shift or Landau damping.
