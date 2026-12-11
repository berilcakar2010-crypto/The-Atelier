import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Organic Chemistry Units 1–3: structure and bonding, stereochemistry, and substitution and elimination. */
export const orgcA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'orgc-u1-1-1',
    title: 'Hybridisation, Geometry and Bond Energies',
    core: r`**Carbon's geometry follows from how much s character its orbitals have.** **Hybridisation** mixes one 2s orbital with some number of 2p orbitals. Four sp³ orbitals have 25 % s character and point to the corners of a tetrahedron; three sp² orbitals have 33 % and lie in a plane; two sp orbitals have 50 % and point in opposite directions. The angles are not arbitrary — for a hybrid of s fraction $f$, the interorbital angle satisfies

$$\cos\theta = -\frac{f}{1-f}$$

which gives $\arccos(-1/3) = 109.5°$ for sp³, exactly 120° for sp², and 180° for sp. One formula, three familiar numbers.

**A sigma bond is end-on and a pi bond is side-on, and the difference shows in the energy.** A **sigma bond** has its electron density on the internuclear axis and can rotate freely; a **pi bond** comes from two parallel p orbitals overlapping sideways and cannot. Ethane's C–C bond is 377 kJ/mol; ethylene's C=C is 728, so the pi bond adds 351 kJ/mol; acetylene's C≡C is 965, so the second pi bond adds only 237 more. Each successive pi bond is worth less, because the orbitals it uses overlap less well.

**Shorter bonds are stronger bonds, within a series.** C–C is 154 pm, C=C is 134 pm and C≡C is 120 pm. More s character pulls the bonding electrons closer to the nucleus, so sp carbon forms shorter, stronger bonds to hydrogen as well: the C–H **bond dissociation energy** rises from 439 kJ/mol in methane (sp³) through 465 in ethylene (sp²) to 558 in acetylene (sp). That same trend is why acetylene's C–H is acidic enough to deprotonate and methane's is not.

**Bond dissociation energies add up, and that is what makes them useful.** A **bond dissociation energy** is the enthalpy needed to break one bond homolytically into two radicals. Breaking all four C–H bonds of methane costs $4\times439 = 1756$ kJ/mol. Adding the energies of bonds broken and subtracting those formed estimates a reaction enthalpy to within about 20 kJ/mol, which is enough to tell an exothermic route from an endothermic one without a calorimeter.

**The model is a bookkeeping device, not a picture of reality.** No orbital is really 25 % s; hybridisation is a convenient basis chosen because it reproduces observed geometry. Where it fails it fails informatively: the H–O–H angle in water is 104.5° rather than 109.5°, because the lone pairs are not equivalent to the bonds, and the C–C–C angle in cyclopropane is forced to 60°, which is why that ring carries 115 kJ/mol of strain.`,
    terms: [
      ['Hybridisation', 'The mixing of one s orbital with one, two or three p orbitals to give sp, sp² or sp³ hybrids with 50, 33 or 25 % s character.'],
      ['Sigma bond', 'A bond whose electron density lies on the internuclear axis, allowing free rotation.'],
      ['Pi bond', 'A bond from sideways overlap of two parallel p orbitals, which prevents rotation and is weaker than the sigma bond it accompanies.'],
      ['Bond dissociation energy', 'The enthalpy required to break one bond homolytically into two radicals.'],
      ['s character', 'The fraction of s orbital in a hybrid, which sets the interorbital angle and shortens the bonds it forms.'],
    ],
    math: [
      [r`\cos\theta = -\frac{f}{1-f}`, 'Interorbital angle for a hybrid of s fraction f.'],
      [r`\Delta H_{\text{rxn}} \approx \sum \text{BDE}_{\text{broken}} - \sum \text{BDE}_{\text{formed}}`, 'Reaction enthalpy estimated from bond dissociation energies.'],
    ],
    example: {
      title: 'Where 120° comes from',
      q: 'Use the angle formula to find the interorbital angle of an sp² hybrid.',
      a: r`An sp² hybrid has $f = 1/3$, so $\cos\theta = -(1/3)/(2/3) = -1/2$ and $\theta = 120°$ exactly. The same formula with $f = 1/4$ gives $\arccos(-1/3) = 109.47°$.`,
    },
    pitfall: ['“A double bond is twice as strong as a single bond.”', 'C=C at 728 kJ/mol is less than twice C–C at 377, and C≡C at 965 is nowhere near three times it. The pi bonds add 351 and then only 237, because sideways overlap is less effective than end-on overlap and gets worse as the bond shortens. That is also why alkenes and alkynes are reactive: the pi bond is the weakest part of the assembly and the first thing a reagent attacks.'],
    extension: ['Why acetylene is a far stronger acid than ethane', 'The conjugate base of a terminal alkyne puts its lone pair in an sp orbital with 50 % s character, which is lower in energy and closer to the nucleus than the sp³ orbital of an ethyl anion with 25 %. Stabilising the anion is what lowers the pKa, and the effect is enormous: about 25 for acetylene against about 60 for ethane, a difference of 35 orders of magnitude from nothing but hybridisation. The same reasoning ranks vinyl between them, and explains why sodium amide deprotonates an alkyne cleanly while leaving alkanes untouched.'],
    checks: [
      { p: 'An sp² hybrid orbital is built from one s and two p orbitals. What percentage s character does it have?', hint: 'One orbital of three.', num: 33.333, tol: 0.05, why: '1/3 of the hybrid is s, so 33.3 %.' },
      { p: 'The C=C bond of ethylene is 728 kJ/mol and the C–C bond of ethane is 377. How many kJ/mol does the pi bond add?', hint: 'A difference.', num: 351, tol: 1, why: '728 − 377 = 351 kJ/mol for the pi bond, less than the sigma bond it accompanies.' },
    ],
    qs: [
      nq('application', 'Each C–H bond of methane has a dissociation energy of 439 kJ/mol. How many kJ/mol does breaking all four require?', 1756, 2, r`$4\times439 = 1756$ kJ/mol.`, 'Bond dissociation energy'),
      nq('application', 'What percentage s character does an sp hybrid orbital have?', 50, 0.1, r`One s orbital in a hybrid of two, so 50 %.`, 's character'),
      nq('application', 'Using cos θ = −f/(1 − f) with f = 0.25, what is the interorbital angle in degrees?', 109.471, 0.02, r`$\cos\theta = -1/3$, so $\theta = \arccos(-1/3) = 109.47°$.`, 'Hybridisation'),
      mc('concept', 'Why can a carbon–carbon single bond rotate freely while a double bond cannot?', [
        ['Because sigma overlap is cylindrically symmetric about the axis while pi overlap is destroyed by twisting', 'Correct — rotation costs the whole pi bond.'],
        ['Because the double bond is shorter and therefore more crowded', 'Length is a consequence here, not the cause of the barrier.'],
        ['Because the double bond has more electrons and electron repulsion locks it', 'Repulsion does not depend on the torsion angle in that way.'],
        ['Because sp² carbon is planar and planes cannot rotate', 'Each carbon could rotate; what stops it is the overlap between them.'],
      ], 'Think about what happens to each kind of overlap as one end twists.', 'Pi bond'),
      mc('transfer', 'A C–H bond is found to have a dissociation energy of 558 kJ/mol, far above methane’s 439. What does that suggest about the carbon?', [
        ['That it is sp hybridised, since higher s character shortens and strengthens the bond', 'Correct — this is acetylene’s C–H.'],
        ['That it is attached to a very electronegative group', 'Induction shifts acidity far more than it shifts homolytic bond strength.'],
        ['That the molecule is strained', 'Ring strain weakens bonds rather than strengthening them.'],
        ['That the measurement is in different units', 'Both figures are kJ/mol, and the trend is reproducible across the series.'],
      ], 'Rank methane, ethylene and acetylene by s character.', 's character'),
      mc('interpretation', 'Bond dissociation energies predict a reaction enthalpy of −45 kJ/mol and calorimetry gives −62. How should that be read?', [
        ['As agreement within the method’s accuracy, since tabulated energies are averages over many compounds', 'Correct — about 20 kJ/mol is the expected error, and the sign and magnitude are what the estimate is for.'],
        ['As evidence the reaction proceeds by a different mechanism', 'Enthalpy is a state function and says nothing about mechanism.'],
        ['As a failure of the bond-energy method requiring it to be abandoned', 'It is a screening tool, used where 20 kJ/mol does not change the answer.'],
        ['As proof the calorimetry is wrong', 'The calorimetric value is the measurement; the estimate is the approximation.'],
      ], 'Ask what a tabulated bond energy actually is an average of.', 'Bond dissociation energy'),
    ],
  },
  {
    id: 'orgc-u1-1-2',
    title: 'Polarity, Resonance and Acidity',
    core: r`**A polar bond is an electronegativity difference made visible.** **Electronegativity** on the Pauling scale runs C 2.5, H 2.1, N 3.0, O 3.5, F 4.0, Br 2.8. A difference under about 0.5 gives an essentially nonpolar bond, 0.5 to 2.0 a polar covalent one, and above 2.0 an ionic one. The molecular **dipole moment** is the vector sum of the bond dipoles and the lone pairs: carbon tetrachloride has four polar bonds and a dipole moment of zero, because the vectors cancel, while chloromethane has one and a moment of 1.87 D.

**Resonance delocalises charge, and delocalised charge is stabilised charge.** **Resonance** describes an electron distribution that no single Lewis structure captures. The acetate anion is not an alkoxide with a neighbouring carbonyl; its negative charge is shared equally over two oxygens, both C–O bonds are 127 pm, and neither is 123 pm like a ketone or 136 pm like an alcohol. That delocalisation is worth about eleven orders of magnitude of acidity.

**pKa turns all of this into one number you can rank by.** The **pKa** is $-\log K_a$ for loss of a proton, and a lower value means a stronger acid. Acetic acid is 4.76; ethanol is 16. The difference of 11.24 means acetic acid's $K_a$ is $10^{11.24}$ times larger — the same structural change seen as a number. The ladder worth memorising runs: sulfuric acid −9, hydrochloric −7, carboxylic acid 5, phenol 10, water 15.7, alcohol 16, ketone 19, terminal alkyne 25, ammonia 36, alkane 60.

**From pKa to free energy, and to how much is actually ionised.** Since $\Delta G^\circ = 2.303RT\,\mathrm{p}K_a$, a pKa of 4.76 at 298 K is 27.2 kJ/mol. And solving $K_a = x^2/(C-x)$ exactly for 0.100 M acetic acid, with $K_a = 10^{-4.76} = 1.738\times10^{-5}$, gives $x = 1.310\times10^{-3}$ M — only 1.31 % of it is ionised, which is the practical meaning of "weak".

**Induction and resonance are different effects and both are measurable.** Replacing the methyl of acetic acid with trichloromethyl drops the pKa from 4.76 to 0.65 with no new resonance structure at all: that is the **inductive effect** of three chlorines pulling electron density through the sigma framework, and it falls off sharply with distance. Resonance, by contrast, requires the right orbital alignment and does not decay with distance along a conjugated system. A prediction that does not distinguish them will rank 2-chlorobutanoic acid and 4-chlorobutanoic acid as equally strong, which they are not.`,
    terms: [
      ['Electronegativity', 'An atom’s tendency to draw bonding electrons towards itself, on a scale where carbon is 2.5 and oxygen 3.5.'],
      ['Dipole moment', 'The vector sum of a molecule’s bond and lone-pair dipoles, in debyes, which can be zero despite polar bonds.'],
      ['Resonance', 'Delocalisation of electrons over several atoms, described by a set of contributing Lewis structures none of which is the real one.'],
      ['pKa', 'The negative logarithm of the acid dissociation constant; a lower value means a stronger acid.'],
      ['Inductive effect', 'Electron withdrawal or donation through the sigma framework, which falls off sharply with distance.'],
    ],
    math: [
      [r`\mathrm{p}K_a = -\log K_a,\qquad \Delta G^\circ = 2.303RT\,\mathrm{p}K_a`, 'Acidity as a constant and as a free energy.'],
      [r`K_a = \frac{x^2}{C-x}`, 'The exact ionisation of a weak acid at concentration C.'],
    ],
    example: {
      title: 'How weak is weak',
      q: 'What fraction of 0.100 M acetic acid (pKa 4.76) is ionised at equilibrium?',
      a: r`$K_a = 10^{-4.76} = 1.738\times10^{-5}$. Solving $x^2/(0.100-x) = K_a$ gives $x = 1.310\times10^{-3}$ M, so 1.31 % is ionised and 98.7 % is not.`,
    },
    pitfall: ['“Carbon tetrachloride is a polar molecule, because C–Cl bonds are polar.”', 'Each bond is polar and the molecule is not. The four dipoles point to the corners of a tetrahedron and sum to zero, so the measured dipole moment is 0 D. Chloroform, with one hydrogen in place of a chlorine, has a moment of 1.01 D for the same reason in reverse. Bond polarity is local; molecular polarity is the vector sum, and symmetry decides it.'],
    extension: ['Why a carboxylic acid is eleven orders of magnitude stronger than an alcohol', 'Three things act together and they can be separated. Resonance spreads the charge over two equivalent oxygens, which is the largest term. Induction from the carbonyl carbon, which is attached to an oxygen, withdraws density from the O–H before it ionises. And the carbonyl oxygen is sp², so its orbitals hold the charge in a lower-energy, higher-s-character environment than an sp³ alkoxide oxygen. Each contribution can be estimated by comparison: a formate at 3.75 against an acetate at 4.76 isolates the inductive term, and the 127 pm bond lengths of the anion confirm the resonance term directly.'],
    checks: [
      { p: 'Acetic acid has a pKa of 4.76 and ethanol a pKa of 16. By how many powers of ten does the acid dissociation constant differ?', hint: 'pKa is a logarithm.', num: 11.24, tol: 0.02, why: '16 − 4.76 = 11.24, so Ka differs by a factor of 10^11.24.' },
      { p: 'Using ΔG° = 2.303RT·pKa with R = 8.314 J mol⁻¹ K⁻¹ and T = 298 K, what is ΔG° for ionising acetic acid, in kJ/mol?', hint: '2.303RT is about 5.70 kJ/mol per pKa unit.', num: 27.15, tol: 0.1, why: '2.303 × 8.314 × 298 / 1000 = 5.704 kJ/mol per unit, times 4.76 = 27.15 kJ/mol.' },
    ],
    qs: [
      nq('application', 'Phenol has a pKa of 9.9 and ethanol 16. What is the difference in pKa?', 6.1, 0.02, r`$16 - 9.9 = 6.1$, so phenol’s $K_a$ is over a million times larger.`, 'pKa'),
      nq('application', 'Acetic acid has a pKa of 4.76. What is its Ka, expressed as a multiple of 10⁻⁵?', 1.738, 0.005, r`$K_a = 10^{-4.76} = 1.738\times10^{-5}$.`, 'pKa'),
      nq('application', 'What percentage of a 0.100 M acetic acid solution is ionised, solving Ka = x²/(C − x) exactly?', 1.31, 0.02, r`$x = 1.310\times10^{-3}$ M of 0.100 M, so 1.31 %.`, 'Resonance'),
      mc('concept', 'What does it mean to say the acetate anion is a resonance hybrid?', [
        ['That its charge is shared equally over both oxygens, with two identical C–O bonds of 127 pm', 'Correct — the anion is one species, not an equilibrium between two.'],
        ['That it rapidly interconverts between two forms with one short and one long C–O bond', 'The bonds are measured to be equal; nothing is interconverting.'],
        ['That half the molecules have the charge on one oxygen and half on the other', 'Every anion has the charge delocalised, not half of them each way.'],
        ['That the structure cannot be determined', 'It is determined precisely; the single Lewis structure is what fails.'],
      ], 'Ask what the measured bond lengths of acetate are.', 'Resonance'),
      mc('transfer', 'Trichloroacetic acid has a pKa of 0.65 against acetic acid’s 4.76, with no additional resonance available. What accounts for the four units?', [
        ['The inductive withdrawal of three chlorines through the sigma framework, stabilising the anion', 'Correct — and it is why the effect weakens as the chlorines move further from the carboxyl.'],
        ['Resonance of the chlorine lone pairs into the carboxylate', 'That would donate density and weaken the acid, and the geometry does not allow it.'],
        ['The larger molecular mass', 'Mass has no systematic effect on acidity.'],
        ['A change in hybridisation at the carboxyl carbon', 'It remains sp² in both compounds.'],
      ], 'Distinguish an effect through bonds from an effect through a pi system.', 'Inductive effect'),
      mc('interpretation', 'Two isomers both contain a chlorine and a carboxylic acid, and their pKa values are 2.86 and 4.52. What does the gap indicate?', [
        ['That the chlorine is closer to the carboxyl in the stronger acid, since induction falls off sharply with distance', 'Correct — this is 2-chloro- against 4-chlorobutanoic acid.'],
        ['That one of them is stabilised by resonance and the other is not', 'Neither has a resonance path from chlorine to the carboxylate.'],
        ['That the weaker acid is the more polar molecule', 'Molecular polarity and acidity are not the same ranking.'],
        ['That one measurement was made in a different solvent', 'Both are aqueous values from the same scale.'],
      ], 'Think about how fast an effect through sigma bonds decays.', 'Inductive effect'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'orgc-u2-2-1',
    title: 'Conformations, Ring Strain and Energy',
    core: r`**A conformation is a shape reached by rotation, and it has an energy.** A **conformation** is one arrangement of a molecule obtainable from another by rotation about single bonds. Ethane's staggered form is 12 kJ/mol below its eclipsed form; the barrier comes from **torsional strain**, the repulsion between bonding electron pairs aligned with each other. Butane adds a second effect: its anti conformation is 3.8 kJ/mol below gauche because the two methyl groups come within van der Waals contact, which is **steric strain**, and its fully eclipsed form sits 19 kJ/mol above anti.

**Energies become populations through the Boltzmann factor.** At equilibrium the ratio of two conformers is $K = e^{-\Delta G^\circ/RT}$, with $RT = 2.478$ kJ/mol at 298 K. Butane has two gauche forms and one anti, so $K = 2e^{-3.8/2.478} = 0.431$ and 30.1 % of molecules are gauche at room temperature. A difference of 3.8 kJ/mol — less than a twentieth of a bond — already decides the shape of most of the sample.

**Ring strain is the sum of three penalties, and cyclohexane escapes all of them.** **Ring strain** combines angle strain from compressed bond angles, torsional strain from eclipsing, and steric strain across the ring. Cyclopropane carries 115 kJ/mol over three carbons, 38.3 each, because its 60° angles are 49° from tetrahedral; cyclobutane 110 kJ/mol; cyclopentane 26; cyclohexane zero, because the chair has perfect tetrahedral angles and fully staggered bonds. Rings larger than that pick up a little transannular strain and then level off.

**A substituent prefers equatorial, and the preference is a measured number.** Flipping a cyclohexane chair converts every axial bond to equatorial and costs 45 kJ/mol to pass through — fast at room temperature, with about 10⁵ flips a second. The energy difference between the two chairs of a monosubstituted ring is its **A value**: 7.6 kJ/mol for methyl, 9.3 for ethyl, 21 for *tert*-butyl. Through the Boltzmann factor, 7.6 kJ/mol means

$$\%\text{axial} = \frac{100}{1+e^{A/RT}} = 4.44\,\%$$

so methylcyclohexane is 95.6 % equatorial. For *tert*-butyl the axial population falls to 0.021 %, which is why that group is used to lock a ring.

**The numbers are equilibrium statements and say nothing about rate.** A molecule that is 95.6 % equatorial still visits the axial chair a hundred thousand times a second, and a reaction requiring the axial conformer can proceed perfectly well through the 4.4 % that is there. This is the Curtin–Hammett situation, and reading a conformational preference as a prohibition is the commonest error made with these tables.`,
    terms: [
      ['Conformation', 'One shape of a molecule reachable from another by rotation about single bonds.'],
      ['Torsional strain', 'The energy penalty for eclipsing bonds on adjacent atoms, 12 kJ/mol in ethane.'],
      ['Steric strain', 'The penalty for two groups approaching within van der Waals contact, 3.8 kJ/mol for gauche butane.'],
      ['Ring strain', 'The total excess energy of a ring from compressed angles, eclipsing and transannular contacts.'],
      ['A value', 'The energy preference of a substituent for the equatorial position on a cyclohexane ring.'],
    ],
    math: [
      [r`K = e^{-\Delta G^\circ/RT}`, 'The population ratio of two conformers at temperature T.'],
      [r`\%\text{axial} = \frac{100}{1+e^{A/RT}}`, 'Axial population from an A value.'],
    ],
    example: {
      title: 'What 7.6 kJ/mol buys',
      q: 'Methyl has an A value of 7.6 kJ/mol. What percentage of methylcyclohexane is axial at 298 K?',
      a: r`$e^{7.6/2.478} = 21.5$, so $\%\text{axial} = 100/(1+21.5) = 4.44\,\%$. The ring is 95.6 % equatorial, from an energy difference smaller than a hydrogen bond.`,
    },
    pitfall: ['“An axial substituent is forbidden, so axial reactions cannot happen.”', 'Methylcyclohexane is 4.4 % axial at any instant and interconverts about 10⁵ times a second. A reaction that requires the axial conformer draws on that population continuously and can dominate the product mixture if its own barrier is lower. Conformational preferences are equilibrium constants; what reaction they permit depends on the rates, which is the Curtin–Hammett principle.'],
    extension: ['Why the A value of tert-butyl is so much larger than methyl’s', 'An axial methyl suffers two gauche interactions with the ring, each worth about 3.8 kJ/mol, giving the familiar 7.6. An axial tert-butyl cannot rotate any of its three methyls out of the way: whichever orientation it takes, one methyl points directly into the ring. The penalty is therefore not two gauche interactions but a genuine van der Waals compression, and the A value jumps to about 21 kJ/mol. At that point the axial population is 0.021 %, so a tert-butyl group acts as a conformational anchor, and this is exactly how the equatorial reactivity of other substituents is measured.'],
    checks: [
      { p: 'A methyl group has an A value of 7.6 kJ/mol. What percentage of methylcyclohexane is axial at 298 K, with RT = 2.4776 kJ/mol?', hint: '100/(1 + e^(A/RT)).', num: 4.44, tol: 0.05, why: 'e^(7.6/2.4776) = 21.5, so 100/22.5 = 4.44 %.' },
      { p: 'Cyclopropane carries 115 kJ/mol of total ring strain over three carbons. How many kJ/mol per CH₂ is that?', hint: 'Divide.', num: 38.3, tol: 0.1, why: '115/3 = 38.3 kJ/mol per CH₂, the highest of any common ring.' },
    ],
    qs: [
      nq('application', 'A tert-butyl group has an A value of 21 kJ/mol. What percentage of tert-butylcyclohexane is axial at 298 K, with RT = 2.4776 kJ/mol?', 0.0209, 0.0005, r`$e^{21/2.4776} = 4785$, so $100/4786 = 0.0209\,\%$.`, 'A value'),
      nq('application', 'Two conformers are present in a 95 : 5 ratio at 298 K. What is their free-energy difference, in kJ/mol, with RT = 2.4776?', 7.295, 0.02, r`$RT\ln(95/5) = 2.4776\times2.9444 = 7.30$ kJ/mol.`, 'Conformation'),
      nq('application', 'Butane’s gauche conformer is 3.8 kJ/mol above anti and there are two of them. What percentage of butane is gauche at 298 K?', 30.1, 0.3, r`$K = 2e^{-3.8/2.4776} = 0.431$, so $0.431/1.431 = 30.1\,\%$.`, 'Steric strain'),
      mc('concept', 'Ethane’s rotational barrier is 12 kJ/mol even though its hydrogens never touch. What causes it?', [
        ['Torsional strain: repulsion between the bonding electron pairs when C–H bonds are aligned', 'Correct — it is an electronic effect, not a steric one.'],
        ['Steric strain between the hydrogens', 'They remain well outside van der Waals contact throughout the rotation.'],
        ['Angle strain at the carbons', 'The angles stay tetrahedral at every torsion angle.'],
        ['Hydrogen bonding in the staggered form', 'Neither hydrogen is attached to an electronegative atom.'],
      ], 'Ask whether the atoms or the bonds are in each other’s way.', 'Torsional strain'),
      mc('transfer', 'Cyclopropane releases far more heat per CH₂ on combustion than cyclohexane. What does that reflect?', [
        ['Its 115 kJ/mol of ring strain, stored by 60° bond angles and eclipsed bonds, which combustion releases', 'Correct — strain energy is measured exactly this way.'],
        ['Its higher hydrogen content per carbon', 'Both are CH₂ units, which is why the comparison is per CH₂.'],
        ['Weaker C–H bonds', 'The C–H bonds are if anything stronger, from higher s character.'],
        ['A different combustion mechanism', 'The products are the same and the comparison is of enthalpies.'],
      ], 'Strain is stored energy, and combustion is how it was first measured.', 'Ring strain'),
      mc('interpretation', 'A ring is 95.6 % equatorial at equilibrium, yet a reaction gives mostly the product that requires the axial conformer. What follows?', [
        ['That the axial pathway has the lower barrier, and the 4.4 % present is replenished faster than it reacts', 'Correct — this is the Curtin–Hammett situation.'],
        ['That the measured equilibrium must be wrong', 'The equilibrium and the product ratio answer different questions.'],
        ['That the reaction inverts the conformational preference', 'The preference is a ground-state property and is unchanged.'],
        ['That the ring must be locked axial by a substituent', 'No lock is needed when interconversion is fast.'],
      ], 'Distinguish how much is present from how fast each form reacts.', 'A value'),
    ],
  },
  {
    id: 'orgc-u2-2-2',
    title: 'Chirality, Configuration and Optical Activity',
    core: r`**Chirality is a geometric property with an experimental signature.** A molecule is chiral if it is not superimposable on its mirror image, which for most organic compounds means it contains a **stereocentre**: a carbon bearing four different groups. **Chirality** has one unambiguous test — look for an internal mirror plane or a centre of inversion, and if there is none, the molecule is chiral. Enantiomers are identical in melting point, boiling point, density and every spectrum taken in an achiral environment, and differ only in how they rotate plane-polarised light and in how they interact with other chiral things.

**Configurations are assigned by one procedure, not by intuition.** Rank the four groups by atomic number at the first point of difference, put the lowest-priority group behind, and read the remaining three: clockwise is R, anticlockwise is S. With $n$ independent stereocentres a molecule has $2^n$ stereoisomers, so three centres give eight. The qualifier matters: tartaric acid has two centres and only three stereoisomers, because one of the four possibilities is its own mirror image.

**A meso compound is chiral in its parts and achiral as a whole.** A **meso compound** contains stereocentres but also an internal mirror plane, so it is superimposable on its reflection and does not rotate light at all. *meso*-Tartaric acid is (2R,3S); the (2R,3R) and (2S,3S) forms are a genuine enantiomeric pair. This is why counting stereocentres is not the same as counting stereoisomers, and why $2^n$ is an upper bound.

**Specific rotation is the measurement, and it must be normalised.** A polarimeter reports an observed rotation $\alpha$ in degrees, which depends on how much sample the light passed through. The **specific rotation** removes that:

$$[\alpha] = \frac{\alpha}{l\,c}$$

with $l$ the path length in decimetres and $c$ the concentration in g/mL. An observed $+1.20°$ through 1.00 dm of a 0.100 g/mL solution is $[\alpha] = +12.0$, a property of the compound rather than of the apparatus.

**Enantiomeric excess is what a synthesis is judged on.** The **enantiomeric excess** is the excess of one enantiomer over the other as a percentage, and for a compound of known specific rotation it follows directly from the measurement: an observed $[\alpha]$ of $+9.6$ against a pure value of $+12.0$ is 80 % ee. That corresponds to 90 % of one enantiomer and 10 % of the other — a 9 : 1 ratio — because the racemic half of the mixture contributes nothing. A 50 : 50 mixture is a racemate, has zero rotation, and is what any synthesis from achiral starting materials with achiral reagents must give.`,
    terms: [
      ['Chirality', 'The property of not being superimposable on one’s mirror image, detected by the absence of an internal mirror plane.'],
      ['Stereocentre', 'An atom whose substituents can be arranged in two non-superimposable ways, typically a carbon with four different groups.'],
      ['Specific rotation', 'The observed rotation divided by path length in dm and concentration in g/mL, a property of the compound.'],
      ['Enantiomeric excess', 'The excess of one enantiomer over the other as a percentage of the whole.'],
      ['Meso compound', 'A compound with stereocentres and an internal mirror plane, therefore achiral and optically inactive.'],
    ],
    math: [
      [r`[\alpha] = \frac{\alpha}{l\,c}`, 'Specific rotation from an observed rotation, path length and concentration.'],
      [r`\text{ee} = \frac{[\alpha]_{\text{obs}}}{[\alpha]_{\text{pure}}}\times100 = |2x-1|\times100`, 'Enantiomeric excess from a rotation or from the major enantiomer’s fraction x.'],
    ],
    example: {
      title: 'From a polarimeter to an ee',
      q: 'A compound with a pure specific rotation of +12.0 gives an observed rotation of +0.96° through 1.00 dm at 0.100 g/mL. What is the ee?',
      a: r`$[\alpha]_{\text{obs}} = 0.96/(1.00\times0.100) = +9.6$, so $\text{ee} = 9.6/12.0\times100 = 80\,\%$ — which is 90 % of one enantiomer and 10 % of the other.`,
    },
    pitfall: ['“Four stereocentres always means sixteen stereoisomers.”', '2ⁿ is an upper bound that assumes every centre is independent. Where the molecule has a symmetry that makes one arrangement its own mirror image, that pair collapses into a single achiral compound: tartaric acid has two centres and three stereoisomers, not four. The count has to be done by checking each candidate for an internal mirror plane, not by raising two to a power.'],
    extension: ['Why enantiomeric excess and enantiomer ratio are not the same number', 'An ee of 80 % does not mean 80 % of one enantiomer. The 20 % that is not in excess is present as a racemate, half of each, so the composition is 90 : 10. In general a fraction x of the major enantiomer gives ee = (2x − 1) × 100, and inverting it, x = (ee + 100)/200. The distinction matters as a synthesis improves: going from 90 % ee to 99 % ee removes 90 % of the minor enantiomer, which is a far larger change than the nine-point difference suggests, and it is why catalysis papers report both numbers.'],
    checks: [
      { p: 'A molecule has three independent stereocentres and no internal symmetry. How many stereoisomers are possible?', hint: '2 to a power.', num: 8, tol: 0.1, why: '2³ = 8 stereoisomers, four enantiomeric pairs.' },
      { p: 'A polarimeter reads +1.20° for a 1.00 dm path at 0.100 g/mL. What is the specific rotation?', hint: 'Divide by path length and concentration.', num: 12, tol: 0.05, why: '1.20/(1.00 × 0.100) = +12.0.' },
    ],
    qs: [
      nq('application', 'A sample of a compound whose pure specific rotation is +12.0 shows an observed specific rotation of +9.6. What is the enantiomeric excess, in percent?', 80, 0.2, r`$9.6/12.0\times100 = 80\,\%$ ee.`, 'Enantiomeric excess'),
      nq('application', 'At 80 % enantiomeric excess, what is the ratio of major to minor enantiomer?', 9, 0.05, r`90 % major and 10 % minor, so a ratio of 9 : 1.`, 'Enantiomeric excess'),
      nq('application', 'Tartaric acid has two stereocentres, one combination of which has an internal mirror plane. How many distinct stereoisomers does it have?', 3, 0.1, r`The (2R,3R) and (2S,3S) pair plus one meso form: three.`, 'Meso compound'),
      mc('concept', 'Two enantiomers are reported to have identical melting points, identical NMR spectra and opposite specific rotations. Is that consistent?', [
        ['Yes — enantiomers differ only in a chiral environment, and an ordinary spectrometer is achiral', 'Correct, and it is why separating them requires something chiral.'],
        ['No — different compounds must differ in melting point', 'They are not different compounds in any achiral sense.'],
        ['No — the NMR spectra must differ, since the structures differ', 'The nuclei have identical environments up to reflection.'],
        ['Only if the measurements were made on a racemate', 'A racemate would show no rotation at all.'],
      ], 'Ask what kind of probe can tell left from right.', 'Chirality'),
      mc('transfer', 'A reaction of an achiral alkene with an achiral reagent gives a product with one stereocentre. What rotation will the product show?', [
        ['None, because the two enantiomers must form at identical rates and the product is racemic', 'Correct — optical activity cannot be created from achiral components.'],
        ['The full rotation of one enantiomer, set by the mechanism', 'The mechanism has no way to prefer one face of an achiral alkene.'],
        ['Half the rotation of one enantiomer', 'A racemate rotates by zero, not by half.'],
        ['It depends on the solvent polarity', 'Only a chiral influence can break the symmetry.'],
      ], 'Count the chiral influences present.', 'Chirality'),
      mc('interpretation', 'A compound with two stereocentres shows no optical rotation in a pure, single-compound sample. What is the most likely explanation?', [
        ['It is a meso compound, with stereocentres but an internal mirror plane', 'Correct — the molecule is achiral despite its centres.'],
        ['It is a racemate', 'The sample is stated to be a single compound, not a mixture.'],
        ['The rotation is too small to measure', 'Possible in principle, but an internal mirror plane is the structural explanation to check first.'],
        ['Its stereocentres are not really stereocentres', 'They are, and the (R,R) and (S,S) forms do rotate light.'],
      ], 'A single pure compound can be optically inactive for a structural reason.', 'Meso compound'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'orgc-u3-3-1',
    title: 'The SN2 and SN1 Reactions',
    core: r`**The SN2 reaction is one step, and its rate law says so.** In an **SN2 reaction** the nucleophile attacks the carbon from the side opposite the **leaving group** while that group departs, through a single transition state with both partners present. The **rate law** is therefore second order:

$$\text{rate} = k[\mathrm{RX}][\mathrm{Nu}^-]$$

With $k = 5.0\times10^{-3}$ M⁻¹s⁻¹, 0.10 M substrate and 0.20 M nucleophile the rate is $1.0\times10^{-4}$ M/s, and doubling both concentrations multiplies it by four. That is the experiment that identifies the mechanism, and it is why the order in each reagent is measured before anything is claimed about a pathway.

**Backside attack has two consequences you can see.** The geometry inverts the stereocentre, so an optically pure substrate gives an optically pure product of opposite configuration — complete inversion, every time, not a mixture. And it makes the reaction extremely sensitive to crowding: relative SN2 rates run methyl 30, ethyl 1, isopropyl 0.03, neopentyl $10^{-5}$, *tert*-butyl immeasurably slow. A tertiary halide does not undergo SN2 at any useful rate, because the nucleophile cannot reach the carbon.

**The SN1 reaction is two steps, and the first one is slow.** In an **SN1 reaction** the leaving group departs first to give a **carbocation**, which the nucleophile then captures. Only the first step determines the rate, so

$$\text{rate} = k[\mathrm{RX}]$$

and the nucleophile's concentration does not appear at all. First-order kinetics have a half-life independent of concentration: $t_{1/2} = \ln 2/k$, which for $k = 2.0\times10^{-4}$ s⁻¹ is 3466 s. The intermediate is planar and achiral, so the product is racemic, and carbocation stability — tertiary above secondary above primary — reverses the SN2 ordering exactly.

**Rate ratios and energy differences are the same information.** Two competing pathways at 298 K differ in rate by $e^{\Delta\Delta G^\ddagger/RT}$, so a factor of 1000 corresponds to only 17.1 kJ/mol, and a factor of 10 to 5.7. This is why small structural changes produce enormous rate changes, and why a mechanism argument that cannot account for 17 kJ/mol cannot account for a thousandfold rate difference.

**Four variables decide which mechanism runs, and they can be set deliberately.** Substrate: primary favours SN2, tertiary favours SN1, secondary does either. Nucleophile: strong and anionic favours SN2, weak and neutral favours SN1. Solvent: polar aprotic such as DMSO accelerates SN2 by leaving the anion bare, polar protic such as water accelerates SN1 by stabilising the cation. Leaving group: tosylate above iodide above bromide above chloride for both. A synthesis chooses all four at once rather than hoping.`,
    terms: [
      ['SN2 reaction', 'A one-step substitution with backside attack, second-order kinetics and complete inversion of configuration.'],
      ['SN1 reaction', 'A two-step substitution through a carbocation, first-order kinetics and a racemic product.'],
      ['Carbocation', 'A planar, positively charged carbon intermediate, stabilised by alkyl substitution.'],
      ['Rate law', 'The experimentally measured dependence of rate on each reagent’s concentration, which identifies the mechanism.'],
      ['Leaving group', 'The group displaced in a substitution, better when the resulting anion is more stable.'],
    ],
    math: [
      [r`\text{rate}_{\mathrm{S_N2}} = k[\mathrm{RX}][\mathrm{Nu}^-],\qquad \text{rate}_{\mathrm{S_N1}} = k[\mathrm{RX}]`, 'The two rate laws that distinguish the mechanisms.'],
      [r`\frac{k_1}{k_2} = e^{\Delta\Delta G^\ddagger/RT}`, 'Rate ratio from a difference in activation free energy.'],
    ],
    example: {
      title: 'Reading a rate law',
      q: 'Doubling the nucleophile concentration doubles the rate; doubling the substrate also doubles it. Which mechanism is running?',
      a: r`Both reagents appear to the first power, so the rate law is $k[\mathrm{RX}][\mathrm{Nu}^-]$ and the mechanism is SN2. Under SN1 the nucleophile would not appear at all.`,
    },
    pitfall: ['“A better nucleophile always speeds up a substitution.”', 'It speeds up an SN2 reaction and does essentially nothing to an SN1 one, because the nucleophile does not appear in the SN1 rate law. A tertiary substrate in water reacts at the same rate whether the nucleophile is water or azide; what changes is the product, not the speed. Checking whether the nucleophile is in the rate law is the first diagnostic, and it is a measurement rather than a guess.'],
    extension: ['Why polar aprotic solvents accelerate SN2 by orders of magnitude', 'In water or an alcohol an anion is surrounded by a shell of hydrogen-bond donors, and stripping that shell is part of the activation energy. A polar aprotic solvent such as DMSO or acetone solvates the cation well and the anion poorly, leaving the nucleophile comparatively bare and far more reactive: the rate of iodide displacing chloride rises by a factor of about 10⁵ going from methanol to DMSO. The same reasoning inverts the halide nucleophilicity order — in water iodide is the best nucleophile because it is least solvated, while in DMSO fluoride becomes competitive.'],
    checks: [
      { p: 'An SN2 reaction has k = 5.0 × 10⁻³ M⁻¹s⁻¹ with [RX] = 0.10 M and [Nu⁻] = 0.20 M. What is the rate, expressed as a multiple of 10⁻⁴ M/s?', hint: 'Multiply all three.', num: 1, tol: 0.02, why: '5.0e-3 × 0.10 × 0.20 = 1.0 × 10⁻⁴ M/s.' },
      { p: 'Both concentrations in that SN2 reaction are doubled. By what factor does the rate rise?', hint: 'Each appears to the first power.', num: 4, tol: 0.05, why: '2 × 2 = 4, the signature of a second-order reaction.' },
    ],
    qs: [
      nq('application', 'An SN1 reaction has k = 2.0 × 10⁻⁴ s⁻¹. What is its half-life, in seconds?', 3465.7, 2, r`$t_{1/2} = \ln 2/k = 0.6931/2.0\times10^{-4} = 3466$ s.`, 'SN1 reaction'),
      nq('application', 'In an SN1 reaction the substrate concentration is doubled and the nucleophile left unchanged. By what factor does the rate rise?', 2, 0.05, r`The rate law is first order in substrate only, so the factor is 2.`, 'Rate law'),
      nq('application', 'Two pathways differ in rate by a factor of 1000 at 298 K. What is the difference in activation free energy, in kJ/mol, with RT = 2.4776?', 17.11, 0.05, r`$RT\ln 1000 = 2.4776\times6.9078 = 17.11$ kJ/mol.`, 'SN2 reaction'),
      mc('concept', 'Why does an SN2 reaction give complete inversion while an SN1 reaction gives a racemate?', [
        ['Because SN2 attacks from the face opposite the leaving group, while SN1 passes through a planar cation attackable from either face', 'Correct — the stereochemistry is a direct read-out of the geometry.'],
        ['Because SN1 is slower and has time to scramble', 'Rate is irrelevant; the intermediate’s symmetry is what matters.'],
        ['Because SN2 uses a stronger nucleophile', 'Nucleophile strength does not set stereochemistry.'],
        ['Because SN1 proceeds through a radical', 'The SN1 intermediate is a cation, not a radical.'],
      ], 'Draw the geometry of each transition state or intermediate.', 'Carbocation'),
      mc('transfer', 'A secondary bromide is to be converted to an azide with clean inversion. What conditions should be chosen?', [
        ['Sodium azide in DMSO, a strong nucleophile in a polar aprotic solvent', 'Correct — this maximises the SN2 pathway, which inverts.'],
        ['Water with a trace of acid and a long reaction time', 'That favours SN1, giving a racemate.'],
        ['A protic solvent with silver nitrate to assist ionisation', 'Silver ion promotes ionisation and therefore SN1.'],
        ['Heating strongly with a bulky base', 'That favours E2 elimination rather than substitution.'],
      ], 'Pick substrate, nucleophile and solvent so one pathway dominates.', 'SN2 reaction'),
      mc('interpretation', 'A substitution’s rate is unchanged when the nucleophile concentration is tripled. What does this establish?', [
        ['That the nucleophile is not in the rate law, so the slow step is ionisation and the mechanism is SN1', 'Correct — it is a direct mechanistic conclusion from a kinetic measurement.'],
        ['That the nucleophile is too weak to react', 'It is reacting; it is simply not involved in the slow step.'],
        ['That the reaction is at equilibrium', 'An equilibrium would show no net reaction at any concentration.'],
        ['That the leaving group is poor', 'A poor leaving group would slow the reaction, not remove the concentration dependence.'],
      ], 'A concentration that does not appear in the rate law is telling you about the slow step.', 'Rate law'),
    ],
  },
  {
    id: 'orgc-u3-3-2',
    title: 'E2, E1 and the Competition Between Pathways',
    core: r`**The E2 reaction removes a proton and a leaving group in one step.** In an **E2 reaction** a base takes a β-hydrogen while the leaving group departs and a pi bond forms, all in one transition state. It is therefore second order, $\text{rate} = k[\mathrm{RX}][\mathrm{B}^-]$, so tripling the base and doubling the substrate multiplies the rate by six. 2-Bromobutane has five β-hydrogens — three on C1 and two on C3 — and which one is taken decides the product.

**The geometry is strict, and the isotope effect proves it.** The hydrogen and the leaving group must be **anti-periplanar**, at a dihedral angle of 180°, so that the developing orbitals are aligned. On a cyclohexane ring that means both must be axial, which is why some substrates eliminate rapidly and their diastereomers hardly at all. Because the C–H bond breaks in the rate-determining step, replacing that hydrogen with deuterium slows the reaction: a primary **isotope effect** of $k_\mathrm{H}/k_\mathrm{D} = 7$ means the deuterated substrate reacts at 14.3 % of the rate, and seeing such an effect is how the concerted step was established.

**Zaitsev's rule picks the product, and a small energy gap explains the ratio.** **Zaitsev's rule** states that the more substituted, more stable alkene predominates, because the transition state already has pi character. An 80 : 20 product ratio corresponds to a difference in activation free energy of $RT\ln 4 = 3.43$ kJ/mol at 298 K — a very small number for a four-to-one preference, which is why the ratio is sensitive to base and temperature. A difference of 5.0 kJ/mol would give a 7.5 : 1 ratio at 298 K, and only 4.5 : 1 at 400 K:

$$\frac{k_1}{k_2} = e^{\Delta\Delta G^\ddagger/RT}$$

A bulky base such as *tert*-butoxide reverses the preference by making the crowded transition state inaccessible, giving the less substituted Hofmann product instead.

**E1 shares its first step with SN1.** The **E1 reaction** ionises to a carbocation and then loses a β-proton to any weak base present, so its rate law is first order in substrate alone and its products are those of SN1's intermediate taking a different second step. E1 and SN1 therefore always compete and always give a mixture whose composition depends on the base rather than on the ionisation.

**Four pathways, one decision, made with three variables.** Strong bulky base and heat give E2. Strong small nucleophile and a primary substrate give SN2. Weak nucleophile, ionising solvent and a tertiary substrate give SN1 and E1 together. Raising the temperature always favours elimination, because elimination has the larger entropy of activation — it produces three molecules from two. Every one of these statements is a measurement about rate laws, orders and activation parameters, and that is the level at which the competition should be argued.`,
    terms: [
      ['E2 reaction', 'A one-step elimination with second-order kinetics, requiring an anti-periplanar β-hydrogen.'],
      ['E1 reaction', 'A two-step elimination through a carbocation, first order in substrate and always competing with SN1.'],
      ['Zaitsev’s rule', 'The generalisation that the more substituted, more stable alkene is the major elimination product.'],
      ['Anti-periplanar', 'The 180° dihedral arrangement of the β-hydrogen and leaving group required for E2.'],
      ['Isotope effect', 'The rate change on replacing hydrogen with deuterium, large only when that bond breaks in the slow step.'],
    ],
    math: [
      [r`\text{rate}_{\mathrm{E2}} = k[\mathrm{RX}][\mathrm{B}^-],\qquad \text{rate}_{\mathrm{E1}} = k[\mathrm{RX}]`, 'The two elimination rate laws.'],
      [r`\frac{k_1}{k_2} = e^{\Delta\Delta G^\ddagger/RT}`, 'The product ratio from a difference in activation free energy.'],
    ],
    example: {
      title: 'How little energy a four-to-one ratio needs',
      q: 'An E2 reaction gives the Zaitsev product and the other alkene in an 80 : 20 ratio at 298 K. What is ΔΔG‡?',
      a: r`$RT\ln(80/20) = 2.4776\times\ln 4 = 2.4776\times1.3863 = 3.43$ kJ/mol — less than a tenth of a C–C bond, which is why base and temperature move the ratio so easily.`,
    },
    pitfall: ['“Zaitsev’s rule tells you the product, so the more substituted alkene always wins.”', 'It wins with a small base and loses with a bulky one. tert-Butoxide on 2-bromo-2-methylbutane gives mostly the less substituted alkene, because the transition state leading to the crowded product cannot accommodate the base. The underlying quantity is a difference in activation free energy of a few kJ/mol, and anything that changes the steric demand of the transition state can change its sign.'],
    extension: ['Why heat favours elimination over substitution', 'Compare the two activation entropies. A substitution brings nucleophile and substrate together into one ordered transition state and produces two particles from two. An elimination produces three particles from two — alkene, protonated base and leaving group — so its transition state is looser and its ΔS‡ is less negative. Since ΔG‡ = ΔH‡ − TΔS‡, the pathway with the larger ΔS‡ gains more as T rises, and elimination therefore grows at the expense of substitution with no change of reagents at all. This is why the same flask gives substitution at 0 °C and elimination at reflux, and why temperature is listed as a reagent in these schemes.'],
    checks: [
      { p: 'How many β-hydrogens does 2-bromobutane have available for E2 elimination?', hint: 'Count the hydrogens on both carbons adjacent to the bromine.', num: 5, tol: 0.1, why: 'Three on C1 and two on C3, five in all, giving two different alkenes.' },
      { p: 'Two elimination pathways differ in activation free energy by 5.0 kJ/mol at 298 K. What is the product ratio, with RT = 2.4776 kJ/mol?', hint: 'Exponentiate the ratio of energies.', num: 7.52, tol: 0.05, why: 'e^(5.0/2.4776) = 7.52, so about 88 : 12.' },
    ],
    qs: [
      nq('application', 'An E2 reaction gives an 80 : 20 product ratio at 298 K. What is ΔΔG‡ in kJ/mol, with RT = 2.4776?', 3.434, 0.02, r`$2.4776\ln 4 = 3.43$ kJ/mol.`, 'Zaitsev’s rule'),
      nq('application', 'An E2 reaction shows a primary isotope effect of kH/kD = 7.0. At what percentage of the protium rate does the deuterated substrate react?', 14.29, 0.1, r`$100/7.0 = 14.3\,\%$.`, 'Isotope effect'),
      nq('application', 'In an E2 reaction the base concentration is tripled and the substrate concentration doubled. By what factor does the rate rise?', 6, 0.05, r`$3\times2 = 6$, since both appear to the first power.`, 'E2 reaction'),
      mc('concept', 'Why does an E2 reaction require the β-hydrogen and the leaving group to be anti-periplanar?', [
        ['Because the breaking C–H and C–X orbitals must align with the forming pi bond, which only the 180° arrangement allows', 'Correct — it is an orbital-overlap requirement, and it makes the stereochemistry predictable.'],
        ['Because the base is too large to approach from any other direction', 'Syn-periplanar elimination is also sterically accessible but electronically poor.'],
        ['Because the leaving group must hydrogen bond to the base', 'No such interaction is involved.'],
        ['Because the product alkene must be trans', 'The product geometry follows from the requirement; it is not the reason for it.'],
      ], 'Think about which orbitals have to overlap as the pi bond forms.', 'Anti-periplanar'),
      mc('transfer', 'A tertiary bromide is treated with tert-butoxide and heated, and the less substituted alkene predominates. What explains the outcome?', [
        ['A bulky base cannot reach the hindered β-hydrogen, so the Zaitsev transition state becomes the higher one', 'Correct — the steric demand of the base inverts a difference of a few kJ/mol.'],
        ['The less substituted alkene is the more stable product', 'It is less stable; the reaction is under kinetic control.'],
        ['The mechanism has switched to E1', 'E1 would still favour the more substituted alkene and would not depend on base size.'],
        ['Heating always gives the less substituted alkene', 'Heating favours elimination over substitution, not one alkene over another.'],
      ], 'Ask what the base’s size does to each transition state.', 'Zaitsev’s rule'),
      mc('interpretation', 'A substitution and an elimination of the same substrate are both first order in substrate and zero order in added base. What follows?', [
        ['That both proceed through the same rate-determining ionisation, so they are SN1 and E1 sharing an intermediate', 'Correct — the shared first step is exactly what the common rate law reports.'],
        ['That the base is not involved in either reaction', 'It is involved after the slow step, which is why it does not appear in the rate law.'],
        ['That the two reactions are independent and coincidentally equal in order', 'A shared rate law with a shared substrate points to a shared slow step.'],
        ['That the elimination must be E2', 'E2 would be first order in base.'],
      ], 'Two reactions with the same rate law usually share a step.', 'E1 reaction'),
    ],
  },
];
