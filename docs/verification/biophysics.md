# Biophysics: verification report

Date: 2026-12-12. Scope: the 10 topics of the built-in Biophysics course. That covers:
- the notes in `src/data/seed/notes/bphyA.ts`, `bphyB.ts`, `bphyC.ts`, `bphyD.ts` and `bphyE.ts`;
- the lab games in `src/bench/specs/bphy1.ts` and `bphy2.ts`;
- the three hands-on experiments in `src/practicals/experiments/bphy.tsx`.

The catalog lists five units for this course but no topics. Each unit was given two topics, which follows the catalog's own unit titles without inventing a sixth unit or crowding one.

## 1. One thermal energy, used everywhere

Biophysics is a subject in which the same quantity appears in three units — joules, kilojoules per mole, piconewton-nanometres — and in which a course that rounds *k*ʙ*T* differently in two places produces numbers that cannot be reconciled. This course fixes one value and uses it in the notes, the lab games, the experiments and the checker:

- *k*ʙ*T* = 4.116404993500001 pN·nm at 298.15 K;
- *RT* = 2.478957029602388 kJ/mol;
- *k*ʙ*T*/*e* = 25.69257912108585 mV.

The course test asserts the first of these bit for bit against the value the practicals use, and the checker asserts that the browser and the Python side agree on all three to machine precision. An earlier prototype of the third experiment used a rounded 4.114 pN·nm; that value does not appear anywhere in the shipped course, and the worm-like-chain force at 95 % extension differs between the two (8.2856 against 8.2904 pN), which is exactly the kind of discrepancy this discipline is meant to prevent.

## 2. Every numeric answer was recomputed independently

`docs/verification/biophysics_check.py` loads the course from the app itself (through `dump_bphy_notes.ts`). Wherever possible a number is recomputed by a route the note does not take:

- **Screening through the Bjerrum length.** The screened Coulomb energy and the Debye length are both rebuilt from one length, *l*_B = *e*²/4πε₀ε_r*k*ʙ*T*, using *U*/*k*ʙ*T* = *l*_B/*r* and κ² = 8π*l*_B*N*_A*I*. Both are algebraically equivalent to the expressions the notes use and neither is the same arithmetic again, so an error in either path would show.
- **Molar masses built, not quoted.** The count of water molecules per cubic nanometre uses a molar mass assembled from atomic masses (H 1.008, O 15.999), so 18.015 is a consequence rather than an input.
- **Zimm–Bragg by transfer matrix.** The midpoint slope dθ/d*s* is obtained by numerically differentiating θ(*s*) = *s*·dlnλ/d*s*, where λ is the larger eigenvalue of the Zimm–Bragg transfer matrix. The course quotes the closed form 1/(4√σ); the checker never uses it.
- **Root-finding where there is no closed form.** The ten-to-ninety width of the two-state transition is root-found with SciPy's `brentq` on the van't Hoff expression at both ends, which is the only honest route since the width has no elementary closed form.
- **Free energies, not ratios.** The residence time is computed from the binding free energy through *K*_d and *k*_on rather than from the *K*_d the note states, and the barrier height from the measured rate and SciPy's own *k*ʙ*T*/*h*.
- **Physical constants.** Every energy, length, voltage, permittivity and Boltzmann factor is rebuilt from **SciPy's own** *R*, *N*_A, *k*ʙ, *e*, ε₀ and *h*. No constant in the checker is typed as a decimal.
- **Membranes from scratch.** The Born transfer energy, the Grahame surface-charge ratio sinh(*u*)/*u* and the exact Gouy–Chapman profile are each written out independently of the app.
- **Laplace pressure from the strain, not the tension.** The 6 bar figure is rebuilt as 2·(*K*_A·Δ*A*/*A*)/*R*, so the tension the previous question computes is re-derived rather than reused.
- **Marko–Siggia against its own limit.** The checker verifies that the small-extension limit of the Marko–Siggia force equals 3*k*ʙ*T*/(2*L*_p*L*) to within 0.02 %, which ties the two answers of that topic to each other through the formula rather than through a shared number.

It covers:
- **All numeric answers.** That is 20 guided-step answers and 30 numeric questions, **50 in all**. The script fails if any numeric answer is left uncovered.
- **88 prose statements.** Among them the 4.12 × 10⁻²¹ J and 2.479 kJ/mol thermal scales; the 4.61 × 10⁻¹⁹ J, 112 *k*ʙ*T* and 1.43 *k*ʙ*T* of a 0.5 nm charge pair; the 0.715 nm Bjerrum length and the 0.17 nm phosphate spacing; the 10.9 *k*ʙ*T* of a buried leucine; the 140.1, 1.79 and 35.0 *k*ʙ*T* of the surface-against-buried salt bridge and the 4.4 and 87 kJ/mol they become; the 25.69 mV thermal voltage, the 0.785 and 3.04 nm Debye lengths and the 9.20 mV at one Debye length; the 4 % and 76 % by which the Grahame charge outruns the linear estimate; the 0.0782 screening factor at 2 nm, the −73.4 mV unscreened and −5.7 mV screened potentials of a −8*e* protein and the 0.0017 at 5 nm; the 0.0734 per kelvin midpoint slope, the 7.91 slope in *s*, the ~32-residue run and the 0.69 enthalpy ratio; the 5.71 kJ/mol per decade of affinity and the −34 and −68 kJ/mol of micromolar and picomolar; the 0.098 s⁻¹ off-rate, 74.3 s⁻¹ at the diffusion limit, 13.45 ms, 10.2 s and the factor of 757 between them; the 27 kJ/mol a transition-state prefactor adds to a barrier; the 502.7 *k*ʙ*T* and 1246 kJ/mol of a vesicle, the 2513 *k*ʙ*T* of a tube, the 0.015 bar of a 10 µm cell, the four-hundredfold ratio, the fifty coat proteins and the 147 and 14 700 *k*ʙ*T* of the tension term at 40 and 400 nm; the 111.4 J/(mol K) and 13 *k*ʙ per lipid of the main transition, the 967 lipids and 63 nm perimeter of a 20 nm raft, the 68 *k*ʙ*T* Born cost, the 9.65 kJ/mol a 100 mV potential offers and the factor of seventeen between them; the 10.29 pN stall bound, 82.3 pN·nm per ATP, 12 500 ATP per axonal transit, 2.37 pN two-state stall, 792 nm/s, the 1.02-to-14.8 randomness range and the 80 pN·nm, 97 % and 81 % of the implausible-motor example; the 3.51 pN at tenfold supersaturation, 26.6-fold for 5 pN, 706-fold for 10 pN, 3.65 µs gap time, 2.01 % backward steps, 3.89 *k*ʙ*T* per step, 285 filaments, 28.5 per micrometre, 35 nm spacing and 1.06 pN a doubled monomer pool buys; the 1.235 × 10⁻⁴ pN/nm spring constant, 0.0823 pN force scale, 147 base pairs, 0.103 and 8.29 pN, the factor of eighty between them and the 5 % of contour the stretch modulus adds at 50 pN; and the 312.5 µs diffusion time, 0.301 occupancy, 3.32 amplitude, 7.5 nm precision, 5625 photons, 225 nm² localisation offset and the factor of sixteen by which the example's plateau clears it.
- **Lab-game list items.** 42 list checks, all of them checked by classification or stated data rather than computation (see section 4).
- **Every lab-game slider.** For each of the 10 sliders the script recomputes the target and finds the position that solves it, independently of the app's own function. That position must score full marks on the game's own grid, and the starting position must not (30 checks).
- **Every experiment model** (75 checks), as described in section 5.

Result: **285 of 285 checks passed.**

## 3. Seven corrections the checker forced, and one convention it disclosed

Every one of these was in the prose rather than in an answer, which is the argument for checking prose at all. None of the 50 numeric answers was wrong.

1. **The tension term of a budding vesicle.** The worked example in *Bilayer Elasticity, Curvature and Tension* said that σ·4π*R*² at a cellular tension of 0.03 mN/m and *R* = 40 nm is "20 *k*ʙ*T*, negligible", and 2000 *k*ʙ*T* at 400 nm. Recomputing gives **147 *k*ʙ*T*** and **14 700 *k*ʙ*T*** — a factor of seven out, found while writing the check rather than after it. The example's conclusion survives (bending is radius-independent, tension is not, so small vesicles are the cheap ones), but the numbers it rests on were wrong and were corrected along with the word "negligible".
2. **The diffusion-limited off-rate.** The antibody example gave *k*_off = 74.7 s⁻¹ and a residence time of 13.4 ms at the Smoluchowski on-rate; the correct figures are **74.3 s⁻¹** and **13.45 ms**.
3. **The ratio between the two residence times.** Stated as a factor of 760; it is **757**, which is simply 7.5676 × 10⁸ over 10⁶.
4. **The randomness parameter near stall.** The note and the matching lab game both said the parameter rises to 15.1; at 2.3 pN with the course's *k*ʙ*T* it is **14.8**. The 15.1 was a survival from the prototype that used 4.114 pN·nm — exactly the failure mode section 1 is about.
5. **The supersaturation needed for 10 pN.** Stated as about 700-fold; it is **706-fold**.
6. **The lamellipodial filament density.** Stated as about 29 filaments per micrometre; 285 filaments over a 10 µm front is **28.5**, which is also what makes the quoted 35 nm spacing come out right.
7. **The diffusion-limited dissociation time in the core text.** "About 13 ms" became **13.5 ms**, to match the corrected example.

**The disclosed convention.** The course quotes the Zimm–Bragg mean helical run length at the midpoint as σ^(−1/2), which is the familiar textbook form: 31.62 residues at σ = 10⁻³. The transfer-matrix count — *N*θ divided by *N*·dlnλ/dlnσ — gives **1 + σ^(−1/2)**, or 32.62. The two differ by exactly one residue, which is whether the nucleating residue is counted inside the run it starts. The checker verifies the transfer-matrix value, records the one-residue difference as a check of its own, and then accepts the course's figure on that stated basis. The note itself now says so in its own text, and LIMITATIONS records it. This is a convention, not an error, and it is written down rather than smoothed over.

## 4. The lab games

Ten games, one per topic, each a slider round plus a sort, match or order round.

For every slider the checker recomputes the target by the independent route of section 2, then searches the game's own grid for the position closest to the independently computed answer, and requires that position to score at least 0.9 on the game's own scoring rule while the starting position scores below 0.9. A game that could be solved by leaving the dial alone, or whose target sat outside the reachable grid, would fail.

The 42 list items are **not** computations and are not presented as verified by computation. A sort item is checked for being assigned to a bin that exists, a match pair for the right-hand side being unique across the round (so the matching has one solution), and an order round for its steps being distinct. The classification itself — that a buried salt bridge is far above thermal energy, that cholesterol opposes whichever phase it is in, that a 70 pN measurement is reporting the tether — rests on the sources and on the reasoning in the rounds' own explanations, and the report says so rather than counting those 42 items as recomputed numbers.

## 5. The three experiments

Each runs a real computation in the browser, and each is rebuilt in Python by a different route.

1. **`gouy-chapman-linearisation`** (topic *Electrostatics, Screening and the Poisson–Boltzmann Equation*). The exact planar double-layer potential ψ(*x*) = (2*k*ʙ*T*/*e*)·ln[(1+*g*e^−κx)/(1−*g*e^−κx)], with *g* = tanh(*e*ψ₀/4*k*ʙ*T*), is compared point by point with ψ₀e^−κx at 601 points over six Debye lengths, at surface potentials of 10, 25, 50 and 100 mV. The worst relative error is **0.3154 %, 1.9648 %, 7.7683 % and 29.7323 %**, and the Grahame surface-charge ratio is **1.0063, 1.0399, 1.1654 and 1.7621**. The checker rebuilds the profile with NumPy on the same grid, verifies that the linearisation overestimates at **every** one of the 601 points at every potential above 10 mV — so the error is one-sided and cannot be averaged away — and confirms that the error is under one per cent only where the surface sits at a third of a thermal voltage.
2. **`wlc-fjc-persistence-bias`** (topic *Polymer Elasticity and Force Spectroscopy*). Twelve noiseless Marko–Siggia points from 20 % of the contour length up to 50, 70, 85 or 95 %, fitted with the freely-jointed-chain Langevin model. The browser uses a golden-section search with a fixed 200 iterations, so the result is portable; the checker uses **SciPy's own bounded minimiser** with `xatol=1e-12` and the two agree to better than 10⁻⁶ nm. The recovered persistence length is **39.740, 35.623, 34.284 and 34.220 nm** against a true 50, a bias of **−20.52 %, −28.75 %, −31.43 % and −31.56 %**. Two controls make the claim a measurement rather than an artefact: fitting the worm-like chain to its own data recovers **50.000000 nm**, and the last two conditions differ by under a tenth of a nanometre, which is what "the bias saturates" means — more high-force data does not repair the wrong model.
3. **`motor-load-velocity`** (topic *Motor Proteins, Stepping and Load*). A two-state stepper with *k*₊ = 100 s⁻¹, *k*₋⁰ = 1 s⁻¹ and an 8 nm step, at loads of 0, 1, 2 and 2.3 pN against a stall force of **2.3695931936898385 pN**. The velocity is **792.000, 744.138, 409.929 and 101.202 nm/s**; the randomness parameter **1.0202, 1.1501, 2.9031 and 14.8099**; the backward fraction **0.99 %, 6.53 %, 32.78 % and 46.62 %**. The checker rebuilds all four quantities from the rate constants, verifies that the velocity is exactly zero at the stall force, and confirms the headline claim numerically: the first piconewton is **42.2 %** of the stall force and costs **6.04 %** of the speed.

## 6. What the sources do and do not support

Two sources, both open, both cited by numbered section, both read on 2026-12-12:

- **Tokmakoff, *Concepts in Biophysical Chemistry*** (University of Chicago, Chemistry LibreTexts). Every page states that it "is shared under a CC BY-NC-SA 4.0 license and was authored, remixed, and/or curated by Andrei Tokmakoff". The 23 numbered chapters and their section titles were read verbatim from the book's own compiled print edition (`batch.libretexts.org`, `chem-292487`, compiled 2025-03-09), because the long section URLs are refused by this environment's fetch proxy.
- ***Biophysics 241: Membrane Biology*** (University of California, Davis, Physics LibreTexts). Its pages state that the material is "shared under a CC BY 4.0 license and was authored, remixed, and/or curated by LibreTexts", with the tags `license:ccby` and `licenseversion:40`. Section titles for chapters 1–6 were read verbatim from the chapter pages. **Chapter 5 numbers its sections with a leading zero** (5.01–5.13) on the pages themselves, and the course reproduces that rather than tidying it away; the course test asserts it.

Neither book is a problem book, and neither states the particular numbers this course computes. Four of the ten topics therefore carry a note saying the subject is not named in a section title, and in each case the note says what the citation is for: the surface-tension coefficient used to price hydrophobic burial, the numerical values of the bending and area expansion moduli, the two-state stepping model whose stall force is computed, and the photon-counting limit on localisation precision. In each case the citation gives the surrounding physics and the number is recomputed in the verification script from its stated value. The remaining six topics are covered at section level by one or both books.

Wording, examples, questions, lab games and experiments are original throughout.
