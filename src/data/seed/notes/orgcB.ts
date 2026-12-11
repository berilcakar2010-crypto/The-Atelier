import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Organic Chemistry Units 4–6: alkenes and alkynes, aromatic compounds, and carbonyl chemistry. */
export const orgcB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'orgc-u4-4-1',
    title: 'Alkene Stability and Electrophilic Addition',
    core: r`**Counting the formula tells you how many pi bonds and rings to look for.** The **degree of unsaturation** of $\mathrm{C}_n\mathrm{H}_m$ is

$$\text{DoU} = \frac{2n+2-m}{2}$$

so C₆H₁₀ has 2, C₁₀H₁₆ has 3 and C₈H₈ has 5. Each unit is one pi bond or one ring, and each pi bond consumes one equivalent of hydrogen on catalytic reduction. Before any spectrum is interpreted, this single arithmetic step narrows the possibilities enormously.

**Alkene stability is measured by hydrogenation, and more substituted is more stable.** Heats of hydrogenation fall as substitution rises: ethylene 137 kJ/mol, 1-butene 127, *cis*-2-butene 120, *trans*-2-butene 116, 2-methyl-2-butene 113, 2,3-dimethyl-2-butene 111. Every figure is the energy released, so a smaller number means a more stable starting alkene. *Trans*-2-butene is 11 kJ/mol below *cis*, which is steric strain between the two methyls; the tetrasubstituted alkene is 26 kJ/mol below ethylene, which is hyperconjugation from the surrounding C–H bonds into the pi system.

**Markovnikov's rule is a statement about the intermediate.** Adding HBr to an alkene protonates the pi bond to give a **carbocation**, and the proton goes wherever leaves the more stable cation — which means the halide ends on the more substituted carbon. **Markovnikov's rule** is therefore not a rule about hydrogen at all: it is the observation that tertiary cations are more stable than secondary, which are more stable than primary. The energy gaps are modest and the rate consequences are not: 10 kJ/mol of extra cation stability at 298 K is a rate ratio of 56.6.

**Cations rearrange, and that is how you know they are there.** A **carbocation rearrangement** shifts a hydrogen or an alkyl group from the neighbouring carbon to convert a less stable cation into a more stable one, with a barrier of only a few kJ/mol. Adding HBr to 3-methyl-1-butene gives mostly 2-bromo-2-methylbutane rather than the 2-bromo-3-methylbutane the secondary cation would have given, because a hydride shift converts that secondary cation to a tertiary one faster than bromide can capture it. A rearranged product is evidence of a free cation, and its absence is evidence against one.

**The pi bond is a nucleophile, which organises the whole unit.** Every reaction here starts with the alkene's electrons attacking something electron-poor: a proton, a bromine molecule polarised on approach, a peracid oxygen, a borane. What varies is what happens next, and whether an intermediate with a lifetime exists. That single question — free cation or not — predicts whether the product rearranges, whether it racemises, and whether the addition is syn or anti.`,
    terms: [
      ['Degree of unsaturation', 'The count (2n + 2 − m)/2 for CₙHₘ, giving the number of rings plus pi bonds.'],
      ['Heat of hydrogenation', 'The energy released on adding H₂ across a pi bond, smaller for a more stable alkene.'],
      ['Markovnikov’s rule', 'The observation that electrophilic addition proceeds through the more stable carbocation.'],
      ['Carbocation', 'A planar, positively charged carbon, more stable the more alkyl groups surround it.'],
      ['Carbocation rearrangement', 'A hydride or alkyl shift converting a less stable cation into a more stable one.'],
    ],
    math: [
      [r`\text{DoU} = \frac{2n+2-m}{2}`, 'Degree of unsaturation from a molecular formula.'],
      [r`\frac{k_1}{k_2} = e^{\Delta\Delta G^\ddagger/RT}`, 'The rate consequence of a difference in cation stability.'],
    ],
    example: {
      title: 'Why a rearranged product appears',
      q: 'HBr adds to 3-methyl-1-butene and the major product is 2-bromo-2-methylbutane. What happened?',
      a: r`Protonation gives a secondary cation at C2. A hydride shifts from C3 to C2, giving a tertiary cation at C3, and bromide captures that. The rearrangement is faster than capture, so the product reports the more stable cation rather than the first one formed.`,
    },
    pitfall: ['“Markovnikov’s rule says the hydrogen adds to the carbon with more hydrogens.”', 'That mnemonic gives the right answer for HBr and the wrong answer for hydroboration, peroxide-mediated HBr addition and anything else that avoids a free cation. The rule that transfers is the mechanistic one: addition proceeds through the more stable carbocation where a carbocation forms, and where none forms the orientation is set by sterics or by the reagent instead. Learning the mnemonic rather than the mechanism is what makes the next unit feel arbitrary.'],
    extension: ['Why trans alkenes are more stable than cis, in numbers', 'The two heats of hydrogenation, 116 for trans-2-butene and 120 for cis, differ by 4 kJ/mol of strain — comparable to one gauche interaction in butane, which is 3.8. That is the expected size, because the cis alkene forces the two methyl groups into van der Waals contact in exactly the way a gauche conformer does. The agreement is a useful check on the whole framework: the same steric penalty appears, to within a kilojoule, in a conformational equilibrium measured by NMR and in a thermochemical measurement made by calorimetry.'],
    checks: [
      { p: 'What is the degree of unsaturation of C₆H₁₀?', hint: '(2n + 2 − m)/2.', num: 2, tol: 0.05, why: '(12 + 2 − 10)/2 = 2, so two pi bonds, two rings, or one of each.' },
      { p: '1-Butene releases 127 kJ/mol on hydrogenation and trans-2-butene 116. By how many kJ/mol is trans-2-butene the more stable?', hint: 'Less energy released means more stable to begin with.', num: 11, tol: 0.2, why: '127 − 116 = 11 kJ/mol more stable.' },
    ],
    qs: [
      nq('application', 'What is the degree of unsaturation of C₈H₈?', 5, 0.05, r`$(16+2-8)/2 = 5$ — for example a benzene ring plus one more pi bond, as in styrene.`, 'Degree of unsaturation'),
      nq('application', '2,3-Dimethyl-2-butene releases 111 kJ/mol on hydrogenation and ethylene 137. By how many kJ/mol is the tetrasubstituted alkene more stable?', 26, 0.2, r`$137 - 111 = 26$ kJ/mol, from hyperconjugation by the surrounding C–H bonds.`, 'Heat of hydrogenation'),
      nq('application', 'One carbocation is 10.0 kJ/mol more stable than another. By what factor does the pathway through it run faster at 298 K, with RT = 2.4776 kJ/mol?', 56.6, 0.2, r`$e^{10/2.4776} = 56.6$.`, 'Carbocation'),
      mc('concept', 'Why is a more highly substituted alkene more stable?', [
        ['Because adjacent C–H bonds donate electron density into the pi system by hyperconjugation', 'Correct — and it is measured directly by heats of hydrogenation.'],
        ['Because the alkyl groups shield the pi bond from reagents', 'That affects rate, not thermodynamic stability.'],
        ['Because it has more electrons in total', 'Total electron count does not set relative stability within an isomer series.'],
        ['Because substitution lengthens the double bond', 'The bond length barely changes across the series.'],
      ], 'Ask what the surrounding bonds can do with the pi orbital.', 'Heat of hydrogenation'),
      mc('transfer', 'HBr adds to an alkene and the halide is found on a carbon adjacent to where the mechanism predicted it. What is the explanation?', [
        ['A hydride or alkyl shift converted the first carbocation into a more stable one before capture', 'Correct — and the absence of such products is evidence against a free cation.'],
        ['The bromide attacked the alkene before protonation', 'Bromide is nucleophilic and the alkene is too; nothing would happen.'],
        ['Markovnikov’s rule has exceptions with HBr', 'The rule is obeyed; it is the identity of the cation that changed.'],
        ['The reaction went through a concerted syn addition', 'A concerted pathway could not move the skeleton.'],
      ], 'A product in an unexpected place usually reports a rearranged intermediate.', 'Carbocation rearrangement'),
      mc('interpretation', 'An addition to an optically active alkene gives a completely racemic product with no rearrangement. What does the pair of observations suggest?', [
        ['A planar intermediate with a lifetime long enough to be attacked from either face but short enough not to rearrange', 'Correct — the two observations bracket the intermediate’s lifetime.'],
        ['A concerted syn addition', 'A concerted addition would retain the stereochemical information.'],
        ['That the starting alkene was racemic', 'It is stated to be optically active.'],
        ['That no intermediate forms at all', 'Racemisation requires something symmetric in between.'],
      ], 'Racemisation and rearrangement are two different clocks on the same intermediate.', 'Carbocation'),
    ],
  },
  {
    id: 'orgc-u4-4-2',
    title: 'Alkene and Alkyne Transformations',
    core: r`**Hydroboration puts the oxygen on the other carbon, and it does it in one step.** Borane adds across the pi bond with boron and hydrogen delivered together through a four-centre transition state, so there is no cation and no rearrangement. Boron, being the larger and less electronegative partner, ends on the less hindered carbon; oxidation with hydrogen peroxide then replaces it with hydroxyl, retaining the position and the face. **Hydroboration** followed by oxidation therefore converts 1-hexene to 1-hexanol — the anti-Markovnikov product — and does so syn, with H and OH on the same face.

**Halogenation, epoxidation and dihydroxylation each have a fixed stereochemistry.** Bromine adds anti through a bridged bromonium ion, giving the two bromines on opposite faces. A peracid delivers one oxygen syn, giving an epoxide. Osmium tetroxide delivers two oxygens syn, giving a *cis*-diol. Ozone cleaves the bond entirely, giving two carbonyl compounds whose structures read the original substitution pattern straight off: an **ozonolysis** that returns acetone and acetaldehyde identifies the alkene as 2-methyl-2-butene and nothing else.

**Stoichiometry is the first calculation in every one of these.** One pi bond takes one equivalent of hydrogen, so C₁₀H₁₆ with three degrees of unsaturation takes three; an alkyne takes two. Yields then convert equivalents into grams: 8.42 g of 1-hexene is 0.1000 mol, and an 85 % hydroboration–oxidation gives $0.1000\times0.85\times102.17 = 8.68$ g of 1-hexanol. Running the arithmetic before the reaction is what decides whether a flask is the right size.

**Alkynes add the chemistry of an acidic hydrogen.** A terminal alkyne has a pKa near 25, against about 60 for an alkane, because its conjugate base holds the lone pair in an sp orbital. Sodium amide, whose conjugate acid ammonia has a pKa of 36, deprotonates it with 11 pKa units to spare, and the resulting **acetylide anion** alkylates primary halides by SN2. That is the standard way to make a carbon–carbon bond, and the reason the alkyne chapter is where synthesis is introduced.

**Partial reduction is where the choice of reagent is the whole answer.** Hydrogen over palladium takes an alkyne all the way to an alkane. Hydrogen over Lindlar catalyst stops at the *cis*-alkene. Sodium in liquid ammonia gives the *trans*-alkene through a radical anion. Same substrate, same transformation in outline, three different stereochemical outcomes selected by the reagent — which is why a synthesis specifies conditions rather than reactions.`,
    terms: [
      ['Hydroboration', 'Syn addition of borane followed by oxidation, giving the anti-Markovnikov alcohol with no rearrangement.'],
      ['Ozonolysis', 'Oxidative cleavage of a pi bond into two carbonyl compounds, used to locate the original double bond.'],
      ['Acetylide anion', 'The conjugate base of a terminal alkyne, pKa about 25, which alkylates primary halides by SN2.'],
      ['Percent yield', 'Moles of product obtained as a percentage of the moles theoretically available.'],
      ['Lindlar catalyst', 'A poisoned palladium catalyst that reduces an alkyne only as far as the cis-alkene.'],
    ],
    math: [
      [r`m_{\text{product}} = n_{\text{limiting}}\times\frac{\text{yield}}{100}\times M_{\text{product}}`, 'Mass of product from moles, yield and molar mass.'],
      [r`n_{\mathrm{H_2}} = \text{DoU}`, 'Equivalents of hydrogen consumed in complete reduction.'],
    ],
    example: {
      title: 'Grams from a yield',
      q: '8.42 g of 1-hexene (84.16 g/mol) is subjected to hydroboration–oxidation at 85 % yield. How much 1-hexanol (102.17 g/mol) is obtained?',
      a: r`$8.42/84.16 = 0.1000$ mol, times 0.85 gives 0.0850 mol, times 102.17 gives $8.68$ g.`,
    },
    pitfall: ['“Hydroboration gives the anti-Markovnikov product, so it breaks Markovnikov’s rule.”', 'It obeys the mechanism, which is what the rule describes. There is no carbocation in a hydroboration: boron and hydrogen are delivered together in one step, and boron ends up on the less hindered carbon for steric and electronic reasons that have nothing to do with cation stability. Calling it an exception suggests the rule is arbitrary, when the real point is that the orientation of any addition follows from its own intermediate — or from the absence of one.'],
    extension: ['Why the same alkyne gives cis or trans depending on the reagent', 'Catalytic hydrogenation delivers both hydrogens from the metal surface to the same face, so the alkene that forms is necessarily cis, and the Lindlar catalyst is simply poisoned enough that it stops there instead of reducing further. Dissolving sodium in ammonia instead transfers one electron to the alkyne, giving a radical anion that protonates to a vinyl radical; that radical inverts rapidly and settles in the trans geometry, where the two substituents are furthest apart, before the second electron and proton arrive. The stereochemistry is therefore decided by a conformational preference in a radical intermediate rather than by the catalyst, which is why no surface is involved and why the selectivity is high.'],
    checks: [
      { p: 'A compound of formula C₁₀H₁₆ is hydrogenated completely. How many equivalents of H₂ does it consume?', hint: 'One per degree of unsaturation.', num: 3, tol: 0.05, why: '(20 + 2 − 16)/2 = 3 degrees of unsaturation, so three equivalents — assuming no rings.' },
      { p: '0.1000 mol of 1-hexene gives 1-hexanol (102.17 g/mol) at 85 % yield. What mass of alcohol is obtained, in grams?', hint: 'Moles times yield times molar mass.', num: 8.684, tol: 0.02, why: '0.1000 × 0.85 × 102.17 = 8.68 g.' },
    ],
    qs: [
      nq('application', 'How many equivalents of H₂ does one alkyne consume on complete reduction to the alkane?', 2, 0.05, r`Two pi bonds, so two equivalents.`, 'Lindlar catalyst'),
      nq('application', 'A terminal alkyne has a pKa of 25 and ammonia 36. By how many pKa units is deprotonation by sodium amide favourable?', 11, 0.1, r`$36 - 25 = 11$ units, a factor of $10^{11}$ in the equilibrium constant.`, 'Acetylide anion'),
      nq('application', '0.100 mol of alkene gives 0.072 mol of alcohol. What is the percent yield?', 72, 0.2, r`$0.072/0.100\times100 = 72\,\%$.`, 'Percent yield'),
      mc('concept', 'Why does hydroboration–oxidation never give a rearranged product?', [
        ['Because boron and hydrogen are delivered in a single concerted step, so no carbocation ever exists', 'Correct — and this is the evidence for the concerted mechanism.'],
        ['Because borane is too bulky to allow a shift', 'Shifts occur within the substrate, not within the reagent.'],
        ['Because the reaction is run at low temperature', 'Rearrangement barriers are small enough that temperature would not suffice.'],
        ['Because the peroxide step corrects any rearrangement', 'Oxidation replaces boron with oxygen in place; it cannot move a skeleton.'],
      ], 'Ask what intermediate, if any, the mechanism provides.', 'Hydroboration'),
      mc('transfer', 'Ozonolysis of an unknown alkene gives acetone and acetaldehyde in equal amounts. What was the alkene?', [
        ['2-Methyl-2-butene, since each carbonyl carbon marks one end of the original double bond', 'Correct — the products map directly back onto the substitution pattern.'],
        ['2-Methyl-1-butene', 'That would give formaldehyde from the terminal carbon.'],
        ['2-Butene', 'That would give two equivalents of acetaldehyde and no acetone.'],
        ['It cannot be determined from the products', 'The products determine it uniquely, which is the point of the method.'],
      ], 'Reattach the two carbonyl carbons to each other.', 'Ozonolysis'),
      mc('interpretation', 'A chemist needs the trans-alkene from an internal alkyne and reports using hydrogen over Lindlar catalyst. What is wrong?', [
        ['Lindlar gives the cis-alkene; sodium in liquid ammonia is the reagent for trans', 'Correct — the stereochemistry is set by the reagent, not by the substrate.'],
        ['Lindlar would reduce the alkyne all the way to the alkane', 'That is what unpoisoned palladium does; Lindlar stops at the alkene.'],
        ['Lindlar requires a terminal alkyne', 'It works on internal alkynes, which is the usual case.'],
        ['Nothing is wrong; Lindlar gives either geometry depending on pressure', 'The syn delivery from a surface fixes the geometry.'],
      ], 'Which reagent delivers both hydrogens to the same face?', 'Lindlar catalyst'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'orgc-u5-5-1',
    title: 'Aromaticity and Hückel’s Rule',
    core: r`**Aromaticity has four conditions and one of them is arithmetic.** A ring is aromatic if it is cyclic, planar, fully conjugated — every atom contributing a p orbital — and holds $4n+2$ pi electrons for some non-negative integer $n$. **Hückel's rule** gives the allowed counts 2, 6, 10, 14, 18. Benzene has 6 and is aromatic; cyclobutadiene has 4 and is antiaromatic, destabilised rather than merely unstabilised; cyclooctatetraene has 8, which would require $n = 1.5$, and escapes the problem by puckering into a non-planar tub that is simply a cyclic polyene.

**The stabilisation is a measurable energy, and hydrogenation measures it.** Cyclohexene releases 120 kJ/mol on hydrogenation. Three isolated double bonds would therefore release 360, and benzene releases only 208, so benzene is 152 kJ/mol more stable than three isolated alkenes. That is the **resonance energy**, and its size is why benzene substitutes rather than adds: addition would cost the aromaticity, and 152 kJ/mol is more than the reaction can pay.

**Charge can create or destroy an aromatic count.** Cyclopentadiene has four pi electrons in its ring and one sp³ carbon, so it is not aromatic — but removing the proton from that carbon gives the cyclopentadienyl anion with six pi electrons over five equivalent carbons, which is. The effect on acidity is spectacular: cyclopentadiene has a pKa of 16, like an alcohol, against about 45 for a comparable alkene. Running it the other way, the cycloheptatrienyl **cation** has six pi electrons over seven carbons and is aromatic, which is why tropylium salts can be isolated.

**Heteroatoms count only the electrons they put in the pi system.** Pyridine's nitrogen contributes one electron to the ring and keeps its lone pair in an sp² orbital in the plane, so the ring has six pi electrons and the lone pair remains basic. Pyrrole's nitrogen must contribute its lone pair to reach six, so pyrrole is aromatic and barely basic at all. The pKaH values say it plainly: 5.2 for pyridine and about −4 for pyrrole, a difference of nine orders of magnitude from where one lone pair sits.

**The rule applies to planar, fully conjugated rings and nowhere else.** Applying it to a non-planar ring, to a ring with an sp³ carbon in it, or to the total pi electron count of a fused system rather than ring by ring produces confident nonsense. The four conditions are a checklist to be run in order, and the electron count is the last of them rather than the first.`,
    terms: [
      ['Aromaticity', 'The special stability of a cyclic, planar, fully conjugated ring holding 4n + 2 pi electrons.'],
      ['Hückel’s rule', 'The requirement of 4n + 2 pi electrons — 2, 6, 10, 14, 18 — for aromaticity.'],
      ['Antiaromatic', 'Destabilised by a cyclic, planar, conjugated system of 4n pi electrons.'],
      ['Resonance energy', 'The stabilisation of an aromatic ring relative to the isolated alkenes it formally contains.'],
      ['Cation', 'A positively charged species, which can itself be aromatic, as in cycloheptatrienyl.'],
    ],
    math: [
      [r`N_\pi = 4n+2,\quad n = 0,1,2,\dots`, 'Hückel’s allowed pi electron counts.'],
      [r`E_{\text{res}} = 3\,\Delta H_{\text{hyd}}(\text{cyclohexene}) - \Delta H_{\text{hyd}}(\text{benzene})`, 'Resonance energy from heats of hydrogenation.'],
    ],
    example: {
      title: 'Measuring 152 kJ/mol',
      q: 'Cyclohexene releases 120 kJ/mol on hydrogenation and benzene 208. What is benzene’s resonance energy?',
      a: r`Three isolated alkenes would release $3\times120 = 360$ kJ/mol. Benzene releases 208, so it starts $360-208 = 152$ kJ/mol lower than a hypothetical cyclohexatriene.`,
    },
    pitfall: ['“Any ring with alternating double bonds is aromatic.”', 'Cyclobutadiene has alternating double bonds, four pi electrons, and is antiaromatic — so unstable that it dimerises below 35 K. Cyclooctatetraene has them too, has eight pi electrons, and avoids antiaromaticity only by refusing to be planar. Alternation is a drawing convention; the electron count and the planarity are the physical conditions, and both have to be checked.'],
    extension: ['Why pyridine is basic and pyrrole is not', 'Count what each nitrogen contributes to the pi system. Pyridine’s nitrogen is sp² with one p electron in the ring and its lone pair in an sp² orbital lying in the ring plane, perpendicular to the pi system and therefore available to a proton: the ring reaches six pi electrons without it. Pyrrole’s nitrogen has only one p orbital to work with and the ring needs its two electrons to reach six, so the lone pair is part of the aromatic system and protonating it would cost the aromaticity. The measured pKaH values, 5.2 against about −4, put a number on that difference, and the same bookkeeping explains why imidazole has one basic nitrogen and one that is not.'],
    checks: [
      { p: 'Hückel’s rule allows 4n + 2 pi electrons. How many does n = 3 give?', hint: 'Substitute.', num: 14, tol: 0.05, why: '4 × 3 + 2 = 14 pi electrons.' },
      { p: 'Cyclohexene releases 120 kJ/mol on hydrogenation and benzene 208. What is benzene’s resonance energy, in kJ/mol?', hint: 'Compare with three isolated alkenes.', num: 152, tol: 1, why: '3 × 120 − 208 = 152 kJ/mol.' },
    ],
    qs: [
      nq('application', 'How many pi electrons does Hückel’s rule allow for n = 4?', 18, 0.05, r`$4\times4+2 = 18$.`, 'Hückel’s rule'),
      nq('application', 'Cyclooctatetraene has 8 pi electrons. What value of n would 4n + 2 = 8 require?', 1.5, 0.02, r`$n = (8-2)/4 = 1.5$, not an integer, so the count is not allowed.`, 'Antiaromatic'),
      nq('application', 'How many pi electrons does the cyclopentadienyl anion have?', 6, 0.05, r`Four from the two double bonds plus the two of the new lone pair: six, an allowed count.`, 'Aromaticity'),
      mc('concept', 'Why does benzene substitute rather than add, unlike an ordinary alkene?', [
        ['Because addition would destroy the aromatic system, costing about 152 kJ/mol that the reaction cannot repay', 'Correct — substitution restores the ring and addition does not.'],
        ['Because its pi bonds are too short to react', 'Bond length is not what blocks addition.'],
        ['Because it has no pi electrons available', 'It has six, and they are what attack the electrophile.'],
        ['Because addition is kinetically impossible', 'Addition intermediates form readily; it is the product energy that forbids it.'],
      ], 'Compare the products, not the starting materials.', 'Resonance energy'),
      mc('transfer', 'Cyclopentadiene has a pKa of 16, comparable to an alcohol, and far below a typical alkene. Why?', [
        ['Because deprotonation gives a six-pi-electron aromatic anion over five equivalent carbons', 'Correct — the product’s aromaticity is worth about thirty pKa units.'],
        ['Because the ring is strained and relieves strain on deprotonation', 'A five-membered ring carries little strain, and the anion is not less strained.'],
        ['Because the C–H bond is unusually weak', 'The homolytic bond strength is unremarkable; it is the anion that is stabilised.'],
        ['Because the sp³ carbon is electronegative', 'Carbon’s electronegativity does not change between these compounds.'],
      ], 'Acidity is about the stability of what is left behind.', 'Aromaticity'),
      mc('interpretation', 'A seven-membered fully conjugated ring is found to form a stable, isolable salt when a hydride is removed. What does that indicate?', [
        ['That the resulting cation has six pi electrons and is aromatic', 'Correct — this is the tropylium ion.'],
        ['That the neutral ring was antiaromatic', 'Cycloheptatriene is a non-planar polyene, neither aromatic nor antiaromatic.'],
        ['That the ring must contain a heteroatom', 'All seven atoms are carbon.'],
        ['That Hückel’s rule does not apply to charged species', 'It applies to them directly, which is the whole point here.'],
      ], 'Count the pi electrons after removing a hydride.', 'Cation'),
    ],
  },
  {
    id: 'orgc-u5-5-2',
    title: 'Electrophilic Aromatic Substitution and Directing Effects',
    core: r`**One mechanism covers the whole unit.** In an **electrophilic aromatic substitution** the ring's pi electrons attack an electrophile to give a cationic intermediate — the arenium ion, or sigma complex — in which the positive charge is delocalised over three carbons. A base then removes the proton from the attacked carbon, restoring aromaticity. The first step is slow and the second fast, so everything about rate and position is decided by how well the arenium ion is stabilised.

**Directing effects are a statement about where the charge goes.** Ortho and para attack place the positive charge on the carbon bearing the substituent in one of the three contributing structures; meta attack never does. So an electron-donating substituent stabilises the ortho and para intermediates specifically and is an ortho–para director; an electron-withdrawing one destabilises them specifically and is therefore a meta director. The **directing effect** and the activating or deactivating effect are the same cause seen twice, with one famous exception.

**Partial rate factors turn a product ratio into position-by-position rates.** Toluene nitrates about 25 times faster than benzene overall and gives 59 % ortho, 4 % meta and 37 % para. Benzene has six equivalent positions, toluene two ortho, two meta and one para, so each position's rate relative to one benzene position is

$$f_{\text{pos}} = 25\times\frac{\text{fraction}}{\text{number of such positions}}\times 6$$

which gives 44.3 ortho, 3.0 meta and 55.5 para. Read properly, methyl accelerates the para position fifty-five-fold and the meta position barely at all — and the 7.2 kJ/mol between para and meta is all it takes.

**The halogens are the exception, and the reason is worth knowing.** Chlorine deactivates the ring — nitration is slower than benzene's — yet directs ortho and para. Induction, which operates through the sigma bonds and acts at every position, dominates the overall rate; resonance donation from the chlorine lone pair, which can only reach ortho and para, dominates the position. Two effects of opposite sign with different geometric reach, and both are measurable separately in the rate data.

**Order of operations is the practical content.** Nitrobenzene nitrates about $10^{-5}$ times as fast as benzene, so a disubstituted product must be built in the right sequence: nitrate then alkylate and you cannot alkylate at all, because Friedel–Crafts fails on strongly deactivated rings. Alkylate then nitrate and the methyl directs the nitro group ortho and para. The same two reactions in two orders give different products or none, which is why aromatic synthesis is taught as a planning problem.`,
    terms: [
      ['Electrophilic aromatic substitution', 'Attack of an electrophile on an aromatic ring followed by loss of a proton, restoring aromaticity.'],
      ['Arenium ion', 'The cationic intermediate with charge delocalised over three ring carbons.'],
      ['Directing effect', 'A substituent’s preference for directing an incoming electrophile ortho and para, or meta.'],
      ['Partial rate factor', 'The rate at one specific ring position relative to one position of benzene.'],
      ['Friedel–Crafts reaction', 'Alkylation or acylation of an arene, which fails on strongly deactivated rings.'],
    ],
    math: [
      [r`f_{\text{pos}} = k_{\text{rel}}\times\frac{\text{fraction}}{N_{\text{pos}}}\times 6`, 'Partial rate factor from an overall rate ratio and an isomer distribution.'],
      [r`\frac{f_1}{f_2} = e^{\Delta\Delta G^\ddagger/RT}`, 'The energy difference behind two partial rate factors.'],
    ],
    example: {
      title: 'What 37 % para really means',
      q: 'Toluene nitrates 25 times faster than benzene and gives 37 % para. What is the partial rate factor for the para position?',
      a: r`There is one para position against benzene's six equivalent ones, so $f_{\text{para}} = 25\times(0.37/1)\times6 = 55.5$. The para carbon of toluene is 55 times more reactive than one carbon of benzene.`,
    },
    pitfall: ['“Activating groups direct ortho–para and deactivating groups direct meta.”', 'True except for the halogens, which deactivate and still direct ortho–para. The generalisation works because both effects usually come from the same electron donation or withdrawal, but with a halogen two effects compete: induction through the sigma framework slows every position, while lone-pair donation speeds ortho and para specifically. Stating the generalisation as a law makes the halogens look arbitrary; stating it as two separate effects predicts them.'],
    extension: ['Why Friedel–Crafts alkylation fails where nitration merely slows', 'Nitration of nitrobenzene is about 10⁵ times slower than benzene’s and still proceeds under forcing conditions, because the nitronium ion is a very strong electrophile. A Friedel–Crafts alkylation uses a carbocation generated by a Lewis acid from an alkyl halide, which is a much weaker electrophile and is in equilibrium with its precursor; on a strongly deactivated ring the attack is slower than the cation’s own decomposition or rearrangement, so no product forms at all. The practical rule — never Friedel–Crafts onto a ring bearing a nitro, cyano, carbonyl or sulfonyl group — follows from comparing the electrophile’s strength with the ring’s nucleophilicity, not from an arbitrary prohibition. It is also why the nitro group is installed last, or installed and then reduced.'],
    checks: [
      { p: 'Toluene nitration gives 59 % ortho, 4 % meta and 37 % para. What percentage of the product is ortho plus para?', hint: 'Add two of the three.', num: 96, tol: 0.2, why: '59 + 37 = 96 %, the signature of an ortho–para director.' },
      { p: 'Toluene nitrates 25 times faster than benzene and gives 37 % para at its single para position. What is the partial rate factor for para?', hint: '25 × fraction/positions × 6.', num: 55.5, tol: 0.2, why: '25 × 0.37 × 6 / 1 = 55.5.' },
    ],
    qs: [
      nq('application', 'Using the same data, what is the partial rate factor for the two meta positions of toluene?', 3, 0.05, r`$25\times(0.04/2)\times6 = 3.0$ — methyl barely accelerates meta at all.`, 'Partial rate factor'),
      nq('application', 'Nitrobenzene nitrates about 10⁻⁵ times as fast as benzene. By how many powers of ten is it deactivated?', 5, 0.05, r`$10^{-5}$ is five orders of magnitude.`, 'Electrophilic aromatic substitution'),
      nq('application', 'Two positions have partial rate factors of 55.5 and 3.0. What is the difference in activation free energy, in kJ/mol, with RT = 2.4776?', 7.229, 0.02, r`$2.4776\ln(55.5/3.0) = 2.4776\times2.918 = 7.23$ kJ/mol.`, 'Arenium ion'),
      mc('concept', 'Why does an electron-donating substituent direct an electrophile ortho and para rather than meta?', [
        ['Because only the ortho and para arenium ions place the positive charge on the substituted carbon, where donation can stabilise it', 'Correct — the selectivity is a property of the intermediate, not of the ring.'],
        ['Because the meta positions are sterically blocked', 'Meta is the least hindered position, which is why sterics cannot be the explanation.'],
        ['Because the substituent physically pushes the electrophile around the ring', 'Nothing moves the electrophile; three different intermediates have three different energies.'],
        ['Because ortho and para are closer to the substituent', 'Para is the furthest position from the substituent and is still favoured.'],
      ], 'Draw the three contributing structures of each arenium ion.', 'Directing effect'),
      mc('transfer', 'Chlorobenzene nitrates more slowly than benzene but gives mainly ortho and para products. What explains the pair of facts?', [
        ['Induction slows every position while lone-pair donation accelerates ortho and para specifically', 'Correct — two effects of opposite sign with different reach.'],
        ['The measurement of the rate must be mistaken', 'Both the rate and the distribution are reproducible.'],
        ['Chlorine is an activating group whose effect is masked by the solvent', 'It genuinely deactivates; the overall rate is below benzene’s.'],
        ['Steric hindrance by chlorine blocks the meta positions', 'Meta is the least hindered position of the three.'],
      ], 'Separate the effect on overall rate from the effect on position.', 'Directing effect'),
      mc('interpretation', 'A chemist nitrates benzene and then attempts a Friedel–Crafts alkylation, obtaining no product. What is the diagnosis?', [
        ['The nitro group deactivates the ring far too much for a weak carbocation electrophile; the order should be reversed', 'Correct — alkylate first, then nitrate.'],
        ['The nitration consumed all the benzene', 'Nitrobenzene is the substrate for the second step and is present.'],
        ['Friedel–Crafts requires an alkene rather than a halide', 'Either precursor works; the ring is the problem.'],
        ['The catalyst was the wrong Lewis acid', 'No Lewis acid makes a sufficiently strong electrophile for this ring.'],
      ], 'Compare the electrophile’s strength with the ring’s nucleophilicity.', 'Friedel–Crafts reaction'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'orgc-u6-6-1',
    title: 'Nucleophilic Addition to Aldehydes and Ketones',
    core: r`**One polar bond organises the entire chapter.** The carbonyl carbon carries a partial positive charge because oxygen is far more electronegative, and it is sp² and therefore open from both faces. **Nucleophilic addition** is the consequence: a nucleophile attacks the carbon, oxygen takes the pair as an alkoxide, and a proton source finishes the job. Cyanide gives a cyanohydrin, a Grignard reagent gives an alcohol with a new carbon–carbon bond, hydride gives an alcohol, and an amine gives an imine after loss of water.

**Aldehydes are more reactive than ketones, for two reasons that both have numbers.** An aldehyde's carbonyl carbon bears one alkyl group and a ketone's bears two, so the ketone is both more hindered to attack and more stabilised electronically in the starting material. The effect is large and shows up most clearly in hydration.

**Hydration equilibria are the cleanest measure of carbonyl reactivity.** Water adds reversibly to give a geminal diol, and the **hydration equilibrium** constant spans seven orders of magnitude: formaldehyde 2000, acetaldehyde 1.0, acetone 0.0014. Since

$$\%\text{hydrate} = \frac{100K}{1+K}$$

formaldehyde in water is 99.95 % hydrated, acetaldehyde exactly 50 %, and acetone only 0.14 %. The corresponding free energies are $-18.8$, 0 and $+16.3$ kJ/mol, and the whole range comes from replacing two hydrogens with two methyls.

**Protecting a carbonyl is the same chemistry run to a stable product.** With two equivalents of alcohol and an acid catalyst, an aldehyde or ketone forms an **acetal**, which is inert to base, to nucleophiles and to hydride — and is converted straight back by aqueous acid. That reversibility is what makes it a protecting group: the equilibrium is driven forwards by removing water and backwards by adding it, with no change of reagent class at all.

**The equilibrium position decides what is worth trying.** A reaction with $K = 0.0014$ is not a reaction unless something removes the product, and a reaction with $K = 2000$ cannot be stopped halfway. That is why cyanohydrin formation from a ketone needs a cyanide excess, why acetal formation needs a water trap, and why reductions and Grignard additions — which are irreversible, because the alkoxide is not going anywhere — are the additions that simply work.`,
    terms: [
      ['Nucleophilic addition', 'Attack of a nucleophile at a carbonyl carbon, giving an alkoxide that is then protonated.'],
      ['Hydration equilibrium', 'The reversible addition of water to a carbonyl, with K from 2000 for formaldehyde to 0.0014 for acetone.'],
      ['Geminal diol', 'The product of carbonyl hydration, with two hydroxyl groups on one carbon.'],
      ['Acetal', 'The product of two equivalents of alcohol with a carbonyl, stable to base and reversed by aqueous acid.'],
      ['Cyanohydrin', 'The product of cyanide addition to a carbonyl, bearing a hydroxyl and a nitrile on the same carbon.'],
    ],
    math: [
      [r`\%\text{hydrate} = \frac{100K}{1+K}`, 'Percentage hydrated from the hydration equilibrium constant.'],
      [r`\Delta G^\circ = -RT\ln K`, 'The free energy behind that constant.'],
    ],
    example: {
      title: 'Three carbonyls in water',
      q: 'Formaldehyde, acetaldehyde and acetone have hydration constants of 2000, 1.0 and 0.0014. How much of each is hydrated?',
      a: r`$100\times2000/2001 = 99.95\,\%$, $100\times1/2 = 50\,\%$ and $100\times0.0014/1.0014 = 0.14\,\%$. Two methyl groups are worth a factor of a million in the equilibrium constant.`,
    },
    pitfall: ['“An acetal is a different kind of compound, so it needs different chemistry to remove.”', 'It is the same addition run twice and reversed by the same acid catalyst with water instead of alcohol. That is precisely why it works as a protecting group: nothing exotic is needed in either direction, and the equilibrium is steered by whether water is being removed or supplied. Treating protection and deprotection as unrelated reactions hides the one fact that makes the strategy reliable.'],
    extension: ['Why a million-fold range in hydration constants comes from two methyl groups', 'Two effects add. Electronically, each alkyl group donates electron density into the carbonyl carbon, reducing the partial positive charge the nucleophile is attracted to and stabilising the starting material relative to the tetrahedral product. Sterically, the carbonyl carbon goes from sp² with 120° angles to sp³ with 109.5° on addition, which brings the substituents closer together — a penalty that is negligible for two hydrogens and substantial for two methyls. Neither effect alone is worth six orders of magnitude, but together they account for the measured spread, and the same two effects in the same order explain why aldehydes react faster than ketones with every nucleophile, not only with water.'],
    checks: [
      { p: 'Acetaldehyde has a hydration equilibrium constant of 1.0. What percentage of it is hydrated in water?', hint: '100K/(1 + K).', num: 50, tol: 0.2, why: '100 × 1.0/2.0 = 50 %, an even split.' },
      { p: 'Acetone has a hydration constant of 0.0014. What percentage of it is hydrated?', hint: 'The same formula with a small K.', num: 0.1398, tol: 0.002, why: '100 × 0.0014/1.0014 = 0.140 %.' },
    ],
    qs: [
      nq('application', 'Formaldehyde has a hydration constant of 2000. What is ΔG° for its hydration, in kJ/mol, with RT = 2.4776?', -18.83, 0.05, r`$-RT\ln 2000 = -2.4776\times7.601 = -18.8$ kJ/mol.`, 'Hydration equilibrium'),
      nq('application', 'What percentage of formaldehyde is hydrated in water, with K = 2000?', 99.95, 0.02, r`$100\times2000/2001 = 99.95\,\%$.`, 'Geminal diol'),
      nq('application', 'Formaldehyde’s hydration constant is 2000 and acetone’s 0.0014. What is the base-ten logarithm of the ratio?', 6.155, 0.01, r`$\log_{10}(2000/0.0014) = \log_{10}(1.43\times10^6) = 6.15$.`, 'Nucleophilic addition'),
      mc('concept', 'Why is an aldehyde more reactive towards nucleophiles than a ketone?', [
        ['Because it has one alkyl group instead of two, so it is both less hindered and less stabilised electronically', 'Correct — and the hydration constants put a factor of 700 on it.'],
        ['Because its carbonyl oxygen is more electronegative', 'The oxygen is the same atom in both.'],
        ['Because the aldehyde hydrogen is acidic', 'The aldehyde C–H is not acidic, and acidity is not what addition requires.'],
        ['Because ketones are not electrophilic at all', 'They are, merely less so.'],
      ], 'Count the alkyl groups and ask what each one does.', 'Nucleophilic addition'),
      mc('transfer', 'An ester group must survive a Grignard addition elsewhere in the molecule, and there is also a ketone present. What should be done?', [
        ['Protect the ketone as an acetal, run the Grignard on the ester, then hydrolyse the acetal with aqueous acid', 'Correct — the acetal is inert to the organometallic and is removed under conditions nothing else minds.'],
        ['Run the Grignard cold, since the ketone will react more slowly', 'The ketone is the more reactive electrophile and would be attacked first.'],
        ['Reduce the ketone first and reoxidise afterwards', 'Possible in principle but two redox steps where one protection does the job.'],
        ['Use an excess of Grignard reagent so both react', 'That destroys the ketone, which is what had to be preserved.'],
      ], 'One of the two carbonyls can be made temporarily invisible.', 'Acetal'),
      mc('interpretation', 'A cyanohydrin formation from a ketone stalls at low conversion even with long reaction times. What does that indicate?', [
        ['That the equilibrium constant is small, so conversion needs an excess of cyanide or removal of the product', 'Correct — a stalled reaction at long times is a thermodynamic limit, not a kinetic one.'],
        ['That the cyanide has decomposed', 'Decomposition would give no product at all rather than a stable low conversion.'],
        ['That the ketone is not electrophilic', 'It is, and some product does form.'],
        ['That the reaction needs a higher temperature', 'Heating an unfavourable equilibrium generally makes the conversion worse.'],
      ], 'A reaction that stops short at long times is reporting its equilibrium.', 'Cyanohydrin'),
    ],
  },
  {
    id: 'orgc-u6-6-2',
    title: 'Acyl Substitution and Enolate Condensations',
    core: r`**Acyl substitution replaces the group on the carbonyl rather than adding to it.** In **nucleophilic acyl substitution** the nucleophile adds to give a tetrahedral intermediate, which then expels the best leaving group. Reactivity therefore follows leaving-group ability: acid chloride above anhydride above ester above amide above carboxylate. Each member can be converted to any member below it and none to any above it without activation, which is the single most useful ordering in synthetic planning.

**The alpha hydrogen is acidic because its anion is delocalised onto oxygen.** Removing a proton next to a carbonyl gives an **enolate** whose charge is shared between carbon and oxygen. The pKa values follow the stabilisation: acetone 19.3, ethyl acetate 25.6, a β-ketoester 11, diethyl malonate 13. The two carbonyls of a β-ketoester share the charge between them, which is worth 8.3 pKa units against a simple ketone.

**How much enolate you get is an equilibrium, and it is often tiny.** Ethoxide, whose conjugate acid has a pKa of 16, deprotonates acetone with an equilibrium constant of $10^{16-19.3} = 5.0\times10^{-4}$. Starting from equal concentrations, that leaves only 2.19 % of the ketone as enolate — enough for a reaction that consumes it, and nowhere near enough for one that needs it stoichiometrically. For quantitative enolate formation the base must be stronger than the substrate: lithium diisopropylamide, pKaH about 36, does it completely and irreversibly.

**Condensations build carbon skeletons out of that small equilibrium.** In an **aldol condensation** the enolate of one carbonyl attacks another, giving a β-hydroxy carbonyl that dehydrates to an enone. In a Claisen condensation two esters combine to give a β-ketoester, and the reaction only goes to completion because the product is acidic enough — pKa 11 — to be deprotonated by the ethoxide present, which removes it from the equilibrium. Two moles of ester give one mole of product, so 0.200 mol of ester at 70 % yield gives 0.070 mol.

**The practical problem is selectivity, and it is solved by choosing the base.** A ketone with two different alpha positions can give two enolates; an aldol between two different carbonyls can give four products. The remedies are all quantitative: use a base strong enough to deprotonate completely and at low temperature so the kinetic enolate is trapped, or use a substrate with only one acidic position, or use a β-ketoester whose single very acidic position wins by eight pKa units. Each of those is a decision made on the pKa table rather than by hope.`,
    terms: [
      ['Nucleophilic acyl substitution', 'Addition to a carbonyl followed by expulsion of a leaving group, replacing the acyl substituent.'],
      ['Enolate', 'The anion formed by removing an alpha hydrogen, with charge delocalised onto the carbonyl oxygen.'],
      ['Alpha hydrogen', 'A hydrogen on the carbon next to a carbonyl, made acidic by enolate delocalisation.'],
      ['Aldol condensation', 'Addition of an enolate to a second carbonyl, giving a β-hydroxy carbonyl that can dehydrate.'],
      ['Claisen condensation', 'Combination of two esters into a β-ketoester, driven to completion by deprotonating the acidic product.'],
    ],
    math: [
      [r`K = 10^{\mathrm{p}K_a(\text{base's acid}) - \mathrm{p}K_a(\text{substrate})}`, 'The equilibrium constant for a deprotonation.'],
      [r`\text{fraction} = \frac{\sqrt{K}}{1+\sqrt{K}}`, 'Fraction deprotonated from equal starting concentrations of substrate and base.'],
    ],
    example: {
      title: 'How little enolate ethoxide makes',
      q: 'Ethoxide (pKaH 16) is mixed with an equal concentration of acetone (pKa 19.3). What fraction of the acetone becomes enolate?',
      a: r`$K = 10^{16-19.3} = 5.01\times10^{-4}$, so $\sqrt{K} = 0.0224$ and the fraction is $0.0224/1.0224 = 2.19\,\%$. Enough to catalyse, not enough to use up.`,
    },
    pitfall: ['“Ethoxide deprotonates a ketone, so it makes the enolate.”', 'It makes 2 % of the enolate, in equilibrium with 98 % ketone. That is sufficient for a catalytic aldol, where the enolate is consumed and replenished, and useless for an alkylation that needs the enolate present in stoichiometric amount before the halide is added. The distinction is the difference between a reagent and a catalyst, and it is read straight off the pKa difference.'],
    extension: ['Why the Claisen condensation needs a full equivalent of base and the aldol does not', 'Each individual step of a Claisen condensation is thermodynamically unfavourable: the enolate is formed in tiny amount and the tetrahedral intermediate expels ethoxide to give a product no more stable than the starting esters. What drives it is the last step, in which the β-ketoester product — pKa about 11, eight units below the starting ester’s alpha position — is deprotonated by the ethoxide present and removed from every preceding equilibrium. That requires a full stoichiometric equivalent of base, consumed rather than recycled, and the product is isolated only after acidification at the end. An aldol condensation needs no such driving force once dehydration to the conjugated enone occurs, which is why catalytic hydroxide suffices there.'],
    checks: [
      { p: 'Acetone has an alpha pKa of 19.3 and ethyl acetate 25.6. What is the difference?', hint: 'Subtract.', num: 6.3, tol: 0.02, why: '25.6 − 19.3 = 6.3 pKa units: the ketone is over a million times the stronger acid.' },
      { p: 'Ethoxide’s conjugate acid has a pKa of 16 and acetone 19.3. By how many powers of ten is deprotonation of acetone by ethoxide unfavourable?', hint: 'The difference of the pKa values.', num: 3.3, tol: 0.02, why: '19.3 − 16 = 3.3, so K = 10⁻³·³.' },
    ],
    qs: [
      nq('application', 'Equal concentrations of acetone (pKa 19.3) and ethoxide (pKaH 16) are mixed. What percentage of the acetone is present as the enolate?', 2.19, 0.03, r`$K = 10^{-3.3} = 5.01\times10^{-4}$; $\sqrt{K}/(1+\sqrt{K}) = 2.19\,\%$.`, 'Enolate'),
      nq('application', 'A β-ketoester has an alpha pKa of 11 and a simple ketone 19.3. What is the difference in pKa?', 8.3, 0.02, r`$19.3 - 11 = 8.3$ units, from sharing the charge between two carbonyls.`, 'Alpha hydrogen'),
      nq('application', 'A Claisen condensation consumes two moles of ester per mole of product. How many moles of β-ketoester come from 0.200 mol of ester at 70 % yield?', 0.07, 0.001, r`$0.200/2\times0.70 = 0.070$ mol.`, 'Claisen condensation'),
      mc('concept', 'Why is an acid chloride more reactive than an amide towards nucleophilic acyl substitution?', [
        ['Because chloride is a far better leaving group from the tetrahedral intermediate than amide', 'Correct — the ordering is a leaving-group ordering.'],
        ['Because the acid chloride is a smaller molecule', 'Size is not what sets the reactivity order.'],
        ['Because amides have no carbonyl', 'They do; it is simply far less reactive.'],
        ['Because chloride is more electronegative than nitrogen', 'Electronegativity matters less here than the stability of the departing anion.'],
      ], 'The second step of the mechanism is where the series is decided.', 'Nucleophilic acyl substitution'),
      mc('transfer', 'A ketone must be alkylated at one specific alpha position in quantitative enolate form. What base and conditions should be used?', [
        ['Lithium diisopropylamide at low temperature, which deprotonates completely and traps the kinetic enolate', 'Correct — a base whose conjugate acid has a pKa of 36 against the ketone’s 19.3.'],
        ['Sodium ethoxide in ethanol at reflux', 'That gives about 2 % enolate and the thermodynamic mixture.'],
        ['Aqueous sodium hydroxide', 'Water would protonate the enolate and hydroxide is far too weak.'],
        ['Catalytic acid, to form the enol instead', 'An enol is neutral and far less nucleophilic than an enolate.'],
      ], 'Compare pKa values and ask what completeness requires.', 'Enolate'),
      mc('interpretation', 'A Claisen condensation gives almost no product when run with a catalytic amount of ethoxide. What does that show?', [
        ['That a full equivalent is needed, because the reaction is driven by deprotonating the acidic product', 'Correct — the base is consumed rather than recycled.'],
        ['That ethoxide is the wrong base entirely', 'It is the standard base; the amount is what was wrong.'],
        ['That the ester was impure', 'An impurity would not produce this specific stoichiometric dependence.'],
        ['That the reaction needs higher temperature', 'Heating cannot supply a missing equivalent of base.'],
      ], 'Ask what makes the overall reaction favourable at all.', 'Claisen condensation'),
    ],
  },
];
