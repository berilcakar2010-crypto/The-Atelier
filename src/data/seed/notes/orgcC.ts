import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Organic Chemistry Units 7–8: spectroscopy for structure determination, and synthesis. */
export const orgcC: NoteSpec[] = [
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'orgc-u7-7-1',
    title: 'Mass Spectrometry and Infrared Spectroscopy',
    core: r`**A mass spectrum starts with a molecular weight and ends with a formula.** Electron impact knocks one electron off the molecule to give a radical cation, and the heaviest signal — the **molecular ion** — gives the molecular weight. Using exact masses (C 12.000, H 1.00783, O 15.9949) rather than averages turns that into a formula: C₅H₁₀O is 86.073 and C₆H₁₄ is 86.110, which a high-resolution instrument separates easily. Two shortcuts save time: an odd molecular weight means an odd number of nitrogens, and a pair of peaks two units apart in a 1 : 1 ratio means bromine, while 3 : 1 means chlorine.

**Fragmentation patterns report the structure, not just the mass.** Bonds break where the resulting cation is most stable, so a ketone cleaves next to the carbonyl to give an acylium ion, an alcohol loses water to give $M-18$, and a branched alkane loses the fragment that leaves a tertiary cation. A base peak 43 units below the molecular ion suggests loss of propyl or of acetyl, and the choice between them is settled by what else is in the spectrum.

**Infrared spectroscopy measures a bond as a spring.** A bond's stretching **wavenumber** follows Hooke's law with the reduced mass of the two atoms:

$$\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}},\qquad \mu = \frac{m_1m_2}{m_1+m_2}$$

A carbonyl with a force constant of 1200 N/m comes out at 1723 cm⁻¹, which is where carbonyls are observed. The same formula with $k = 500$ N/m gives 3021 cm⁻¹ for C–H and 2218 cm⁻¹ for C–D, a ratio of 1.362 that is simply the square root of the reduced-mass ratio — a prediction with no adjustable parameter, and the standard way of confirming a C–H assignment.

**Which means stiffness and mass are the only two variables.** Triple bonds absorb above double bonds above single bonds because $k$ rises; bonds to hydrogen absorb above bonds to carbon because $\mu$ falls. The useful bands are O–H 3300 broad, N–H 3300 sharp, C–H 2960, C≡C 2150, C=O 1715, C=C 1650 and C–O 1100 cm⁻¹. Conversion to wavelength, if a spectrum is printed that way, is $\lambda\,(\mu\mathrm{m}) = 10^4/\tilde\nu$, so 1715 cm⁻¹ is 5.83 µm.

**Each technique answers one question, and the structure needs several.** Mass spectrometry gives the formula and some connectivity; infrared gives the functional groups and almost nothing about skeleton. Neither tells you how the carbons are arranged, which is what NMR is for. A structure proposal that rests on one spectrum is a guess with a spectrum attached, and the honest practice is to state which observation excluded which alternative.`,
    terms: [
      ['Molecular ion', 'The radical cation of the intact molecule, whose mass gives the molecular weight and, at high resolution, the formula.'],
      ['Base peak', 'The most intense peak in a mass spectrum, usually a particularly stable fragment cation.'],
      ['Wavenumber', 'The reciprocal of wavelength in cm⁻¹, the unit in which infrared absorptions are reported.'],
      ['Reduced mass', 'The combination m₁m₂/(m₁ + m₂) that sets a bond’s vibrational frequency alongside its force constant.'],
      ['Force constant', 'The stiffness of a bond in N/m, rising from single to double to triple bonds.'],
    ],
    math: [
      [r`\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}`, 'Stretching wavenumber from force constant and reduced mass.'],
      [r`\lambda\,(\mu\mathrm{m}) = \frac{10^4}{\tilde\nu\,(\mathrm{cm^{-1}})}`, 'Converting a wavenumber to a wavelength.'],
    ],
    example: {
      title: 'Predicting where a carbonyl absorbs',
      q: 'A C=O bond has a force constant of about 1200 N/m. Where should it absorb?',
      a: r`$\mu = (12\times16)/28 = 6.857$ u $= 1.139\times10^{-26}$ kg, so $\tilde\nu = \sqrt{1200/1.139\times10^{-26}}/(2\pi c) = 1723$ cm⁻¹ — within 10 cm⁻¹ of where carbonyls are actually observed.`,
    },
    pitfall: ['“A strong peak at 1715 cm⁻¹ proves there is a ketone.”', 'It proves there is a carbonyl. Aldehydes absorb at 1725, esters at 1740, amides at 1650, acid chlorides at 1800, and conjugation moves all of them down by 20 to 40 cm⁻¹. Distinguishing them needs the rest of the spectrum — an aldehyde’s C–H stretch near 2720, an ester’s C–O near 1200, an amide’s N–H near 3300 — or an NMR. The carbonyl region identifies a class, and the assignment within it comes from elsewhere.'],
    extension: ['Why the C–H to C–D ratio is exactly the square root of the mass ratio', 'Deuterium substitution changes nothing about the electronic structure, so the force constant is identical to within a fraction of a per cent. Only the reduced mass changes: with exact masses it is 0.9297 u for C–H against 1.7246 u for C–D, a ratio of 1.8550, whose square root is 1.3620. The predicted frequency ratio is therefore 1.362 with no adjustable parameter, and the measured values — about 2960 and 2170 cm⁻¹ for an ordinary alkyl group — give 1.364. That agreement is why deuterium labelling is used to confirm an assignment: a band that shifts by exactly this factor is a C–H stretch, and one that does not is something else.'],
    checks: [
      { p: 'A C=O bond has a force constant of 1200 N/m, carbon 12 u and oxygen 16 u. At what wavenumber does it absorb, in cm⁻¹?', hint: 'Hooke’s law with the reduced mass.', num: 1723.4, tol: 2, why: 'μ = 6.857 u, so ν̃ = √(1200/μ)/(2πc) = 1723 cm⁻¹.' },
      { p: 'A carbonyl absorbs at 1715 cm⁻¹. What is that wavelength, in micrometres?', hint: '10⁴ divided by the wavenumber.', num: 5.831, tol: 0.01, why: '10⁴/1715 = 5.83 µm.' },
    ],
    qs: [
      nq('application', 'A C–H bond has a force constant of 500 N/m, with masses 12 and 1.00783 u. At what wavenumber does it absorb, in cm⁻¹?', 3021, 3, r`$\mu = 0.9297$ u, giving $\tilde\nu = 3021$ cm⁻¹.`, 'Force constant'),
      nq('application', 'The same bond with deuterium (2.0141 u) in place of hydrogen absorbs where, in cm⁻¹?', 2218, 3, r`$\mu = 1.7246$ u, giving 2218 cm⁻¹ — lower by a factor of 1.362.`, 'Reduced mass'),
      nq('application', 'Using exact masses C 12.000, H 1.00783 and O 15.9949, what is the molecular ion mass of C₅H₁₀O?', 86.073, 0.01, r`$60.000 + 10.0783 + 15.9949 = 86.073$.`, 'Molecular ion'),
      mc('concept', 'Why do bonds to hydrogen absorb at higher wavenumber than bonds between heavier atoms of similar stiffness?', [
        ['Because the reduced mass is much smaller, and wavenumber goes as the inverse square root of it', 'Correct — this is why the whole 2800 to 3600 region belongs to X–H stretches.'],
        ['Because hydrogen bonds are always stiffer', 'Force constants for C–H and C–C are comparable; the mass is what differs.'],
        ['Because hydrogen absorbs infrared light more strongly', 'Intensity and frequency are different properties.'],
        ['Because hydrogen has no inner electrons', 'That has no bearing on the vibrational frequency.'],
      ], 'Look at which term in the formula hydrogen changes.', 'Reduced mass'),
      mc('transfer', 'A mass spectrum shows two peaks of nearly equal intensity at 156 and 158. What does that establish?', [
        ['That the compound contains one bromine, whose two isotopes are almost equally abundant', 'Correct — a 3 : 1 pair two units apart would indicate chlorine instead.'],
        ['That there are two compounds in the sample', 'A single compound with bromine gives exactly this pattern.'],
        ['That the molecular ion is 157, between them', 'Neither isotope gives 157; the molecular ion is 156 for the lighter.'],
        ['That the compound contains two nitrogens', 'Nitrogen affects the parity of the mass, not the isotope pattern.'],
      ], 'Which element has two abundant isotopes two mass units apart?', 'Molecular ion'),
      mc('interpretation', 'An infrared spectrum shows a strong band at 1740 cm⁻¹ and another at 1200, and no band above 3100. What is the most consistent assignment?', [
        ['An ester, whose carbonyl is near 1740 and whose C–O stretch is near 1200, with no O–H or N–H present', 'Correct — the pair of bands and the absence of the third is what distinguishes it.'],
        ['A carboxylic acid', 'That would show a very broad O–H band from 2500 to 3300.'],
        ['An amide', 'Its carbonyl is near 1650 and it would show N–H near 3300.'],
        ['A ketone', 'A ketone absorbs nearer 1715 and has no strong C–O band at 1200.'],
      ], 'Use both the bands present and the band that is absent.', 'Wavenumber'),
    ],
  },
  {
    id: 'orgc-u7-7-2',
    title: 'NMR and Ultraviolet Spectroscopy',
    core: r`**NMR reports the environment of every hydrogen, and it does so on a scale that does not depend on the instrument.** A nucleus in a magnetic field absorbs at a frequency set by the field and by the electron density around it. Dividing the shift from a reference by the spectrometer frequency gives the **chemical shift** in parts per million, which is a property of the molecule: 0.9 ppm for an alkyl CH₃, 2.1 next to a carbonyl, 3.4 next to oxygen, 5.3 for a vinyl hydrogen, 7.3 for an aromatic one, 9.8 for an aldehyde. On a 300 MHz instrument 1 ppm is 300 Hz, so a signal at 2.10 ppm sits 630 Hz from tetramethylsilane.

**Integration counts hydrogens and splitting counts neighbours.** The area under a signal is proportional to the number of equivalent hydrogens giving it, so a 3 : 2 ratio is a definite structural statement. **Spin–spin coupling** to $n$ equivalent neighbours splits a signal into $n+1$ lines with intensities from Pascal's triangle: three neighbours give a quartet in the ratio 1 : 3 : 3 : 1. The spacing between the lines is the coupling constant $J$, about 7 Hz for ordinary alkyl coupling, and it is the same number in both partners — which is how a coupled pair is identified.

**Why a high field helps, and exactly how much.** The chemical-shift separation of two signals in Hz scales with the field, while $J$ in Hz does not. Two signals 0.10 ppm apart are separated by 6 Hz at 60 MHz, where a 7 Hz coupling smears them together, and by 60 Hz at 600 MHz, where they are cleanly resolved. The ratio of separation to coupling,

$$\frac{\Delta\delta\,(\text{ppm})\times\nu_0\,(\mathrm{MHz})}{J\,(\mathrm{Hz})}$$

rises from 0.86 at 60 MHz to 8.57 at 600 — which is the whole reason for spending money on magnets, and the reason first-order analysis becomes valid at high field and fails at low.

**Carbon-13 NMR counts carbons, with its own scale.** Only about 1.1 % of carbon is the NMR-active isotope, so the signals are weak and carbon–carbon coupling is not normally seen. The shifts run over 0 to 220 ppm — alkyl 10 to 50, alkene and aromatic 110 to 150, carbonyl 170 to 220 — and the number of signals counts the distinct carbon environments, which settles symmetry questions that proton NMR leaves open.

**Ultraviolet spectroscopy sees conjugation and little else.** An absorption maximum reports the gap between the highest occupied and lowest unoccupied pi orbitals, which narrows as conjugation extends: ethylene absorbs at 171 nm, butadiene at 217, hexatriene at 258, β-carotene at 450 — which is why it is orange. The **Woodward–Fieser rules** turn this into an estimate: start from 217 nm for an acyclic diene and add 5 nm per alkyl substituent, so three substituents predict 232 nm. The technique is a conjugation detector of modest resolution rather than a structural method, and that is all it should be asked for.`,
    terms: [
      ['Chemical shift', 'The position of an NMR signal in parts per million of the spectrometer frequency, independent of the instrument.'],
      ['Integration', 'The area under an NMR signal, proportional to the number of equivalent hydrogens producing it.'],
      ['Spin–spin coupling', 'The splitting of a signal into n + 1 lines by n equivalent neighbouring hydrogens, with spacing J.'],
      ['Coupling constant', 'The spacing in Hz between the lines of a multiplet, independent of the applied field.'],
      ['Woodward–Fieser rules', 'An additive estimate of an ultraviolet absorption maximum from a base value and substituent increments.'],
    ],
    math: [
      [r`\delta\,(\text{ppm}) = \frac{\Delta\nu\,(\mathrm{Hz})}{\nu_0\,(\mathrm{MHz})}`, 'Chemical shift from a frequency difference and the spectrometer frequency.'],
      [r`\text{resolution} = \frac{\Delta\delta\,\nu_0}{J}`, 'Separation of two signals measured in multiples of the coupling constant.'],
    ],
    example: {
      title: 'What a bigger magnet buys',
      q: 'Two signals differ by 0.10 ppm and are coupled with J = 7 Hz. Compare their resolution at 60 and 600 MHz.',
      a: r`At 60 MHz the separation is 6 Hz, which is 0.86 times $J$ — the multiplets overlap completely. At 600 MHz it is 60 Hz, which is 8.57 times $J$, and the two multiplets stand apart. Nothing about the molecule changed.`,
    },
    pitfall: ['“A coupling constant should be quoted in ppm like a chemical shift.”', 'It must be quoted in Hz, because it does not scale with the field. A 7 Hz coupling is 0.117 ppm at 60 MHz and 0.0117 ppm at 600 MHz: the same physical interaction with two different numbers. Reporting J in ppm makes spectra taken on different instruments incomparable, and conversely, a splitting whose Hz value changes with field is not a coupling at all but two separate signals.'],
    extension: ['Why first-order analysis works at high field and fails at low', 'The simple n + 1 rule with Pascal intensities is an approximation valid when the chemical-shift difference between coupled nuclei is large compared with their coupling: the usual criterion is Δν/J greater than about 10. Below that the multiplets distort, line intensities stop matching Pascal’s triangle, and extra lines appear — the second-order patterns that older low-field spectra are full of. Since Δν in Hz is proportional to the field and J is not, raising the field raises Δν/J proportionally, so the same molecule that gives an uninterpretable multiplet at 60 MHz gives a clean quartet at 600. This is why spectra in the older literature often look nothing like the textbook patterns for the same compound.'],
    checks: [
      { p: 'On a 300 MHz spectrometer, how many Hz from tetramethylsilane does a signal at 2.10 ppm appear?', hint: 'One ppm is one millionth of the spectrometer frequency.', num: 630, tol: 1, why: '2.10 × 300 = 630 Hz.' },
      { p: 'A hydrogen has three equivalent neighbours. Into how many lines is its signal split?', hint: 'The n + 1 rule.', num: 4, tol: 0.05, why: 'n + 1 = 4, a quartet in the ratio 1 : 3 : 3 : 1.' },
    ],
    qs: [
      nq('application', 'On a 600 MHz spectrometer, how many Hz from the reference does a signal at 2.10 ppm appear?', 1260, 2, r`$2.10\times600 = 1260$ Hz — twice the 300 MHz value for the same molecule.`, 'Chemical shift'),
      nq('application', 'Two signals differ by 0.10 ppm on a 60 MHz instrument. What is their separation, in Hz?', 6, 0.05, r`$0.10\times60 = 6$ Hz, less than a typical 7 Hz coupling, so they overlap.`, 'Coupling constant'),
      nq('application', 'The Woodward–Fieser base value for an acyclic diene is 217 nm, with +5 nm per alkyl substituent. What maximum is predicted for a diene with three alkyl substituents, in nm?', 232, 0.5, r`$217 + 3\times5 = 232$ nm.`, 'Woodward–Fieser rules'),
      mc('concept', 'Why is the chemical shift reported in ppm rather than in Hz?', [
        ['Because the frequency difference scales with the applied field, while the ppm value is a property of the molecule', 'Correct — it makes spectra from different instruments directly comparable.'],
        ['Because Hz values are inconveniently large', 'Convenience is not the reason; comparability is.'],
        ['Because ppm removes the effect of the coupling constant', 'Coupling is unaffected by this choice of units.'],
        ['Because the reference compound absorbs at 1 ppm', 'Tetramethylsilane is defined as exactly 0 ppm.'],
      ], 'Ask what changes when the same sample is run on a stronger magnet.', 'Chemical shift'),
      mc('transfer', 'A spectrum shows two signals integrating 3 : 2, one a triplet and one a quartet, with the same 7 Hz spacing. What structural fragment is indicated?', [
        ['An ethyl group: a CH₃ split by two neighbours and a CH₂ split by three', 'Correct — the integration, the multiplicities and the shared J all agree.'],
        ['An isopropyl group', 'That gives a 6 : 1 doublet and septet.'],
        ['A methyl group next to a carbonyl', 'An isolated methyl would be a singlet.'],
        ['Two unrelated methyl groups', 'Methyl groups with no neighbours would not be split.'],
      ], 'Use the integration and the multiplicities together.', 'Spin–spin coupling'),
      mc('interpretation', 'A compound shows four signals in its proton NMR but only two in its carbon-13 spectrum. What does the pair of counts indicate?', [
        ['That two pairs of carbons are equivalent by symmetry while their attached hydrogens are distinguishable in the proton spectrum’s own grouping', 'Correct — the two counts probe different equivalences, and comparing them is how symmetry is established.'],
        ['That the carbon spectrum was taken at too low a field', 'Field strength does not merge inequivalent carbons.'],
        ['That two carbons have no hydrogens attached', 'That would reduce the proton count, not the carbon count.'],
        ['That the sample is impure', 'An impurity would add signals rather than remove them.'],
      ], 'Each spectrum counts distinct environments of a different nucleus.', 'Integration'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'orgc-u8-8-1',
    title: 'Retrosynthesis and Reaction Planning',
    core: r`**A synthesis is planned backwards.** **Retrosynthesis** starts from the target and asks which bond to break, writing the disconnection with an open arrow and naming the two **synthons** — the idealised fragments, one electron-rich and one electron-poor — that would join to form it. Each synthon then corresponds to a real reagent: a carbanion synthon becomes an acetylide, a Grignard reagent or an enolate; a carbocation synthon becomes an alkyl halide, an epoxide or a carbonyl compound. The method is systematic precisely because the number of bonds in a target is finite.

**The useful disconnections are the ones with reliable forward reactions.** Breaking a carbon–carbon bond next to a carbonyl points to an enolate alkylation or an aldol; breaking a bond to a carbinol carbon points to a Grignard addition; breaking a bond beta to a nitrogen points to a reductive amination. A disconnection with no dependable forward reaction is not a plan, however neat the arithmetic of the skeleton looks on paper.

**Yield compounds, and that is the whole argument for short routes.** An $n$-step route at fractional yield $y$ per step gives $y^n$ overall:

$$Y_{\text{overall}} = y^{\,n}$$

Five steps at 85 % give 44.4 %; ten at 90 % give 34.9 %; three at 75 % give 42.2 %. Even at 90 % per step the overall yield falls below half after $\ln 0.5/\ln 0.9 = 6.58$ steps — so seven steps. To finish at 60 % over four steps, each step must run at $0.6^{1/4} = 88.0$ %. A route one step shorter is usually worth more than a route one step better.

**A convergent route beats a linear one for the same step count.** In a linear route every step carries the whole material through, so the losses multiply along the entire chain. In a convergent route two branches are built separately and joined late, so each branch's losses apply only to its own fragment and the expensive material passes through fewer steps. The overall yield on the limiting fragment is what matters, and that is why total syntheses are drawn as trees rather than as lines.

**Protecting groups are a cost, and the arithmetic says how much.** Protecting a functional group and removing it later adds two steps, so at 90 % each it costs 19 % of the material even when both work perfectly. That is often worth paying — it is cheaper than losing the product to an unwanted reaction — but it has to be compared against the alternatives of reordering the steps or choosing a reagent that tolerates the group, both of which cost nothing.`,
    terms: [
      ['Retrosynthesis', 'Planning a synthesis backwards from the target by disconnecting bonds into synthons.'],
      ['Synthon', 'An idealised electron-rich or electron-poor fragment from a disconnection, corresponding to a real reagent.'],
      ['Overall yield', 'The product of the fractional yields of every step in a route.'],
      ['Convergent synthesis', 'A route in which fragments are built separately and joined late, so losses do not all multiply.'],
      ['Protecting group', 'A temporary modification that makes a functional group unreactive, at the cost of two extra steps.'],
    ],
    math: [
      [r`Y_{\text{overall}} = y^{\,n}`, 'Overall yield of an n-step route at fractional yield y per step.'],
      [r`y = Y_{\text{target}}^{1/n}`, 'The per-step yield a target overall yield requires.'],
    ],
    example: {
      title: 'What five good steps come to',
      q: 'A five-step route runs at 85 % per step. What is the overall yield?',
      a: r`$0.85^5 = 0.4437$, so 44.4 %. More than half the material is lost to steps that would each be called successful.`,
    },
    pitfall: ['“An 85 % yield is a good yield, so a route of 85 % steps is a good route.”', 'Five of them give 44 %, ten give 20 % and twenty give 3.9 %. Step yields are judged against the step and routes against the product, and the two judgements diverge fast. This is why shortening a route by one step is usually worth more than improving one step from 85 to 95 %, and why total syntheses are compared on step count as well as on overall yield.'],
    extension: ['Why convergent routes win, with the arithmetic', 'Consider building a twelve-carbon target from two six-carbon fragments, each taking five steps at 90 %, with a final coupling at 80 %. Linear: eleven steps on the same material, 0.9¹⁰ × 0.8 = 27.9 %. Convergent: each fragment reaches the coupling at 0.9⁵ = 59.0 %, and the overall yield on the limiting fragment is 0.59 × 0.8 = 47.2 %, with the other fragment supplied in excess if it is cheap. Same chemistry, same number of operations, seventy per cent more product — because in the convergent route the losses of one branch never apply to the other. The cost is that two sequences must be developed rather than one, which is why convergence is adopted when material rather than effort is the constraint.'],
    checks: [
      { p: 'A five-step route runs at 85 % yield per step. What is the overall yield, in percent?', hint: 'Yields multiply.', num: 44.37, tol: 0.05, why: '0.85⁵ = 0.4437, so 44.4 %.' },
      { p: 'At 90 % per step, how many steps bring the overall yield down to exactly 50 %?', hint: 'Solve 0.9ⁿ = 0.5.', num: 6.579, tol: 0.01, why: 'ln 0.5/ln 0.9 = 6.58 steps, so the seventh step takes it below half.' },
    ],
    qs: [
      nq('application', 'A three-step route runs at 75 % per step. What is the overall yield, in percent?', 42.19, 0.05, r`$0.75^3 = 0.4219$, so 42.2 %.`, 'Overall yield'),
      nq('application', 'A four-step route must finish at 60 % overall. What per-step yield does that require, in percent?', 88.01, 0.05, r`$0.60^{1/4} = 0.8801$, so 88.0 % per step.`, 'Overall yield'),
      nq('application', 'A ten-step route runs at 90 % per step. What is the overall yield, in percent?', 34.87, 0.05, r`$0.90^{10} = 0.3487$, so 34.9 %.`, 'Retrosynthesis'),
      mc('concept', 'What does a retrosynthetic disconnection actually specify?', [
        ['A bond to be formed in the forward direction, together with the two synthons and therefore the reagents that form it', 'Correct — the open arrow is a plan, not a reaction.'],
        ['A bond that will be broken during the synthesis', 'Nothing is broken; the disconnection is drawn in the planning direction only.'],
        ['The order in which the steps will be carried out', 'Order is decided later, and often differs from the disconnection order.'],
        ['The mechanism of the forward reaction', 'The mechanism is a separate question from the disconnection.'],
      ], 'Ask what the arrow points away from and what it points to.', 'Synthon'),
      mc('transfer', 'Two routes to the same target have eight steps at 92 % and six steps at 88 %. Which gives more product?', [
        ['The eight-step route, because 0.92⁸ = 51.3 % exceeds 0.88⁶ = 46.4 %', 'Correct — the comparison has to be computed, because two extra steps at a higher per-step yield can still win.'],
        ['The six-step route, because fewer steps always give more product', 'Fewer steps usually help, but 46.4 % is below 51.3 % here.'],
        ['They give the same amount', '51.3 % and 46.4 % are not the same.'],
        ['It cannot be decided without knowing the reagents', 'The overall yields follow from the numbers given.'],
      ], 'Compute both overall yields rather than counting steps.', 'Overall yield'),
      mc('interpretation', 'A route is redesigned so that two halves are built separately and joined in the last step, with no change in chemistry or step count. Overall yield rises substantially. Why?', [
        ['Because each branch’s losses now apply only to its own fragment instead of to all the material', 'Correct — this is the arithmetic advantage of convergence.'],
        ['Because the individual step yields must have improved', 'They are stated to be unchanged.'],
        ['Because fewer total operations are performed', 'The step count is the same; only their arrangement changed.'],
        ['Because the final coupling is more efficient than the steps it replaced', 'It replaces nothing; the gain is in how the losses compound.'],
      ], 'Ask which material passes through which losses.', 'Convergent synthesis'),
    ],
  },
  {
    id: 'orgc-u8-8-2',
    title: 'Yield, Selectivity and Green Metrics',
    core: r`**Yield measures what you got; atom economy measures what the equation allows.** **Atom economy** is the mass of the desired product as a fraction of the mass of all reactants in the balanced equation, regardless of how well the reaction runs. Brominating benzene, $\mathrm{C_6H_6} + \mathrm{Br_2} \to \mathrm{C_6H_5Br} + \mathrm{HBr}$, has an atom economy of $157.0/(78.1+159.8) = 66.0$ %: a third of the mass is destined to be hydrogen bromide no matter what. An addition reaction can reach 100 %; a substitution never can.

**Multiplying the two gives what actually happened.** A reaction with 66.0 % atom economy run at 85 % yield converts 56.1 % of reactant mass into product. This is the figure that matters for a process, and it separates two independent problems: a poor yield is a chemistry problem, and a poor atom economy is a choice-of-reaction problem that no amount of optimisation will fix.

**Mass intensity counts everything the flask saw.** The **mass intensity** is the total mass used — reagents, catalysts, solvents, water for washing — divided by the mass of product. A process using 2500 g of everything to make 100 g of product has a mass intensity of 25, and an **E factor**, which excludes the product, of 24: twenty-four kilograms of waste per kilogram of material sold. Solvent is usually 80 to 90 % of that total, which is why solvent choice and recovery dominate process improvement rather than reaction redesign.

**Selectivity has three separate meanings, and they are measured differently.** Chemoselectivity is the preference for one functional group over another; regioselectivity is the preference for one position over another, measured as a product ratio; stereoselectivity is the preference for one stereoisomer, measured as an enantiomeric or diastereomeric excess. Each is a ratio, each corresponds to a difference in activation free energy of a few kJ/mol, and a 99 : 1 ratio needs only 11.4 kJ/mol at 298 K. That is why selectivity is both achievable and fragile.

**The metrics are accounting, and accounting can be gamed.** Atom economy ignores solvents entirely, mass intensity ignores what the waste actually is, and an E factor of 24 from water is not an E factor of 24 from dichloromethane. A process is honestly assessed on several of these at once together with what the waste consists of, and a single number quoted without saying which boundary it was drawn around should be treated as a claim rather than a measurement.`,
    terms: [
      ['Atom economy', 'The mass fraction of reactants that appears in the desired product according to the balanced equation.'],
      ['Mass intensity', 'The total mass of everything used divided by the mass of product obtained.'],
      ['E factor', 'The mass of waste per unit mass of product, which is the mass intensity less one.'],
      ['Reaction mass efficiency', 'The mass of product as a fraction of the mass of reactants actually charged.'],
      ['Selectivity', 'The preference for one functional group, position or stereoisomer over another, expressed as a ratio.'],
    ],
    math: [
      [r`\text{AE} = \frac{M_{\text{product}}}{\sum M_{\text{reactants}}}\times100`, 'Atom economy from the balanced equation.'],
      [r`\text{MI} = \frac{m_{\text{total}}}{m_{\text{product}}},\qquad E = \text{MI}-1`, 'Mass intensity and E factor.'],
    ],
    example: {
      title: 'Two thirds, before anything goes wrong',
      q: 'What is the atom economy of C₆H₆ + Br₂ → C₆H₅Br + HBr?',
      a: r`The product is 157.0 g/mol and the reactants total $78.1 + 159.8 = 237.9$, so $\text{AE} = 66.0$ %. The 34 % lost as HBr is fixed by the equation and cannot be improved by running the reaction better.`,
    },
    pitfall: ['“A 95 % yield means an efficient process.”', 'It means 95 % of the theoretical maximum of that equation. A substitution with 50 % atom economy at 95 % yield still puts half the reactant mass into the waste, and if the reaction is run in twenty volumes of solvent the mass intensity will be 30 or more regardless. Yield, atom economy and mass intensity measure three different things, and only quoting all three says what a process actually does.'],
    extension: ['Why solvent dominates every waste metric, and what follows', 'A typical laboratory procedure runs at 10 to 20 volumes of solvent — 10 to 20 mL per gram of substrate — and adds more for extraction, washing and chromatography. At 15 volumes the solvent alone is fifteen times the substrate mass, which already fixes the mass intensity near 20 before any reagent is counted; pharmaceutical processes routinely report E factors from 25 to over 100, of which 80 to 90 % is solvent. The consequence is that the largest available improvement is almost never a better reaction: it is running at higher concentration, recovering solvent by distillation, replacing chromatography with crystallisation, or telescoping two steps without isolating the intermediate. That is also why process chemists and medicinal chemists optimise different quantities on the same reaction, and why the two groups’ published conditions often look nothing alike.'],
    checks: [
      { p: 'For C₆H₆ (78.11) + Br₂ (159.81) → C₆H₅Br (157.01) + HBr, what is the atom economy, in percent?', hint: 'Product mass over total reactant mass.', num: 65.99, tol: 0.05, why: '157.01/237.92 × 100 = 66.0 %.' },
      { p: 'A process uses 2500 g of all materials to make 100 g of product. What is its mass intensity?', hint: 'A ratio of masses.', num: 25, tol: 0.05, why: '2500/100 = 25 g of input per g of product.' },
    ],
    qs: [
      nq('application', 'For that same process, what is the E factor?', 24, 0.05, r`$2500 - 100 = 2400$ g of waste per 100 g of product, so $E = 24$.`, 'E factor'),
      nq('application', 'A reaction with 65.99 % atom economy is run at 85 % yield. What percentage of reactant mass becomes product?', 56.09, 0.05, r`$0.6599\times0.85\times100 = 56.1\,\%$.`, 'Atom economy'),
      nq('application', '100 g of product is obtained from 250 g of reactants actually charged. What is the reaction mass efficiency, in percent?', 40, 0.1, r`$100/250\times100 = 40\,\%$.`, 'Reaction mass efficiency'),
      mc('concept', 'Why can an addition reaction reach 100 % atom economy while a substitution cannot?', [
        ['Because an addition incorporates every atom of both reactants, while a substitution necessarily expels a leaving group', 'Correct — the limit is set by the balanced equation, not by technique.'],
        ['Because additions have higher yields', 'Yield and atom economy are independent quantities.'],
        ['Because substitutions always need a solvent', 'Solvent is excluded from atom economy altogether.'],
        ['Because additions are faster', 'Rate has no bearing on the mass balance.'],
      ], 'Write both balanced equations and count the atoms that end up in the product.', 'Atom economy'),
      mc('transfer', 'A process has an E factor of 28, of which 24 is solvent. Where should effort go?', [
        ['Into concentration, solvent recovery and avoiding chromatography, since the solvent is 86 % of the waste', 'Correct — the metric itself points at the largest term.'],
        ['Into improving the reaction yield from 90 to 95 %', 'That changes the smallest term in the total.'],
        ['Into finding a reaction with better atom economy', 'Worth doing, but it addresses 4 of the 28.'],
        ['Into a cheaper catalyst', 'Catalyst mass is negligible here, and cost is a different question from waste.'],
      ], 'Look at which term dominates the total before optimising anything.', 'E factor'),
      mc('interpretation', 'A paper reports a 99 : 1 regioselectivity and notes that it falls to 90 : 10 on warming by 40 °C. Is that surprising?', [
        ['No — 99 : 1 is only 11.4 kJ/mol at 298 K, and that small a gap is expected to erode as temperature rises', 'Correct — high selectivity from a small energy difference is intrinsically temperature-sensitive.'],
        ['Yes — selectivity should not depend on temperature', 'Any kinetic selectivity depends on temperature through the exponential.'],
        ['Yes — it implies the mechanism changed', 'No mechanistic change is needed to explain this size of effect.'],
        ['No — because selectivity always improves on warming', 'Kinetic selectivity generally falls as temperature rises.'],
      ], 'Convert the ratio into an energy and ask how temperature enters.', 'Selectivity'),
    ],
  },
];
