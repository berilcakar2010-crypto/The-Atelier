# Thermodynamics: verification report

Date: 2026-12-04. Scope: the 15 topics of the built-in Thermodynamics course. That covers:
- the notes in `src/data/seed/notes/thermoA.ts` and `thermoB.ts`;
- the lab games in `src/bench/specs/thermo1.ts` and `thermo2.ts`;
- the three hands-on experiments in `src/practicals/experiments/thermo.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/thermodynamics_check.py` loads the course from the app itself (through `dump_thermo_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Work** is the integral of P dV along each path (SciPy `quad`), not nRT ln(V₂/V₁) or PΔV.
- **Adiabats** come from integrating n C_V dT = −P dV with `solve_ivp`. Volume ratios on adiabats, the Carnot cycle, and the Otto and Brayton efficiencies are found by running the cycles state by state, not from the efficiency formulas.
- **Entropy changes** are integrals of δQ_rev/T along explicit reversible paths. The entropy of mixing is found by letting each gas expand into the shared volume.
- **Carnot efficiencies and coefficients of performance** come from the integrated Carnot cycle (work and heats), not from 1 − T_c/T_h.
- **Maxwell relations and the energy equation** use SymPy derivatives of a Helmholtz free energy (ideal gas and van der Waals). The lab game’s four Maxwell pairs are checked with Jacobians at a sample state.
- **The Curzon–Ahlborn efficiency** comes from numerically maximising the power of an engine with finite heat conductances, not from 1 − √(T_c/T_h).
- **Vapour pressures** come from integrating dP/dT = LP/(RT²) with `solve_ivp`. Boiling points are roots of that curve, and the latent heat from two readings comes from a least-squares line.
- **The lever rule** is solved as a linear mass balance.

It covers:
- **All numeric answers.** That is 30 guided-step answers and 45 numeric questions, 75 in all. The script fails if any numeric answer is left uncovered.
- **69 statements in prose.** Among them:
  - 22.41 L per mole, 1729 J of isothermal work and the Carnot limit 0.268 between 100 °C and 0 °C;
  - R ln 2 ≈ 5.76 J/(mol K), 1223 J/K for melting ice and 6057 J/K for boiling water;
  - 779.5 J/K for heating water, 36.2 J/K for mixing hot and cold water, and each line of the lake example;
  - K = e^4.034 ≈ 56.5 and −11.42 kJ/mol;
  - the Carnot example’s 3458 J and 1729 J and its volume ratio 2.83;
  - Otto 0.565, Brayton 0.482 and Curzon–Ahlborn 0.293, plus the 64 % and 40 % benchmarks between 840 K and 300 K;
  - about 70.6 kPa at 90 °C, boiling at 89.8 °C under 70 kPa, about 120 °C at 2 atm, −13.5 MPa/K and about 133 atmospheres per kelvin on the ice line, and 6 to 7 % per kelvin at everyday temperatures;
  - the answers revealed by 15 lab games.
- **Lab-game list items.** 85 list checks, including a check that each of the 4 matching rounds has distinct answers and that every sorted item is covered. Items decided by computation:
  - temperature conversions (to Celsius, then matched);
  - possible engine efficiencies against the integrated Carnot limit;
  - temperatures ordered by their stated kelvin values;
  - signs of entropy changes along reversible paths;
  - entropy formulas matched to path integrals at sample values;
  - entropy generated in sample cases of each process;
  - when ΔH − TΔS is negative, scanned from 1 K to 5000 K;
  - Maxwell pairs from Jacobians of a van der Waals free energy;
  - the direction of particle flow from computed chemical-potential differences;
  - boiling points ordered from the integrated vapour-pressure curve;
  - degrees of freedom from the phase rule.

  The 25 items listed in section 3 are checked against a classification written out in the script.
- **Every lab-game slider.** For each slider, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python and must give the same numbers:
  - **Reservoir ladder.** The entropy generated matches for N = 1, 2, 5 and 20 (the body’s gain by `quad`). It is positive and falls with N. At N = 20, N × S_gen is within 0.5 of the limit (ΔT/2)·C·(1/300 − 1/400) = 41.67 J/K.
  - **Carnot integration.** Work and heats match a rebuild with `quad` along isotherms and `solve_ivp` along adiabats to 2 × 10⁻⁸ relative (the app uses the trapezoid rule). The efficiency is within 10⁻⁶ of 1 − 300/T_h.
  - **Vapour-pressure fit.** The seeded Park–Miller and Box–Muller pressures are reproduced, and the fitted L and its standard error match NumPy’s `polyfit`. The fit is exact at σ = 0, and within 3 standard errors of 40.7 kJ/mol otherwise.

Result: **311 of 311 checks agree** (75 numeric answers, 69 prose statements, 45 slider checks, 85 list checks and 37 experiment checks).

### Corrected while writing
- Two sentences were tightened against the computation before the first check:
  - “about 135 atmospheres” per kelvin on the ice line became 133;
  - “about 7 % per kelvin” for vapour pressure became “6 to 7 %” (5.95 % at 25 °C and 7.3 % at 0 °C with L = 45 kJ/mol).
- The one failure in the first checker run was in the checker: it compared the app’s trapezoid integration with SciPy’s at a tolerance tighter than the trapezoid rule’s own error.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/thermoRefs.ts`.

- **OpenStax, *University Physics Volume 2*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax). The page footer says it “is shared under a CC BY 4.0 license”. Cited by chapter: 1 Temperature and Heat, 2 The Kinetic Theory of Gases, 3 The First Law of Thermodynamics, 4 The Second Law of Thermodynamics. Chapter 4’s section list was read: it includes Reversible and Irreversible Processes, Heat Engines, Refrigerators and Heat Pumps, Statements of the Second Law, The Carnot Cycle and Entropy.
- **Jeremy Tatum, *Heat and Thermodynamics*,** LibreTexts edition, https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Heat_and_Thermodynamics_(Tatum). The page footer says it “is shared under a CC BY-NC 4.0 license”. Cited by chapter: 3 Temperature, 6 Properties of Gases, 7 The First and Second Laws of Thermodynamics, 8 Heat Capacity and the Expansion of Gases, 11 Heat Engines, 12 Free Energy, 13 Expansion, Compression and the TdS Equations, 14 The Clausius-Clapeyron Equation, 16 Nernst’s Heat Theorem and the Third Law of Thermodynamics, 17 Chemical Thermodynamics. Chapter 14’s statement of the equation, dP/dT = L/(T(V₂ − V₁)), matches the course’s Clapeyron equation.

The CC BY-NC licence of Tatum’s book does not restrict the course. The course only cites the book and links to it. No text from the book is copied.

| Unit | Sources |
|---|---|
| 1 Thermodynamic laws | OpenStax 1, 2, 3, 4; Tatum 3, 6, 7, 8, 16 |
| 2 Entropy | OpenStax 4; Tatum 7 |
| 3 Free energy | Tatum 12, 13, 17 |
| 4 Heat engines | OpenStax 4; Tatum 11 |
| 5 Phase equilibria | Tatum 14 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist outside the project has reviewed them.
- **Sources are cited by chapter only.** No chapter was read in full. Several topics have no chapter named after them, and cite the nearest chapter with a note saying so:
  - entropy generation and lost work (2.3);
  - Maxwell relations (3.2);
  - the chemical potential (3.3);
  - the Otto and Brayton cycles and the Curzon–Ahlborn efficiency (4.3);
  - phase diagrams and the phase rule (5.1).
- **Quoted physical data are not recomputed.** The course quotes some measured or tabulated values, and these are taken as given:
  - water’s triple point (273.16 K, 611.657 Pa) and critical point (about 647.1 K, 22.06 MPa);
  - the measured vapour pressure of about 70.1 kPa at 90 °C;
  - latent heats (L_f = 3.34 × 10⁵ J/kg, L_v = 2.26 × 10⁶ J/kg and 40.7 kJ/mol);
  - van der Waals constants for nitrogen and carbon dioxide, water’s expansion coefficient, and the specific volumes of water and steam at 100 °C;
  - the boiling points in the ordering game (4.2 K, 77 K, 195 K).
- **Rounded constants.** The course uses R = 8.314 J/(mol K), as stated in each topic.
- **General laws are checked on examples.** The second law, the Clausius inequality, Carnot’s theorem and the third law are checked on the course’s examples, not proved.
- **25 list items are checked by classification:**
  - which quantity vanishes in six process descriptions (6 items);
  - that a full engine cycle returns the working gas’s entropy (1);
  - the order of the Carnot strokes (1, together with a computed check that the cycle in that order does positive work);
  - refrigerator, heat-pump and engine examples (6);
  - which machine each ideal cycle describes (5);
  - the number of phases in each phase-rule example (6). The phase rule itself is computed.
- **The experiments use seeded randomness or fixed models.** “Rebuilt in Python” means the same arithmetic gives the same numbers. The vapour-pressure readings are generated from the Clausius–Clapeyron equation with constant L, so the fit recovers the model’s L, not real water’s varying latent heat.
