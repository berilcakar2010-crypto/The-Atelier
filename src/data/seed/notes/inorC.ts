import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Inorganic Chemistry Units 4 and 5: main-group chemistry and organometallics. */
export const inorC: NoteSpec[] = [
  {
    id: 'inor-u4-4-1',
    title: 'Periodic Trends across the Main Group',
    core: r`**Almost everything the main group does follows from one quantity: how much nuclear charge a valence electron actually feels.** The other electrons screen the nucleus, and **Slater's rules** put a number on the screening: electrons in the same shell screen by 0.35 each, those one shell in by 0.85, and those further in by 1.00. For sodium's $3s$ electron,

$$Z^* = 11 - (8\times0.85 + 2\times1.00) = 2.20$$

For fluorine's $2p$, $Z^* = 9 - (6\times0.35 + 2\times0.85) = 5.20$. **Across a period $Z^*$ rises steeply** — each added proton is screened by only 0.35 — so atoms contract, ionisation energies rise and electronegativity rises. **Down a group $Z^*$ barely changes**: potassium's $4s$ also sees $Z^* = 2.20$, exactly sodium's, and the difference between the two elements is entirely that the electron is in a larger shell.

**That is why group trends are about $n$ and period trends are about $Z^*$**, and why the two produce such different chemistry. Lithium through caesium all lose one electron easily and differ mainly in size and in the lattice and hydration energies that size controls. Sodium through chlorine span the whole range from a metal that reduces water to a gas that oxidises almost anything.

**Electronegativity difference measures bond polarity, and the dipole moment measures it independently.** A fully ionic H–F bond at the observed 91.7 pm separation would have a dipole moment of $e\times d = 4.40$ D. The measured moment is 1.826 D, so the bond is

$$\frac{1.826}{4.403} = 41.5\ \%\ \text{ionic}$$

Hydrogen fluoride, the most polar simple hydride there is, is less than half ionic. **No bond between unlike atoms is purely one thing**, and the percentage is a useful number precisely because it is intermediate.

**Two anomalies in the trends do most of the explaining in the heavier main group.** The **inert pair effect** is that the heaviest elements of groups 13 to 15 prefer an oxidation state two below the group number: thallium is stable as Tl(I) and oxidising as Tl(III), lead as Pb(II) and oxidising as Pb(IV). It is not that the $s$ pair is inert but that the bonds formed by using it are weak, because the heavy element's valence orbitals are large and diffuse and overlap poorly, so the energy returned does not pay for the promotion. The second anomaly is **catenation**: carbon forms endless chains of C–C bonds at 346 kJ/mol, while Si–Si is 222 kJ/mol — a ratio of 1.56 — so silicon chains longer than a few atoms are thermodynamically marginal and silicon chemistry is a chemistry of Si–O instead. **Carbon's uniqueness in biology is a bond-energy fact**, not a mystery.

**Hydrogen belongs nowhere and that is informative.** It has one electron like an alkali metal, needs one like a halogen, and in practice does neither: its ionisation energy of 1312 kJ/mol is nearer fluorine's than lithium's, its hydride ion is a strong base rather than a stable anion, and in the condensed phase it mostly exists as a shared proton. The periodic table's difficulty with hydrogen is a feature of hydrogen rather than a defect of the table.`,
    terms: [
      ['Effective nuclear charge', 'The net nuclear charge a valence electron feels after screening, estimated by Slater’s rules, which sets atomic size, ionisation energy and electronegativity.'],
      ['Slater’s rules', 'An empirical screening scheme: 0.35 per electron in the same shell, 0.85 per electron one shell inwards and 1.00 for deeper ones.'],
      ['Percentage ionic character', 'The measured dipole moment of a bond divided by the moment a full unit charge at the same separation would give.'],
      ['Inert pair effect', 'The preference of the heaviest p-block elements for an oxidation state two below the group number, caused by poor overlap of their large valence orbitals rather than by any inertness of the s pair.'],
      ['Catenation', 'The formation of chains of bonds between like atoms, which is extensive for carbon and marginal for silicon because the homonuclear bond energy falls sharply down the group.'],
    ],
    math: [
      [r`Z^* = Z - S,\qquad S = 0.35n_{\text{same}} + 0.85n_{n-1} + 1.00\,n_{\le n-2}`, 'Slater’s estimate of effective nuclear charge.'],
      [r`\%\ \text{ionic} = \frac{\mu_{\text{obs}}}{e\,d}\times100`, 'Percentage ionic character from the dipole moment and the bond length.'],
    ],
    example: {
      title: 'Why sodium and potassium are so alike',
      q: 'Sodium and potassium differ by eight protons, yet their chemistry is nearly identical. Why?',
      a: r`Because their valence electrons feel the same effective nuclear charge. Slater's rules give $Z^* = 11 - 8(0.85) - 2(1.00) = 2.20$ for sodium's $3s$ and $Z^* = 19 - 8(0.85) - 10(1.00) = 2.20$ for potassium's $4s$ — identical to two decimal places. The eight extra protons are matched almost exactly by the eight extra electrons that screen them. What differs is the principal quantum number: the potassium electron is in a larger, higher-energy shell, so it is lost more easily (418 against 496 kJ/mol) and the resulting ion is larger. Group chemistry is a chemistry of size, and period chemistry is a chemistry of charge.`,
    },
    pitfall: ['“The inert pair effect means the s² pair is chemically inert.”', 'If the pair were inert, the ionisation energies would show it, and they do not: thallium’s third ionisation energy is high but not anomalously so. What is anomalous is the bond energy returned. A heavy element’s valence orbitals are large and diffuse, so Tl–Cl or Pb–Cl bonds are weak, and three or four of them do not release enough energy to pay for promoting and ionising the s pair. The effect is therefore about the products, not the atom — which is why it is strongest with large soft ligands and weakest with fluorine and oxygen, where PbF4 and PbO2 are perfectly stable. Calling it inertness hides the explanation and makes the exceptions look arbitrary.'],
    extension: ['Why the second-row elements are the odd ones out, and what that does to the whole table', 'Nitrogen, oxygen and fluorine are systematically anomalous in their groups, and the reason is that they have no d orbitals in the core and very small radii. Three consequences follow. First, they cannot exceed an octet, so NF5 and OF6 do not exist while PF5 and SF6 do — an argument that used to be made in terms of d-orbital participation and is now understood as a matter of size and of how many ligands will fit around a small atom. Second, their lone pairs are crowded, so the single bonds between them are weak: F–F at 159 kJ/mol is weaker than Cl–Cl at 243, and N–N at 167 is weaker than P–P at 201, reversing the usual downward trend. Third, their 2p orbitals overlap well with each other, so they form strong multiple bonds where the heavier elements do not: N2 and O2 are diatomic gases with triple and double bonds while phosphorus and sulfur are solids with single-bonded cages and rings. Taken together these three facts explain why the biosphere is made of C, N, O and H and not of their heavier congeners, and why the diagonal relationships — lithium with magnesium, beryllium with aluminium, boron with silicon — exist at all: moving down and right simultaneously holds the balance between size and charge roughly constant.'],
    checks: [
      { p: 'What effective nuclear charge does the 3s electron of sodium feel, by Slater’s rules?', hint: 'Eight electrons one shell in, two deeper.', num: 2.2, tol: 0.02, why: '11 − (8 × 0.85 + 2 × 1.00) = 11 − 8.8 = 2.20, which is why sodium loses that electron for 496 kJ/mol.' },
      { p: 'What effective nuclear charge does a 2p electron of fluorine feel, by the same rules?', hint: 'Six other electrons in the same shell, two in the first shell.', num: 5.2, tol: 0.02, why: '9 − (6 × 0.35 + 2 × 0.85) = 9 − 3.8 = 5.20 — more than twice sodium’s, which is the whole period trend in one comparison.' },
    ],
    qs: [
      nq('application', 'What effective nuclear charge does a 3p electron of chlorine feel, by Slater’s rules?', 6.1, 0.02, r`$17 - (6\times0.35 + 8\times0.85 + 2\times1.00) = 17 - 10.9 = 6.10$.`, 'Slater’s rules'),
      nq('application', 'Hydrogen fluoride has a dipole moment of 1.826 D and a bond length of 91.7 pm. What percentage of ionic character does that give?', 41.457, 0.3, r`A unit charge at 91.7 pm gives $4.8032\times0.917 = 4.403$ D, so $100\times1.826/4.403 = 41.5$ %.`, 'Percentage ionic character'),
      nq('application', 'What effective nuclear charge does the 4s electron of potassium feel, by Slater’s rules?', 2.2, 0.02, r`$19 - (8\times0.85 + 10\times1.00) = 19 - 18.8 = 2.20$ — identical to sodium’s, which is why the two are so alike.`, 'Effective nuclear charge'),
      mc('concept', 'Why does effective nuclear charge rise steeply across a period and hardly at all down a group?', [
        ['Because an electron added to the same shell screens by only 0.35 while a full inner shell screens by nearly 1.00 per electron', 'Correct — across a period the added proton is barely screened, and down a group it is almost completely screened.'],
        ['Because the nuclear charge itself rises faster across a period', 'It rises by one per element in both directions.'],
        ['Because the principal quantum number rises across a period', 'It is constant across a period and rises down a group.'],
        ['Because inner electrons are closer to the nucleus and therefore screen less', 'Being closer makes them screen more, not less.'],
      ], 'Compare the screening constants for an electron in the same shell and one in an inner shell.', 'Effective nuclear charge'),
      mc('transfer', 'Lead(IV) oxide and lead(IV) fluoride are stable, while lead(IV) iodide is not. How does that bear on the inert pair effect?', [
        ['It shows the effect is about the weakness of the bonds formed, not the inertness of the s pair, since small hard ligands give bonds strong enough to pay for using it', 'Correct — the explanation lives in the products, which is why the exceptions are systematic rather than arbitrary.'],
        ['It shows the s pair is inert only towards soft ligands', 'The pair is the same in every compound; what changes is the bond energy returned.'],
        ['It shows that iodide is a reducing agent, which is a separate effect', 'Iodide’s reducing ability is part of the same energetic account and does not displace it.'],
        ['It contradicts the inert pair effect, which must therefore be wrong', 'It explains the effect; a model that predicts its own exceptions is doing well.'],
      ], 'Which ligands form the strongest bonds to a large heavy centre?', 'Inert pair effect'),
      mc('interpretation', 'Carbon forms chains of arbitrary length and silicon does not. Given C–C at 346 and Si–Si at 222 kJ/mol, what is the most defensible statement?', [
        ['That the difference is a bond-energy difference of about 1.56-fold, which compounds along a chain and makes long silicon chains thermodynamically marginal', 'Correct — the effect accumulates with every bond, so a modest ratio becomes decisive for a polymer.'],
        ['That silicon cannot form Si–Si bonds at all', 'Disilane and longer silanes exist; they are simply unstable towards oxidation and disproportionation.'],
        ['That silicon prefers a different coordination number', 'Both elements are four-coordinate in their catenated compounds.'],
        ['That the difference is kinetic rather than thermodynamic', 'The bond energies are thermodynamic quantities.'],
      ], 'What happens to a 1.56-fold per-bond difference along a chain of twenty bonds?', 'Catenation'),
    ],
  },
  {
    id: 'inor-u4-4-2',
    title: 'The p-Block: Groups 13 to 18',
    core: r`**The p-block is where electron counting stops matching structure, and boron is where it fails first.** Diborane has twelve valence electrons and seven bonds to account for, which no Lewis structure manages; the answer is two **three-centre two-electron** B–H–B bridges. For the larger boranes **Wade's rules** replace Lewis structures altogether: count the skeletal electron pairs, and the count decides the shape.

$$\text{pairs} = \frac{n_{\mathrm{B}} + n_{\mathrm{H}} + c}{2}$$

for $\mathrm{B}_n\mathrm{H}_m^{c-}$. $\mathrm{B}_5\mathrm{H}_9$ gives $(5+9)/2 = 7 = n+2$, so it is **nido** — a closo deltahedron with one vertex missing. $\mathrm{B}_6\mathrm{H}_6^{2-}$ gives $(6+6+2)/2 = 7 = n+1$, **closo**, a complete octahedron. $\mathrm{B}_{10}\mathrm{H}_{14}$ gives 12 pairs for ten borons, $n+2$ again, nido. **The rules predict structures that no bonding model had anticipated**, which is why they survived.

**Group 14 is where catenation and $\pi$ bonding part company.** Carbon catenates and forms strong multiple bonds; silicon does neither well, and its chemistry is dominated by Si–O at 452 kJ/mol — which is why the crust is silicate and the biosphere is organic. Silicates themselves are a structural chemistry built from one unit, the $\mathrm{SiO}_4$ tetrahedron, sharing corners: isolated in olivine, in chains in the pyroxenes, in sheets in the micas and in a three-dimensional framework in quartz and the feldspars, with aluminium substituting for silicon and a cation balancing the charge. **One tetrahedron and a sharing rule generate most of the rock on Earth.**

**Groups 15 and 16 run on the second-row anomaly.** Dinitrogen's triple bond at 942 kJ/mol makes it almost inert, so nitrogen fixation is the energetic bottleneck of the biosphere and of agriculture; white phosphorus, with single bonds in a strained $\mathrm{P}_4$ tetrahedron, is so reactive it ignites in air. Dioxygen is a paramagnetic gas with a double bond; sulfur is an $\mathrm{S}_8$ ring. The ions tell the same story: superoxide $\mathrm{O}_2^-$ has bond order $\tfrac12(8-5) = 1.5$ and peroxide $\mathrm{O}_2^{2-}$ has 1, which is the molecular orbital diagram read downwards one electron at a time.

**Group 17 is the reference for oxidising power, and the trend has a twist.** Fluorine is the strongest oxidant of the group, but its bond dissociation energy is anomalously *low* (159 against chlorine's 243 kJ/mol) because its lone pairs are crowded. Its oxidising power comes from the strength of the bonds it makes and the hydration of the small fluoride ion, not from a weak F–F bond alone — and the two contributions have to be separated with a thermochemical cycle rather than asserted.

**Group 18 was supposed to have no chemistry.** Xenon's ionisation energy of 1170 kJ/mol is close to oxygen's, which is what led Bartlett to try $\mathrm{PtF}_6$ on it; the result was the first noble-gas compound. Xenon now has a real chemistry with fluorine and oxygen in oxidation states $+2$, $+4$, $+6$ and $+8$: $\mathrm{XeF}_4$ is square planar with two lone pairs, and $\mathrm{XeO}_3$ has xenon at $+6$ and is dangerously explosive. **The prediction that the group was inert was an argument from ionisation energy, and it was overturned by an argument from ionisation energy.**`,
    terms: [
      ['Three-centre two-electron bond', 'A bond in which one electron pair is shared between three atoms, which is how electron-deficient boron hydrides hold together.'],
      ['Wade’s rules', 'The relation between the number of skeletal electron pairs of a borane and its deltahedral shape: n + 1 pairs gives closo, n + 2 nido and n + 3 arachno.'],
      ['Silicate', 'A structure built from corner-sharing SiO4 tetrahedra, whose degree of sharing determines whether it is an isolated ion, a chain, a sheet or a framework.'],
      ['Second-row anomaly', 'The systematic difference between N, O and F and their heavier congeners, caused by small size and crowded lone pairs: weak single bonds, strong multiple bonds and no expanded octets.'],
      ['Noble-gas compound', 'A compound of a group 18 element, first made by oxidising xenon, whose existence follows from xenon’s ionisation energy being comparable with oxygen’s.'],
    ],
    math: [
      [r`\text{skeletal pairs} = \frac{n_{\mathrm{B}}+n_{\mathrm{H}}+c}{2}`, 'Wade’s count for BnHm with charge c−.'],
      [r`\text{bond order}(\mathrm{O}_2^{\,-}) = \tfrac12(8-5) = 1.5`, 'Reading the dioxygen molecular orbital diagram one electron at a time.'],
    ],
    example: {
      title: 'A structure no bonding model expected',
      q: 'B5H9 has fourteen valence electrons for a five-boron cage. What shape does Wade’s count predict, and is that what is observed?',
      a: r`The count is $(5+9)/2 = 7$ skeletal pairs for $n = 5$ borons, which is $n+2$, so the structure is **nido**: take the closo deltahedron for six vertices — the octahedron — and remove one vertex. That leaves a square pyramid of borons, which is exactly the observed structure, with four B–H–B bridges around the open square face. Nothing in a Lewis or a simple molecular orbital treatment predicts a square pyramid; the count does, and it does so for dozens of boranes and carboranes without adjustment. That is why Wade's rules are taught as rules rather than derived.`,
    },
    pitfall: ['“Boranes are electron deficient, so their bonds are weak.”', 'Electron deficiency is a statement about the ratio of electrons to internuclear axes, not about bond strength. A three-centre two-electron bond spreads one pair over three atoms, so each B–H interaction is weaker than a normal B–H bond, but the cage as a whole is strongly bound: decaborane melts at 99 °C and is stable in air, and the closo borane anions are among the most inert species in chemistry, with BnHn²⁻ surviving conditions that destroy most organic compounds. The reactivity of the small boranes comes from accessible empty orbitals and from the thermodynamics of B–O bond formation, not from weak cage bonding.'],
    extension: ['Why nitrogen fixation is hard, and why the number 942 is the wrong number to quote', 'Dinitrogen’s dissociation energy of 942 kJ/mol is usually offered as the reason nitrogen fixation is difficult, and it explains the wrong thing. Thermodynamically, the reaction of N2 with H2 to give ammonia is downhill at room temperature, with ΔG° = −33 kJ/mol; nothing about the bond energy forbids it. What the 942 explains is the kinetics, and specifically the first step: adding one electron or one hydrogen atom to N2 is strongly uphill, because the first bond broken costs far more than a third of the total. Nature’s answer, nitrogenase, binds N2 to a multi-metal cluster so that several bonds form at once and no single high-energy intermediate is required, at a cost of sixteen ATP per molecule. The Haber process’s answer is an iron surface, which does the same job by holding the fragments, plus 400 °C and 200 bar to make the surface turn over fast enough — and then, because high temperature hurts the equilibrium, a compromise conversion of about 15 % per pass with recycling. Both solutions are about the first step, which is why quoting the total bond energy mislocates the difficulty.'],
    checks: [
      { p: 'How many skeletal electron pairs does B5H9 have, by Wade’s rules?', hint: 'Add the borons, the hydrogens and the charge, then halve.', num: 7, tol: 0.1, why: '(5 + 9)/2 = 7, which is n + 2 for five borons, so the cage is nido — a square pyramid, as observed.' },
      { p: 'How many skeletal electron pairs does B10H14 have?', hint: 'The same count.', num: 12, tol: 0.1, why: '(10 + 14)/2 = 12 = n + 2, so decaborane is also nido.' },
    ],
    qs: [
      nq('application', 'What is the oxidation state of xenon in XeO3?', 6, 0.1, r`Three oxygens at $-2$ give $-6$, so xenon is $+6$ — one of four oxidation states xenon reaches with oxygen and fluorine.`, 'Noble-gas compound'),
      nq('application', 'What is the bond order of the superoxide ion O2⁻?', 1.5, 0.05, r`Eight bonding and five antibonding electrons: $\tfrac12(8-5) = 1.5$, between dioxygen’s 2 and peroxide’s 1.`, 'Second-row anomaly'),
      nq('application', 'Given C–C at 346 and Si–Si at 222 kJ/mol, what is the ratio of the two bond energies?', 1.5586, 0.01, r`$346/222 = 1.559$ — a modest ratio per bond that becomes decisive along a chain.`, 'Second-row anomaly'),
      mc('concept', 'What does a three-centre two-electron bond allow a structure to do that a Lewis structure cannot?', [
        ['Hold together with fewer electron pairs than there are internuclear contacts, by sharing one pair over three atoms', 'Correct — this is precisely what “electron deficient” means and what the bridges in diborane achieve.'],
        ['Form bonds stronger than two-centre bonds', 'The individual interactions are weaker, not stronger.'],
        ['Avoid having any antibonding orbitals', 'Three orbitals give three molecular orbitals, one of which is antibonding.'],
        ['Satisfy the octet rule at every atom', 'The octet rule is exactly what cannot be satisfied in these molecules.'],
      ], 'Count the electron pairs and the contacts in diborane.', 'Three-centre two-electron bond'),
      mc('transfer', 'Fluorine is the strongest oxidant of the halogens, yet the F–F bond is weaker than the Cl–Cl bond. How is that consistent?', [
        ['Because oxidising power depends on the whole thermochemical cycle, and the strong bonds fluorine forms plus the large hydration energy of the small fluoride ion outweigh the dissociation step', 'Correct — the weak F–F bond helps, but the cycle is dominated by what fluorine gains, not by what it gives up.'],
        ['Because a weaker bond always means a stronger oxidant', 'If that were the sole criterion, iodine with the weakest bond would be the strongest oxidant, which it is not.'],
        ['Because fluorine has the highest electron affinity of the halogens', 'Chlorine’s electron affinity is actually slightly higher, which is part of why the cycle has to be done properly.'],
        ['Because the F–F bond energy has been measured incorrectly', 'It is well established at about 159 kJ/mol.'],
      ], 'Write out every step from F2(g) to F⁻(aq) and see which terms dominate.', 'Second-row anomaly'),
      mc('interpretation', 'Xenon’s ionisation energy is 1170 kJ/mol and oxygen’s is 1314. What did that comparison license, historically?', [
        ['The prediction that a reagent able to oxidise O2 should also oxidise xenon, which is the reasoning that produced the first noble-gas compound', 'Correct — Bartlett knew PtF6 oxidised O2 and tried it on xenon for exactly this reason.'],
        ['The conclusion that xenon is a reducing agent in general', 'Xenon is oxidised only by the most powerful oxidants; it is not a general reducing agent.'],
        ['The conclusion that xenon compounds must be ionic', 'The known xenon compounds are covalent.'],
        ['Nothing, because ionisation energies of gases cannot be compared across groups', 'They are directly comparable, which is what made the argument work.'],
      ], 'What reagent was already known to oxidise dioxygen?', 'Noble-gas compound'),
    ],
  },
  {
    id: 'inor-u5-5-1',
    title: 'Electron Counting and the 18-Electron Rule',
    core: r`**An organometallic complex is stable when its metal has eighteen valence electrons, because that fills the nine orbitals a transition metal has available.** Five $d$, one $s$ and three $p$ make nine; two electrons each make eighteen. The rule is the transition-metal analogue of the octet, and it works often enough to be the first thing checked about any new complex.

**Counting is bookkeeping, and the two conventions must not be mixed.** In the **neutral** method, ligands are counted as neutral fragments: CO gives 2, a phosphine 2, an alkyl 1, $\eta^5$-cyclopentadienyl 5, $\eta^6$-benzene 6, a hydride 1, a halide 1, and the metal contributes its group number. In the **ionic** method, ligands are counted as closed-shell anions — alkyl as $2$, Cp as $6$, halide as $2$ — and the metal contributes its group number minus its oxidation state. Both give the same total; **mixing them gives nonsense**, and that is the commonest error in the subject.

$$\mathrm{Cr(CO)_6}:\ 6 + 6\times2 = 18,\qquad \mathrm{Fe(C_5H_5)_2}:\ 8 + 2\times5 = 18$$

so chromium hexacarbonyl is an air-stable solid and ferrocene survives to 400 °C.

**Hapticity is part of the count, and it can change.** The $\eta$ prefix gives the number of contiguous atoms bound to the metal: $\eta^5$-Cp donates five electrons, $\eta^3$-Cp donates three, $\eta^1$-Cp one. A complex can **slip** from $\eta^5$ to $\eta^3$ to accommodate an incoming ligand without exceeding eighteen electrons, which is exactly how many substitutions at Cp complexes proceed. Indenyl does this far more readily than Cp, because slipping restores the aromaticity of its fused benzene ring — the **indenyl effect**, worth two to three orders of magnitude in rate.

**Carbon monoxide is the archetypal ligand because it does two things at once.** It donates from a carbon-based $\sigma$ orbital and accepts into carbon-based $\pi^*$ orbitals: **synergic bonding**, in which donation strengthens the acceptance and the acceptance strengthens the donation. The consequence is measurable in one number. Free CO stretches at 2143 cm⁻¹; in $\mathrm{Ni(CO)_4}$ at 2057; in $[\mathrm{Mn(CO)_6}]^+$ at 2090; in $[\mathrm{V(CO)_6}]^-$ at 1859. **The more electron-rich the metal, the more back-donation into $\pi^*$, the weaker the C–O bond and the lower the stretch** — an infrared spectrometer reads off the electron density at a metal centre.

**The exceptions are as systematic as the rule.** Square-planar $d^8$ complexes stop at sixteen, because the fourth $p$ orbital is pushed too high to use: Wilkinson's catalyst $\mathrm{RhCl(PPh_3)_3}$ is 16-electron, and that empty site is why it is a catalyst at all. Early transition metals with bulky ligands fall short because nothing more will fit. And $\mathrm{V(CO)_6}$ is a stable 17-electron radical, which is why it is a one-electron oxidant and why it dimerises only reluctantly — the ligands are too bulky. **A count of 16 or 17 is a prediction of reactivity**, not a failure of the rule.`,
    terms: [
      ['18-electron rule', 'The observation that stable organometallic complexes usually have eighteen valence electrons, filling the nine available metal orbitals.'],
      ['Neutral counting', 'The convention in which every ligand is counted as a neutral fragment and the metal contributes its group number.'],
      ['Hapticity', 'The number of contiguous ligand atoms bound to the metal, written as a superscript on η, which enters the electron count directly.'],
      ['Synergic bonding', 'Simultaneous σ donation from a ligand and π back-donation into it, each strengthening the other, as in a metal carbonyl.'],
      ['Coordinatively unsaturated', 'Having fewer than eighteen electrons and so an accessible empty site, which is the usual requirement for catalytic activity.'],
    ],
    math: [
      [r`\text{count} = n_{\text{metal}} + \sum_i n_i - q`, 'The neutral count: metal group number plus neutral ligand contributions, less the overall charge.'],
      [r`\tilde\nu_{\mathrm{CO}}:\ 2143\ (\text{free}) > 2090\ ([\mathrm{Mn(CO)_6}]^+) > 2057\ (\mathrm{Ni(CO)_4}) > 1859\ ([\mathrm{V(CO)_6}]^-)`, 'The carbonyl stretch as a measure of back-donation.'],
    ],
    example: {
      title: 'Reading electron density off a spectrum',
      q: 'Three hexacarbonyls give CO stretches at 2090, 2000 and 1859 cm⁻¹. What is being measured?',
      a: r`The electron density at the metal, through back-donation. All three are octahedral $\mathrm{M(CO)_6}$ with eighteen electrons; what differs is the charge: $[\mathrm{Mn(CO)_6}]^+$, $\mathrm{Cr(CO)_6}$ and $[\mathrm{V(CO)_6}]^-$ are isoelectronic. The more negative the complex, the more density the metal pushes into the CO $\pi^*$ orbitals, which populates an antibonding orbital of the C–O bond and lowers its stretching frequency. The spread is 231 cm⁻¹ for a change of two in charge, which makes the carbonyl stretch one of the most useful diagnostics in the subject: it reports what a phosphine substitution or a change of oxidation state has done to the metal, in a number that takes a minute to measure.`,
    },
    pitfall: ['“Count the ligands as anions and the metal by its group number.”', 'That double-counts the ligands’ electrons and gives totals two or four too high. In the ionic method an alkyl is an anion donating two electrons and the metal contributes its group number minus its oxidation state; in the neutral method the alkyl is a radical donating one and the metal contributes its group number. Both are self-consistent and both give 18 for ferrocene. Mixing them gives 20 — and because 20 is not a magic number, the error usually announces itself, which is the only mercy in it. Pick one convention per problem and write the oxidation state down before counting anything.'],
    extension: ['Why eighteen, and why the rule fails in a predictable direction', 'Nine valence orbitals, filled, give eighteen electrons, and the rule holds best when all nine are genuinely bonding or nonbonding and none is pushed to an inaccessible energy. That is the case for middle and late transition metals with good π-acceptor ligands, which is why the carbonyls and the metallocenes obey it almost without exception. It fails in two directions, and both are predictable. For square-planar d⁸ complexes the ligand field pushes the pz orbital so high that occupying it costs more than it returns, so sixteen electrons is the closed shell and the rule should read sixteen — platinum(II), palladium(II), rhodium(I) and iridium(I) chemistry is built on it. For early transition metals the metal is large, the d orbitals are high and diffuse, and the limit is steric rather than electronic: Cp2TiCl2 is a 16-electron complex because a fifth or sixth ligand will not fit, and ZrCp2 fragments are routinely 14 or 16. The lanthanides, whose 4f orbitals are core-like, do not count at all. So the rule is a statement about how many of the nine orbitals a given metal can actually use, and knowing which case applies is more useful than knowing the number.'],
    checks: [
      { p: 'What is the valence electron count of chromium hexacarbonyl?', hint: 'Chromium is in group 6 and each CO is a two-electron donor.', num: 18, tol: 0.1, why: '6 + 6(2) = 18, which is why Cr(CO)6 is an air-stable crystalline solid rather than a reactive intermediate.' },
      { p: 'What is the valence electron count of ferrocene?', hint: 'Iron is group 8 and each η⁵-cyclopentadienyl donates five electrons in the neutral convention.', num: 18, tol: 0.1, why: '8 + 2(5) = 18 — the count that explains why ferrocene is thermally stable to 400 °C and behaves like an aromatic molecule.' },
    ],
    qs: [
      nq('application', 'What is the valence electron count of Wilkinson’s catalyst, RhCl(PPh3)3?', 16, 0.1, r`Rhodium is group 9; chloride donates 1 and each phosphine 2 in the neutral convention: $9+1+6 = 16$. The missing pair is the vacant site that makes it a catalyst.`, 'Coordinatively unsaturated'),
      nq('application', 'What is the valence electron count of V(CO)6?', 17, 0.1, r`Vanadium is group 5: $5+6(2) = 17$, a stable odd-electron radical and therefore a one-electron oxidant.`, '18-electron rule'),
      nq('application', 'How many carbonyl ligands does nickel need to reach eighteen electrons?', 4, 0.1, r`Nickel is group 10, so $10+2n = 18$ gives $n = 4$: $\mathrm{Ni(CO)_4}$, the volatile liquid of the Mond process.`, 'Neutral counting'),
      mc('concept', 'Why does back-donation into CO lower the C–O stretching frequency?', [
        ['Because the π* orbital that receives the density is antibonding with respect to the C–O bond, so populating it weakens that bond', 'Correct — the frequency reports the C–O force constant, and the metal is filling an orbital that opposes it.'],
        ['Because the carbon becomes heavier when bound to a metal', 'The reduced mass of the C–O oscillator is essentially unchanged.'],
        ['Because the metal–carbon bond competes with the C–O bond for the same electrons', 'Donation and back-donation reinforce each other; the effect is specifically the π* occupation.'],
        ['Because the CO is no longer free to rotate', 'Rotation does not affect the stretching force constant.'],
      ], 'Which orbital of CO receives the back-donated density, and what is it with respect to C–O?', 'Synergic bonding'),
      mc('transfer', 'An η⁵-indenyl complex undergoes substitution a thousand times faster than the corresponding η⁵-cyclopentadienyl one. What accounts for that?', [
        ['Slipping to η³ restores the aromaticity of indenyl’s fused benzene ring, so the intermediate that accepts the incoming ligand is much cheaper to reach', 'Correct — this is the indenyl effect, and it is worth two to three orders of magnitude in rate.'],
        ['Indenyl is a better donor, which makes the metal more reactive', 'Donor strength does not open a coordination site.'],
        ['Indenyl is bulkier, so the complex is already unsaturated', 'Both complexes are 18-electron; the difference is in the accessibility of the slipped form.'],
        ['Indenyl complexes have sixteen electrons rather than eighteen', 'η⁵-indenyl donates five electrons just as Cp does.'],
      ], 'What does the ring gain when the hapticity drops from five to three?', 'Hapticity'),
      mc('interpretation', 'A newly made complex counts to sixteen electrons. What is the most useful thing to conclude?', [
        ['That it probably has an accessible empty site, so it is a candidate for catalysis or for addition of a further ligand', 'Correct — a 16-electron count is a prediction about reactivity, which is how most catalysts are recognised.'],
        ['That the structure determination is wrong, since stable complexes have eighteen', 'Sixteen is the closed shell for square-planar d⁸, and many stable complexes have it.'],
        ['That it must be square planar', 'Sixteen-electron complexes include five-coordinate and sterically limited early-metal cases.'],
        ['That it will certainly dimerise', 'Many 16-electron complexes are monomeric and indefinitely stable.'],
      ], 'What does an unfilled orbital let a complex do?', 'Coordinatively unsaturated'),
    ],
  },
  {
    id: 'inor-u5-5-2',
    title: 'Elementary Steps and Catalytic Cycles',
    core: r`**Every organometallic catalytic cycle is built from a short list of elementary steps, and each step has a definite effect on the electron count and the oxidation state.** Learn the list and the cycles assemble themselves.

**Ligand dissociation** opens a site: the count falls by 2, the oxidation state is unchanged. **Oxidative addition** breaks an X–Y bond across the metal: the count rises by 2 and the **oxidation state rises by 2**, which is where the name comes from. **Reductive elimination** is its exact reverse. **Migratory insertion** moves an alkyl onto an adjacent unsaturated ligand: the oxidation state is unchanged and the count falls by 2, because two ligands have become one — which is why an insertion always opens a site and why it is so often followed immediately by binding something. **β-hydride elimination** is the reverse: an alkyl with a hydrogen on the carbon next to the metal gives an alkene and a hydride, raising the count by 2.

$$\text{oxidative addition}: \ \Delta(\text{count}) = +2,\ \Delta(\text{oxidation state}) = +2$$
$$\text{migratory insertion}: \ \Delta(\text{count}) = -2,\ \Delta(\text{oxidation state}) = 0$$

**Hydroformylation is the cycle to learn first**, because it uses almost all of them. A 16-electron $\mathrm{HRh(CO)_2(PPh_3)_2}$ loses a phosphine, binds the alkene, the hydride migrates to the alkene to give an alkyl, CO binds, the alkyl migrates to the CO to give an acyl, and $\mathrm{H}_2$ adds oxidatively before the aldehyde reductively eliminates. **Six steps, every one from the list**, and the regiochemistry — linear against branched aldehyde — is decided by which way the hydride migrates, which is why the phosphine matters commercially. Ten million tonnes of aldehyde a year come out of this cycle.

**A catalyst is judged by turnover, and the two numbers are different.** Turnover number is moles of product per mole of catalyst; turnover frequency is turnover number per unit time. A reaction making 0.250 mol of product on $5.0\times10^{-5}$ mol of catalyst has

$$\mathrm{TON} = \frac{0.250}{5.0\times10^{-5}} = 5000,\qquad \mathrm{TOF} = \frac{5000}{2.5\ \text{h}} = 2000\ \text{h}^{-1}$$

**TON measures how long the catalyst survives; TOF measures how fast it works**, and a process can fail on either. An enzyme's TOF can reach $10^6$ h⁻¹ and its TON the millions; a precious-metal catalyst with a TON of 5000 at $10^4$ dollars a mole is economic, and the same TOF with a TON of 50 is not.

**Heterogeneous catalysis does the same chemistry without molecular species to point at.** Ziegler–Natta polymerisation inserts alkene after alkene into a titanium–alkyl bond on a solid surface, and the stereochemistry of the resulting polypropylene is set by the geometry of the surface site — which is why the discovery was worth a Nobel Prize and why the mechanism took thirty years to establish. The water–gas shift reaction, $\mathrm{CO} + \mathrm{H_2O} \rightleftharpoons \mathrm{CO_2} + \mathrm{H_2}$, runs on an oxide surface and is the step that turns synthesis gas into hydrogen; it is the same CO chemistry, with the surface playing the part of the metal centre.`,
    terms: [
      ['Oxidative addition', 'Addition of an X–Y bond across a metal, raising both the electron count and the oxidation state by two.'],
      ['Migratory insertion', 'Migration of an alkyl or hydride onto an adjacent unsaturated ligand, leaving the oxidation state unchanged and lowering the electron count by two.'],
      ['β-hydride elimination', 'Transfer of a hydrogen from the carbon β to the metal, giving a hydride and an alkene, and the usual decomposition route for metal alkyls.'],
      ['Turnover number', 'Moles of product per mole of catalyst over the catalyst’s whole life, which measures durability rather than speed.'],
      ['Turnover frequency', 'Turnover number per unit time, which measures how fast the catalyst works.'],
    ],
    math: [
      [r`\mathrm{TON} = \frac{n_{\text{product}}}{n_{\text{catalyst}}},\qquad \mathrm{TOF} = \frac{\mathrm{TON}}{t}`, 'The two measures of a catalyst, which answer different questions.'],
      [r`\Delta(\text{count}): \ \text{OA} +2,\ \text{RE} -2,\ \text{insertion} -2,\ \beta\text{-elimination} +2`, 'What each elementary step does to the electron count.'],
    ],
    example: {
      title: 'Why a phosphine decides what the plant makes',
      q: 'Hydroformylation of propene can give butanal or 2-methylpropanal. What controls the ratio, and why does it matter?',
      a: r`The step that decides is the migratory insertion of the hydride into the coordinated alkene: migration to the terminal carbon gives a linear alkyl and then butanal, migration to the internal carbon gives a branched alkyl and 2-methylpropanal. Which happens depends on the steric and electronic demands at the rhodium, which is set by the phosphine — bulky, weakly donating phosphines favour the linear product, and the best modern bidentate phosphines reach better than 95 % linear. It matters because the linear aldehyde is the feedstock for plasticiser alcohols and the branched one is nearly worthless, so a few per cent of selectivity is the difference between a viable plant and an uneconomic one. The whole of ligand design in this industry is an argument about one insertion step.`,
    },
    pitfall: ['“Migratory insertion increases the electron count, because a new bond is formed.”', 'It decreases it by two. Before the step there are two ligands, each donating; after it there is one, the new acyl or alkyl, donating two electrons where the pair donated four. That is exactly why insertion is so often the step that opens a coordination site, and why in a well-designed cycle the next thing that happens is a ligand binding into it. Getting the sign wrong makes cycles that cannot close, because the count drifts. The reliable check is to compute the count at every intermediate around a cycle and confirm it returns to where it started: if it does not, a step has been mis-assigned.'],
    extension: ['Why homogeneous and heterogeneous catalysis are converging, and what still separates them', 'A homogeneous catalyst is a molecule: every centre is identical, the mechanism can be established by spectroscopy and kinetics, and the ligands can be tuned to tenths of a per cent of selectivity. Its weaknesses are separation from the product and thermal stability. A heterogeneous catalyst is a surface: it separates by filtration, survives high temperature, and offers a distribution of site geometries of which only a minority may be active, so mechanism is inferred rather than observed. The convergence is from both ends. Single-atom catalysts anchor one metal centre on an oxide support, giving a uniform site with the handling of a solid; supported molecular catalysts tether a well-defined complex to silica or a polymer; and surface science has become good enough that the active site of an ammonia synthesis catalyst can be identified rather than postulated. What still separates them is accountability: a homogeneous cycle can be written down with electron counts at every step, and nobody can yet do that for a working industrial surface. Which is why the elementary steps in this topic are taught from molecular chemistry and then used, with more care than certainty, to talk about surfaces.'],
    checks: [
      { p: 'By how much does the valence electron count rise in an oxidative addition?', hint: 'Two new bonds to the metal are formed from one X–Y bond.', num: 2, tol: 0.1, why: 'Both the count and the oxidation state rise by two, which is what the name records — and the reverse step, reductive elimination, lowers both by two.' },
      { p: 'By how much does the valence electron count fall in a migratory insertion?', hint: 'Count the donors before and after.', num: 2, tol: 0.1, why: 'Two ligands become one, so the count falls by two and a site opens — which is why an insertion is usually followed at once by a ligand binding.' },
    ],
    qs: [
      nq('application', 'A reaction produces 0.250 mol of aldehyde using 5.0 × 10⁻⁵ mol of rhodium catalyst. What is the turnover number?', 5000, 5, r`$\mathrm{TON} = 0.250/5.0\times10^{-5} = 5000$ mol per mol of catalyst.`, 'Turnover number'),
      nq('application', 'That reaction took 2.5 hours. What is the turnover frequency, in h⁻¹?', 2000, 5, r`$\mathrm{TOF} = 5000/2.5 = 2000$ h⁻¹.`, 'Turnover frequency'),
      nq('application', 'How many elementary steps does the hydroformylation cycle taught here contain?', 6, 0.1, r`Phosphine loss, alkene binding, hydride migration, CO binding, alkyl migration to CO, then oxidative addition of hydrogen and reductive elimination of the aldehyde — counted as six distinct transformations of the metal centre before the catalyst returns.`, 'Migratory insertion'),
      mc('concept', 'Why does an oxidative addition raise the oxidation state by two?', [
        ['Because the X–Y bond is broken heterolytically in the formalism, so the metal is assigned two fewer electrons and two new anionic ligands', 'Correct — the oxidation state is a bookkeeping convention and this is what it records.'],
        ['Because two electrons are physically removed from the metal', 'The electrons remain in the complex; the oxidation state is a formalism.'],
        ['Because the coordination number rises by two', 'Coordination number and oxidation state are independent.'],
        ['Because the metal gains two ligands of charge +1', 'The new ligands are assigned as anions, not cations.'],
      ], 'How is an M–X bond divided when an oxidation state is assigned?', 'Oxidative addition'),
      mc('transfer', 'A metal alkyl decomposes on warming to give an alkene and a metal hydride. Which step is that, and what would prevent it?', [
        ['β-hydride elimination, which can be prevented by using an alkyl with no hydrogen on the β carbon, such as neopentyl or trimethylsilylmethyl', 'Correct — this is exactly why those alkyls are the standard choice for stable metal–alkyl complexes.'],
        ['Reductive elimination, which can be prevented by lowering the temperature', 'Reductive elimination would give an organic product, not an alkene and a hydride.'],
        ['Oxidative addition, which can be prevented by excluding oxygen', 'Oxidative addition does not fragment an alkyl.'],
        ['Migratory insertion, which can be prevented by adding more ligand', 'Insertion requires an unsaturated partner and does not give a hydride.'],
      ], 'Which hydrogen has to be present for this decomposition, and what happens if it is absent?', 'β-hydride elimination'),
      mc('interpretation', 'Two catalysts have the same turnover frequency, but one has a turnover number of 5000 and the other 50. What distinguishes them in practice?', [
        ['How long they survive: both work equally fast, but the second is spent after a hundredth as much product, so its cost per kilogram is a hundred times higher', 'Correct — TOF is speed and TON is durability, and a process can fail on either.'],
        ['How selective they are, since turnover number measures selectivity', 'Selectivity is a separate measurement entirely.'],
        ['Nothing of consequence, since the rates are the same', 'Catalyst cost per unit product is usually decisive.'],
        ['The second must be heterogeneous', 'Neither number says anything about phase.'],
      ], 'Which of the two numbers has time in it, and which does not?', 'Turnover number'),
    ],
  },
];
