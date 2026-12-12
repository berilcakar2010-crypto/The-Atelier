# Biochemistry: verification report

Date: 2026-12-12. Scope: the 16 topics of the built-in Biochemistry course. That covers:
- the notes in `src/data/seed/notes/biocA.ts`, `biocB.ts`, `biocC.ts` and `biocD.ts`;
- the lab games in `src/bench/specs/bioc1.ts` and `bioc2.ts`;
- the three hands-on experiments in `src/practicals/experiments/bioc.tsx`.

The catalog lists eight units for this course but no topics. Each unit was given two topics, which follows the catalog's own unit titles without inventing a ninth unit or crowding one.

## 1. Every numeric answer was recomputed independently

`docs/verification/biochemistry_check.py` loads the course from the app itself (through `dump_bioc_notes.ts`). Wherever possible a number is recomputed by a route the note does not take:

- **Ionisation.** Net charge comes from the **full multi-site partition function** over all 2ⁿ protonation microstates, each weighted by its own binding-polynomial term. The independent-site Henderson–Hasselbalch sum the notes use is a special case of that, so the microstate route is a genuine check rather than the same arithmetic again. The isoelectric point is **root-found** with SciPy's `brentq` on that net charge, not averaged from two pKa values, and the pH at which lysine is a tenth deprotonated is root-found too.
- **Folding and melting midpoints.** Both are root-found on the free energy where it changes sign, rather than obtained by dividing an enthalpy by an entropy. The bimolecular duplex midpoint is root-found on ΔH − T(ΔS + R ln(C_T/4)), which is where the strand-concentration dependence enters.
- **Kinetics.** The substrate concentration giving a stated fraction of V_max is root-found on the Michaelis–Menten equation rather than rearranged to f/(1−f). The apparent K_m under competitive inhibition is recovered by **fitting noiseless simulated data with SciPy's `curve_fit`**, so the α factor is a result of a fit rather than an assumption, and the inhibition constant is root-found from the measured fold shift. The elasticity coefficients come from a **central difference in the logarithm** of the substrate concentration, not from K_m/(K_m + [S]).
- **Physical constants.** Every free energy, equilibrium constant, redox potential, Nernst ratio, proton-motive force, photon energy and Boltzmann factor is rebuilt from **SciPy's own** *R*, *F*, *h*, *c* and *N*_A. The Faraday constant is taken from `scipy.constants.physical_constants`, so the 219.2 kJ/mol of the NADH-to-oxygen span is not a number copied from a textbook.
- **Molar masses.** Built from atomic masses rather than quoted, so the glycogen in-chain residue is glucose minus water (162.14 g/mol as a consequence) and the mg/dL-to-mmol/L conversion for glucose is its own molar mass over ten.
- **Coverage statistics.** The probability that a base is read zero times comes from **SciPy's Poisson distribution**, not from an exponential written out by hand.
- **Amplification.** The cycle count for a stated amplification factor is root-found on E^n rather than taken as a logarithm.
- **Flux control.** The summation theorem is checked not against the number 1 but against **the sum of the three coefficients of the course's own solved pathway**, obtained with SciPy's root finder and a central difference — so the theorem is confirmed on a worked system rather than restated.

It covers:
- **All numeric answers.** That is 32 guided-step answers and 48 numeric questions, **80 in all**. The script fails if any numeric answer is left uncovered.
- **148 prose statements.** Among them glycine's zwitterionic charge at its own pI; histidine's 3.83 % and lysine's 0.074 % at pH 7.4; the 4.17 × 10⁻⁵ unfolded fraction and the 1 % at 11.48 kJ/mol; the 15 nm helix and the ~27 residues that cross a 4 nm membrane; the 39.4 °C midpoint and the 1.6 kJ/mol two degrees cost; the 300–600 J/(mol K) of conformational entropy and the 90–180 kJ/mol it opposes at 300 K; the 25 %, 50 %, 90 % and 99 % saturation points and the 9 K_m and 99 K_m they need; the 280 min⁻¹, 4.67 s⁻¹, 1.333 × 10⁵ M⁻¹s⁻¹ and 7500-fold shortfall; the α of 3.5, the 140 µM apparent K_m, the 22.2 % rate and the 88 % that 1 mM substrate restores; the 1.80 × 10⁵ acceleration from 30 kJ/mol and the 57 kJ/mol a 10¹⁰ acceleration needs; the sixteen aldohexoses, 53.28 % oxygen, 1.43 kJ/mol anomeric difference and 0.58 RT it equals; the 2.72 kJ/mol per methylene, 17.1 kJ/mol at a 1 mM CMC, 4.57 nm bilayer core, 7854 nm² surface, 12 083 outer-leaflet lipids, 2 µm displacement and the forty vesicle diameters a second it covers; the 50.4 °C and 58.6 °C of the %GC rule, the 36.0 kJ/mol duplex, its 22.5 °C midpoint at 1 µM and the 28-degree gap between the two predictions; the 1.074 × 10⁹, 2.30 × 10⁸, 19.93 cycles, 4.7-fold shortfall, 79 % lost yield, 6.2 × 10⁸ reads, 10⁻¹³·⁰³ and 0.67 % zero-coverage probabilities and the 21 million bases 5× leaves unread; the −48.1 kJ/mol of cellular ATP hydrolysis, its 17.6 kJ/mol correction, 2.20 × 10⁵ equilibrium constant, the −16.7 kJ/mol coupled step and its 843 against 3.8 × 10⁻³ uncoupled; the 1.136 V and 1.035 V spans, 219.2 and 199.7 kJ/mol, 7.19 ATP equivalents, 35 % ceiling utilisation and 9.44 Nernst ratio; the net 2 ATP, 51 % step capture, −26.1 kJ/mol phosphofructokinase step, six triphosphates and eleven ATP equivalents of gluconeogenesis, the 3.5 % and 12.2 % of glucose glycolysis captures and the fifteenfold glucose a fermenter needs; the three NADH per turn, four CO₂ per glucose, 24 electrons, 4.38 × 10⁵ citrate synthase constant and 52.3 % aerobic capture; the 112 protons, 28 and 32 ATP, 2.67 bare c-ring ratio, 0.216 V proton-motive force, 0.0615 V per pH unit and 83.4 kJ/mol four protons deliver, with the 41.3 and 45.5 totals the other ratios give; the eight photons, 175.9 and 265.9 kJ/mol photons, 1407 kJ/mol input, 478 kJ/mol stored, 34.0 % ceiling, 18 ATP and 12 NADPH per hexose and the 525-fold excess of O₂ over CO₂ in air; and the summation to one, the 0.07 third coefficient, 6.09 % against 6.2 % first order, the 0.8 and 0.2 elasticities, the 317 % against 620 % at tenfold, the 617 mmol and 111 g of 100 g of glycogen, its 15.9 hours, the 18.016 mg/dL per mmol/L and the 154.2 mg/dL and 8.56 mmol/L of a 7.0 % HbA1c.
- **Lab-game list items.** 70 list checks, all of them checked by classification or stated data rather than computation (see section 3).
- **Every lab-game slider.** For each of the 16 sliders the script recomputes the target and finds the position that solves it, independently of the app's own function. That position must score full marks on the game's own grid, and the starting position must not (48 checks).
- **Every experiment model** (87 checks), as described in section 4.

Result: **433 of 433 checks passed.**

## 2. Eight content errors the checker found, and the corrections

Every one of these was in the prose rather than in an answer, which is the argument for checking prose at all.

1. **The vesicle total.** The outer leaflet of a 50 nm liposome holds 12 083 lipids and the inner leaflet, at a radius smaller by the bilayer thickness, holds about 9 976 — so the vesicle is about **22 000** lipids, not 23 000, and the inner leaflet is about **10 000**, not 11 000. Both figures were corrected.
2. **How far a lipid travels.** A 2 µm displacement in a 50 nm vesicle is **forty** vesicle diameters, not eighty. Corrected.
3. **What glycolysis extracts from glucose.** The note said "under 7 %" while its own worked example gave 3.5 % as ATP alone "or about 7 % if the two NADH are counted at their ATP value". The two figures were computed at different ATP costs: 7 % follows from 30.5 kJ/mol and 3.5 % from the cellular 50 kJ/mol. At a consistent 50 kJ/mol, two ATP plus two NADH at 2.5 ATP each is **12.2 %**. Both the core text and the example were corrected, and the "remaining 93 %" became **88 %**.
4. **Five smaller statements** were within their stated rounding but outside the tolerance the script first set, and were tightened rather than loosened where the note's own wording allowed it: the ~27 residues that cross a membrane (26.67), the tenth of a hydrogen bond (0.0713), the 0.7 % zero-coverage probability at 5× (0.674 %), the "gain of 18 kJ/mol" from cellular ATP concentrations (17.65) and the 23 000-lipid figure above.

## 3. What is *not* computed, and why

- **The source's section titles.** Read verbatim from the book's chapter pages on 2026-12-12 and stored in `biocRefs.ts`. A fetch cannot verify that a title has not changed since; the date of reading is recorded instead.
- **Tabulated measurements.** The pKa values of the amino acids, the standard free energies of hydrolysis of the phosphorylated compounds, the standard reduction potentials, the per-complex proton pumping stoichiometries, the 2870 kJ/mol of glucose combustion, the nearest-neighbour duplex parameters, the eAG regression coefficients and the lipid head-group area are all measured quantities taken from the literature. The script checks what follows from them, never the values themselves. Where a course conclusion rests on one of these — most sharply the proton stoichiometry behind the ATP yield — the experiment varies it rather than asserting it.
- **Qualitative list items.** 70 of the checks are classifications (which amphiphile makes a micelle, which inhibition mode a signature indicates, which carrier sits where in the chain) or orderings of a mechanism. The script confirms that every item is assigned to a defined bin, that no match round has two identical right-hand values, and that no ordering repeats a step. It does not pretend to derive a classification.
- **The two licence declarations.** Recorded, not resolved; see section 5.

## 4. The three experiments

**What a narrow substrate range does to V_max** (`inhibition-mode-misdiagnosis`). Two thousand kinetic experiments are simulated per substrate range on an enzyme whose apparent K_m the competitive inhibitor has raised to 100 µM, and each is fitted by the Lineweaver–Burk and the Hanes–Woolf linearisation. The verification runs the model **twice**: once bit-for-bit, with the same linear congruential generator and Box–Muller transform, which agrees to ten significant figures (the residual is the order in which floating-point sums accumulate, and it can move which draw sits at the median); and once **independently**, with NumPy's own generator over 40 000 draws, which agrees within the sampling error of a median. The result: the double-reciprocal fit's median absolute error in V_max is **56.88 %, 24.11 %, 4.58 % and 1.35 %** as the range rises from 0.5 to 10 times the apparent K_m, and **41.65 %** of fits at the narrowest range overestimate V_max by more than half again. Hanes–Woolf gives **34.14 %, 11.45 %, 2.75 % and 1.47 %** — better at every narrow range and, at the widest, marginally *worse* than the double reciprocal. That last point is recorded rather than smoothed over: the advantage of a better-conditioned plot is real where the data do not saturate and vanishes once they do, which is the experiment's actual lesson. Neither method is a nonlinear fit to the untransformed hyperbola, which is what should be used in practice; two linearisations were chosen because both are analytic and therefore reproducible to the last digit.

**What the ATP yield per glucose rests on** (`atp-yield-proton-stoichiometry`). Deterministic, and that is the point: 10 NADH at 10 H⁺ and 2 FADH₂ at 6 H⁺ give 112 protons per glucose, and the yield is 112 divided by an assumed protons-per-ATP ratio, plus four from substrate-level phosphorylation. At 2.7, 3.0, 3.33 and 4.0 H⁺ per ATP the totals are **45.48, 41.33, 37.63 and 32.00**. The familiar 38 and the modern 30–32 are both recoverable by choosing a ratio, so the figure is a quotient of two stoichiometries rather than a measurement. The implied capture fraction is reported alongside, because 79 % of glucose's energy at the lowest ratio is implausibly close to the thermodynamic limit — a stoichiometry that implies it is telling you the stoichiometry is wrong, since a process at the limit carries no flux. The pumping stoichiometries themselves are held fixed, which the experiment's assumptions state.

**Where control over a pathway actually sits** (`pathway-flux-control-scan`). Three reversible Michaelis–Menten steps are solved to steady state at four levels of the first enzyme, and each flux control coefficient comes from a central difference in the logarithm of the enzyme. The browser uses Newton iteration with a finite-difference Jacobian; the verification uses **SciPy's own root finder**, and the two agree to one part in 10⁶. As the first enzyme is raised twentyfold its own coefficient falls from **0.9629 to 0.0425** while the second step's rises from 0.0331 to 0.8956 — control is shared and it moves — and the three coefficients sum to **1.000000** at every condition, which is a check on the numerics rather than a discovery, since the summation theorem is exact. The flux rises only from 19.43 to 83.16, a little over fourfold for twenty times the enzyme, because the first intermediate accumulates to 40.8 and the downstream steps approach saturation. The model has no allosteric regulation and no feedback, so it cannot show a coefficient going negative or above one, which the assumptions state.

## 5. Source and licence

One source: ***Fundamentals of Biochemistry*** by Henry Jakubowski and Patricia Flatt, on LibreTexts, cited by numbered section. Section titles were read from the book's own chapter pages on 2026-12-12; this book does render its numbered section lists to a fetch, so citation is at section level throughout.

**There is a licence conflict in the source, and it is recorded rather than smoothed over.** The book's own front page states that it is "shared under a CC BY-NC-SA 4.0 license", with the tags `license:ccbyncsa` and `licenseversion:40`. Its unit pages — Unit I and Unit II — state "shared under a CC BY-SA 4.0 license". The two differ in whether commercial use is permitted. **The more restrictive declaration, CC BY-NC-SA 4.0, is the one followed**, and it is the one named in the course's reference entry and in every topic's citation.

Two of the sixteen topics carry a note saying that the subject is not named in a section title:
- `bioc-u4-4-1`, because the nearest-neighbour melting model is not a section of this book; the cited sections cover helix structure, stability and the comparison of DNA with RNA, and the melting temperatures are computed from published nearest-neighbour parameters in the verification script rather than taken from the source.
- `bioc-u7-7-1`, because the proton-to-ATP stoichiometry that fixes the ATP yield is not a section of this book; the cited sections cover electron transfer, ATP synthesis and its regulation, and the yields are computed from the stated stoichiometry.

Wording, examples, questions, lab games and experiments are original.

## 6. Clinical content

Following the instruction that clinical material is in scope, `bioc-u8-8-2` covers the hormonal regulation of glucose and glycogen, including glycated haemoglobin and insulin resistance, as mechanism with numbers. Its core text contains the exact phrase **"not advice for any individual"**, which `src/tests/biochemistry.test.ts` asserts literally. Four other topics touch clinical material in an aside — transition-state analogue drugs, glycoform control of therapeutic proteins, oxidative stress and antioxidants, and the Warburg effect — and each carries the same disclaimer in its own text.

The sharpest honesty point in the unit is the HbA1c relation. `eAG = 28.7 × A1c − 46.7` is a population regression fitted by comparing HbA1c with weeks of continuous glucose monitoring across many participants, and its residual scatter is substantial because glycation rate and red cell lifespan both vary between people. The course states that applying it to one person inherits the full width of that distribution, and the pitfall entry makes the general point: a fitted relation between two quantities is not a conversion between them.

## 7. Reproducing this

```
npx vite-node docs/verification/dump_bioc_notes.ts        # the course as JSON
python3 docs/verification/biochemistry_check.py           # 433/433
BIOC_QUIET=1 python3 docs/verification/biochemistry_check.py   # failures and summary only
npx vitest run src/tests/biochemistry.test.ts --maxWorkers=2 --minWorkers=1
```

Needs Node (for `vite-node`) and Python 3.10+ with NumPy and SciPy.
