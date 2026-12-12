import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Analytical Chemistry Units 5–6: mass spectrometry and electroanalysis. */
export const anchC: NoteSpec[] = [
  {
    id: 'anch-u5-5-1',
    title: 'Ion Sources, Mass Analysers and Resolving Power',
    core: r`**A mass spectrometer does three things in sequence, and the choice at each stage is a separate decision.** The source makes ions; the analyser sorts them by mass-to-charge ratio; the detector counts them. The source decides what survives: **electron ionisation** at 70 eV fragments a molecule richly, which identifies it and destroys it, and works only for things that can be put into the gas phase. **Electrospray** sprays ions out of a liquid at atmospheric pressure, leaves large molecules intact and multiply charged, and so put proteins and liquid chromatography within reach of mass spectrometry.

**Resolving power is one number with a precise consequence.** Defined as $R = m/\Delta m$, it says what mass difference the instrument can separate. Carbon monoxide and dinitrogen both have nominal mass 28, but their exact masses are 27.994915 and 28.006148 u, differing by 0.011233:

$$R = \frac{27.99491}{0.01123} = 2492$$

A quadrupole with unit resolution — $\Delta m = 1$ u across its range, so $R = 200$ at $m/z$ 200 and 1000 at $m/z$ 1000 — cannot tell them apart. A time-of-flight or orbital-trap instrument at $R = 30\,000$ separates them easily, and at that resolving power an **exact mass** becomes an elemental formula, because only a few combinations of C, H, N and O land within a few parts per million of a measured value. Five parts per million at $m/z$ 500 is 0.0025 u, which is the whole basis of formula assignment.

**Each analyser sorts by a different physical principle, and each has a characteristic failure.** A **quadrupole** passes one $m/z$ at a time through an oscillating field: cheap, robust, fast, unit resolution, and ideal for monitoring a few known ions. A **time-of-flight** analyser accelerates all ions through the same potential and times their flight, so $t \propto \sqrt{m/z}$ — a factor of $\sqrt{2}$ between $m/z$ 500 and 1000. Accelerated through 5.00 kV, an $m/z$ 500 singly charged ion reaches 43.9 km s⁻¹ and crosses a 1.000 m flight tube in 22.8 µs, which is why a TOF can record a full spectrum thousands of times a second. Its resolving power is limited by the spread in starting positions and energies, which is what a reflectron corrects. An **ion trap** stores ions and ejects them in sequence, which makes tandem experiments easy and space-charge effects unavoidable.

**For elemental analysis the source is a plasma, and the interference is polyatomic.** An **ICP-MS** ionises nearly everything in an argon plasma and reaches parts-per-trillion detection limits. Its characteristic problem is that argon makes polyatomic ions of its own: ⁴⁰Ar¹⁶O⁺ sits on ⁵⁶Fe⁺, ⁴⁰Ar⁺ on ⁴⁰Ca⁺, ⁴⁰Ar³⁵Cl⁺ on ⁷⁵As⁺. **These are resolution problems, not chemistry problems**, and they are solved either by resolving power (a high-resolution instrument separates ArO from Fe at $R \approx 2500$) or by a collision cell that reacts the interferent away.`,
    terms: [
      ['Electron ionisation', 'Ionisation by 70 eV electrons, which fragments extensively and gives reproducible library-searchable spectra for volatile compounds.'],
      ['Electrospray ionisation', 'Ionisation from a sprayed liquid at atmospheric pressure, which preserves large molecules and produces multiply charged ions.'],
      ['Resolving power', 'm/Δm: the mass difference an analyser can separate, which decides whether an exact mass can be measured.'],
      ['Exact mass', 'A mass measured precisely enough to constrain the elemental formula, typically to a few parts per million.'],
      ['Polyatomic interference', 'An ion of the same nominal mass as the analyte formed from the plasma gas or matrix, the characteristic problem of ICP-MS.'],
    ],
    math: [
      [r`R = \frac{m}{\Delta m}`, 'Resolving power, and what it must exceed to separate two ions.'],
      [r`t = L\sqrt{\frac{m}{2zeV}}`, 'Flight time in a time-of-flight analyser: proportional to the square root of m/z.'],
    ],
    example: {
      title: 'Choosing an analyser from the question',
      q: 'Two problems: (a) monitor three known pesticides in a thousand water samples; (b) identify an unknown metabolite from its formula. Which analyser for each?',
      a: r`(a) A quadrupole in selected-ion monitoring: it dwells on three masses, so the duty cycle and therefore the sensitivity are high, and unit resolution is sufficient because the compounds are known and chromatographically separated. (b) A high-resolution instrument — orbital trap or TOF — because the answer is an exact mass to a few parts per million, and no amount of signal from a quadrupole substitutes for resolving power.`,
    },
    pitfall: ['“Higher resolving power always means a better measurement.”', 'Resolving power is bought with duty cycle, dynamic range or cost, and sometimes all three. A quadrupole dwelling on three ions collects signal from them for a third of the time each; a high-resolution instrument scanning a full spectrum collects each ion for a tiny fraction of the time, so for a known target at trace level the low-resolution instrument is often ten times more sensitive. Resolving power answers "what is this?"; duty cycle answers "how little of it can I see?". The second question is the more common one in routine analysis, which is why quadrupoles still outnumber everything else.'],
    extension: ['Why an exact mass constrains a formula, and where that argument runs out', 'The nuclides have masses that are not integers and not in simple ratios: ¹H is 1.00783, ¹²C is exactly 12 by definition, ¹⁴N is 14.00307 and ¹⁶O is 15.99491. A nominal mass of 180 can be reached by many combinations, but their exact masses differ in the third or fourth decimal place, so a measurement good to 5 ppm — 0.0009 u at m/z 180 — usually leaves one or two candidates. The argument weakens quickly with mass, because the number of formulas within a fixed mass window grows roughly as the cube of the nominal mass while the window grows only linearly: at m/z 180 a 5 ppm window holds a handful of CHNO formulas, at m/z 500 it holds dozens, and at m/z 900 exact mass alone settles almost nothing. This is why high-resolution identification of large molecules relies on isotope pattern and fragmentation as well, and why the honest output of such an experiment is a ranked list of candidate formulas with a mass error for each, not a formula.'],
    checks: [
      { p: 'Carbon monoxide (27.994915 u) and dinitrogen (28.006148 u) are both nominally 28. What resolving power is needed to separate them?', hint: 'm/Δm, with m the lower mass.', num: 2492.1, tol: 4, why: '27.99491/0.011233 = 2492, well beyond a quadrupole and easy for a high-resolution instrument.' },
      { p: 'An instrument measures mass to 5.0 ppm. What is its mass uncertainty at m/z 500.0000, in u?', hint: 'Parts per million of the mass.', num: 0.0025, tol: 2e-5, why: '500 × 5.0 × 10⁻⁶ = 0.0025 u, which is what makes formula assignment possible at this mass.' },
    ],
    qs: [
      nq('application', 'In a time-of-flight analyser, by what factor is the flight time of an m/z 1000 ion longer than that of an m/z 500 ion of the same charge?', 1.41421, 0.002, r`$t \propto \sqrt{m/z}$, so the ratio is $\sqrt{2} = 1.414$.`, 'Resolving power'),
      nq('application', 'A singly charged ion of m/z 500 is accelerated through 5.00 kV. How long does it take to cross a 1.000 m flight tube, in µs?', 22.764, 0.05, r`$v = \sqrt{2eV/m} = 43.9$ km/s, so $t = 1.000/43\,928 = 22.8$ µs.`, 'Resolving power'),
      nq('application', 'A quadrupole holds Δm = 1.0 u across its range. What is its resolving power at m/z 200?', 200, 1, r`$R = m/\Delta m = 200/1.0 = 200$. Resolving power rises with mass for such an instrument, which is the opposite of what a constant-R instrument does.`, 'Resolving power'),
      mc('concept', 'Why does electrospray ionisation suit large biomolecules when electron ionisation does not?', [
        ['Because it produces ions from solution without fragmenting them, and spreads the mass over several charges', 'Correct — multiple charging also brings large masses into the analyser’s range.'],
        ['Because it ionises at higher energy, which is needed for large molecules', 'The opposite: it is far gentler.'],
        ['Because it works only for ions already present in solution', 'It can ionise neutrals too.'],
        ['Because it gives library-searchable fragmentation patterns', 'That is the strength of electron ionisation.'],
      ], 'What happens to a protein at 70 eV?', 'Electrospray ionisation'),
      mc('transfer', 'An ICP-MS determination of iron at m/z 56 reads high in a sample containing much water. What is the likely cause?', [
        ['⁴⁰Ar¹⁶O⁺ from the plasma and the solvent, which is nominally 56', 'Correct — the classic polyatomic interference, removed by resolution or a collision cell.'],
        ['Iron oxide forming in the plasma', 'Oxides are destroyed at plasma temperatures.'],
        ['Doubly charged iron appearing at m/z 28', 'That would remove signal from 56, not add it.'],
        ['Water suppressing ionisation', 'That would read low.'],
      ], 'What else in the plasma has nominal mass 56?', 'Polyatomic interference'),
      mc('interpretation', 'A report gives a measured mass of 180.0631 and assigns C₉H₈N₂O₂ with “2 ppm error”. How much does that establish?', [
        ['A strong constraint at this mass, but one that should be confirmed by isotope pattern or fragmentation', 'Correct — at m/z 180 few formulas fit, but confirmation is still standard practice.'],
        ['The formula with certainty, since 2 ppm is beyond doubt', 'Mass accuracy constrains; it does not prove.'],
        ['Nothing, since many formulas fit any mass', 'At this mass the window is narrow.'],
        ['The structure of the compound', 'A formula is not a structure.'],
      ], 'How many CHNO formulas lie within 0.0004 u of this mass?', 'Exact mass'),
    ],
  },
  {
    id: 'anch-u5-5-2',
    title: 'Reading and Quantifying a Mass Spectrum',
    core: r`**An isotope pattern is a fingerprint of which elements are present, and it is arithmetic.** Chlorine is 75.76 % ³⁵Cl and 24.24 % ³⁷Cl, so any chlorine-containing ion shows an M+2 peak at $24.24/75.76 = 32.0$ % of M. Two chlorines give intensities in the ratio $1 : 2r : r^2$ with $r = 0.320$, so M+2 is 64.0 % of M and M+4 is 10.2 % — a pattern no one mistakes for anything else. Bromine, nearly 1:1, gives M and M+2 of equal height. Carbon is subtler: ¹³C is 1.07 % abundant, so an ion with ten carbons shows an M+1 peak at $10\times1.07/98.93 = 10.8$ % of M, and **counting carbons from the M+1 peak works up to about twenty**, beyond which the peak is too crowded by other contributions.

**The nitrogen rule follows from the masses of the nuclides and nothing else.** C, O, S and the halogens all have even nominal masses with even valences; H has an odd mass and odd valence; N has an even mass (14) and an odd valence (3). The consequence is that a molecule of C, H, O and the halogens always has an even nominal mass, and each nitrogen flips that: **an odd nominal molecular mass means an odd number of nitrogens.** A molecular ion at 151 with a CHNO formula therefore has one nitrogen, or three.

**Fragmentation tells you about structure, and losses are more informative than fragments.** A spectrum is read by differences: 15 from the molecular ion is a methyl, 18 is water, 28 is carbon monoxide or ethene, 31 is methoxy, 44 is carbon dioxide. Characteristic rearrangements are diagnostic — a McLafferty rearrangement needs a carbonyl and a $\gamma$-hydrogen and produces an even-electron ion of even mass from an odd one. **A fragment's absence is weak evidence, because fragmentation depends on energy**, and the same compound on two instruments at nominally the same 70 eV can give visibly different relative intensities.

**Quantitation needs an internal standard, and the best one is the analyte itself.** Ion yields drift with source cleanliness, matrix and time, so the ratio of analyte to a co-injected standard is far more stable than either signal. An **isotopically labelled** analogue is nearly ideal: it has the same chemistry, the same extraction recovery and the same ionisation efficiency, and differs only in mass. Add 5.00 µg of a labelled standard, measure an analyte-to-standard ratio of 0.650, and the sample contained $0.650\times5.00 = 3.25$ µg — with no calibration curve, no recovery correction and no matrix matching. **Isotope dilution is the most accurate quantitative technique in analytical chemistry** for this reason, and its limits are the purity of the label, exchange of the label with the sample, and the cost of the standard.`,
    terms: [
      ['Isotope pattern', 'The relative intensities of M, M+1, M+2 … set by natural isotopic abundances, which identify chlorine, bromine, sulfur and the carbon count.'],
      ['Nitrogen rule', 'An odd nominal molecular mass implies an odd number of nitrogens, a consequence of nuclide masses and valences.'],
      ['Neutral loss', 'The mass difference between the molecular ion and a fragment, usually more diagnostic than the fragment mass itself.'],
      ['Isotope dilution', 'Quantitation against an isotopically labelled analogue of the analyte, which corrects recovery and ionisation together.'],
      ['Selected-ion monitoring', 'Dwelling on a few chosen masses instead of scanning, which raises sensitivity at the cost of generality.'],
    ],
    math: [
      [r`\frac{I_{M+2}}{I_M} = n\frac{a_{37}}{a_{35}}\ \text{(one Cl: 0.320; two: }2r = 0.640)`, 'Isotope ratios from binomial combination of abundances.'],
      [r`c_{\text{analyte}} = \frac{I_{\text{analyte}}}{I_{\text{standard}}}\,c_{\text{standard}}`, 'Isotope-dilution quantitation.'],
    ],
    example: {
      title: 'Identifying an element from two peak heights',
      q: 'A molecular ion cluster shows M, M+2 and M+4 at relative intensities 100, 64 and 10. What does that establish?',
      a: r`Two chlorines. One chlorine gives M+2 at 32 % and no M+4; two give $1 : 2(0.320) : (0.320)^2 = 100 : 64 : 10.2$, which is what is observed. Bromine would give 100 : 97; one bromine and one chlorine would give 100 : 130 : 31. The pattern is determined entirely by natural abundances and the binomial theorem, so it is read off rather than fitted.`,
    },
    pitfall: ['“The expected fragment is missing, so the compound cannot be present.”', 'Relative fragment intensities depend on the internal energy distribution, which depends on the source temperature, the electron energy, the pressure and the age of the filament. The same compound run on two instruments both set to 70 eV can differ by a factor of two in a given ratio, and a weak diagnostic fragment can disappear entirely in a dirty source. Positive identification rests on the fragments that are present at the right masses, on the molecular ion and its isotope pattern, and ideally on a retention time matched against a standard run the same day. An absence is evidence only when the same instrument shows the fragment clearly for a standard at the same concentration.'],
    extension: ['Why isotope dilution is the most accurate quantitative method available, and what still limits it', 'Every step between the sample and the signal can lose analyte — extraction, clean-up, transfer, derivatisation, ionisation — and every one of them loses the labelled standard in the same proportion, because the standard is chemically the same substance. Once the standard is added and equilibrated, the ratio of the two is fixed no matter what fraction of the mixture survives to reach the detector, so recovery corrections, matrix effects and even partial sample loss cease to matter. That is why isotope dilution mass spectrometry underpins the certified values of most reference materials and is one of the few methods accepted as primary. Three things still limit it. The label must be isotopically pure and must not exchange: a deuterium label on an exchangeable position will swap with water and the standard will drift towards the analyte. Equilibration must be complete before any loss occurs, so the standard is added at the very first step, to the raw sample, not to the cleaned extract. And the measured ratio should be near one, because the uncertainty of a ratio grows steeply when one signal is much smaller than the other, so the amount of standard has to be chosen with the answer already roughly known.'],
    checks: [
      { p: 'Chlorine is 75.76 % ³⁵Cl and 24.24 % ³⁷Cl. For an ion containing one chlorine, what percentage of the M peak is the M+2 peak?', hint: 'The abundance ratio.', num: 31.996, tol: 0.08, why: '24.24/75.76 = 0.320, so M+2 is 32.0 % of M.' },
      { p: 'For an ion containing two chlorines, what percentage of the M peak is the M+2 peak?', hint: 'Binomial: 1 : 2r : r².', num: 63.992, tol: 0.15, why: '2 × 0.320 = 0.640, so M+2 is 64.0 % of M — and M+4 appears at 10.2 %.' },
    ],
    qs: [
      nq('application', 'A molecular ion of a compound containing only C, H, N and O appears at a nominal mass of 151. What is the smallest number of nitrogen atoms it can contain?', 1, 0.05, r`An odd nominal mass requires an odd number of nitrogens, so the smallest possibility is one.`, 'Nitrogen rule'),
      nq('application', '¹³C is 1.07 % abundant. For an ion with ten carbons, what percentage of the M peak is the M+1 peak?', 10.816, 0.08, r`$10\times1.07/98.93 = 10.8$ %, which is how a carbon count is read off a spectrum.`, 'Isotope pattern'),
      nq('application', '5.00 µg of an isotopically labelled standard is added and the analyte-to-standard ratio is measured as 0.650. How much analyte was present, in µg?', 3.25, 0.02, r`$0.650\times5.00 = 3.25$ µg, with no calibration curve and no recovery correction.`, 'Isotope dilution'),
      mc('concept', 'Why does an odd nominal molecular mass imply an odd number of nitrogens?', [
        ['Because nitrogen is the only common element with an even mass and an odd valence', 'Correct — every other common element pairs even with even or odd with odd.'],
        ['Because nitrogen has an odd atomic number', 'Atomic number is not what sets nominal mass parity here.'],
        ['Because ¹⁵N is appreciably abundant', 'It is 0.36 % abundant and irrelevant to the rule.'],
        ['Because nitrogen-containing compounds fragment differently', 'Fragmentation is not involved.'],
      ], 'Compare the mass and valence parities of C, H, O and N.', 'Nitrogen rule'),
      mc('transfer', 'A deuterium-labelled internal standard gives results that drift lower over a week of stored extracts. What should be suspected?', [
        ['Exchange of the label with protons in the solution', 'Correct — an exchangeable deuterium swaps out and the standard becomes the analyte.'],
        ['Decomposition of the analyte only', 'That would raise the ratio of standard to analyte, not lower it.'],
        ['Loss of standard during storage', 'Loss affects both equally once equilibrated.'],
        ['A drift in the detector gain', 'A ratio measurement is insensitive to gain.'],
      ], 'Where on the molecule was the label placed?', 'Isotope dilution'),
      mc('interpretation', 'A method reports pesticide residues using selected-ion monitoring of two ions per compound. What does the second ion provide?', [
        ['A confirmation that the signal is the intended compound, through its expected intensity ratio', 'Correct — the ratio is the identification criterion.'],
        ['A doubling of the sensitivity', 'It halves the dwell time on each, so sensitivity falls.'],
        ['A correction for matrix effects', 'That needs an internal standard, not a second ion.'],
        ['A measure of the resolving power', 'Not what two ions establish.'],
      ], 'What is checked between the two ion signals?', 'Selected-ion monitoring'),
    ],
  },
  {
    id: 'anch-u6-6-1',
    title: 'Potentiometry and Ion-Selective Electrodes',
    core: r`**A potentiometric measurement reads a logarithm, which is both its strength and its ceiling.** The cell potential of an ion-selective electrode follows the Nernst equation,

$$E = K + \frac{2.303RT}{z_iF}\log a_i$$

whose slope at 298.15 K is $2.303RT/F = 59.16$ mV per decade for a singly charged ion and half that, 29.58 mV, for a doubly charged one. Because the response is logarithmic, a single electrode covers four or five orders of magnitude of concentration — and because it is logarithmic, **precision is intrinsically poor**: a 1 mV error, which is about what a careful measurement achieves, is a 3.97 % error in a monovalent concentration, and twice that for a divalent ion. No amount of care turns potentiometry into a 0.1 % method.

**The slope depends on temperature, and the constant $K$ depends on things you cannot calculate.** At 310 K the slope is 61.51 mV per decade, so a pH meter calibrated at room temperature and used at body temperature reads wrong unless it is told the temperature. The constant $K$ contains the reference electrode potential, the internal reference, the asymmetry potential of the membrane and the **liquid junction potential** at the salt bridge — none of which is calculable to better than a millivolt or two. That is why an ISE is always calibrated against standards rather than used from theory, and why the calibration is repeated through the day.

**Selectivity is the real limitation, and it is quantified.** A real electrode responds to interferents as well, through the Nikolsky–Eisenman form

$$E = K + \frac{2.303RT}{z_iF}\log\left(a_i + \sum_j K_{ij}a_j^{z_i/z_j}\right)$$

A sodium electrode with $K_{\mathrm{Na,K}} = 1.0\times10^{-3}$ measuring $1.0\times10^{-4}$ M sodium in $1.0\times10^{-2}$ M potassium sees an apparent activity of $1.0\times10^{-4}+1.0\times10^{-5}$, a **10 % error** — from a selectivity coefficient that sounds excellent. The quantity that matters is $K_{ij}a_j/a_i$, the ratio of the interference to the signal, not $K_{ij}$ alone.

**An ISE measures activity, which is sometimes the right answer and sometimes not.** The electrode responds to $a_i = \gamma_ic_i$, so to report a concentration you must either know the activity coefficient or fix the ionic strength of standards and samples alike with an ionic-strength adjuster. For a clinical or environmental question the activity is often what matters — a cell responds to free calcium activity, not to total calcium — and the electrode's answer is then more useful than the total concentration a spectroscopic method would give. Blood electrolytes are used here because they are the clearest case where activity and total concentration diverge, and the numbers are about how the electrode behaves: this is not advice for any individual.`,
    terms: [
      ['Nernst slope', '2.303RT/zF, 59.16 mV per decade for a monovalent ion at 298.15 K, which sets the sensitivity of any potentiometric measurement.'],
      ['Liquid junction potential', 'An uncalculable potential of a millivolt or two at the salt bridge, which is why potentiometry is always calibrated.'],
      ['Selectivity coefficient', 'K_ij: how strongly an electrode responds to an interferent relative to the analyte.'],
      ['Ionic-strength adjuster', 'An inert salt added to standards and samples alike so that activity coefficients cancel.'],
      ['Asymmetry potential', 'The residual potential of a membrane with identical solutions on both sides, which drifts and so must be recalibrated.'],
    ],
    math: [
      [r`E = K + \frac{2.303RT}{z_iF}\log a_i`, 'The Nernst response of an ion-selective electrode.'],
      [r`E = K + \frac{2.303RT}{z_iF}\log\left(a_i + \sum_j K_{ij}a_j^{z_i/z_j}\right)`, 'The Nikolsky–Eisenman equation, which adds the interferents.'],
    ],
    example: {
      title: 'What a millivolt is worth',
      q: 'A fluoride electrode is read to ±1 mV. What relative uncertainty does that imply in the fluoride concentration?',
      a: r`The slope is 59.16 mV per decade, so 1 mV is $1/59.16 = 0.0169$ decades and the concentration ratio is $10^{0.0169} = 1.0397$: a 3.97 % uncertainty. A divalent electrode at the same 1 mV gives 8.1 %. This is the floor of the technique, and it is why potentiometry is used where range and selectivity matter rather than where precision does.`,
    },
    pitfall: ['“The selectivity coefficient is 10⁻³, so potassium cannot interfere with a sodium measurement.”', 'Interference is the product of the selectivity coefficient and the interferent’s activity, compared with the analyte’s. In blood, potassium is near 4 mM and sodium near 140 mM, so K_ij a_j /a_i is about 3 × 10⁻⁵ and the interference is negligible. In a dilute river water with 0.1 mM sodium and 10 mM potassium, the same electrode has a 10 % error. The coefficient is a property of the electrode; the interference is a property of the sample, and only the second one can be read off a result.'],
    extension: ['Why a pH electrode has to be calibrated with two buffers, and what each one fixes', 'A glass electrode’s response has two unknowns: the intercept, which contains the reference potentials, the asymmetry potential and the junction potential, and the slope, which should be the Nernstian 59.16 mV per decade at 298 K but is typically 95 to 100 % of it for a working electrode and falls as the glass ages. A single-buffer calibration fixes the intercept and assumes the theoretical slope, which is why a one-point calibration is accurate near the calibrating pH and drifts away from it — at pH 10 after calibrating at pH 7, a 2 % slope error is 0.06 pH units. Two buffers bracketing the measurement fix both, and the reported slope is the most useful diagnostic an electrode offers: below about 92 % the glass should be rehydrated or the electrode replaced, whatever its readings look like. A third buffer is worth measuring as a check rather than a calibration, because an electrode whose response is genuinely non-Nernstian cannot be fixed by fitting more points to a straight line.'],
    checks: [
      { p: 'What is the Nernst slope for a singly charged ion at 298.15 K, in mV per decade? Use R = 8.314 and F = 96485.', hint: '2.303RT/F.', num: 59.156, tol: 0.08, why: '2.303 × 8.314 × 298.15/96485 = 0.05916 V, the figure every potentiometric calculation starts from.' },
      { p: 'What is that slope at 310 K, in mV per decade?', hint: 'The slope is proportional to temperature.', num: 61.507, tol: 0.08, why: '59.16 × 310/298.15 = 61.51 mV: a pH meter must be told the temperature or it reads wrong.' },
    ],
    qs: [
      nq('application', 'What is the Nernst slope for a doubly charged ion at 298.15 K, in mV per decade?', 29.578, 0.04, r`The slope divides by the charge: $59.16/2 = 29.58$ mV per decade, which halves the sensitivity and doubles the relative error.`, 'Nernst slope'),
      nq('application', 'A sodium electrode with K(Na,K) = 1.0 × 10⁻³ measures 1.0 × 10⁻⁴ M Na⁺ in 1.0 × 10⁻² M K⁺. What is the percentage error in the apparent sodium activity?', 10.0, 0.15, r`The apparent activity is $1.0\times10^{-4}+10^{-3}\times10^{-2} = 1.1\times10^{-4}$, which is 10 % high.`, 'Selectivity coefficient'),
      nq('application', 'An electrode potential is read to ±1.0 mV. What relative uncertainty does that give in a monovalent ion’s concentration, in per cent?', 3.9691, 0.03, r`$10^{1.0/59.16}-1 = 0.0397$, so 3.97 %.`, 'Nernst slope'),
      mc('concept', 'Why must a potentiometric method be calibrated rather than used from theory?', [
        ['Because the constant term contains reference, asymmetry and junction potentials that cannot be calculated', 'Correct — the slope is theoretical, the intercept is not.'],
        ['Because the Nernst equation is only an approximation', 'It is exact for a reversible electrode; the intercept is the problem.'],
        ['Because the temperature is never known well enough', 'Temperature is measurable and correctable.'],
        ['Because the electrode consumes analyte during measurement', 'Potentiometry draws essentially no current.'],
      ], 'Which part of the Nernst response is calculable?', 'Liquid junction potential'),
      mc('transfer', 'A calcium ISE calibrated in dilute standards reads 20 % low in a high-ionic-strength brine. What is the cause?', [
        ['The activity coefficient of calcium is much lower in the brine, and the electrode reports activity', 'Correct — and the fix is an ionic-strength adjuster in both standards and samples.'],
        ['The electrode is responding to sodium instead', 'Possible but secondary; the activity effect is larger and more certain.'],
        ['The junction potential has reversed sign', 'A junction potential is a millivolt-scale effect.'],
        ['Calcium has precipitated as carbonate', 'That would be a real concentration change, not a reading error.'],
      ], 'What quantity does an electrode actually respond to?', 'Ionic-strength adjuster'),
      mc('interpretation', 'A pH meter calibration reports a slope of 88 % of theoretical. What should be done?', [
        ['Rehydrate or replace the electrode, because a non-Nernstian response cannot be calibrated away', 'Correct — the slope is the electrode’s health, and 88 % is failing.'],
        ['Accept it, since the calibration has already corrected for it', 'A two-point calibration fits the bad slope but the response is also non-linear.'],
        ['Recalibrate with a single buffer at the measurement pH', 'That hides the problem rather than fixing it.'],
        ['Adjust the temperature setting until the slope reads 100 %', 'Falsifying the temperature to fix the slope corrupts everything else.'],
      ], 'What does the slope report about the glass?', 'Asymmetry potential'),
    ],
  },
  {
    id: 'anch-u6-6-2',
    title: 'Coulometry and Voltammetry',
    core: r`**Coulometry needs no calibration curve, because the charge is the measurement.** Faraday's law says the charge passed is proportional to the amount reacted,

$$Q = nFN$$

so oxidising 1.00 mg of iron(II) — 55.845 g mol⁻¹, one electron — takes $Q = (0.001/55.845)\times96485 = 1.728$ C, which at 25.0 mA takes 69.1 s. The constant of proportionality is the Faraday constant, known to nine figures, and the measured quantities are a current and a time, both of which an instrument measures far better than it measures a concentration. **This is why coulometry is a primary method**: there is no standard to prepare, no calibration to drift and no matrix to match.

**The condition is 100 % current efficiency, and it is the whole experiment.** Every electron must go into the intended reaction. If water is being electrolysed alongside, or if a second oxidisable species is present, the charge over-reports the analyte and nothing in the measurement reveals it. **Controlled-potential coulometry** enforces efficiency by holding the working electrode at a potential where only the analyte reacts; the current then falls exponentially as the analyte is consumed, $i = i_0e^{-kt}$, so reaching 99.9 % completion takes $\ln(1000)/k$ — for $k = 0.0500$ min⁻¹, 138 min. **Coulometric titration** instead generates a titrant electrolytically at constant current, where the current efficiency is a property of the generating reaction and the time replaces a burette reading.

**Voltammetry sweeps the potential and reads a current, so it reports identity and amount at once.** In cyclic voltammetry the position of the peaks identifies the couple and their separation reports the mechanism: a reversible $n$-electron process has $\Delta E_p = 59.2/n$ mV at 298 K, so an observed 30.5 mV implies $n = 59.16/30.5 = 1.94$, which is two electrons within the measurement's precision. The 59.2 mV in that rule is the Nernst slope, and it is a convention rather than a derivation: solving the diffusion problem for a reversible sweep gives $\Delta E_p = 2.218RT/nF = 57.0$ mV at 298 K, which would make the same observation $n = 1.87$. Either route says two electrons, and no route distinguishes 1.9 from 2.0 — which is the honest reading of a peak separation. The peak current follows the Randles–Ševčík equation, $i_p \propto n^{3/2}D^{1/2}\nu^{1/2}c$, so **quadrupling the scan rate doubles the peak current** — a diagnostic in itself, because a current that rises linearly with scan rate is coming from an adsorbed species rather than a diffusing one.

**Stripping voltammetry gets its sensitivity from a preconcentration step, not from the measurement.** Deposit the analyte onto the electrode for five minutes, then strip it off in one sweep, and the signal reflects five minutes of accumulation read out in seconds. Anodic stripping reaches parts per trillion for lead, cadmium and copper with instrumentation costing a fraction of an ICP-MS. **The deposition is the quantitative step**, so it must be reproducible in time, stirring and potential, and anything that changes the electrode surface — a surfactant in the sample, an oxide film — changes the answer.`,
    terms: [
      ['Faraday’s law', 'Q = nFN: the charge passed is proportional to the amount of substance reacted.'],
      ['Current efficiency', 'The fraction of charge that goes into the intended reaction, which must be 100 % for coulometry to be valid.'],
      ['Controlled-potential coulometry', 'Exhaustive electrolysis at a fixed potential, where the current decays exponentially as the analyte is consumed.'],
      ['Cyclic voltammetry', 'A potential sweep and reversal whose peak positions, separation and scan-rate dependence report the electrode mechanism.'],
      ['Stripping voltammetry', 'Electrochemical preconcentration onto the electrode followed by a rapid strip, which buys orders of magnitude in sensitivity.'],
    ],
    math: [
      [r`Q = nFN,\qquad i = i_0e^{-kt}`, 'Faraday’s law, and the current decay of an exhaustive electrolysis.'],
      [r`i_p \propto n^{3/2}D^{1/2}\nu^{1/2}c,\qquad \Delta E_p = \frac{59.2}{n}\ \text{mV at 298 K}`, 'The Randles–Ševčík scaling and the reversible peak separation.'],
    ],
    example: {
      title: 'Why a coulometric result needs no standard',
      q: '1.00 mg of iron(II) is oxidised exhaustively at a platinum anode. What is measured, and what could go wrong?',
      a: r`The charge: $Q = 1.728$ C, from a current and a time. No iron standard is prepared and no calibration curve is fitted, which removes the two largest sources of error in most analyses. What can go wrong is current efficiency: if any charge oxidises water or another species, the apparent iron is high, and the measurement itself gives no warning. The check is to hold the potential where only iron reacts and to confirm the current decays to the background.`,
    },
    pitfall: ['“Coulometry is absolute, so it needs no checking.”', 'It is absolute in its constant — the Faraday constant needs no calibration — and entirely dependent on an assumption that does not check itself. One hundred per cent current efficiency means every electron went where you intended, and a sample containing a second oxidisable species, or a solvent being electrolysed at the working potential, violates it silently and always in the same direction: the result is high. The way to check is a blank electrolysis and a recovery on a known amount, which is the same external verification every other method needs. "Primary method" describes the traceability of the constant, not the absence of systematic error.'],
    extension: ['Why stripping voltammetry reaches parts per trillion with inexpensive instrumentation', 'The sensitivity of anodic stripping has almost nothing to do with the sensitivity of the current measurement and almost everything to do with the ratio of two volumes. During a deposition of a few minutes, the metal in a stirred sample is reduced and concentrated into a mercury film or a thin bismuth layer whose volume is perhaps a millionth of the solution’s, so the concentration in the electrode is a million times that in the sample. Stripping that film in a single fast sweep releases the whole accumulated amount in a second or two, so the current is large and brief where the original concentration was invisible. The gain is set by the deposition time and the stirring, which is why both are specified to the second and why a result is quoted with its deposition conditions. The costs are the ones that come with any preconcentration: the deposition is not quantitative, so it must be identical for standards and samples, which in practice forces a standard addition; anything that adsorbs on the electrode changes the deposition efficiency, so surfactants and organic matter in real samples must be destroyed first; and intermetallic compounds forming in the film make one metal’s peak depend on another’s concentration, which is why copper interferes with zinc in exactly this way.'],
    checks: [
      { p: 'How much charge is needed to oxidise 1.00 mg of iron(II) to iron(III)? Iron is 55.845 g/mol and F = 96485 C/mol. Answer in C.', hint: 'Q = nFN.', num: 1.7277, tol: 0.008, why: '(0.00100/55.845) × 96485 = 1.728 C, from a constant known to nine figures.' },
      { p: 'At a constant current of 25.0 mA, how long does that electrolysis take, in s?', hint: 'Charge divided by current.', num: 69.109, tol: 0.1, why: '1.7277/0.0250 = 69.1 s, measured by a clock rather than by a calibration curve.' },
    ],
    qs: [
      nq('application', 'In a controlled-potential electrolysis the current decays with k = 0.0500 min⁻¹. How long does 99.9 % completion take, in min?', 138.16, 0.1, r`$t = \ln(1000)/0.0500 = 138$ min. Exhaustive electrolysis is slow because the last of the analyte must diffuse to the electrode.`, 'Controlled-potential coulometry'),
      nq('application', 'By what factor does the peak current of a diffusion-controlled cyclic voltammogram rise when the scan rate goes from 25 to 100 mV/s?', 2.0, 0.03, r`$i_p \propto \sqrt{\nu}$, so $\sqrt{100/25} = 2.0$. A linear dependence instead would indicate an adsorbed species.`, 'Cyclic voltammetry'),
      nq('application', 'A reversible cyclic voltammogram shows a peak separation of 30.5 mV at 298 K. How many electrons does that imply?', 1.9395, 0.02, r`$n = 59.16/30.5 = 1.94$, which is two electrons within the precision of the measurement.`, 'Cyclic voltammetry'),
      mc('concept', 'Why is coulometry described as a primary method?', [
        ['Because its constant of proportionality is the Faraday constant, so no chemical standard is needed', 'Correct — the traceability runs to a physical constant.'],
        ['Because it is free from systematic error', 'It is not: current efficiency is an untested assumption.'],
        ['Because it measures the analyte directly rather than a property of it', 'Every method measures a property of the analyte.'],
        ['Because it works at any concentration', 'Its range is limited like any other method’s.'],
      ], 'What takes the place of a calibration standard?', 'Faraday’s law'),
      mc('transfer', 'A cyclic voltammogram’s peak current rises in direct proportion to the scan rate rather than its square root. What does that indicate?', [
        ['The electroactive species is adsorbed on the electrode rather than diffusing to it', 'Correct — the scan-rate dependence distinguishes the two.'],
        ['The process is irreversible', 'Irreversibility shifts the peaks and widens their separation; it does not change the √ν law.'],
        ['The concentration is too high for the Randles–Ševčík equation', 'Concentration appears linearly and does not change the scan-rate law.'],
        ['The diffusion coefficient is unusually large', 'That scales the current without changing its scan-rate dependence.'],
      ], 'What would a surface-confined species do as the sweep gets faster?', 'Cyclic voltammetry'),
      mc('interpretation', 'A stripping voltammetry result for lead is quoted as “0.8 ng/L, 300 s deposition”. Why is the deposition time part of the result?', [
        ['Because the deposition is the quantitative step, so the signal is meaningless without it', 'Correct — the accumulated amount scales with time and stirring.'],
        ['Because it records how long the analysis took', 'Run time is not usually quoted in a result.'],
        ['Because the detection limit depends on the instrument’s warm-up', 'Not what deposition time means.'],
        ['Because lead deposits more slowly than other metals', 'The point is the preconcentration, not the metal.'],
      ], 'Where does the sensitivity of the method come from?', 'Stripping voltammetry'),
    ],
  },
];
