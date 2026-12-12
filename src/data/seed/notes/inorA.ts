import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Inorganic Chemistry Units 1 and 2: symmetry, group theory and molecular orbitals. */
export const inorA: NoteSpec[] = [
  {
    id: 'inor-u1-1-1',
    title: 'Symmetry Elements, Operations and Point Groups',
    core: r`**A symmetry operation is something you do to a molecule that leaves it looking unchanged; a symmetry element is the thing you do it about.** There are five kinds. The identity $E$ does nothing and every molecule has it. A proper rotation $C_n$ turns the molecule by $360°/n$. A reflection $\sigma$ puts it through a mirror plane. An inversion $i$ sends every point through a centre. An improper rotation $S_n$ rotates by $360°/n$ and then reflects through the plane perpendicular to that axis. **Only these five**, and the reason is that every distance-preserving map of a finite object with a fixed point is one of them or a product of them.

**A point group is the complete set of operations a molecule has, and it is a group in the mathematical sense.** Closure, associativity, an identity and an inverse all hold, which is what makes the machinery of the next topic work. Water has $E$, one $C_2$ along the bisector and two mirror planes containing that axis: four operations, the group $C_{2v}$. Ammonia has $E$, $C_3$, $C_3^2$ and three vertical mirrors: six operations, $C_{3v}$. Benzene has $E$, $2C_6$, $2C_3$, $C_2$, $3C_2'$, $3C_2''$, $i$, $2S_3$, $2S_6$, $\sigma_h$, $3\sigma_v$ and $3\sigma_d$ — **twenty-four operations**, the group $D_{6h}$.

**Assignment is a decision tree, not an eye test.** Is the molecule linear? Then $C_{\infty v}$ or $D_{\infty h}$ depending on whether it has a centre. Does it have two or more $C_n$ with $n > 2$? Then it is one of the high-symmetry groups $T_d$, $O_h$ or $I_h$. Otherwise find the highest-order axis, ask whether there are $n$ perpendicular $C_2$ axes (that gives a $D$ group rather than a $C$ group), then ask about a horizontal mirror ($h$), vertical mirrors ($v$) or dihedral mirrors ($d$). Running the tree is more reliable than recognising a shape, especially for the cases that look symmetric and are not: 1,2-dichloroethene *cis* is $C_{2v}$ and *trans* is $C_{2h}$, and the difference decides everything about their spectra.

**The order of the group is its number of operations, and it is not optional arithmetic.** $|C_{2v}| = 4$, $|C_{3v}| = 6$, $|D_{4h}| = 16$, $|T_d| = 24$, $|O_h| = 48$. Two facts follow immediately and get used constantly: the sum of the squares of the irreducible representations' dimensions equals the order, and the number of times an irreducible representation appears in a reducible one is a sum over all $h$ operations divided by $h$. **Miscount the order and every reduction that follows is wrong.**

**Symmetry forbids as well as permits.** A molecule with any improper operation — a mirror, an inversion centre, or an $S_n$ — cannot be chiral, because the operation maps it onto its own mirror image. A molecule with no dipole-cancelling symmetry has a permanent dipole moment, and a molecule whose symmetry operations move the dipole cannot: any molecule in a $D$ group, in $T_d$, $O_h$ or $I_h$, or with an inversion centre, has no dipole moment at all. These are not rules of thumb; they are consequences of the group.`,
    terms: [
      ['Symmetry operation', 'A motion that leaves a molecule indistinguishable from itself: identity, proper rotation, reflection, inversion or improper rotation.'],
      ['Point group', 'The complete set of symmetry operations of a molecule, which forms a group because all operations leave at least one point fixed.'],
      ['Improper rotation', 'A rotation by 360°/n followed by reflection through the plane perpendicular to that axis; its presence rules out chirality.'],
      ['Order of a group', 'The number of symmetry operations it contains, written h, which normalises every reduction made with a character table.'],
      ['Dihedral group', 'A point group with n C2 axes perpendicular to the principal Cn axis, labelled D rather than C.'],
    ],
    math: [
      [r`S_n = \sigma_h \times C_n,\qquad S_1 = \sigma,\qquad S_2 = i`, 'An improper rotation is a rotation followed by a perpendicular reflection; two special cases have their own names.'],
      [r`h = \sum_i d_i^2`, 'The order of a group is the sum of the squares of the dimensions of its irreducible representations.'],
    ],
    example: {
      title: 'Two molecules of the same formula and different groups',
      q: 'Assign cis- and trans-1,2-dichloroethene to their point groups, and say what follows.',
      a: r`Both are planar. The *cis* isomer has $E$, a $C_2$ in the molecular plane bisecting the C=C, the molecular plane itself and the plane perpendicular to it containing the axis: $C_{2v}$, order 4. The *trans* isomer has $E$, a $C_2$ perpendicular to the molecular plane, an inversion centre at the midpoint of the C=C, and the molecular plane as a horizontal mirror: $C_{2h}$, order 4. Same order, different groups — and the consequence is that *trans* has an inversion centre, so it has no dipole moment and its vibrations divide cleanly into infrared-active and Raman-active sets, while *cis* has a dipole and modes that are active in both.`,
    },
    pitfall: ['“The molecule looks very symmetric, so it must be in a high-symmetry group.”', 'The high-symmetry groups Td, Oh and Ih are defined by having two or more rotation axes of order greater than two, not by looking tidy. A square-planar complex is as tidy as a tetrahedral one and sits in D4h, order 16, with a principal C4 and no second high-order axis. Running the decision tree takes thirty seconds and is right; recognising shapes is faster and goes wrong exactly where it matters, on the molecules whose symmetry has been lowered slightly by substitution.'],
    extension: ['Why there are exactly five kinds of symmetry operation, and what that has to do with crystals', 'A symmetry operation of a molecule must preserve all interatomic distances and must leave at least one point fixed — that is what "point group" means. The distance-preserving maps of three-dimensional space that fix a point are the orthogonal transformations, whose determinant is +1 (rotations, including the identity as a rotation by nothing) or −1 (rotation–reflections, including a pure reflection as S1 and an inversion as S2). So the five named operations are a complete list, not a historical accumulation. Crystals add a constraint that molecules do not have: a crystal must also be invariant under translation by its lattice vectors, and translational periodicity is compatible only with rotation axes of order 1, 2, 3, 4 and 6. A fivefold axis cannot tile the plane, which is why no classical crystal has one and why quasicrystals, which do show fivefold diffraction, were disbelieved for years before being accepted as aperiodic rather than impossible.'],
    checks: [
      { p: 'How many symmetry operations does the point group D4h contain?', hint: 'Count E, the rotations about the principal axis, the perpendicular C2 axes, the improper rotations and all the mirrors.', num: 16, tol: 0.5, why: 'E, 2C4, C2, 2C2′, 2C2″, i, 2S4, σh, 2σv, 2σd — sixteen operations, which is the h that normalises every reduction in D4h.' },
      { p: 'How many symmetry operations does ammonia have?', hint: 'Ammonia is C3v.', num: 6, tol: 0.5, why: 'E, C3, C3², and three vertical mirror planes: the order of C3v is 6.' },
    ],
    qs: [
      nq('application', 'How many symmetry operations does the octahedral point group Oh contain?', 48, 0.5, r`$E$, $8C_3$, $6C_2$, $6C_4$, $3C_2$, $i$, $6S_4$, $8S_6$, $3\sigma_h$, $6\sigma_d$ — forty-eight, the largest order met in this course.`, 'Order of a group'),
      nq('application', 'Through what angle, in degrees, does the rotation part of an S6 operation turn the molecule?', 60, 0.5, r`$S_n$ rotates by $360°/n$, so $360/6 = 60°$, followed by reflection through the perpendicular plane.`, 'Improper rotation'),
      nq('application', 'How many mirror planes does benzene have?', 7, 0.5, r`$D_{6h}$ has $\sigma_h$ in the molecular plane, three $\sigma_v$ through opposite carbons and three $\sigma_d$ through opposite bond midpoints: seven in all.`, 'Point group'),
      mc('concept', 'Why can a molecule containing any improper operation not be chiral?', [
        ['Because the improper operation maps the molecule onto its own mirror image, so the two are the same molecule', 'Correct — chirality is non-superimposability on the mirror image, and an Sn, σ or i supplies exactly that superposition.'],
        ['Because improper operations require a centre of inversion, which chiral molecules lack', 'An ordinary mirror plane is also improper and needs no inversion centre.'],
        ['Because chiral molecules must have an odd number of operations', 'The order of a group has nothing to do with chirality.'],
        ['Because improper operations only occur in high-symmetry groups', 'They occur in Cs, which has only E and one mirror.'],
      ], 'What does an improper operation do to a molecule and its mirror image?', 'Improper rotation'),
      mc('transfer', 'A square-planar complex trans-[MA2B2] is distorted so that the two A ligands bend slightly out of the plane towards each other. What happens to its point group?', [
        ['The order falls, because the C4 axis and the perpendicular C2 axes are destroyed and only a lower-order subgroup survives', 'Correct — a distortion can only remove operations, so the new group is a subgroup of the old one and its order divides the old order.'],
        ['The order is unchanged, because bending is a continuous deformation', 'Symmetry is not continuous: an operation either holds exactly or does not hold.'],
        ['The order rises, because the molecule is now less regular and needs more operations to describe', 'Fewer operations describe a less symmetric object, not more.'],
        ['The molecule becomes chiral, because it is no longer planar', 'It keeps mirror planes, so it cannot be chiral.'],
      ], 'Can a distortion add symmetry operations that were not there before?', 'Order of a group'),
      mc('interpretation', 'A measurement finds that a molecule of formula MA2B2 has no permanent dipole moment. What does that establish?', [
        ['That its symmetry operations move any candidate dipole, which rules out the cis arrangement and is consistent with the trans one', 'Correct — the trans isomer has an inversion centre or perpendicular C2 axes that cancel the dipole, and the cis one does not.'],
        ['That the M–A and M–B bonds are nonpolar', 'Individual bonds can be strongly polar while the vector sum vanishes by symmetry.'],
        ['That the molecule is in a high-symmetry group such as Td or Oh', 'Dipole cancellation happens in many low-order groups too, such as C2h and D4h.'],
        ['That the molecule is planar', 'Planarity neither implies nor follows from a vanishing dipole.'],
      ], 'Ask what the symmetry operations do to a candidate dipole vector.', 'Point group'),
    ],
  },
  {
    id: 'inor-u1-1-2',
    title: 'Character Tables, Representations and Vibrational Activity',
    core: r`**A representation turns each symmetry operation into a matrix, and the character is the trace of that matrix.** Take a basis — three Cartesian displacements on every atom, or the set of ligand $\sigma$ orbitals — and write down what each operation does to it. The resulting matrices multiply exactly as the operations do, so the symmetry of the molecule has been turned into linear algebra. Only the traces are needed, which is why a character table is a small table of integers rather than a book of matrices.

**A character table lists the irreducible representations: the basis sets that cannot be decomposed further.** For $C_{2v}$ there are four of them, $A_1$, $A_2$, $B_1$ and $B_2$, each one-dimensional, and $1^2+1^2+1^2+1^2 = 4 = h$. For $C_{3v}$ there are three, $A_1$, $A_2$ and $E$, with $1+1+4 = 6 = h$ — the $E$ is two-dimensional, which is what a doubly degenerate pair of orbitals or vibrations means. The right-hand columns of the table carry the linear and quadratic functions, which is how a table tells you at a glance which representation $x$, $y$, $z$ or $xy$, $z^2$ belongs to.

**Reduction is one formula, used over and over.**

$$n_i = \frac{1}{h}\sum_R \chi_{\text{red}}(R)\,\chi_i(R)\,g(R)$$

where the sum runs over classes of operations, $g(R)$ is the number of operations in the class, and $\chi$ is a character. For water's nine Cartesian displacements the reducible characters are $9, -1, 1, 3$ under $E$, $C_2$, $\sigma_v(xz)$, $\sigma_v'(yz)$, with the molecule taken to lie in the $yz$ plane, and the formula gives $3A_1 + A_2 + 2B_1 + 3B_2$. Subtract the three translations ($A_1 + B_1 + B_2$, read off the $x$, $y$, $z$ column) and the three rotations ($A_2 + B_1 + B_2$), and what is left is $2A_1 + B_2$: **the three vibrations of water, with their symmetries, from a table of integers.**

**Activity is a selection rule read off the same table.** A fundamental vibration is infrared active if its representation is the same as that of $x$, $y$ or $z$, because the transition moment involves the dipole operator, which transforms like those. It is Raman active if its representation matches a quadratic function, because the polarisability is a second-rank tensor. All three of water's modes are both, since $A_1$ carries $z$ and $z^2$ and $B_2$ carries $y$ and $yz$. **A molecule with an inversion centre is different**: no representation can carry both a linear and a quadratic function there, so infrared and Raman activity are mutually exclusive — the **rule of mutual exclusion**, which is how a centre of symmetry is established experimentally.

**Counting modes is where the method earns its keep.** A nonlinear molecule of $N$ atoms has $3N-6$ vibrations; a linear one has $3N-5$. Methane has $3(5)-6 = 9$, which reduce in $T_d$ to $A_1 + E + 2T_2$. Only $T_2$ carries $x$, $y$ and $z$, so **only two infrared bands appear** where nine modes exist — the $A_1$ and $E$ modes are infrared silent and the two $T_2$ sets are triply degenerate. A spectrum with two bands is not evidence of two modes, and reading it as such is the commonest mistake in vibrational analysis.`,
    terms: [
      ['Representation', 'A set of matrices, one per symmetry operation, that multiply in the same way the operations do; only their traces, the characters, are needed in practice.'],
      ['Irreducible representation', 'A representation that cannot be decomposed into smaller ones; its dimension is the degeneracy of the orbitals or vibrations that belong to it.'],
      ['Reducible representation', 'A representation built on an arbitrary basis, which decomposes into irreducible ones by the reduction formula.'],
      ['Mutual exclusion rule', 'In a molecule with an inversion centre, no fundamental vibration is both infrared and Raman active, which makes the two spectra together a test for a centre of symmetry.'],
      ['Degeneracy', 'The dimension of an irreducible representation: the number of states that symmetry forces to have the same energy.'],
    ],
    math: [
      [r`n_i = \frac{1}{h}\sum_R \chi_{\text{red}}(R)\,\chi_i(R)\,g(R)`, 'The reduction formula: how many times an irreducible representation appears in a reducible one.'],
      [r`3N-6\ \text{(nonlinear)},\qquad 3N-5\ \text{(linear)}`, 'The number of vibrational degrees of freedom.'],
    ],
    example: {
      title: 'Nine modes and two bands',
      q: 'Methane has nine vibrational modes. Its infrared spectrum shows two fundamental bands. Is something missing?',
      a: r`No. The nine modes reduce in $T_d$ to $A_1 + E + 2T_2$. In $T_d$ only $T_2$ carries $x$, $y$ and $z$, so only the two $T_2$ sets are infrared active — and each is triply degenerate, which accounts for $3+3 = 6$ of the nine modes in two bands. The $A_1$ symmetric stretch and the doubly degenerate $E$ bend are infrared silent and appear in the Raman spectrum instead. Nine modes, two infrared bands, four fundamentals in all: the count is complete and the spectrum is exactly what symmetry predicts.`,
    },
    pitfall: ['“The infrared spectrum shows four bands, so the molecule has four vibrational modes.”', 'The number of bands is the number of symmetry-allowed, non-degenerate band positions, which is almost never the number of modes. Degeneracy merges modes into one band; symmetry silences others entirely; and an accidental overlap merges two more. Count modes from 3N − 6 and then ask the character table how many of them can absorb. Going the other way — inferring the number of modes from the number of bands — is how molecules get assigned to the wrong geometry, and the classic case is distinguishing a square-planar from a tetrahedral MA4, where the mode count is the same and the number of infrared-active bands is not.'],
    extension: ['What the reduction formula is really doing, and why it is a projection', 'The characters of the irreducible representations of a group form an orthogonal set under the inner product that sums over operations: Σ_R χ_i(R)χ_j(R) = h δ_ij. The reduction formula is therefore nothing but the expansion of a vector in an orthogonal basis — the reducible representation is a vector in "character space", and n_i is its component along the i-th basis vector, with the 1/h for normalisation. This is why the formula never fails and why it cannot give a fractional answer for a correctly constructed reducible representation: a fractional n_i means an arithmetic slip in the characters, most often a wrong count of unmoved atoms. The same orthogonality underlies the projection-operator method for building symmetry-adapted linear combinations, which is the next topic: there, instead of projecting a character onto a character, one projects a basis function onto an irreducible representation, and the result is the combination of ligand orbitals that has the right symmetry to interact with a given metal orbital.'],
    checks: [
      { p: 'How many vibrational modes does methane have?', hint: 'It is nonlinear with five atoms.', num: 9, tol: 0.5, why: '3N − 6 = 15 − 6 = 9, which reduce in Td to A1 + E + 2T2.' },
      { p: 'How many of those nine modes are infrared active, counting degenerate sets as the number of modes they contain?', hint: 'Only T2 carries x, y and z in Td, and T2 is three-dimensional.', num: 6, tol: 0.5, why: 'The two T2 sets are active and each holds three modes, so six of the nine modes are active — appearing as only two bands.' },
      ],
    qs: [
      nq('application', 'How many vibrational modes does water have?', 3, 0.5, r`Nonlinear, three atoms: $3(3)-6 = 3$, which reduce to $2A_1 + B_2$.`, 'Representation'),
      nq('application', 'The nine Cartesian displacements of water give reducible characters 9, −1, 1 and 3 under E, C2, σv(xz) and σv′(yz). How many times does A1 appear?', 3, 0.1, r`$A_1$ has characters $1,1,1,1$, so $n = \frac14(9-1+3+1) = 3$.`, 'Reducible representation'),
      nq('application', 'Carbon dioxide has four vibrational modes. How many distinct infrared bands do its fundamentals produce?', 2, 0.1, r`The asymmetric stretch and the doubly degenerate bend are infrared active; the symmetric stretch is not, because it preserves the inversion centre. The two active sets give two bands from four modes.`, 'Mutual exclusion rule'),
      mc('concept', 'What does the dimension of an irreducible representation tell you about the states that belong to it?', [
        ['How many of them symmetry forces to share the same energy', 'Correct — the dimension is the degeneracy.'],
        ['How many atoms contribute to them', 'The number of contributing atoms depends on the basis, not on the dimension.'],
        ['How many times it appears in the Cartesian representation', 'That is what the reduction formula computes, and it is independent of the dimension.'],
        ['How many nodes their wavefunctions have', 'Nodes are not determined by symmetry alone.'],
      ], 'What quantity does the dimension of an irreducible representation equal?', 'Degeneracy'),
      mc('transfer', 'Infrared and Raman spectra of a molecule of formula MA4 are recorded, and no band appears in both. What follows?', [
        ['The molecule has a centre of inversion, so the square-planar geometry is indicated and the tetrahedral one excluded', 'Correct — mutual exclusion holds only in centrosymmetric molecules, and of the two candidate geometries only square planar has a centre.'],
        ['The molecule is tetrahedral, because Td has the higher symmetry', 'Td has no inversion centre, so coincidences are allowed there.'],
        ['The measurement is faulty, because every mode must appear somewhere', 'Modes can be silent in both spectra, and in any case the observation is exactly what a centre predicts.'],
        ['Nothing, because the two techniques measure different things', 'They measure different operators, which is precisely why the comparison is informative.'],
      ], 'Which of the two candidate geometries has a centre of inversion?', 'Mutual exclusion rule'),
      mc('interpretation', 'A reduction of a correctly constructed reducible representation comes out as n = 2.5 for one irreducible representation. What does that mean?', [
        ['That there is an arithmetic error, most often a miscount of unmoved atoms, because a representation can only contain a whole number of each irreducible representation', 'Correct — a fractional result is a diagnostic, not a physical statement.'],
        ['That the representation is half-occupied', 'Occupation is not what the reduction formula counts.'],
        ['That the molecule is in an intermediate geometry between two point groups', 'Symmetry is not continuous; there is no intermediate group.'],
        ['That two irreducible representations have mixed', 'Irreducible representations of the same group cannot mix.'],
      ], 'Can a representation contain half of an irreducible representation?', 'Reducible representation'),
    ],
  },
  {
    id: 'inor-u2-2-1',
    title: 'Molecular Orbitals of Diatomics and the Energy-Match Rule',
    core: r`**Two atomic orbitals combine into two molecular orbitals, and the amount they mix is decided by three things: symmetry, overlap and energy match.** Symmetry is a yes-or-no question — orbitals of different symmetry with respect to the internuclear axis do not interact at all, however close in energy. Overlap decides the size of the interaction integral. **Energy match decides how much of the available interaction is actually used**, and it is the factor most often forgotten.

The arithmetic is a two-by-two secular problem. Two orbitals at energies $\varepsilon_A$ and $\varepsilon_B$ interacting through $H_{AB}$ give

$$E_\pm = \frac{\varepsilon_A+\varepsilon_B}{2} \pm \sqrt{\left(\frac{\varepsilon_B-\varepsilon_A}{2}\right)^2 + H_{AB}^2}$$

With $H_{AB} = -3$ eV and equal energies, the bonding orbital drops 3.00 eV and is an even mixture. Open a 4 eV gap and it drops only 1.61 eV and is 77.7 % the lower atomic orbital. Open 16 eV and it drops 0.54 eV and is 96.8 % the lower orbital — **essentially a lone pair on the electronegative atom**. That is the whole story of polarity in one formula: as the mismatch grows, the bonding orbital stops being a bond and becomes an atomic orbital with a small admixture.

**Bond order counts the net bonding electrons.** For the second-period homonuclear diatomics the order of the orbitals is $\sigma_{2s}$, $\sigma_{2s}^*$, then $\pi_{2p}$ and $\sigma_{2p}$ in an order that depends on **orbital mixing** between $\sigma_{2s}$ and $\sigma_{2p}$: for $\mathrm{B}_2$ through $\mathrm{N}_2$ the mixing pushes $\sigma_{2p}$ above $\pi_{2p}$, while for $\mathrm{O}_2$ and $\mathrm{F}_2$, where the $2s$–$2p$ gap is wider and the mixing weaker, $\sigma_{2p}$ sits below. Dioxygen then has two electrons in degenerate $\pi^*$ orbitals, so

$$\text{bond order} = \tfrac12(8-4) = 2,\qquad \text{two unpaired electrons}$$

and $\mathrm{O}_2$ is **paramagnetic** — the observation that no Lewis structure explains and that made molecular orbital theory unavoidable.

**Heteronuclear diatomics put the same machinery to work on polarity.** In CO the carbon $2p$ sits about 4 eV above the oxygen $2p$, so the bonding orbitals are oxygen-rich and the antibonding ones carbon-rich. The highest occupied orbital is a weakly antibonding $\sigma$ with **more carbon than oxygen character**, which is why CO binds metals through carbon, and the lowest unoccupied orbitals are carbon-rich $\pi^*$, which is why it accepts electron density from a metal. Nitric oxide has one electron more: bond order $\tfrac12(8-3) = 2.5$, one unpaired electron, and a chemistry dominated by losing that electron to give $\mathrm{NO}^+$, which is isoelectronic with CO and has bond order 3.

**Energy match also explains a nonbonding orbital.** If an orbital on one atom has no symmetry partner, or has one that is far away in energy, it stays where it was: a **nonbonding orbital**, neither stabilised nor destabilised. Most lone pairs in molecular orbital theory are of this kind, and the reason they are chemically available is exactly that they were never used for bonding.`,
    terms: [
      ['Bond order', 'Half the difference between the number of bonding and antibonding electrons; it correlates with bond length and dissociation energy across a series.'],
      ['Orbital mixing', 'Interaction between orbitals of the same symmetry on the same atom, such as 2s and 2p, which reorders the σ and π levels of the lighter second-period diatomics.'],
      ['Energy match', 'The requirement that two orbitals be close in energy to mix strongly; a large mismatch leaves each orbital largely localised on one atom.'],
      ['Nonbonding orbital', 'A molecular orbital with essentially the energy and character of one atomic orbital, because no partner of matching symmetry and energy was available.'],
      ['Paramagnetism', 'Attraction into a magnetic field caused by unpaired electrons, which for O2 is predicted by molecular orbital theory and by no Lewis structure.'],
    ],
    math: [
      [r`E_\pm = \frac{\varepsilon_A+\varepsilon_B}{2} \pm \sqrt{\left(\frac{\varepsilon_B-\varepsilon_A}{2}\right)^2 + H_{AB}^2}`, 'The two-orbital problem, which contains the whole energy-match rule.'],
      [r`\text{bond order} = \tfrac12\left(n_{\text{bonding}} - n_{\text{antibonding}}\right)`, 'Bond order from a molecular orbital diagram.'],
    ],
    example: {
      title: 'Why carbon monoxide binds through carbon',
      q: 'Carbon is the less electronegative atom in CO, yet CO binds metals through carbon rather than oxygen. Does molecular orbital theory explain that?',
      a: r`Yes, and it is an energy-match argument. The bonding orbitals are built mainly from the lower-lying oxygen orbitals, so they are oxygen-rich; the antibonding ones are correspondingly carbon-rich. The highest occupied orbital, a weakly antibonding $\sigma$, therefore has its largest amplitude on **carbon**, and the lowest unoccupied $\pi^*$ orbitals do too. A metal that wants to donate into an empty orbital and accept from a filled one finds both on the carbon end. The Lewis picture, which puts a formal negative charge on carbon, gets the right answer for the wrong reason; the molecular orbital picture gets it from the orbital energies.`,
    },
    pitfall: ['“The orbitals are close in energy, so they will mix strongly.”', 'Energy match is necessary and not sufficient: symmetry comes first. Two orbitals of different symmetry with respect to the internuclear axis — a σ and a π, say — have exactly zero interaction integral however close their energies, because the positive and negative overlap regions cancel identically. Symmetry is a selection rule and energy match is a magnitude, and applying them in the wrong order produces diagrams with interactions that cannot exist. The same mistake in reverse is to assume that matching symmetry guarantees interaction: a 1s on hydrogen and a 4s on a heavy metal have the right symmetry and a 30 eV gap, and they barely talk.'],
    extension: ['What a bond order is actually worth, and where it stops predicting', 'Bond order correlates well with bond length and dissociation energy within an isoelectronic series: across N2 (3, 110 pm, 942 kJ/mol), NO (2.5, 115 pm, 631), O2 (2, 121 pm, 498) and F2 (1, 142 pm, 159) both trends are monotone, which is a real success for a number computed by counting. Across series it fails. Carbon monoxide and dinitrogen both have bond order 3, and CO is the stronger bond (1072 against 942 kJ/mol) despite being heteronuclear and less symmetric, because the energy mismatch lowers the bonding orbitals further than symmetric mixing could. Bond order also says nothing about where the electrons are: CO and N2 have the same order and completely different reactivity, because the order counts electrons and the orbital coefficients decide what happens to them. A number obtained by subtracting two integers and halving cannot carry more information than that, which is worth remembering when it is quoted as though it were measured.'],
    checks: [
      { p: 'What is the bond order of dioxygen?', hint: 'Count bonding and antibonding electrons in the second-period diagram.', num: 2, tol: 0.05, why: 'Eight bonding and four antibonding electrons give ½(8 − 4) = 2, with the last two electrons in degenerate π* orbitals, so O2 is paramagnetic.' },
      { p: 'What is the bond order of nitric oxide?', hint: 'NO has one electron more than O2 has fewer — count again.', num: 2.5, tol: 0.05, why: '½(8 − 3) = 2.5, with one unpaired electron; losing it gives NO⁺, isoelectronic with CO and of bond order 3.' },
    ],
    qs: [
      nq('application', 'How many unpaired electrons does dioxygen have in its ground state?', 2, 0.1, r`The last two electrons occupy the two degenerate $\pi^*$ orbitals with parallel spins, so there are two.`, 'Paramagnetism'),
      nq('application', 'Two orbitals interacting through H_AB = −3.00 eV are separated by 4.00 eV. By how much, in eV, does the bonding orbital fall below the lower atomic orbital?', 1.6056, 0.02, r`$E_- = \bar\varepsilon - \sqrt{2^2+3^2} = \bar\varepsilon - 3.606$, and the lower orbital sits 2 eV below $\bar\varepsilon$, so the drop is $3.606-2 = 1.606$ eV.`, 'Energy match'),
      nq('application', 'For that bonding orbital, what percentage of its character comes from the lower atomic orbital?', 77.735, 0.3, r`Solving the secular equations gives $c_{\text{low}}^2/(c_{\text{low}}^2+c_{\text{high}}^2) = 0.777$, so 77.7 % — the orbital is already more atomic than bonding.`, 'Energy match'),
      mc('concept', 'Why does orbital mixing change the order of the σ and π levels for B2 through N2 but not for O2 and F2?', [
        ['Because the 2s–2p energy gap widens across the period, so the mixing that pushes σ2p above π2p weakens', 'Correct — it is an energy-match effect, and the match gets worse as the nuclear charge rises.'],
        ['Because the π orbitals become more stable towards fluorine', 'Both sets stabilise; it is their relative order that changes, and that is set by the mixing.'],
        ['Because O2 and F2 have more electrons, which fills the σ orbital first', 'Occupation does not change orbital order.'],
        ['Because the overlap integral changes sign after nitrogen', 'The overlap integral does not change sign across the period.'],
      ], 'What happens to the 2s–2p separation as Z rises across a period?', 'Orbital mixing'),
      mc('transfer', 'A metal 4s orbital and a ligand 1s orbital have the right symmetry to interact but are separated by about 25 eV. What does the molecular orbital diagram look like?', [
        ['Two orbitals almost unchanged in energy, each essentially localised on one atom, with only a small admixture of the other', 'Correct — large mismatch means little mixing, and the pair behaves as a nonbonding set.'],
        ['A strongly bonding and a strongly antibonding orbital, because the symmetry is right', 'Symmetry permits the interaction; energy match decides its size, and here it is tiny.'],
        ['One bonding orbital only, because the antibonding partner is pushed out of the valence region', 'Interactions always produce as many molecular orbitals as atomic ones.'],
        ['No orbitals at all, because the gap exceeds the interaction integral', 'The orbitals still exist; they are simply almost unmixed.'],
      ], 'Put the numbers into the two-orbital formula and see what the square root does.', 'Nonbonding orbital'),
      mc('interpretation', 'A diatomic is found to be diamagnetic and to have a shorter bond than its singly charged cation. What does molecular orbital theory say was removed?', [
        ['An electron from a bonding orbital, since removing it lengthened the bond, and the neutral molecule had all its electrons paired', 'Correct — a bond that lengthens on ionisation means the lost electron was bonding.'],
        ['An electron from an antibonding orbital, which is why the bond changed', 'Removing an antibonding electron shortens the bond, which is the opposite of what is observed.'],
        ['An electron from a nonbonding orbital, which explains the diamagnetism', 'A nonbonding electron would leave the bond length essentially unchanged, and ionisation would create an unpaired electron.'],
        ['Nothing can be said, because bond length and magnetism are unrelated to orbital occupation', 'They are exactly what orbital occupation predicts.'],
      ], 'Which kind of orbital, when emptied, makes a bond longer?', 'Bond order'),
    ],
  },
  {
    id: 'inor-u2-2-2',
    title: 'Symmetry-Adapted Linear Combinations and Polyatomic Molecules',
    core: r`**For anything larger than a diatomic, the trick is to stop treating the ligands one at a time.** A central atom's orbitals have definite symmetry in the molecule's point group; a single ligand orbital does not. So the ligand orbitals are first combined into sets that do — **symmetry-adapted linear combinations**, or SALCs — and then each SALC interacts with the central-atom orbital of the same symmetry and nothing else. The polyatomic problem becomes a short list of two-orbital problems, and the previous topic's arithmetic handles each of them.

**Building the SALCs is the reduction formula again, applied to a different basis.** For water, the basis is the two hydrogen $1s$ orbitals. Under $C_{2v}$, with the molecule in the $yz$ plane, their reducible characters are $2, 0, 0, 2$, which reduces to $A_1 + B_2$: the in-phase combination $(1s_a + 1s_b)$ and the out-of-phase $(1s_a - 1s_b)$. Oxygen's $2s$ and $2p_z$ are $A_1$, its $2p_y$ is $B_2$ and its $2p_x$ is $B_1$. So the $A_1$ SALC mixes with two oxygen orbitals, the $B_2$ SALC with one, and **oxygen's $2p_x$ has no partner at all** — it is strictly nonbonding, and it is the lone pair that makes water a base. The number of SALCs always equals the number of basis orbitals: two hydrogens give two SALCs, three give three, six give six.

**Degenerate SALCs come out of degenerate representations.** The three hydrogen $1s$ orbitals of ammonia reduce in $C_{3v}$ to $A_1 + E$: one totally symmetric combination and a **doubly degenerate pair**. Nitrogen's $2s$ and $2p_z$ are $A_1$; its $2p_x$ and $2p_y$ form an $E$ pair. Every ligand orbital finds a partner, which is why ammonia has no nonbonding ligand-based orbital and why its one lone pair is nitrogen-based and $A_1$. For $\mathrm{BF}_3$ in $D_{3h}$ the three fluorine $\sigma$ orbitals give $A_1' + E'$, boron's $2s$ is $A_1'$ and its $2p_x$, $2p_y$ are $E'$ — and boron's $2p_z$ is $A_2''$, with a fluorine $\pi$ SALC of the same symmetry, which is the $\pi$ donation that makes the B–F bonds shorter than a single bond and $\mathrm{BF}_3$ the weakest Lewis acid of the boron trihalides.

**Delocalisation is what this buys, and it is computable.** Take three $p$ orbitals in a row at energy $\varepsilon$ with neighbour interaction $\beta$: the Hückel solution gives $\varepsilon + \sqrt2\beta$, $\varepsilon$ and $\varepsilon - \sqrt2\beta$. Two electrons in the lowest level have energy $2\varepsilon + 2\sqrt2\beta$, against $2\varepsilon + 2\beta$ for the same two electrons in a localised two-centre bond. With $\beta = -2.70$ eV the difference is **2.24 eV of delocalisation energy** — the quantitative version of "the bonding is spread over three centres". The same arithmetic, run on the $\pi$ system of $\mathrm{CO}_2$, is why its two bonds are equivalent and why no resonance structure is needed to say so.

**A molecular orbital is not a bond, and the diagrams make that unavoidable.** Water's eight valence electrons occupy orbitals of $A_1$, $B_2$, $A_1$ and $B_1$ symmetry; none of them is an O–H bond, and photoelectron spectroscopy sees four distinct ionisation energies rather than the two that two equivalent bonds would give. The localised picture is a useful transformation of the delocalised one, not a competing description, and it stops being useful exactly where the spectroscopy starts.`,
    terms: [
      ['Symmetry-adapted linear combination', 'A combination of ligand orbitals that transforms as one irreducible representation of the molecule’s point group, so that it can interact with a central-atom orbital of that symmetry and no other.'],
      ['Delocalisation energy', 'The extra stabilisation of a multicentre π system over the same number of electrons in localised two-centre bonds.'],
      ['Hückel approximation', 'A treatment of a π system that keeps only neighbour interactions β and a common orbital energy ε, and ignores overlap between different atoms.'],
      ['π donation', 'Donation from a filled ligand π orbital into an empty orbital on the central atom, which shortens and strengthens the bonds beyond a single bond.'],
      ['Photoelectron spectroscopy', 'Measurement of ionisation energies, which counts molecular orbitals directly and so distinguishes a delocalised description from a localised one.'],
    ],
    math: [
      [r`\psi_{A_1} = \tfrac{1}{\sqrt2}(1s_a+1s_b),\qquad \psi_{B_2} = \tfrac{1}{\sqrt2}(1s_a-1s_b)`, 'The two SALCs of the hydrogens of water, normalised.'],
      [r`E = \varepsilon + \sqrt2\,\beta,\ \varepsilon,\ \varepsilon - \sqrt2\,\beta`, 'The Hückel levels of three p orbitals in a row.'],
    ],
    example: {
      title: 'Where water’s basicity comes from',
      q: 'Water has two lone pairs in the localised picture. The molecular orbital diagram has one strictly nonbonding orbital. Which is right?',
      a: r`Both describe the same eight electrons, and the molecular orbital diagram is the one the spectroscopy agrees with. Oxygen's $2p_x$ is $B_1$ in $C_{2v}$ and the hydrogen SALCs are $A_1$ and $B_2$, so $2p_x$ has no partner and is **strictly** nonbonding. The second "lone pair" of the localised picture corresponds to the lowest $A_1$ orbital, which is largely oxygen $2s$ and weakly bonding rather than nonbonding. Photoelectron spectroscopy resolves four ionisation energies for water, not two, which is exactly the four occupied orbitals of the diagram. Water's basicity is dominated by the $B_1$ orbital, which is the highest occupied one and the only purely oxygen-based one.`,
    },
    pitfall: ['“Each SALC pairs with one central-atom orbital, so count them off against each other.”', 'A SALC interacts with every central-atom orbital of its symmetry, and there may be none, one or several. In water the A1 SALC meets two oxygen orbitals, 2s and 2pz, which is a three-orbital problem rather than a two-orbital one; oxygen 2px meets nothing. The rule is that orbitals of the same symmetry label all mix together, with the amount set by energy match, and the only thing symmetry forbids is mixing between different labels. Pairing them off one-to-one gives the right count of orbitals and the wrong energies, and it hides the nonbonding orbital that usually matters most chemically.'],
    extension: ['Why a localised bond picture survives at all, and what it costs', 'The occupied molecular orbitals of a closed-shell molecule can be mixed among themselves by any unitary transformation without changing the total electron density or the total energy, because the determinant is unchanged. That freedom is what allows a delocalised set to be transformed into a localised one: choose the transformation that maximises the self-repulsion of each orbital, or minimises its spatial extent, and out come objects that look like bonds and lone pairs. So the localised picture is not an approximation to the delocalised one — it is the same wavefunction in a different basis, which is why it predicts the same geometry and the same energy. What it cannot do is predict anything that depends on individual orbital energies, because the transformation scrambles those. Ionisation energies, electronic spectra and the photoelectron spectrum of water are properties of the canonical orbitals, which is why those experiments look delocalised and why the two pictures stop agreeing precisely where measurement begins.'],
    checks: [
      { p: 'How many symmetry-adapted linear combinations do the two hydrogen 1s orbitals of water give?', hint: 'The number of combinations equals the number of basis orbitals.', num: 2, tol: 0.1, why: 'Two: the A1 in-phase and B2 out-of-phase combinations, which is why the reduction of characters 2, 0, 2, 0 gives A1 + B2.' },
      { p: 'The three hydrogen 1s orbitals of ammonia reduce in C3v to A1 + E. How many orbitals does the degenerate E set contain?', hint: 'The dimension of the representation is the degeneracy.', num: 2, tol: 0.1, why: 'E is two-dimensional, so the three SALCs are one A1 and a degenerate pair — which is why ammonia has no ligand-based nonbonding orbital.' },
    ],
    qs: [
      nq('application', 'Three p orbitals in a row have orbital energy ε and neighbour interaction β = −2.70 eV. What is the delocalisation energy, in eV, for two electrons, relative to the same two electrons in a localised two-centre bond?', 2.2368, 0.02, r`Delocalised: $2\varepsilon+2\sqrt2\beta$. Localised: $2\varepsilon+2\beta$. The difference is $2\beta(\sqrt2-1) = 2(-2.70)(0.4142) = -2.24$ eV, a stabilisation of 2.24 eV.`, 'Delocalisation energy'),
      nq('application', 'How many π symmetry-adapted linear combinations do the two oxygen atoms of carbon dioxide give, counting both directions perpendicular to the molecular axis?', 4, 0.1, r`Each oxygen contributes two perpendicular $p$ orbitals, so the basis has four members and gives four SALCs — two in-phase and two out-of-phase, one pair in each perpendicular direction.`, 'Symmetry-adapted linear combination'),
      nq('application', 'How many distinct ionisation energies should the photoelectron spectrum of water’s valence region show?', 4, 0.1, r`Eight valence electrons in four orbitals of symmetry $A_1$, $B_2$, $A_1$ and $B_1$ give four ionisation energies — not the two that two equivalent O–H bonds would predict.`, 'Photoelectron spectroscopy'),
      mc('concept', 'Why are the ligand orbitals combined into SALCs before any interaction is considered?', [
        ['Because a single ligand orbital has no definite symmetry in the molecule’s point group, while a SALC does, which turns the problem into a set of independent two-orbital problems', 'Correct — symmetry is what blocks the interaction matrix into small pieces.'],
        ['Because the ligand orbitals are too low in energy to interact individually', 'Their energies are unchanged by the recombination.'],
        ['Because combining them normalises the wavefunction', 'Normalisation is a separate step and would not require symmetry adaptation.'],
        ['Because the central atom can only interact with one orbital at a time', 'It interacts with every orbital of matching symmetry at once.'],
      ], 'What property does a SALC have that a single ligand orbital lacks?', 'Symmetry-adapted linear combination'),
      mc('transfer', 'Boron trifluoride is the weakest Lewis acid of the boron trihalides, against the trend in fluorine’s electronegativity. What does the SALC analysis say?', [
        ['A fluorine π SALC of A2″ symmetry donates into boron’s empty 2pz, so the acceptor orbital is partly occupied and the B–F bonds are shorter than single bonds', 'Correct — π donation removes the very orbital the acid would use, and it is strongest for the smallest, best-matched halogen.'],
        ['Fluorine’s electronegativity withdraws so much density that boron cannot accept more', 'σ withdrawal would make BF3 the strongest acid, which is the trend being contradicted.'],
        ['The molecule is not planar, so there is no empty 2pz', 'BF3 is planar and does have an empty 2pz.'],
        ['The B–F bond is so strong that the molecule does not react', 'Lewis acidity concerns the empty orbital, not the existing bonds’ strength.'],
      ], 'Which boron orbital would a Lewis base attack, and is it really empty?', 'π donation'),
      mc('interpretation', 'A localised-bond calculation and a molecular orbital calculation on the same molecule give the same total energy and geometry but different orbital energies. What does that tell you?', [
        ['That the two are the same wavefunction in different bases, so the total properties agree while the individual orbital energies, which the basis change scrambles, do not', 'Correct — a unitary transformation among occupied orbitals leaves the determinant and the density unchanged.'],
        ['That one of the two calculations has converged to a different state', 'Identical total energy and geometry rule that out.'],
        ['That the localised calculation is an approximation to the delocalised one', 'Neither approximates the other; they are related exactly.'],
        ['That orbital energies are not physically meaningful', 'They are measured directly by photoelectron spectroscopy — for the canonical orbitals.'],
      ], 'What does a unitary transformation among occupied orbitals change, and what does it leave alone?', 'Photoelectron spectroscopy'),
    ],
  },
];
