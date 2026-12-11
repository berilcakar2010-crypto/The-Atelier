import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Analytical Chemistry Units 2–3: equilibrium, titration and spectroscopy. */
export const anchB: NoteSpec[] = [
  {
    id: 'anch-u2-2-1',
    title: 'Equilibrium Calculations, Buffers and Activity',
    core: r`**An equilibrium calculation is a set of simultaneous equations, and the usual shortcuts are approximations to it.** The exact treatment of a weak acid has mass balance, charge balance and the equilibrium constants, and reduces to a quadratic: for 1.00 mM acetic acid with $K_a = 1.75\times10^{-5}$,

$$x^2 + K_ax - K_aC = 0 \implies x = 1.238\times10^{-4}\ \text{M},\qquad \mathrm{pH} = 3.907$$

The familiar $x = \sqrt{K_aC}$ gives pH 3.878, which is 0.03 units off — small here, and not small at lower concentrations, because the approximation assumes the acid is barely ionised and this one is 12 % ionised.

**A buffer resists pH change, and how well it does so is computable.** The Henderson–Hasselbalch equation gives the pH:

$$\mathrm{pH} = pK_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}$$

so 0.100 M acetic acid with 0.150 M acetate sits at $4.76 + \log 1.5 = 4.936$. What the equation does not give is **buffer capacity**, the derivative of added strong base with respect to pH:

$$\beta = 2.303\,C_{\text{total}}\frac{K_a[\mathrm{H^+}]}{(K_a+[\mathrm{H^+}])^2}$$

which for this buffer is 0.138 mol L⁻¹ per pH unit. Capacity is maximal at pH = p$K_a$, where it equals $0.576\,C_{\text{total}}$, and falls to about a third of that one pH unit away — which is the real reason for the "within one unit of the p$K_a$" rule.

**Ionic strength changes equilibrium constants, and the correction is not optional above about 0.01 M.** The thermodynamic constant is written in activities, $a_i = \gamma_ic_i$, and the Debye–Hückel limiting law gives

$$\log\gamma_i = -0.509\,z_i^2\sqrt{I},\qquad I = \tfrac12\sum c_iz_i^2$$

A 0.0500 M solution of Na₂SO₄ has $I = 0.150$ M. For a doubly charged ion at $I = 0.0100$ M the limiting law gives $\gamma = 0.626$, so an activity-based constant and a concentration-based one differ by a factor of about 2.5 for a reaction involving two such ions. **Charge enters squared**, which is why calcium and sulfate misbehave where sodium and chloride barely do.

**The limiting law is a limit.** It is good below about $I = 0.01$ M, is roughly a third too large at $I = 0.1$ M, and fails outright in sea water, where extended equations with ion-size parameters or specific-interaction models are needed. Analytical practice usually sidesteps the whole problem by swamping every sample and standard with an inert salt, so that the activity coefficients are wrong by the same factor everywhere and cancel.`,
    terms: [
      ['Buffer capacity', 'The amount of strong acid or base a litre of buffer absorbs per unit pH change, maximal at pH = pKa.'],
      ['Activity', 'The effective concentration that appears in a thermodynamic equilibrium constant, equal to the concentration times an activity coefficient.'],
      ['Ionic strength', 'Half the sum of concentration times charge squared over all ions, which is what activity coefficients depend on.'],
      ['Debye–Hückel limiting law', 'log γ = −0.509 z²√I for water at 298 K, valid below about I = 0.01 M.'],
      ['Ladder diagram', 'A one-dimensional sketch of which species dominates at which pH or potential, used to decide what to solve before solving it.'],
    ],
    math: [
      [r`\beta = 2.303\,C_{\text{total}}\frac{K_a[\mathrm{H^+}]}{(K_a+[\mathrm{H^+}])^2}`, 'Buffer capacity as a function of pH.'],
      [r`\log\gamma_i = -0.509\,z_i^2\sqrt{I},\qquad I = \tfrac12\sum c_iz_i^2`, 'The Debye–Hückel limiting law and the ionic strength it depends on.'],
    ],
    example: {
      title: 'Why "within one pH unit of the pKa" is a real rule',
      q: 'A 0.250 M acetate buffer is needed at pH 5.76, one unit above its pKa. How much capacity is lost?',
      a: r`At pH = p$K_a$ the capacity is $0.576\times0.250 = 0.144$ mol L⁻¹ per unit. One pH unit away the fraction $K_a[\mathrm{H^+}]/(K_a+[\mathrm{H^+}])^2$ falls from $1/4$ to $10/121$, so the capacity falls to 0.0476 — about a third. Two units away it is 0.0226 $C_{\text{total}}$, about a fortieth of the total concentration, and the buffer is a weak acid solution with a name.`,
    },
    pitfall: ['“The Henderson–Hasselbalch equation tells you how good a buffer is.”', 'It tells you the pH and nothing else. Two buffers at pH 4.76 — one 0.010 M in each component, one 1.0 M in each — have identical Henderson–Hasselbalch arithmetic and capacities differing by a factor of a hundred. Capacity depends on the total concentration and on how close the pH is to the pKa, and only the second of those appears in the equation. The equation also assumes the acid and base concentrations are what you added, which fails for dilute buffers near the extremes of pH, where the water itself contributes.'],
    extension: ['Why analytical chemists swamp samples with inert salt', 'Every equilibrium constant that matters is written in activities, and every activity coefficient depends on the total ionic strength of the solution — which differs between a standard, a blank and a real sample. Rather than compute each coefficient with a theory that is only valid at low ionic strength, the standard trick is to add a large excess of an inert electrolyte, typically 0.1 M KNO₃ or a prepared buffer of defined ionic strength, to everything. The activity coefficients are then set by the added salt and are the same in every solution, so they cancel between standard and sample and the measurement becomes a comparison of concentrations after all. This is why potentiometric methods specify an ionic strength adjuster, why complexation titrations are run in a buffer of stated composition, and why a result obtained this way is a concentration rather than an activity — which matters when the question is biological, since a cell responds to activity.'],
    checks: [
      { p: 'A buffer is 0.100 M in acetic acid (pKa 4.76) and 0.150 M in acetate. What is its pH?', hint: 'Henderson–Hasselbalch.', num: 4.9361, tol: 0.008, why: '4.76 + log(0.150/0.100) = 4.76 + 0.176 = 4.936.' },
      { p: 'What is the buffer capacity of that solution, in mol L⁻¹ per pH unit?', hint: '2.303·C_total·Ka[H⁺]/(Ka+[H⁺])².', num: 0.13816, tol: 0.003, why: 'With C_total = 0.250 M, Ka = 1.74 × 10⁻⁵ and [H⁺] = 1.16 × 10⁻⁵, β = 0.138 — close to the maximum 0.144 because the pH is near the pKa.' },
    ],
    qs: [
      nq('application', 'What is the ionic strength of a 0.0500 M solution of Na₂SO₄, in M?', 0.150, 0.002, r`$I = \tfrac12(0.100\times1^2 + 0.0500\times2^2) = 0.150$ M. The doubly charged sulfate contributes twice what its concentration suggests.`, 'Ionic strength'),
      nq('application', 'By the Debye–Hückel limiting law, what is the activity coefficient of a doubly charged ion at an ionic strength of 0.0100 M?', 0.62601, 0.004, r`$\log\gamma = -0.509\times4\times0.100 = -0.2036$, so $\gamma = 0.626$.`, 'Debye–Hückel limiting law'),
      nq('application', 'What is the pH of 1.00 mM acetic acid (Ka = 1.75 × 10⁻⁵), solved exactly?', 3.9072, 0.008, r`$x^2+K_ax-K_aC = 0$ gives $x = 1.238\times10^{-4}$ M and pH 3.907; the √(KaC) shortcut gives 3.878.`, 'Activity'),
      mc('concept', 'Why is buffer capacity greatest when the pH equals the pKa?', [
        ['Because the acid and base forms are equally abundant, so neither runs out first', 'Correct — the capacity term Ka[H⁺]/(Ka+[H⁺])² is maximal there.'],
        ['Because the Henderson–Hasselbalch equation is exact at that point', 'Its accuracy does not depend on the ratio in that way.'],
        ['Because the activity coefficients are closest to one there', 'Activity has nothing to do with it.'],
        ['Because the total concentration is highest there', 'The total concentration is whatever you made it.'],
      ], 'What happens to the minority species as the ratio moves away from one?', 'Buffer capacity'),
      mc('transfer', 'A solubility product measured in pure water is used to predict solubility in sea water. What goes wrong?', [
        ['The high ionic strength lowers the activity coefficients, so the salt is more soluble than predicted', 'Correct — this is the salt effect, and it is large for multiply charged ions.'],
        ['Nothing, since Ksp is a thermodynamic constant', 'The constant is in activities; the prediction was in concentrations.'],
        ['The salt is less soluble, because the common ions suppress dissolution', 'A common-ion effect is a separate issue and not what ionic strength does.'],
        ['The temperature difference dominates', 'Not at a fixed temperature.'],
      ], 'Which form of the constant is independent of the medium?', 'Activity'),
      mc('interpretation', 'A method specifies “adjust all solutions to 0.10 M in KNO₃”. What is that for?', [
        ['To fix the activity coefficients so they cancel between standards and samples', 'Correct — this is an ionic strength adjuster.'],
        ['To buffer the pH of the solutions', 'KNO₃ has no buffering action.'],
        ['To increase the solubility of the analyte', 'Any such effect is incidental.'],
        ['To provide a conductive path for the measurement', 'Sometimes a side benefit, but not the purpose.'],
      ], 'What varies between a standard and a real sample that this would control?', 'Ionic strength'),
    ],
  },
  {
    id: 'anch-u2-2-2',
    title: 'Titration Curves and Equivalence Points',
    core: r`**A titration curve is an equilibrium calculation repeated at every volume, and its shape is what makes the method work.** Titrate 50.00 mL of 0.1000 M acetic acid with 0.1000 M NaOH. Before the equivalence point the solution is a buffer, so at 90 % titrated the pH is $pK_a + \log(0.9/0.1) = 4.757+0.954 = 5.711$. At the equivalence point all the acid has become acetate at 0.0500 M, which hydrolyses:

$$[\mathrm{OH^-}] = \sqrt{K_bC} = \sqrt{(5.71\times10^{-10})(0.0500)} = 5.35\times10^{-6},\qquad \mathrm{pH} = 8.728$$

**The equivalence point of a weak-acid titration is not pH 7**, and choosing an indicator that changes at 7 would end the titration early.

**Sharpness comes from the logarithm, not from chemistry.** For 0.1000 M strong acid against 0.1000 M strong base, going from 99.9 % to 100.1 % titrated moves the pH from 4.301 to 9.699 — 5.40 units for two parts in a thousand of titrant. That is why a visual indicator works at all. Dilute both to 0.001 M and the same two parts per thousand move the pH by only about 1.4 units, which is why very dilute titrations need an instrument.

**Complexation titrations are run with a conditional constant, because the ligand is a weak acid.** EDTA titrates most metals 1:1 with a formation constant of $10^{8}$–$10^{18}$, but only the fully deprotonated Y⁴⁻ form binds, and its fraction $\alpha_{\mathrm{Y}^{4-}}$ depends strongly on pH. The usable constant is

$$K'_f = \alpha_{\mathrm{Y}^{4-}}K_f$$

so calcium with $K_f = 5.0\times10^{10}$ at pH 10, where $\alpha = 0.35$, has $K'_f = 1.75\times10^{10}$ — still sharp. At pH 7, where $\alpha$ is about $5\times10^{-4}$, it is $2.5\times10^{7}$, and the end point softens visibly. **The pH is a variable of the titration, not a detail of the recipe.**

**A redox titration's equivalence potential is a weighted mean of the two standard potentials.** For Fe²⁺ titrated with Ce⁴⁺, both one-electron couples, the equivalence potential is $(E^\circ_{\mathrm{Fe}}+E^\circ_{\mathrm{Ce}})/2 = (0.767+1.70)/2 = 1.23$ V. With unequal electron counts the mean is weighted by them, and when protons are involved the potential depends on pH as well — which is why permanganate titrations specify the acid and its concentration.`,
    terms: [
      ['Equivalence point', 'The volume at which the titrant has exactly consumed the analyte, defined by stoichiometry.'],
      ['End point', 'The volume at which the indicator or instrument signals completion, which is what you actually observe.'],
      ['Conditional formation constant', 'A formation constant corrected for the fraction of the ligand in its binding form at the working pH.'],
      ['Titration error', 'The difference between the end point and the equivalence point, the dominant systematic error of titrimetry.'],
      ['Equivalence potential', 'The potential at the equivalence point of a redox titration, a weighted mean of the two standard potentials.'],
    ],
    math: [
      [r`\mathrm{pH} = pK_a + \log\frac{n_{\text{titrated}}}{n_{\text{remaining}}}`, 'The buffer region of a weak-acid titration.'],
      [r`K'_f = \alpha_{\mathrm{Y}^{4-}}K_f`, 'The conditional formation constant of an EDTA titration.'],
    ],
    example: {
      title: 'Choosing an indicator by calculation rather than by habit',
      q: '50.00 mL of 0.1000 M acetic acid is titrated with 0.1000 M NaOH. Is phenolphthalein (8.0–9.6) or methyl red (4.4–6.2) the right indicator?',
      a: r`The equivalence pH is 8.73, inside phenolphthalein's range and nearly two units above methyl red's. Methyl red would change colour around 90 % titrated, giving a 10 % error. The usual advice to use phenolphthalein for a weak acid is not habit: it follows from $\sqrt{K_bC}$.`,
    },
    pitfall: ['“The equivalence point is where the indicator changes colour.”', 'The equivalence point is defined by stoichiometry and the end point by the indicator, and the difference between them is the titration error — usually the largest systematic error in a titration. For a well-chosen indicator it is a fraction of a per cent; for a badly chosen one it can be ten per cent, as methyl red would be above. The error is also systematic in a particular direction, so it does not average out over replicates, and it is measured by titrating a known amount, not by repeating the unknown.'],
    extension: ['Why a potentiometric end point beats a visual one, and when it does not', 'A visual indicator reports when a dye has changed colour, which happens over roughly ±1 pH unit around its own pKa, and which the eye judges differently in a yellow sample than in a clear one. A pH or redox electrode reports the potential continuously, so the end point can be located as the maximum of the first derivative or the zero of the second — a construction that needs no indicator, works in coloured and turbid samples, and can be automated. The gain is real but bounded: the derivative is noisy, so locating it well needs closely spaced points near the end point, and a Gran plot, which linearises the data on either side of the equivalence point and extrapolates, is often more precise than differentiating. Where a potentiometric end point genuinely fails is in a titration whose reaction is slow: the electrode tracks the solution faithfully, and the solution has not finished reacting, so the apparent end point moves with the titration rate. That failure is invisible in a single titration and shows up as a drift when the stirring rate is changed.'],
    checks: [
      { p: '50.00 mL of 0.1000 M acetic acid (Ka = 1.75 × 10⁻⁵) is titrated with 0.1000 M NaOH. What is the pH at the equivalence point?', hint: 'Acetate at 0.0500 M, hydrolysing with Kb = Kw/Ka.', num: 8.728, tol: 0.015, why: '[OH⁻] = √(5.71 × 10⁻¹⁰ × 0.0500) = 5.35 × 10⁻⁶, so pH = 8.73 — not 7.' },
      { p: 'What is the pH of that solution when it is 90.0 % titrated?', hint: 'The buffer region.', num: 5.7112, tol: 0.015, why: 'pKa + log(0.9/0.1) = 4.757 + 0.954 = 5.711.' },
    ],
    qs: [
      nq('application', 'Calcium has K_f = 5.0 × 10¹⁰ with EDTA, and α(Y⁴⁻) = 0.35 at pH 10. What is the conditional formation constant, as a multiple of 10¹⁰?', 1.75, 0.03, r`$K'_f = 0.35\times5.0\times10^{10} = 1.75\times10^{10}$, still large enough for a sharp end point.`, 'Conditional formation constant'),
      nq('application', 'Fe²⁺ (E° = 0.767 V) is titrated with Ce⁴⁺ (E° = 1.70 V), both one-electron couples. What is the equivalence potential, in V?', 1.2335, 0.004, r`For equal electron counts the equivalence potential is the mean: $(0.767+1.70)/2 = 1.23$ V.`, 'Equivalence potential'),
      nq('application', 'For 50.00 mL of 0.1000 M strong acid against 0.1000 M strong base, by how many pH units does the pH change between 99.9 % and 100.1 % titrated?', 5.3979, 0.03, r`pH 4.301 to 9.699: a 5.40-unit jump for two parts per thousand of titrant.`, 'Equivalence point'),
      mc('concept', 'Why is the equivalence point of a weak-acid titration above pH 7?', [
        ['Because the solution at that point is the salt of a weak acid, which hydrolyses', 'Correct — acetate is a base.'],
        ['Because excess titrant has already been added', 'By definition none has.'],
        ['Because weak acids are incompletely titrated', 'They are completely titrated at the equivalence point.'],
        ['Because carbon dioxide dissolves from the air', 'That would push the pH down, and is a separate error.'],
      ], 'What species is present at the equivalence point?', 'Equivalence point'),
      mc('transfer', 'An EDTA titration of magnesium gives a soft, drifting end point. What is the first thing to check?', [
        ['The pH, because the conditional constant depends steeply on it', 'Correct — magnesium’s K_f is modest, so it needs a high pH.'],
        ['The titrant concentration, which must be wrong', 'A wrong concentration shifts the volume, not the sharpness.'],
        ['The indicator’s expiry date', 'Worth checking eventually, but not first.'],
        ['The stirring rate, which controls mixing', 'Relevant for slow reactions, not for a soft equilibrium end point.'],
      ], 'What variable enters K′_f?', 'Conditional formation constant'),
      mc('interpretation', 'A standardisation of NaOH against potassium hydrogen phthalate gives 0.1024 M, while the supplier states 0.1000 M. What should be used?', [
        ['The standardised value, because the titration measures this bottle against a primary standard', 'Correct — that is what standardisation is for.'],
        ['The supplier’s value, which is traceable', 'Less traceable than your own titration against a primary standard.'],
        ['The mean of the two', 'Averaging a measurement with a label is not a method.'],
        ['Neither, since a 2.4 % disagreement invalidates the titration', 'A 2.4 % disagreement is entirely ordinary for stored base, which absorbs CO₂.'],
      ], 'What does a standardisation establish?', 'Titration error'),
    ],
  },
  {
    id: 'anch-u3-3-1',
    title: 'Beer’s Law and the Absorbance Worth Measuring',
    core: r`**Beer's law is a statement about a logarithm, and that is where its limits come from.** Absorbance is defined as $A = -\log T = -\log(P/P_0)$, and for a dilute absorbing species

$$A = \varepsilon bc$$

with $\varepsilon$ the molar absorptivity in L mol⁻¹ cm⁻¹. A species with $\varepsilon = 6130$ at $5.00\times10^{-5}$ M in a 1.00 cm cell gives $A = 0.3065$, which is $10^{-0.3065} = 49.4$ % transmittance. The law is linear in concentration *because* the absorbance is logarithmic in transmittance, and the transmittance is what the instrument actually measures.

**There is an absorbance worth measuring, and it is near 0.4.** If the dominant noise is a constant uncertainty in transmittance $s_T$, the relative concentration error is

$$\frac{s_c}{c} = \frac{0.434\,s_T}{T\log T}$$

which blows up at both ends — at low absorbance because the signal is a small difference between two large numbers, at high absorbance because almost no light arrives. Differentiating gives a minimum at $A = 1/\ln 10 = 0.434$. At $A = 0.3065$ with $s_T = 0.0050$ the relative error is 1.43 %; at $A = 0.01$ it is over 20 %, and at $A = 2.5$ it is worse again. **Dilute a too-strong sample; concentrate a too-weak one.** The rule of thumb "work between 0.1 and 1" is this curve.

**Beer's law fails for reasons that are chemical, instrumental and both.** Chemically, it assumes the absorbing species does not change with concentration: dimerisation, protonation or complexation all bend the curve, and the bend is not a defect of the law but a change of analyte. Instrumentally, **polychromatic light** bends it, because the measured absorbance is a transmittance-weighted average across the bandwidth and the low-absorptivity wavelengths dominate what gets through; that is why measurements are made at an absorption maximum, where $\varepsilon$ varies least with wavelength.

**Stray light sets the ceiling, and the ceiling is lower than people think.** If a fraction $s$ of the light reaching the detector never passed through the sample, the measured absorbance is

$$A_{\text{meas}} = -\log\frac{T+s}{1+s}$$

With only 0.10 % stray light, a true absorbance of 3.00 reads 2.699 — a 10 % error on a number that looks precise. No absorbance much above 2 should be trusted on a single-monochromator instrument, whatever the display shows.`,
    terms: [
      ['Absorbance', 'The negative logarithm of the transmittance, which is linear in concentration and in path length.'],
      ['Molar absorptivity', 'The absorbance per unit concentration per unit path length, a property of the species and the wavelength.'],
      ['Photometric error', 'The concentration uncertainty that follows from the instrument’s transmittance noise, minimal near A = 0.434.'],
      ['Stray light', 'Light reaching the detector without passing through the sample, which caps the measurable absorbance.'],
      ['Polychromatic light', 'A finite spectral bandwidth, which makes the measured absorbance a weighted average and so bends Beer’s law.'],
    ],
    math: [
      [r`A = -\log\frac{P}{P_0} = \varepsilon bc`, 'Beer’s law, with absorbance defined from the transmittance.'],
      [r`\frac{s_c}{c} = \frac{0.434\,s_T}{T\log T}`, 'Relative concentration error from a constant transmittance uncertainty.'],
    ],
    example: {
      title: 'A sample that reads 2.8',
      q: 'A coloured solution reads A = 2.80 on an instrument with 0.10 % stray light. What should be done, and what is the reading worth?',
      a: r`Dilute it tenfold and measure again near $A = 0.3$. The 2.80 reading is not trustworthy: with $s = 0.001$, a true absorbance of 3.00 reads 2.699, so a reading of 2.80 could correspond to anything from about 2.9 upwards, and the photometric error at that transmittance is large as well. The dilution costs a volumetric step with a 0.2 % uncertainty and buys a reading in the useful range.`,
    },
    pitfall: ['“Beer’s law broke down, so the method is no good at high concentration.”', 'Three different things get called a breakdown and they have different fixes. If the analyte is dimerising or protonating, the chemistry has changed and the fix is chemical — buffer the solution, or calibrate over the range you will use. If the bandwidth is too wide for the band, the fix is instrumental: narrow the slit or move to the absorption maximum. If stray light is taking over above A ≈ 2, nothing can be fixed at that absorbance and the sample must be diluted. Calling all three "non-linearity" and fitting a quadratic hides which one is happening.'],
    extension: ['Why the useful absorbance range depends on what kind of noise dominates', 'The 0.434 optimum assumes the uncertainty in transmittance is constant — true of an older instrument limited by the readout or by amplifier noise. Two other regimes behave differently. If the limiting noise is shot noise in the photon count, the uncertainty in T goes as √T and the optimum moves up to about A = 0.9, with a broad flat minimum stretching from roughly 0.3 to 2. If the limiting noise is fluctuation of the source or of cell positioning, the uncertainty is proportional to T and the relative concentration error falls monotonically with absorbance, so the highest measurable absorbance is best and the limit is set by stray light alone. A modern diode-array instrument on a strongly absorbing sample is usually in the shot-noise regime, which is why its specifications claim a usable range to A = 2 while an old filter photometer was honestly quoted as 0.1 to 1. The practical consequence is that the "best" absorbance is an instrument property, and the way to find it is to measure the same standard at several dilutions and see where the relative standard deviation is smallest.'],
    checks: [
      { p: 'A species with ε = 6130 L mol⁻¹ cm⁻¹ is measured at 5.00 × 10⁻⁵ M in a 1.00 cm cell. What is its absorbance?', hint: 'A = εbc.', num: 0.3065, tol: 0.003, why: '6130 × 1.00 × 5.00 × 10⁻⁵ = 0.3065, comfortably in the useful range.' },
      { p: 'What percentage of the light is transmitted at that absorbance?', hint: 'T = 10⁻ᴬ.', num: 49.374, tol: 0.08, why: '10⁻⁰·³⁰⁶⁵ = 0.494, so 49.4 % — a little over half the light is absorbed.' },
    ],
    qs: [
      nq('application', 'With a constant transmittance uncertainty of 0.0050, what is the relative concentration error at A = 0.3065, in per cent?', 1.4339, 0.03, r`$s_c/c = 0.434\times0.0050/(0.4937\times0.3065) = 0.0143$, so 1.43 %.`, 'Photometric error'),
      nq('application', 'At what absorbance is that error smallest?', 0.43429, 0.003, r`Differentiating gives $A = 1/\ln 10 = 0.434$, which is where the rule of thumb comes from.`, 'Photometric error'),
      nq('application', 'An instrument passes 0.10 % stray light. What absorbance does it report for a sample whose true absorbance is 3.00?', 2.6994, 0.01, r`$-\log[(10^{-3}+0.001)/1.001] = 2.699$, a 10 % error.`, 'Stray light'),
      mc('concept', 'Why does a finite spectral bandwidth bend Beer’s law?', [
        ['Because the measured transmittance averages wavelengths of different absorptivity, and the weakly absorbed ones dominate what reaches the detector', 'Correct — the average is taken in transmittance, not in absorbance.'],
        ['Because wider slits admit more stray light', 'A separate effect, and not what polychromatic error means.'],
        ['Because the detector responds differently to different wavelengths', 'Accounted for by the blank.'],
        ['Because the sample scatters short wavelengths more', 'Scattering is a separate interference.'],
      ], 'In which quantity is the average taken?', 'Polychromatic light'),
      mc('transfer', 'A calibration curve is linear to 1.0 and then bends towards the concentration axis. Which explanation is instrumental rather than chemical?', [
        ['Stray light, which caps the measurable absorbance', 'Correct — it is a property of the monochromator, not of the analyte.'],
        ['Dimerisation of the analyte at higher concentration', 'Chemical.'],
        ['Protonation shifting the absorption maximum', 'Chemical.'],
        ['Complexation with a buffer component', 'Chemical.'],
      ], 'Which cause would persist with a different analyte?', 'Stray light'),
      mc('interpretation', 'A supplier quotes a spectrophotometer’s “photometric range: 0 to 3.0 A”. What does that figure describe?', [
        ['The range the electronics can display, not the range in which a reading is accurate', 'Correct — accuracy near 3 A is limited by stray light.'],
        ['The range over which Beer’s law has been verified', 'Beer’s law verification depends on the analyte.'],
        ['The range over which the relative concentration error is below 1 %', 'That range is much narrower.'],
        ['The dynamic range of the detector in photons per second', 'Not what an absorbance figure states.'],
      ], 'What limits accuracy at the top of that range?', 'Stray light'),
    ],
  },
  {
    id: 'anch-u3-3-2',
    title: 'Atomic Absorption, Emission and Photoluminescence',
    core: r`**Atomic absorption works because almost every atom is in its ground state, and emission works because a few are not.** Atomise a sample in a flame at 2500 K and ask what fraction of sodium atoms sits in the excited state responsible for the 589 nm line. With a degeneracy ratio of 2,

$$\frac{N_1}{N_0} = \frac{g_1}{g_0}e^{-\Delta E/k_BT} = 2e^{-9.77} = 1.14\times10^{-4}$$

so 114 atoms per million are excited. **Absorption therefore samples essentially the whole population and is insensitive to temperature; emission samples one part in ten thousand and is exquisitely sensitive to it.** Differentiating that exponential gives $\mathrm{d}\ln N_1/\mathrm{d}\ln T = \Delta E/k_BT = 9.77$, so a 1 % drift in flame temperature changes the emission by nearly 10 % and the absorption by almost nothing.

**That single number explains the division of labour between the methods.** Flame atomic absorption is robust, cheap and good to about 1 % without much care. Flame emission needs the flame controlled far more tightly — or needs a much hotter source, which is what an inductively coupled plasma at 7000 K provides: there the excited fraction is percent-scale, every element emits strongly, and sixty elements can be determined at once. The cost of the hotter source is ionisation interference, because an argon plasma also ionises the analyte.

**Photoluminescence is more sensitive than absorption because it measures a signal against darkness.** An absorption measurement compares two large light intensities and looks for a small difference; a fluorescence measurement looks for photons where there should be none. The emitted power is

$$F = \phi\,P_0(1-10^{-\varepsilon bc}) \approx 2.303\,\phi\,P_0\varepsilon bc$$

so for a quantum yield of 0.25 and $A = 0.015$, the fraction absorbed is 0.0339 and 0.849 % of the incident power comes back out as fluorescence — a signal that can be amplified, where the 3.4 % dip in the transmitted beam cannot. Fluorescence routinely reaches detection limits one to three orders of magnitude below absorption for the same species.

**But the linearity is bought by the approximation.** The expansion $1-10^{-A} \approx 2.303A$ is what makes fluorescence linear in concentration, and it overestimates the absorbed fraction by 5.87 % already at $A = 0.050$. Above about $A = 0.05$ the calibration bends, and **self-absorption** — re-absorption of the emitted light by the sample itself — bends it further and eventually turns it over, so that a very concentrated fluorophore emits *less* than a dilute one. A fluorescence calibration must therefore be run in the dilute regime and the sample diluted into it, which is the opposite of the instinct that more analyte gives more signal.`,
    terms: [
      ['Excited-state fraction', 'The Boltzmann population of the upper level relative to the ground state, which is tiny at flame temperatures and is why absorption and emission behave differently.'],
      ['Ionisation interference', 'Loss of signal when a hot source ionises the analyte, removing atoms from the population being measured.'],
      ['Quantum yield', 'The fraction of absorbed photons re-emitted as luminescence.'],
      ['Self-absorption', 'Re-absorption of emitted light by the sample, which bends and eventually reverses a luminescence calibration.'],
      ['Inductively coupled plasma', 'An argon plasma at around 7000 K, hot enough to excite most elements and to ionise many of them.'],
    ],
    math: [
      [r`\frac{N_1}{N_0} = \frac{g_1}{g_0}e^{-\Delta E/k_BT}`, 'The Boltzmann population that distinguishes absorption from emission.'],
      [r`F = \phi\,P_0\left(1-10^{-\varepsilon bc}\right) \approx 2.303\,\phi\,P_0\varepsilon bc`, 'Luminescence power and the approximation that makes it linear.'],
    ],
    example: {
      title: 'Why the same flame suits one method and not the other',
      q: 'A flame’s temperature drifts by 1 % during a run. What happens to a sodium determination by absorption, and by emission?',
      a: r`Absorption is almost unaffected: the ground-state population changes by about one part in ten thousand, because essentially every atom was in the ground state to begin with. Emission changes by $\Delta E/k_BT \approx 9.8$ %, because the excited fraction depends exponentially on temperature. The same instability that is invisible in one method is the dominant error in the other.`,
    },
    pitfall: ['“Fluorescence is more sensitive, so use a concentrated sample to get a bigger signal.”', 'Fluorescence intensity rises linearly with concentration only while the absorbance is small, because the linearity comes from expanding 1 − 10⁻ᴬ. At A = 0.05 the linear expression is already 5.9 % high, and as the sample becomes optically dense the front of the cell absorbs everything, the emission comes from a thin layer the detector sees poorly, and self-absorption removes photons on the way out. The calibration bends over and then turns down, so a reading can correspond to two concentrations. Dilute until a further dilution halves the signal, and work there.'],
    extension: ['What the hotter source in an ICP buys, and what it costs', 'Raising the source from a 2500 K flame to a 7000 K argon plasma raises the excited fraction for a sodium-like transition from about 10⁻⁴ to of order 10⁻¹, which is why an ICP sees almost every element in emission while a flame sees the alkali metals and little else. It also removes most of the chemical interferences that plague flames, because refractory oxides do not survive at 7000 K. The costs are specific. Ionisation now competes with excitation: an easily ionised element like sodium is substantially ionised in the plasma, so atoms disappear from the neutral emission and the calibration becomes sensitive to the total concentration of easily ionised elements in the sample — the easily-ionised-element effect, usually handled by matrix matching or by an internal standard. The spectra are also far richer, because every element emits many lines from several ionisation states, so spectral overlap becomes the limiting interference and a high-resolution spectrometer becomes necessary. An ICP is a better atomiser and a harder spectrometer.'],
    checks: [
      { p: 'At 2500 K, what fraction of sodium atoms occupies the excited state of the 589 nm line, with a degeneracy ratio of 2? Give the answer as a multiple of 10⁻⁴.', hint: 'The Boltzmann factor, with ΔE = hc/λ.', num: 1.1417, tol: 0.02, why: 'ΔE/k_BT = 9.77, so N₁/N₀ = 2e⁻⁹·⁷⁷ = 1.14 × 10⁻⁴: 114 atoms per million.' },
      { p: 'By what percentage does that excited fraction change per 1 % rise in flame temperature, to first order — that is, what is its logarithmic sensitivity d ln N₁/d ln T?', hint: 'The logarithmic derivative of the Boltzmann factor is ΔE/k_BT.', num: 9.771, tol: 0.05, why: 'd ln N₁/d ln T = ΔE/k_BT = 9.77, so emission intensity moves nearly ten times as fast as the temperature. The exact finite change for a full 1.0 % rise is 10.16 %, because the exponential curves upward; the sensitivity is the slope, not the step.' },
    ],
    qs: [
      nq('application', 'At that temperature, how many sodium atoms per million are NOT in the ground state?', 114.16, 0.5, r`$N_1/(N_0+N_1) = 1.1417\times10^{-4}/1.000114 = 1.1416\times10^{-4}$, so about 114 per million — which is why absorption measures essentially the whole population.`, 'Excited-state fraction'),
      nq('application', 'A fluorophore with a quantum yield of 0.25 is measured at an absorbance of 0.015. What percentage of the incident power is emitted as fluorescence?', 0.84873, 0.01, r`The absorbed fraction is $1-10^{-0.015} = 0.0339$, and $0.25\times0.0339 = 0.849$ %.`, 'Quantum yield'),
      nq('application', 'By what percentage does the linear approximation 2.303A overestimate the absorbed fraction at A = 0.050?', 5.8669, 0.05, r`$2.303\times0.050 = 0.11513$ against an exact $1-10^{-0.050} = 0.10875$, which is 5.87 % high.`, 'Self-absorption'),
      mc('concept', 'Why is atomic absorption much less sensitive to flame temperature than atomic emission?', [
        ['Because the ground-state population it measures is nearly the whole population, which temperature barely changes', 'Correct — the excited fraction is of order 10⁻⁴.'],
        ['Because absorption measurements are made more quickly', 'Timing is not the issue.'],
        ['Because the hollow-cathode lamp stabilises the flame', 'The lamp has no such effect.'],
        ['Because absorption does not depend on the Boltzmann distribution at all', 'It does; the point is that the dependence is weak.'],
      ], 'What fraction of atoms does each method sample?', 'Excited-state fraction'),
      mc('transfer', 'An ICP determination of trace copper reads low when the sample is high in sodium. What is the likely cause?', [
        ['Easily ionised sodium is shifting the plasma’s ionisation balance', 'Correct — this is the easily-ionised-element effect.'],
        ['Sodium is absorbing the copper emission', 'Self-absorption applies to the same species, not a different one.'],
        ['The copper is precipitating with sodium', 'No such chemistry at these concentrations.'],
        ['The plasma is too cold to atomise copper', 'A 7000 K plasma atomises copper completely.'],
      ], 'What else does a 7000 K plasma do besides excite?', 'Ionisation interference'),
      mc('interpretation', 'A fluorescence calibration rises, flattens and then falls as concentration increases. What should be reported?', [
        ['Only the linear low-concentration portion, with samples diluted into it', 'Correct — the curve is two-valued above the turnover.'],
        ['A quadratic fit over the whole range', 'A quadratic cannot represent a two-valued relationship.'],
        ['The turnover concentration as the method’s upper limit of linearity', 'The limit of linearity is well below the turnover.'],
        ['The whole curve, since it is reproducible', 'Reproducible and unusable are compatible.'],
      ], 'Can two concentrations give the same reading?', 'Self-absorption'),
    ],
  },
  {
    id: 'anch-u4-4-1',
    title: 'Plate Theory, Retention and Resolution',
    core: r`**A separation is described by three numbers, and only the third one answers the question you care about.** For a peak eluting at $t_r$ on a column whose unretained solute comes out at $t_m$, the **retention factor**

$$k = \frac{t_r-t_m}{t_m}$$

says how many times longer the solute spent in the stationary phase than in the mobile phase: $t_r = 8.46$ min with $t_m = 1.20$ min gives $k = 6.05$. **Selectivity** $\alpha = k_2/k_1$ says how differently the column treats two solutes. Neither says whether the peaks are separated, because that also depends on how wide they are.

**Plate theory turns peak width into a count.** A Gaussian peak's width is related to a number of theoretical plates:

$$N = 5.54\left(\frac{t_r}{w_{1/2}}\right)^2$$

so a peak at 8.46 min with a half-height width of 0.26 min corresponds to $N = 5865$. A plate is not a physical object; it is a unit of the variance a column adds per unit length, and $N$ is just a dimensionless way of saying how narrow the peaks are relative to their retention time. The useful statement is that band variance grows with distance, so peak width grows as $\sqrt{L}$ while retention time grows as $L$ — which is why longer columns resolve better, and why they do so slowly.

**Resolution is the number that decides whether a separation worked.**

$$R = \frac{2(t_{r,2}-t_{r,1})}{w_1+w_2}$$

Two peaks at 8.46 and 8.94 min with baseline widths 0.44 and 0.46 min give $R = 1.067$: visibly two peaks, but overlapping enough that integrating either one is a judgement call. **$R = 1.5$ is the conventional target** because it leaves about 0.3 % overlap for equal peaks.

**Resolution improves as the square root of everything, which is the central economic fact of chromatography.** Since $R \propto \sqrt{N}$, raising $R$ from 1.067 to 1.5 needs $N$ multiplied by $(1.5/1.067)^2 = 1.98$ — from 5865 to 11 600 plates — and since $N \propto L$ at fixed conditions, that means doubling a 30.0 m column to 59.3 m, roughly doubling the run time too. Changing the **selectivity** instead, by changing the stationary phase or the mobile phase, moves $R$ linearly and is almost always the better move. Chromatographers buy longer columns when they have run out of chemistry.`,
    terms: [
      ['Retention factor', 'The ratio of time spent in the stationary phase to time spent in the mobile phase, (t_r − t_m)/t_m.'],
      ['Selectivity', 'The ratio of two retention factors, which measures how differently the column treats two solutes.'],
      ['Plate number', 'A dimensionless measure of peak narrowness, N = 5.54(t_r/w½)², proportional to column length.'],
      ['Resolution', 'Twice the retention difference divided by the sum of the baseline widths; 1.5 is the conventional target.'],
      ['Band broadening', 'The growth of peak variance with distance travelled, which makes width grow as the square root of length.'],
    ],
    math: [
      [r`k = \frac{t_r-t_m}{t_m},\qquad N = 5.54\left(\frac{t_r}{w_{1/2}}\right)^2`, 'Retention factor and plate number from a chromatogram.'],
      [r`R = \frac{2(t_{r,2}-t_{r,1})}{w_1+w_2} \propto \sqrt{N}`, 'Resolution, and why it improves only as the square root of column length.'],
    ],
    example: {
      title: 'Two ways to reach R = 1.5',
      q: 'A pair of peaks is resolved at R = 1.067 on a 30.0 m column. How much longer a column would reach 1.5, and what is the alternative?',
      a: r`$N$ must rise by $(1.5/1.067)^2 = 1.98$, so the column must be 59.3 m and the run takes about twice as long. Alternatively, raising the selectivity $\alpha$ from, say, 1.06 to 1.09 moves $R$ by a comparable amount through the $(\alpha-1)/\alpha$ term at no cost in time. The second route requires knowing some chemistry about the solutes; the first requires only a purchase order.`,
    },
    pitfall: ['“The peaks were not separated, so the column has too few plates.”', 'Resolution depends on three factors that multiply: a plate term √N, a selectivity term (α − 1)/α and a retention term k/(1 + k). If α is 1.00 — the column cannot tell the two solutes apart at all — then no number of plates separates them, and a column of infinite length gives R = 0. Likewise if k is near zero, both solutes come out with the solvent and the retention term kills the resolution regardless of N. Diagnose which term is small before buying plates: compute k and α from the chromatogram first.'],
    extension: ['Why peak width grows as the square root of length, and what that implies for a very long column', 'Band broadening is a random-walk process: each solute molecule makes a large number of independent transfers between the mobile and stationary phases, and the spread in the number of transfers grows as the square root of the total. The variance in position therefore grows linearly with distance, so the standard deviation — the peak width — grows as √L while the mean position grows as L. The plate number N = (t_r/σ_t)² consequently grows linearly in L, and resolution as √L. The practical consequence is brutal: tripling a column triples the run time and improves resolution by only 73 %. It also means a very long column eventually stops helping for a different reason. The pressure needed rises linearly with length, and at some point the mobile phase must be driven so hard that the optimum flow rate is unreachable, so the plates per metre fall and the gain stops being even √L. Capillary gas chromatography escapes this because an open tube has almost no flow resistance, which is why 100 m GC columns exist and 100 m HPLC columns do not.'],
    checks: [
      { p: 'A peak elutes at 8.46 min on a column whose unretained solute elutes at 1.20 min. What is the retention factor?', hint: '(t_r − t_m)/t_m.', num: 6.05, tol: 0.02, why: '(8.46 − 1.20)/1.20 = 6.05: the solute spends six times as long in the stationary phase as in the mobile one.' },
      { p: 'That peak has a width at half height of 0.26 min. How many theoretical plates does the column have?', hint: 'N = 5.54(t_r/w½)².', num: 5865.5, tol: 15, why: '5.54 × (8.46/0.26)² = 5865, a typical figure for a 30 m capillary column.' },
    ],
    qs: [
      nq('application', 'Two peaks elute at 8.46 and 8.94 min with baseline widths of 0.44 and 0.46 min. What is the resolution?', 1.0667, 0.008, r`$R = 2(8.94-8.46)/(0.44+0.46) = 1.07$, short of the conventional target of 1.5.`, 'Resolution'),
      nq('application', 'How many plates would be needed to raise that resolution to 1.50, at the same selectivity and retention?', 11599, 40, r`$N \propto R^2$, so $5865\times(1.50/1.0667)^2 = 11\,600$ plates.`, 'Plate number'),
      nq('application', 'The column is 30.0 m long. How long a column would deliver that plate count, in m?', 59.326, 0.3, r`$N \propto L$, so $30.0\times1.978 = 59.3$ m — and about twice the run time.`, 'Band broadening'),
      mc('concept', 'Why does resolution improve only as the square root of column length?', [
        ['Because peak width grows as √L while retention time grows as L', 'Correct — band variance accumulates linearly with distance.'],
        ['Because the selectivity falls as the column lengthens', 'Selectivity is a property of the phases, not the length.'],
        ['Because longer columns are packed less uniformly', 'A practical issue, not the reason for the square root.'],
        ['Because the mobile phase slows down in a longer column', 'Flow is set independently.'],
      ], 'How does band variance accumulate with distance?', 'Band broadening'),
      mc('transfer', 'Two solutes co-elute with α = 1.00 on a 30 m column. What will a 60 m column achieve?', [
        ['Nothing, because resolution is proportional to (α − 1)/α, which is zero', 'Correct — no plate count separates solutes the phase cannot distinguish.'],
        ['A resolution of about 1.4, since N doubles', 'The plate term is multiplied by a selectivity term of zero.'],
        ['Resolution of about 0.7', 'Still zero.'],
        ['Resolution that depends on the retention factor alone', 'The selectivity term dominates by being zero.'],
      ], 'Which of the three factors in the resolution equation is zero here?', 'Selectivity'),
      mc('interpretation', 'A method validation reports “N = 12 000 plates, meets specification”. What does that establish about the separation?', [
        ['Only that the peaks are narrow; whether the analytes are resolved needs the resolution', 'Correct — N says nothing about selectivity.'],
        ['That any pair of analytes on that column will be resolved to R = 1.5', 'Only if the selectivity is adequate.'],
        ['That the column is correctly packed and the method is fit for purpose', 'Fitness for purpose is a resolution question.'],
        ['That the retention factors are in the optimal range', 'N is independent of k.'],
      ], 'Which number in the resolution equation has been reported?', 'Resolution'),
    ],
  },
  {
    id: 'anch-u4-4-2',
    title: 'Optimising a Separation',
    core: r`**There is a flow rate that gives the narrowest peaks, and it comes from three effects pulling in two directions.** The plate height $H = L/N$ — the length of column needed per plate, which you want small — depends on the mobile-phase velocity $u$ as

$$H = A + \frac{B}{u} + Cu$$

The $A$ term is **multipath** broadening: molecules take routes of different length through the packing, which costs variance regardless of speed. The $B/u$ term is **longitudinal diffusion**: the longer a band sits in the column, the more it spreads, so going faster helps. The $Cu$ term is **mass-transfer resistance**: a molecule needs time to move into and out of the stationary phase, and if the mobile phase sweeps past faster than that exchange, the band smears.

**Minimising it is one line of calculus.** With $A = 0.15$ mm, $B = 12.0$ mm² s⁻¹ and $C = 0.012$ s,

$$u_{\text{opt}} = \sqrt{B/C} = 31.6\ \text{mm s}^{-1},\qquad H_{\min} = A + 2\sqrt{BC} = 0.909\ \text{mm}$$

which on a 30.0 m column gives 33 000 plates. Run the same column at 60 mm s⁻¹ and $H$ rises to 1.07 mm, a 15.1 % loss of plates for twice the speed — which is often an excellent trade, and is exactly the calculation behind "fast chromatography".

**The three terms are what each design decision attacks.** Smaller, more uniform particles cut $A$; this is why HPLC moved from 10 µm to sub-2 µm particles, and why it needed much higher pressures to do so. An open capillary has no packing at all, so $A$ vanishes — the reason capillary GC outperforms packed GC by an order of magnitude in plates. A thinner stationary-phase film cuts $C$, at the cost of sample capacity. Choosing hydrogen over nitrogen as a GC carrier gas raises $B$ (faster diffusion), which moves $u_{\text{opt}}$ up and flattens the curve, so the separation can be run fast without much penalty.

**When the retention factors span too wide a range, no single condition works, and that is what gradients are for.** The resolution of an isothermal or isocratic run is good only for solutes with $k$ roughly between 1 and 10: below that they crowd the solvent peak, above that they come out late, broad and flat. A mixture spanning volatilities or polarities cannot satisfy both ends at once — the **general elution problem**. A temperature programme in GC, or a solvent gradient in HPLC, continuously lowers the retention of whatever is still on the column, so each solute elutes with an effective $k$ in the useful range. The cost is reproducibility: retention times now depend on the programme, the equilibration and the instrument's gradient delay, which is why gradient methods transfer between laboratories less reliably than isocratic ones.`,
    terms: [
      ['Plate height', 'The column length per theoretical plate, H = L/N, which is minimal at one particular flow rate.'],
      ['Multipath broadening', 'Variance from solute molecules taking different-length routes through the packing: the A term.'],
      ['Longitudinal diffusion', 'Spreading along the column axis, worse at low flow rates: the B/u term.'],
      ['Mass-transfer resistance', 'Broadening because exchange with the stationary phase takes time: the Cu term.'],
      ['General elution problem', 'The impossibility of giving every solute in a wide mixture a useful retention factor under one fixed condition.'],
    ],
    math: [
      [r`H = A + \frac{B}{u} + Cu`, 'The van Deemter equation: three broadening mechanisms against velocity.'],
      [r`u_{\text{opt}} = \sqrt{B/C},\qquad H_{\min} = A + 2\sqrt{BC}`, 'The optimum velocity and the best plate height it delivers.'],
    ],
    example: {
      title: 'What twice the speed costs',
      q: 'A column has A = 0.15 mm, B = 12.0 mm²/s and C = 0.012 s. It is run at 60 mm/s rather than the optimum. What is lost?',
      a: r`The optimum is 31.6 mm/s with $H = 0.909$ mm; at 60 mm/s, $H = 0.15+0.20+0.72 = 1.07$ mm. Plates fall by 15.1 %, so resolution falls by about 8 %, and the run takes about half as long. If the separation had $R = 1.8$ to spare, this is a good trade; if it had 1.5, it is not.`,
    },
    pitfall: ['“Slower is always better in chromatography, because the solutes have more time to equilibrate.”', 'Below the optimum velocity the B/u term takes over: the band sits in the column long enough to spread by diffusion, and the peaks get wider, not narrower. The van Deemter curve has a genuine minimum, and running at a third of the optimum velocity is about as damaging as running at three times it. The intuition that more time helps comes from the C term, which is real but is only one of three, and the one that dominates at high speed rather than low.'],
    extension: ['Why sub-2-micron particles needed a new generation of instruments', 'The A term scales with the particle diameter and the C term with its square, so halving the particle size cuts the plate height substantially and also moves the optimum velocity up — a 1.8 µm packing has its minimum around three times the velocity of a 5 µm one, and a flatter curve besides, so it can be run fast with little penalty. The price is pressure. Flow resistance goes as the inverse square of the particle diameter, so the same linear velocity through 1.8 µm particles needs roughly eight times the pressure of 5 µm particles, which is why ultra-high-performance liquid chromatography runs at 1000 bar where conventional HPLC ran at 150. That pressure brings its own physics: viscous heating along the column creates a radial temperature gradient that broadens peaks, the mobile phase compresses enough to matter for retention, and the extra-column volume of the instrument — tubing, injector, detector cell — must shrink in proportion or it will dominate the variance of the very narrow peaks the column now delivers. A sub-2-micron column installed on an old instrument usually performs worse than the 5 µm column it replaced, for exactly that reason.'],
    checks: [
      { p: 'A column has A = 0.15 mm, B = 12.0 mm² s⁻¹ and C = 0.012 s. At what mobile-phase velocity is the plate height smallest, in mm/s?', hint: '√(B/C).', num: 31.623, tol: 0.08, why: '√(12.0/0.012) = √1000 = 31.6 mm/s.' },
      { p: 'What is the plate height there, in mm?', hint: 'A + 2√(BC).', num: 0.90895, tol: 0.004, why: '0.15 + 2√(0.144) = 0.15 + 0.759 = 0.909 mm.' },
    ],
    qs: [
      nq('application', 'How many plates does a 30.0 m column of that kind deliver at its optimum velocity?', 33005, 60, r`$N = L/H = 30\,000/0.909 = 33\,000$ plates.`, 'Plate height'),
      nq('application', 'What is the plate height of that column at 60 mm/s, in mm?', 1.07, 0.004, r`$0.15 + 12.0/60 + 0.012\times60 = 0.15+0.20+0.72 = 1.07$ mm; the C term now dominates.`, 'Mass-transfer resistance'),
      nq('application', 'By what percentage does the plate count fall at that velocity compared with the optimum?', 15.052, 0.08, r`$1 - 0.909/1.07 = 0.151$, so 15.1 % fewer plates for half the run time.`, 'Plate height'),
      mc('concept', 'Why does running a column too slowly broaden the peaks?', [
        ['Because longitudinal diffusion has more time to spread the band', 'Correct — this is the B/u term.'],
        ['Because the stationary phase saturates', 'Saturation is a capacity issue, independent of velocity.'],
        ['Because the multipath term grows at low velocity', 'The A term is velocity-independent.'],
        ['Because the detector integrates for longer', 'Detector integration does not widen a peak in time units.'],
      ], 'Which term in the van Deemter equation blows up as u → 0?', 'Longitudinal diffusion'),
      mc('transfer', 'Switching a GC from nitrogen to hydrogen carrier gas lets the same separation run three times faster with little loss. Why?', [
        ['Hydrogen’s higher diffusivity raises B, which moves the optimum velocity up and flattens the curve', 'Correct — the minimum shifts and broadens.'],
        ['Hydrogen reduces the multipath term', 'A does not depend on the carrier gas.'],
        ['Hydrogen reacts with the stationary phase to reduce retention', 'It does not, and that would change selectivity, not speed.'],
        ['Hydrogen has lower viscosity, so more plates fit in the column', 'Lower viscosity helps the pressure, not the plate height.'],
      ], 'Which van Deemter coefficient depends on diffusivity?', 'Longitudinal diffusion'),
      mc('interpretation', 'A gradient HPLC method transfers to another laboratory and every retention time is 0.4 min later. What is the most likely cause?', [
        ['A different gradient delay volume in the second instrument', 'Correct — the solvent composition reaches the column later, and this is the classic gradient transfer problem.'],
        ['A different column chemistry', 'That would change the order and spacing, not shift everything equally.'],
        ['An error in the mobile-phase preparation', 'That would change selectivity too.'],
        ['A detector calibration difference', 'Detection does not affect retention time.'],
      ], 'What is instrument-specific about a gradient that is not about an isocratic run?', 'General elution problem'),
    ],
  },
];
