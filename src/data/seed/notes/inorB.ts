import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Inorganic Chemistry Unit 3: coordination chemistry, in four topics. */
export const inorB: NoteSpec[] = [
  {
    id: 'inor-u3-3-1',
    title: 'Structure, Nomenclature and Isomerism of Coordination Compounds',
    core: r`**A coordination compound is a metal centre with ligands bound to it, and the first job is to say which atoms are bound and which are not.** Square brackets enclose the coordination sphere: in $[\mathrm{Co}(\mathrm{NH}_3)_5\mathrm{Cl}]\mathrm{Cl}_2$ five ammonia molecules and one chloride are bound to cobalt, and two chlorides are counter-ions outside the sphere. The distinction is not notational — the two chlorides outside precipitate instantly with silver nitrate and the one inside does not, which is how Werner established the idea in the first place.

**The oxidation state follows from the charge balance.** The complex ion here is $2+$, the five ammonias are neutral and the bound chloride is $1-$, so cobalt is $+3$ and has a $d^6$ configuration. **Coordination number is a count of donor atoms, not of ligands**: $[\mathrm{Fe}(\mathrm{EDTA})]^{2-}$ has one ligand and coordination number six, because EDTA is **hexadentate**. Six-coordinate complexes are almost always octahedral, four-coordinate ones are tetrahedral or square planar, and five-coordinate ones sit on a low barrier between trigonal bipyramidal and square pyramidal — which is why their geometries are so often intermediate and so often argued about.

**Isomer counting is combinatorics with a symmetry constraint, and the numbers are small enough to check.** An octahedral $\mathrm{M}a_4b_2$ has two geometric isomers, *cis* and *trans*. $\mathrm{M}a_3b_3$ has two, *fac* and *mer*. $\mathrm{M}a_2b_2c_2$ has **six stereoisomers**: one with all three pairs *trans*, three with exactly one pair *trans*, and the all-*cis* form, which has no improper symmetry operation and so is a non-superimposable enantiomeric pair counting twice. That is five diastereomers, and counting them by hand is a good test of whether a drawing has been double-counted. A square-planar $\mathrm{M}a_2b_2$ has two, and famously only two: *cis*-$[\mathrm{Pt}(\mathrm{NH}_3)_2\mathrm{Cl}_2]$ and its *trans* isomer, which Werner used as evidence against a tetrahedral geometry, since a tetrahedral $\mathrm{M}a_2b_2$ has only one.

**Chelation is worth a term of its own because it changes thermodynamics, not just connectivity.** A **chelate** binds through two or more donor atoms on the same ligand. The **chelate effect** is that a polydentate ligand binds far more strongly than the same number of comparable monodentate ligands, and most of it is entropic: replacing six water molecules with one EDTA releases five particles into solution. For calcium and EDTA $K_f = 5.0\times10^{10}$, so

$$\Delta G^\circ = -RT\ln K = -61.1\ \text{kJ mol}^{-1}$$

at 298.15 K, against about $-20$ kJ/mol for a comparable set of monodentate donors. That difference is why EDTA is in everything from shampoo to a water-hardness titration, and why chelation therapy works at all.

**Beyond chelates the same logic extends indefinitely.** A ligand that bridges two metals gives a dimer; one that bridges in two directions gives a chain or a sheet; one that bridges in three gives a **coordination framework** with permanent porosity and a surface area per gram that no molecular solid can match. Nothing new is needed to describe them — the coordination number, the geometry and the denticity still do the work.`,
    terms: [
      ['Coordination sphere', 'The set of ligands directly bound to the metal, written inside square brackets and distinguished experimentally from counter-ions outside it.'],
      ['Denticity', 'The number of donor atoms by which one ligand binds; a hexadentate ligand alone fills an octahedral coordination sphere.'],
      ['Chelate effect', 'The much greater stability of a polydentate complex over its monodentate equivalent, driven largely by the entropy of released solvent molecules.'],
      ['Geometric isomer', 'An isomer differing in which ligands are adjacent, such as cis and trans or fac and mer, and not interconvertible without breaking bonds.'],
      ['Coordination framework', 'An extended structure in which bridging ligands link metal centres into a chain, sheet or three-dimensional porous network.'],
    ],
    math: [
      [r`\Delta G^\circ = -RT\ln K_f`, 'The formation constant of a complex as a free energy, which is how the chelate effect is quantified.'],
      [r`\mathrm{M}a_4b_2:\,2,\qquad \mathrm{M}a_3b_3:\,2,\qquad \mathrm{M}a_2b_2c_2:\,6`, 'Geometric isomer counts for octahedral complexes.'],
    ],
    example: {
      title: 'Two chlorides out of three',
      q: 'A cobalt(III) compound of formula CoCl3·5NH3 precipitates two of its three chlorides with silver nitrate. What is its structure?',
      a: r`$[\mathrm{Co}(\mathrm{NH}_3)_5\mathrm{Cl}]\mathrm{Cl}_2$. Five ammonias and one chloride are inside the coordination sphere, giving a $2+$ cation and two free chloride counter-ions, which is what precipitates. Cobalt is $+3$ and $d^6$, and the coordination number is six. The conductivity of the solution confirms it: three ions per formula unit rather than four. This is exactly the experiment with which Werner distinguished coordination from ionic association, and it needs no spectroscopy at all.`,
    },
    pitfall: ['“The coordination number is the number of ligands.”', 'It is the number of donor atoms. [Fe(EDTA)]²⁻ has one ligand and coordination number six; [Co(en)3]³⁺ has three ligands and coordination number six; [Ni(CO)4] has four of each, which is why the mistake survives. Getting it wrong propagates: the coordination number decides the geometry, the geometry decides the ligand field splitting pattern, and the splitting pattern decides the spin state and the spectrum. A chelate also constrains the geometry in a way that a monodentate ligand does not — a five-membered chelate ring cannot span trans positions in an octahedron, which rules out isomers that a count of donor atoms alone would allow.'],
    extension: ['How much of the chelate effect is entropy, and how the answer was settled', 'Comparing [Ni(NH3)6]²⁺ with [Ni(en)3]²⁺ — the same six nitrogen donors, the same metal, the same charge — the chelate is more stable by about 10⁵ in formation constant, roughly 30 kJ/mol. Splitting that into enthalpy and entropy by measuring K at several temperatures gives a ΔH° difference of only a few kJ/mol and a ΔS° difference accounting for most of the gap, which is the direct evidence that the effect is entropic: three ethylenediamines displace six water molecules and release three net particles, while six ammonias displace six and release none. The measurement is sensitive to how the standard state is defined, which caused a long argument in the literature, because an entropy of mixing depends on the concentration scale; the modern consensus is that the entropic origin survives any consistent choice. The practical consequence is a design rule: a ligand with more donor atoms per molecule wins, up to the point where ring strain and the geometric awkwardness of wrapping a single molecule around a metal start to cost enthalpy — which is why hexadentate EDTA is near the optimum and why octadentate ligands are rarely better.'],
    checks: [
      { p: 'How many stereoisomers does an octahedral complex Ma2b2c2 have?', hint: 'Enumerate by which pairs are trans, then check which arrangements are chiral.', num: 6, tol: 0.5, why: 'Six: one with all three pairs trans, three with exactly one pair trans, and the all-cis form, which is chiral and so counts as two. Counting diastereomers alone gives five.' },
      { p: 'What is the oxidation state of cobalt in [Co(NH3)5Cl]Cl2?', hint: 'Balance the charge of the complex ion against its neutral and anionic ligands.', num: 3, tol: 0.1, why: 'The complex ion is 2+, ammonia is neutral and bound chloride is 1−, so cobalt is +3 and d⁶.' },
    ],
    qs: [
      nq('application', 'How many stereoisomers does a tris-chelate complex [M(en)3] have?', 2, 0.1, r`Two, the $\Delta$ and $\Lambda$ enantiomers: the propeller has no improper symmetry operation, so the complex is chiral even though every ligand is identical.`, 'Geometric isomer'),
      nq('application', 'Calcium binds EDTA with Kf = 5.0 × 10¹⁰. What is the magnitude of ΔG° at 298.15 K, in kJ/mol?', 61.066, 0.3, r`$\Delta G^\circ = -RT\ln K = -8.314\times298.15\times\ln(5.0\times10^{10}) = -61.1$ kJ/mol.`, 'Chelate effect'),
      nq('application', 'What is the coordination number of the metal in [Fe(EDTA)]²⁻?', 6, 0.1, r`EDTA is hexadentate — four carboxylate oxygens and two amine nitrogens — so one ligand gives a coordination number of six.`, 'Denticity'),
      mc('concept', 'Why does a square-planar Ma2b2 complex have two isomers while a tetrahedral one has only one?', [
        ['Because in a square plane two identical ligands can be adjacent or opposite, while in a tetrahedron every pair of vertices is adjacent', 'Correct — this is precisely the argument Werner used to establish the square-planar geometry of platinum(II).'],
        ['Because the square-planar complex has a higher coordination number', 'Both are four-coordinate.'],
        ['Because tetrahedral complexes are always chiral', 'Ma2b2 tetrahedral is achiral; four different ligands would be needed for chirality.'],
        ['Because square-planar complexes are more rigid', 'Rigidity affects interconversion rates, not the number of distinct arrangements.'],
      ], 'In each geometry, how many distinct relationships can two vertices have?', 'Geometric isomer'),
      mc('transfer', 'A hexadentate ligand and six comparable monodentate ligands give the same six donor atoms to the same metal, yet the hexadentate complex is far more stable. Where does the difference mainly come from?', [
        ['From entropy: one ligand displaces six solvent molecules and releases five net particles, while six ligands release none', 'Correct — the chelate effect is predominantly entropic, which temperature-dependent measurements confirm.'],
        ['From enthalpy: the chelate bonds are individually much stronger', 'Measurements find the enthalpy difference small, which is the main evidence for the entropic account.'],
        ['From the larger size of the chelate, which shields the metal from solvent', 'Shielding affects kinetics more than the formation constant.'],
        ['From the chelate’s charge, which is necessarily higher', 'Charge can be matched between the two cases and the effect survives.'],
      ], 'Count the particles on each side of the substitution.', 'Chelate effect'),
      mc('interpretation', 'A compound of formula CrCl3·6H2O gives a solution whose conductivity corresponds to four ions per formula unit. What does that establish about the coordination sphere?', [
        ['That all three chlorides are outside it, so the complex is [Cr(H2O)6]³⁺ with three free chlorides', 'Correct — four ions means one complex cation and three anions.'],
        ['That one chloride is bound, giving [CrCl(H2O)5]Cl2', 'That would give three ions.'],
        ['That two chlorides are bound, giving [CrCl2(H2O)4]Cl', 'That would give two ions.'],
        ['Nothing, because conductivity does not distinguish bound from free ligands', 'It distinguishes them exactly, by counting free ions.'],
      ], 'How many ions does each candidate formula release?', 'Coordination sphere'),
    ],
  },
  {
    id: 'inor-u3-3-2',
    title: 'Ligand Field Theory, Stabilisation Energy and Spin State',
    core: r`**Put a metal ion in an octahedral field of ligands and its five $d$ orbitals stop being degenerate.** The $d_{z^2}$ and $d_{x^2-y^2}$ orbitals point at the ligands and rise; the $d_{xy}$, $d_{xz}$ and $d_{yz}$ point between them and fall. The gap is $\Delta_o$, and the centre of gravity is preserved: the $e_g$ pair rises by $0.6\Delta_o$ and the $t_{2g}$ trio falls by $0.4\Delta_o$. **Crystal field theory gets that pattern from pure electrostatics**, treating the ligands as point negative charges, and it is wrong about the mechanism — the splitting is a molecular orbital effect, with $e_g$ being antibonding combinations of metal $d$ with ligand SALCs — but right about the symmetry, which is why it survives as a working language.

**Ligand field stabilisation energy is the arithmetic of that splitting.**

$$\mathrm{LFSE} = \left(-0.4\,n_{t_{2g}} + 0.6\,n_{e_g}\right)\Delta_o + m P$$

where $P$ is the pairing energy and $m$ the number of extra paired electrons relative to the free ion. High-spin $d^5$ has three $t_{2g}$ and two $e_g$ electrons: $-1.2 + 1.2 = 0$, **no stabilisation at all**, which is why manganese(II) and iron(III) are so often high-spin, labile and colourless-to-pale. Low-spin $d^6$ has six $t_{2g}$ electrons: $-2.4\Delta_o$, the largest in the series, which is why cobalt(III) and iron(II) low-spin complexes are so inert.

**The spin state is a competition between $\Delta_o$ and $P$, and both are measurable.** If $\Delta_o > P$ the electrons pair in $t_{2g}$ and the complex is low spin; if $\Delta_o < P$ they spread out and it is high spin. The **spectrochemical series** orders ligands by $\Delta_o$ — $\mathrm{I}^- < \mathrm{Br}^- < \mathrm{Cl}^- < \mathrm{F}^- < \mathrm{H_2O} < \mathrm{NH_3} < \mathrm{en} < \mathrm{NO_2^-} < \mathrm{CN^-} < \mathrm{CO}$ — and it is not an electrostatic order at all: iodide is the most polarisable and gives the smallest splitting, while neutral CO gives the largest. The order is a $\pi$ order: $\pi$ donors lower $\Delta_o$ by raising $t_{2g}$, $\pi$ acceptors raise it by lowering $t_{2g}$, and crystal field theory cannot express either.

**The magnetic moment counts the unpaired electrons.** For a first-row transition metal with negligible orbital contribution,

$$\mu_{\text{eff}} = \sqrt{n(n+2)}\ \mu_B$$

so $n = 4$ gives $4.90\ \mu_B$ and $n = 1$ gives $1.73$. A measured moment therefore reads off the spin state directly — $[\mathrm{Fe}(\mathrm{H_2O})_6]^{2+}$ at about $5.3\ \mu_B$ is high-spin $d^6$ ($n=4$), and $[\mathrm{Fe}(\mathrm{CN})_6]^{4-}$ at essentially zero is low-spin. **The spin-only formula is an approximation**, and the excess in the iron case is orbital contribution, which is large for $t_{2g}$ configurations where the orbital angular momentum is not quenched.

**Other geometries follow from the same analysis.** A tetrahedral field splits the $d$ orbitals the other way up and more weakly: $\Delta_t = \tfrac49\Delta_o$ for the same metal and ligands, so **tetrahedral complexes are essentially always high spin**. A square-planar field pushes $d_{x^2-y^2}$ far above everything else, which is why $d^8$ metals with strong-field ligands — platinum(II), palladium(II), nickel(II) with cyanide — adopt it and are diamagnetic. And an octahedral complex with an unevenly filled $e_g$ set distorts, because a tetragonal distortion lowers the energy of the occupied orbital: the **Jahn–Teller effect**, which is why copper(II) octahedra are always elongated and why $d^9$ is the textbook case.`,
    terms: [
      ['Ligand field splitting', 'The energy gap Δo between the eg and t2g sets of an octahedral complex, set by the ligands as well as the metal.'],
      ['Ligand field stabilisation energy', 'The net energy change of the d electrons on splitting, counted as −0.4 per t2g and +0.6 per eg electron in units of Δo, plus the pairing energy.'],
      ['Spectrochemical series', 'The empirical ordering of ligands by the Δo they produce, which follows π donation and acceptance rather than charge or polarisability.'],
      ['Spin-only magnetic moment', 'The approximation μ = √(n(n+2)) Bohr magnetons for n unpaired electrons, valid when the orbital contribution is quenched.'],
      ['Jahn–Teller effect', 'The distortion of a non-linear complex with an unevenly occupied degenerate set, which removes the degeneracy and lowers the energy.'],
    ],
    math: [
      [r`\mathrm{LFSE} = \left(-0.4\,n_{t_{2g}}+0.6\,n_{e_g}\right)\Delta_o + mP`, 'Ligand field stabilisation energy, in units of Δo.'],
      [r`\mu_{\text{eff}} = \sqrt{n(n+2)}\ \mu_B,\qquad \Delta_t = \tfrac49\Delta_o`, 'The spin-only moment, and the tetrahedral splitting relative to the octahedral one.'],
    ],
    example: {
      title: 'Two iron(II) complexes, one configuration',
      q: 'Hexaaquairon(II) has a magnetic moment near 5.3 μB and hexacyanidoferrate(II) essentially zero. Both are d⁶. What distinguishes them?',
      a: r`The ligand field. Water sits low in the spectrochemical series, so $\Delta_o < P$ and the six electrons spread over $t_{2g}$ and $e_g$ with four unpaired: spin-only $\sqrt{4\times6} = 4.90\ \mu_B$, and the measured 5.3 exceeds that because a $t_{2g}^4e_g^2$ configuration retains orbital angular momentum. Cyanide is a strong $\pi$ acceptor near the top of the series, so $\Delta_o > P$, all six electrons pair in $t_{2g}$, and the moment is zero. The orbital LFSE differs by $2.0\Delta_o$ between the two — $-0.4\Delta_o$ high spin against $-2.4\Delta_o$ low spin, which is why the cyanide complex is also kinetically inert while the aqua complex exchanges water in microseconds.`,
    },
    pitfall: ['“Crystal field theory treats ligands as point charges, so the spectrochemical series should follow charge and polarisability.”', 'It does not, and the failure is the most instructive thing about the model. Neutral CO produces the largest Δo of any common ligand and iodide, the most polarisable anion, the smallest. The series is ordered by π interaction: a π donor such as iodide pushes t2g up and closes the gap, while a π acceptor such as CO or cyanide pulls t2g down and opens it. Crystal field theory has no π interaction in it at all, so it cannot produce the series and cannot be patched to. Use the splitting pattern, which is a symmetry result and correct; do not use the electrostatic mechanism, which is a picture and wrong.'],
    extension: ['Where the spin-only formula fails, and what the failures are worth', 'The spin-only expression assumes the orbital angular momentum is quenched — that the ligand field has fixed the electrons in orbitals with no net circulation. That is a good assumption when the ground configuration cannot be rotated into itself by moving one electron, which is why the first-row eg-filled cases agree closely: high-spin d⁵ Mn(II) gives 5.92 against a measured 5.9, and d³ Cr(III) gives 3.87 against about 3.8. It fails for t2g configurations that are not half or fully filled, where an electron can circulate among the three t2g orbitals: Co(II) high-spin d⁷ has a spin-only value of 3.87 and is measured between 4.3 and 5.2. For the second and third rows spin–orbit coupling is large enough that the whole spin-only picture fails, and for lanthanides the 4f electrons are shielded from the ligand field entirely, so the free-ion J value governs instead and gives moments up to 10.6 μB for dysprosium(III) that no spin-only count approaches. The practical rule is that the formula reads off the spin state reliably when the answer is zero or large and should be treated as a bound when it is intermediate.'],
    checks: [
      { p: 'What is the ligand field stabilisation energy of a high-spin d⁵ octahedral complex, in units of Δo?', hint: 'Three t2g and two eg electrons, with no extra pairing.', num: 0, tol: 0.01, why: '3(−0.4) + 2(+0.6) = −1.2 + 1.2 = 0: a half-filled shell gains nothing from the splitting, which is why high-spin d⁵ ions are labile.' },
      { p: 'What is the magnitude of the ligand field stabilisation energy of a low-spin d⁶ octahedral complex, in units of Δo, counting the orbital term only?', hint: 'All six electrons in t2g.', num: 2.4, tol: 0.01, why: '6(−0.4) = −2.4 Δo, the largest in the series, which is why low-spin d⁶ complexes such as cobalt(III) ammines are so inert.' },
    ],
    qs: [
      nq('application', 'What is the spin-only magnetic moment, in Bohr magnetons, of a complex with four unpaired electrons?', 4.899, 0.02, r`$\sqrt{n(n+2)} = \sqrt{4\times6} = \sqrt{24} = 4.90\ \mu_B$.`, 'Spin-only magnetic moment'),
      nq('application', 'A complex absorbs most strongly at 500 nm, and that band is Δo. What is Δo in kJ/mol?', 239.25, 1.0, r`$\Delta_o = N_Ahc/\lambda = 6.022\times10^{23}\times6.626\times10^{-34}\times2.998\times10^8/500\times10^{-9} = 239$ kJ/mol.`, 'Ligand field splitting'),
      nq('application', 'An octahedral complex has Δo = 18 000 cm⁻¹. What is Δt, in cm⁻¹, for the same metal and ligands in a tetrahedral field?', 8000, 20, r`$\Delta_t = \tfrac49\Delta_o = 0.444\times18\,000 = 8000$ cm⁻¹ — small enough that tetrahedral complexes are essentially always high spin.`, 'Ligand field splitting'),
      mc('concept', 'Why is the centre of gravity of the five d orbitals preserved when an octahedral field splits them?', [
        ['Because the field redistributes the orbital energies without changing their sum, so two orbitals rising by 0.6Δo is balanced by three falling by 0.4Δo', 'Correct — 2(0.6) = 3(0.4), which is what makes the LFSE arithmetic work.'],
        ['Because the ligands are electrically neutral overall', 'The ligands may be charged; the barycentre rule holds regardless.'],
        ['Because the d electrons repel each other equally', 'Interelectron repulsion is a separate term, which the pairing energy carries.'],
        ['Because the eg and t2g sets have the same number of orbitals', 'They have two and three, which is exactly why the shifts are unequal.'],
      ], 'Check that the total energy shift of all five orbitals sums to zero.', 'Ligand field stabilisation energy'),
      mc('transfer', 'A copper(II) complex is found to have four short and two long metal–ligand bonds, with six identical ligands. What accounts for that?', [
        ['The Jahn–Teller effect: d⁹ has an unevenly filled eg set, and elongating the axis lowers the energy of the doubly occupied orbital', 'Correct — this is the textbook case, and it is why copper(II) octahedra are essentially never regular.'],
        ['The ligands are not really identical, so the structure must be re-refined', 'The distortion is electronic and survives with genuinely identical ligands.'],
        ['The complex is low spin, which contracts four bonds', 'Spin state does not produce a tetragonal distortion by itself, and d⁹ has only one possible spin state.'],
        ['Crystal packing forces, which have no electronic origin', 'The distortion persists in solution and in different lattices.'],
      ], 'Which d configurations leave a degenerate set unevenly occupied?', 'Jahn–Teller effect'),
      mc('interpretation', 'Replacing water with cyanide in a d⁶ complex drops the magnetic moment from 5.3 to 0 μB. What does the measurement establish, and what does it not?', [
        ['That Δo has risen above the pairing energy, so the configuration is now t2g⁶ — but not by how much, since the moment saturates at zero', 'Correct — a zero moment bounds Δo from below and cannot measure it; that needs the spectrum.'],
        ['That Δo for cyanide is exactly equal to the pairing energy', 'Equality would give a mixture, not a clean diamagnetic result.'],
        ['That the complex is now tetrahedral', 'Tetrahedral d⁶ would be high spin with a large moment.'],
        ['That cyanide is a stronger electrostatic donor than water', 'Cyanide is a π acceptor, and the series does not follow electrostatics.'],
      ], 'What can a saturated measurement tell you about the quantity that saturated it?', 'Spectrochemical series'),
    ],
  },
  {
    id: 'inor-u3-3-3',
    title: 'Electronic Spectra, Selection Rules and Tanabe–Sugano Diagrams',
    core: r`**A transition metal complex is coloured because its $d$ electrons can be rearranged by visible light, and the intensity of that colour says which rule is being broken.** Absorbance follows Beer's law, $A = \varepsilon bc$, so the molar absorptivity $\varepsilon$ is the measured quantity and it spans six orders of magnitude. **The selection rules explain the range.** The spin rule forbids a change of total spin. The **Laporte rule** forbids transitions between states of the same parity, which makes every $d \to d$ transition forbidden in a centrosymmetric complex. A spin-allowed, Laporte-forbidden $d \to d$ band has $\varepsilon$ of order $1$–$100$; a spin-forbidden one has $\varepsilon$ below $1$; and a fully allowed **charge-transfer** band has $\varepsilon$ of $10^3$–$10^5$. Permanganate is intensely purple at $\varepsilon \approx 2000$ and has no $d$ electrons at all, which settles the question of what makes it coloured.

**Laporte-forbidden bands appear anyway, and the reason is vibrations.** An asymmetric vibration momentarily destroys the inversion centre, mixing a little $p$ character into the $d$ orbitals and lending the transition intensity. That is why $d\to d$ bands are broad — they borrow from a distribution of vibrational displacements — and why tetrahedral complexes, which have no inversion centre to begin with, show $d\to d$ bands about a hundred times more intense than octahedral ones. A cobalt(II) tetrahedral complex is deep blue and the octahedral aqua ion is pale pink for exactly this reason, at similar concentrations.

**Reading $\Delta_o$ off a spectrum is direct for $d^1$ and needs a diagram for everything else.** For $d^1$ the single band is $\Delta_o$: a maximum at 490 nm is

$$\tilde\nu = \frac{10^7}{490} = 20\,400\ \text{cm}^{-1} = 244\ \text{kJ mol}^{-1}$$

For $d^2$ and beyond, interelectron repulsion matters as much as the field, and the energies depend on two parameters — $\Delta_o$ and the **Racah parameter** $B$, which measures $d$–$d$ repulsion. A **Tanabe–Sugano diagram** plots $E/B$ against $\Delta_o/B$ for a given $d^n$, so that the *ratio* of two observed band energies fixes $\Delta_o/B$ and then either band fixes $B$. Two measured numbers give two parameters; one band gives neither.

**Term symbols are where the repulsion bookkeeping starts.** A $d^2$ free ion has $\binom{10}{2} = 45$ microstates, which group into the terms $^3F$, $^3P$, $^1G$, $^1D$ and $^1S$. The degeneracy of a term is $(2S+1)(2L+1)$, so $^3F$ holds $3\times7 = 21$ of the 45. Hund's rules pick $^3F$ as the ground term, and the ligand field then splits each term according to its symmetry. **The free-ion terms are the input to a Tanabe–Sugano diagram**, and the diagram's left-hand edge is the free ion.

**Charge transfer carries the strong colour and the photochemistry.** A ligand-to-metal band moves an electron from a filled ligand orbital into an empty metal one, which reduces the metal and oxidises the ligand; a metal-to-ligand band does the reverse. Both are fully allowed, so they dominate a spectrum when present, and both leave the complex in an excited state that is a genuine redox product — which is why charge-transfer absorption so often leads to photodecomposition, and why it is the basis of dye-sensitised solar cells and of the ruthenium photosensitisers that run artificial photosynthesis experiments.`,
    terms: [
      ['Laporte rule', 'The parity selection rule forbidding transitions between states of the same parity, which makes d → d transitions weak in centrosymmetric complexes and stronger when a vibration removes the centre.'],
      ['Molar absorptivity', 'The proportionality constant in Beer’s law, whose magnitude identifies which selection rule a band is breaking.'],
      ['Racah parameter', 'The parameter B measuring interelectron repulsion among d electrons, which with Δo determines the energies of a dⁿ configuration.'],
      ['Tanabe–Sugano diagram', 'A plot of state energies in units of B against Δo/B, which converts the ratio of two observed bands into Δo and B.'],
      ['Charge-transfer transition', 'A fully allowed transition moving an electron between metal and ligand, with molar absorptivity orders of magnitude above a d → d band.'],
    ],
    math: [
      [r`A = \varepsilon bc,\qquad \tilde\nu\,[\text{cm}^{-1}] = \frac{10^7}{\lambda\,[\text{nm}]}`, 'Beer’s law, and the conversion a spectrum is read in.'],
      [r`\text{degeneracy of a term} = (2S+1)(2L+1)`, 'How many of the free-ion microstates a term accounts for.'],
    ],
    example: {
      title: 'Why permanganate is purple',
      q: 'Permanganate has no d electrons and is one of the most intensely coloured ions known. What is absorbing?',
      a: r`A ligand-to-metal charge transfer. Manganese is $+7$ and $d^0$, so no $d\to d$ transition exists. The absorption moves an electron from a filled oxygen-based orbital into an empty manganese $d$ orbital, which is fully allowed by both parity and spin, so $\varepsilon \approx 2000$ L mol⁻¹ cm⁻¹ — about a hundred times a typical octahedral $d\to d$ band. The excited state is formally manganese(VI) with an oxidised oxygen, which is why permanganate solutions decompose in light and are stored in brown bottles, and why the intensity is a clue to the mechanism rather than just to the colour.`,
    },
    pitfall: ['“The complex is intensely coloured, so the ligand field splitting must be large.”', 'Intensity and energy are independent. The position of a band gives the energy gap; the intensity gives the selection rules. A tetrahedral cobalt(II) complex is deep blue with a small Δt, because the absence of an inversion centre lifts the Laporte restriction; an octahedral one is pale pink with a larger Δo. And a d⁰ or d¹⁰ ion with charge-transfer bands can be more intensely coloured than any d-block complex while having no ligand field transitions at all. Read the wavelength for the energy and the molar absorptivity for the mechanism, and never substitute one for the other.'],
    extension: ['What a Tanabe–Sugano diagram actually plots, and why the axes are both divided by B', 'The energies of a dⁿ configuration in an octahedral field depend on two independent quantities with units of energy: the field splitting Δo and the Racah parameter B. Dividing both the energies and the field by B removes one of them, so a single diagram serves every metal with that dⁿ count — the chemistry-specific numbers are recovered afterwards by scaling. The diagram’s most striking feature is a vertical discontinuity in the slopes of the lines for d⁴ through d⁷, at the Δo/B where the ground term changes from the high-spin to the low-spin one: that is the spin-crossover point, and it appears as a kink because the ground state is being redefined rather than because anything is discontinuous physically. The practical limitation is that B in a complex is always smaller than in the free ion — typically 70 to 90 % of it — because the d electrons are partly delocalised onto the ligands and so repel each other less. That reduction, the nephelauxetic effect, orders ligands in yet another series, and it means a diagram built from free-ion parameters systematically misplaces the bands unless B is fitted from the spectrum itself, which is why two bands are the minimum for an honest assignment.'],
    checks: [
      { p: 'A d¹ complex absorbs most strongly at 490 nm. What is Δo, in cm⁻¹?', hint: 'Convert nanometres to wavenumbers.', num: 20408, tol: 40, why: '10⁷/490 = 20 400 cm⁻¹, and for d¹ the single band is Δo itself with no repulsion correction needed.' },
      { p: 'What is that same splitting in kJ/mol?', hint: 'Multiply the photon energy by Avogadro’s number.', num: 244.14, tol: 1.0, why: 'N_A hc/λ = 244 kJ/mol — comparable with a weak chemical bond, which is why ligand field energies matter thermodynamically as well as spectroscopically.' },
    ],
    qs: [
      nq('application', 'How many microstates does a free d² ion have?', 45, 0.5, r`Two electrons in ten spin-orbitals: $\binom{10}{2} = 45$.`, 'Racah parameter'),
      nq('application', 'How many of those microstates belong to the ³F term?', 21, 0.5, r`$(2S+1)(2L+1) = 3\times7 = 21$, so the ground term accounts for nearly half of the 45.`, 'Racah parameter'),
      nq('application', 'A 0.0150 M solution of a complex gives an absorbance of 0.42 in a 1.00 cm cell. What is its molar absorptivity, in L mol⁻¹ cm⁻¹?', 28.0, 0.2, r`$\varepsilon = A/bc = 0.42/(1.00\times0.0150) = 28$ — squarely in the range of a Laporte-forbidden, spin-allowed $d\to d$ band.`, 'Molar absorptivity'),
      mc('concept', 'Why do Laporte-forbidden d → d bands appear at all in an octahedral complex?', [
        ['Because an asymmetric vibration momentarily destroys the inversion centre and mixes p character into the d orbitals', 'Correct — the intensity is borrowed from vibrational motion, which is also why the bands are broad.'],
        ['Because the Laporte rule only applies at absolute zero', 'It applies to the symmetry of the states, not to the temperature.'],
        ['Because spin–orbit coupling lifts the parity restriction', 'Spin–orbit coupling relaxes the spin rule, not the parity rule.'],
        ['Because the solvent breaks the symmetry', 'Solvent effects are small compared with the vibrational mechanism, and the bands appear in the gas phase too.'],
      ], 'What has to happen to the inversion centre for the transition to gain intensity?', 'Laporte rule'),
      mc('transfer', 'Two bands of a d³ complex are measured. Why is that the minimum needed to report Δo and B honestly?', [
        ['Because the energies depend on two independent parameters, so two observations are needed to determine them, and B in a complex is not the free-ion value', 'Correct — the nephelauxetic reduction of B means a free-ion B cannot be assumed.'],
        ['Because one band might be an artefact', 'Replication would address that; the reason is parametric.'],
        ['Because Tanabe–Sugano diagrams are only valid above two bands', 'The diagram is valid throughout; the issue is how many unknowns it has.'],
        ['Because the second band gives the molar absorptivity', 'Absorptivity comes from the intensity of either band and is not one of the two parameters.'],
      ], 'Count the unknowns in the model and the observations available.', 'Tanabe–Sugano diagram'),
      mc('interpretation', 'A complex shows a band at 450 nm with ε = 15 000 L mol⁻¹ cm⁻¹. What kind of transition is it, and what follows for the complex’s photochemistry?', [
        ['A fully allowed charge-transfer band, whose excited state is a genuine redox product, so the complex is likely to be photosensitive', 'Correct — the intensity identifies the type, and the type identifies the hazard and the application.'],
        ['A Laporte-forbidden d → d band, since 450 nm is in the visible', 'Wavelength does not identify the type; an ε of 15 000 is far too large for a forbidden band.'],
        ['A spin-forbidden transition, since the intensity is high', 'Spin-forbidden bands are the weakest of all, below ε = 1.'],
        ['A vibrational overtone, which would explain the intensity', 'Vibrational overtones lie in the infrared and are weak.'],
      ], 'Which quantity in the observation identifies the mechanism?', 'Charge-transfer transition'),
    ],
  },
  {
    id: 'inor-u3-3-4',
    title: 'Substitution Mechanisms and Electron Transfer',
    core: r`**Thermodynamic stability and kinetic inertness are different properties, and complexes routinely have one without the other.** $[\mathrm{Fe}(\mathrm{H_2O})_6]^{3+}$ is thermodynamically stable and exchanges its water in milliseconds; $[\mathrm{Co}(\mathrm{NH_3})_6]^{3+}$ is thermodynamically unstable towards acid and survives for days in it. **Labile** and **inert** are kinetic words, and the pattern they follow is the ligand field one: low-spin $d^3$ and $d^6$ octahedral complexes, with large LFSE and no $e_g$ electrons, are inert; everything else is faster.

**A rate law tells you the mechanism's molecularity, and nothing else.** For a dissociative mechanism the metal–ligand bond breaks first and the rate is independent of the incoming ligand:

$$\text{rate} = k_1[\mathrm{ML}_6]$$

For an associative one the incoming ligand is in the transition state:

$$\text{rate} = k_2[\mathrm{ML}_6][\mathrm{Y}]$$

An interchange mechanism gives $k_{\text{obs}} = (k_1 + k_2[\mathrm{Y}])$, a straight line with an intercept, which is why the honest experiment measures $k_{\text{obs}}$ at several ligand concentrations rather than at one. **The rate law cannot distinguish a genuine intermediate from a crowded transition state**, which is why the labels are written D, I and A rather than as claims about intermediates.

**Activation parameters are the independent evidence.** From the Eyring equation,

$$k = \frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}$$

a rate constant of $1.0\times10^{-3}$ s⁻¹ at 298 K corresponds to $\Delta G^\ddagger = 90.1$ kJ/mol. Measuring $k$ at several temperatures splits that into $\Delta H^\ddagger$ and $\Delta S^\ddagger$, and **the sign of $\Delta S^\ddagger$ is the diagnostic**: a dissociative step loses order in the complex and gains a free particle, so $\Delta S^\ddagger$ is positive, typically $+10$ to $+60$ J K⁻¹ mol⁻¹; an associative step binds a particle and $\Delta S^\ddagger$ is negative. Activation volumes, measured under pressure, say the same thing more directly and are now the preferred evidence.

**Square-planar substitution is associative, and the *trans* effect is its signature.** Platinum(II) complexes substitute with a rate law first order in the incoming ligand, through a five-coordinate transition state. The ligand *trans* to the leaving group controls the rate, in the order $\mathrm{CN^-} \approx \mathrm{CO} > \mathrm{PR_3} > \mathrm{NO_2^-} > \mathrm{I^-} > \mathrm{Br^-} > \mathrm{Cl^-} > \mathrm{NH_3} > \mathrm{OH^-}$, and the effect is large: a strong *trans* director accelerates substitution by $10^4$. **This is a synthetic tool**, not a curiosity: it is how *cis*- and *trans*-$[\mathrm{Pt}(\mathrm{NH_3})_2\mathrm{Cl_2}]$ are made selectively, by choosing which ligand is substituted first. *Cis*-$[\mathrm{Pt}(\mathrm{NH_3})_2\mathrm{Cl_2}]$ is cisplatin, an anticancer drug whose mechanism is aquation of one chloride followed by binding to two adjacent guanines of DNA; the *trans* isomer, which cannot chelate that way, is inactive. **The numbers here describe how the complex behaves in water and on DNA, and this is not advice for any individual.**

**Electron transfer has two mechanisms and they can be told apart.** **Outer-sphere** transfer tunnels an electron between intact coordination spheres, and Marcus theory gives the cross-relation

$$k_{12} \approx \sqrt{k_{11}k_{22}K_{12}}$$

so two self-exchange rates and an equilibrium constant predict a cross rate with no new parameters — one of the few quantitative predictions in mechanistic inorganic chemistry, and it works to within an order of magnitude over twenty. **Inner-sphere** transfer goes through a bridging ligand, and Taube's experiment proved it: reducing $[\mathrm{Co}(\mathrm{NH_3})_5\mathrm{Cl}]^{2+}$ with $[\mathrm{Cr}(\mathrm{H_2O})_6]^{2+}$ puts the chloride on the chromium, which could only have happened if the two metals were bridged when the electron moved.`,
    terms: [
      ['Labile and inert', 'Kinetic descriptions of how fast a complex exchanges its ligands, independent of how thermodynamically stable it is.'],
      ['Dissociative mechanism', 'Substitution in which the metal–ligand bond breaks before the new one forms, giving a rate independent of the incoming ligand and a positive activation entropy.'],
      ['Activation entropy', 'The entropy of the transition state relative to the reactants, whose sign distinguishes a dissociative from an associative step.'],
      ['Trans effect', 'The control exerted by the ligand trans to a leaving group on the rate of square-planar substitution, which is what makes cis and trans platinum complexes separately accessible.'],
      ['Outer-sphere electron transfer', 'Transfer of an electron between complexes with intact coordination spheres, whose rate Marcus theory predicts from the two self-exchange rates and the equilibrium constant.'],
    ],
    math: [
      [r`k_{\text{obs}} = k_1 + k_2[\mathrm{Y}],\qquad k = \frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}`, 'The interchange rate law, and the Eyring equation that turns a rate constant into a barrier.'],
      [r`k_{12} \approx \sqrt{k_{11}k_{22}K_{12}}`, 'The Marcus cross-relation for outer-sphere electron transfer.'],
    ],
    example: {
      title: 'Proving that two metals were bridged',
      q: 'How did Taube establish that an electron transfer went through a bridging ligand rather than between intact coordination spheres?',
      a: r`By watching where the ligand ended up. Reducing $[\mathrm{Co}(\mathrm{NH_3})_5\mathrm{Cl}]^{2+}$ with $[\mathrm{Cr}(\mathrm{H_2O})_6]^{2+}$ gives cobalt(II), which is labile and falls apart, and $[\mathrm{Cr}(\mathrm{H_2O})_5\mathrm{Cl}]^{2+}$, which is chromium(III) and inert. The chloride has moved from cobalt to chromium. Since chromium(III) does not exchange ligands on the timescale of the experiment, the chloride must have been bound to chromium **at the moment the electron moved** — so the two metals were bridged by it. The argument uses the inertness of the product as the evidence, which is why it needed a $d^3$ product to work, and it is one of the cleanest mechanistic proofs in the subject.`,
    },
    pitfall: ['“The rate is first order in the incoming ligand, so there is a five-coordinate intermediate.”', 'A rate law counts the species in the transition state and says nothing about whether an intermediate exists. First order in Y is consistent with a genuine associative intermediate, with an interchange in which Y is in the second coordination sphere, and with a pre-association equilibrium followed by a dissociative step — all three have the same rate law at low Y. This is why the modern labels are D, I and A rather than SN1 and SN2 transplanted from organic chemistry, and why activation volumes and entropies are measured: they are sensitive to how crowded the transition state is, which the rate law cannot see. Claiming an intermediate requires detecting it, trapping it or showing saturation kinetics.'],
    extension: ['Why cisplatin works and transplatin does not, and what that says about mechanism', 'Cisplatin enters a cell as the neutral dichloride, where the low intracellular chloride concentration allows one chloride to be replaced by water. The resulting cation binds the N7 of a guanine, then the second chloride is lost and a second guanine binds, giving an intrastrand cross-link between adjacent guanines that bends the DNA and blocks replication. Every step is a square-planar substitution, and the trans effect governs their order: chloride is a weak trans director and ammonia weaker still, so the first aquation is slow enough that the drug survives the bloodstream, where chloride is high, and fast enough inside a cell, where it is low. The trans isomer undergoes the same aquation but cannot form the adjacent-guanine link, because its two reactive sites point in opposite directions; it forms interstrand links that the cell repairs, and it is clinically useless. The mechanism also explains the dose-limiting kidney toxicity, which follows from the same aquation happening where it is not wanted, and the resistance that develops when a cell raises its glutathione, a soft sulfur donor that out-competes guanine for platinum. All of this is mechanism and population pharmacology, and it is not advice for any individual.'],
    checks: [
      { p: 'A substitution has a rate constant of 1.0 × 10⁻³ s⁻¹ at 298.15 K. What is ΔG‡, in kJ/mol, from the Eyring equation?', hint: 'ΔG‡ = −RT ln(kh/kBT).', num: 90.143, tol: 0.3, why: 'kBT/h = 6.21 × 10¹² s⁻¹ at 298.15 K, so ΔG‡ = −RT ln(1.0 × 10⁻³/6.21 × 10¹²) = 90.1 kJ/mol — a barrier a complex crosses in minutes.' },
      { p: 'What is the half-life of that reaction, in seconds?', hint: 'It is first order.', num: 693.15, tol: 2, why: 'ln2/k = 0.693/1.0 × 10⁻³ = 693 s, about twelve minutes, which is a convenient timescale for a stopped-flow or a simple spectrophotometric run.' },
    ],
    qs: [
      nq('application', 'Two complexes have self-exchange rate constants of 1.0 × 10⁴ and 1.0 × 10² M⁻¹ s⁻¹, and their cross reaction has K = 10. What cross rate constant, in M⁻¹ s⁻¹, does the Marcus cross-relation predict?', 3162.3, 20, r`$k_{12} = \sqrt{k_{11}k_{22}K_{12}} = \sqrt{10^4\times10^2\times10} = \sqrt{10^7} = 3.16\times10^3$ M⁻¹ s⁻¹.`, 'Outer-sphere electron transfer'),
      nq('application', 'A substitution has rate constants of 5.0 × 10⁻⁴ s⁻¹ at 288 K and 4.0 × 10⁻³ s⁻¹ at 308 K. What is the Arrhenius activation energy, in kJ/mol?', 76.678, 0.4, r`$E_a = R\ln(k_2/k_1)/(1/T_1-1/T_2) = 8.314\times\ln 8/(1/288-1/308) = 76.7$ kJ/mol.`, 'Dissociative mechanism'),
      nq('application', 'For that reaction, what is ΔH‡ at 298.15 K, in kJ/mol?', 74.199, 0.4, r`$\Delta H^\ddagger = E_a - RT = 76.68 - 2.48 = 74.2$ kJ/mol for a unimolecular step in solution.`, 'Activation entropy'),
      mc('concept', 'Why are low-spin d³ and d⁶ octahedral complexes kinetically inert?', [
        ['Because they have large ligand field stabilisation energy and no eg electrons, so any pathway that breaks the t2g set costs a great deal', 'Correct — the LFSE lost on reaching a five- or seven-coordinate transition state is largest for exactly these configurations.'],
        ['Because they are thermodynamically the most stable configurations', 'Thermodynamic stability and kinetic inertness are independent, which is the first point of the topic.'],
        ['Because their ligands are always strong-field ones', 'Low-spin d⁶ requires a strong field, but d³ does not, and d³ is inert regardless.'],
        ['Because they have no unpaired electrons', 'd³ has three unpaired electrons and is still inert.'],
      ], 'What does the complex lose on the way to a transition state of different coordination number?', 'Labile and inert'),
      mc('transfer', 'Measured activation entropies for a series of substitutions are all between +20 and +50 J K⁻¹ mol⁻¹. What does that indicate, and why is it better evidence than the rate law alone?', [
        ['A dissociative mechanism, because the transition state has gained a free particle — and unlike the rate law, the entropy is sensitive to crowding in the transition state rather than only to its composition', 'Correct — positive ΔS‡ means order has been lost, and the rate law cannot distinguish a crowded transition state from a loose one.'],
        ['An associative mechanism, because positive entropy means a more ordered transition state', 'Positive entropy means less order, not more.'],
        ['That the reaction is diffusion controlled', 'Diffusion control would show in the magnitude of k, not the sign of ΔS‡.'],
        ['Nothing, because activation entropies carry large uncertainties', 'They do carry uncertainties, but a consistent sign across a series is informative.'],
      ], 'What happens to the number of independent particles in each mechanism?', 'Activation entropy'),
      mc('interpretation', 'A platinum(II) substitution is accelerated ten-thousandfold when the ligand trans to the leaving group is changed from ammonia to cyanide. What does that let a synthetic chemist do?', [
        ['Choose which position reacts first, and so make cis and trans isomers selectively rather than as a mixture', 'Correct — this is how cisplatin and transplatin are prepared separately, and the selectivity is kinetic rather than thermodynamic.'],
        ['Predict which isomer is thermodynamically favoured', 'The trans effect is kinetic and says nothing about relative stabilities.'],
        ['Conclude that cyanide binds platinum more strongly', 'Binding strength and trans-directing ability are different properties.'],
        ['Conclude that the mechanism has changed to dissociative', 'A large dependence on the trans ligand is consistent with the associative mechanism throughout.'],
      ], 'If one site reacts ten thousand times faster, what does that give you control over?', 'Trans effect'),
    ],
  },
];
