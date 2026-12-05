import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Structural Biology Units 1–3: the backbone and folding, X-ray
 * crystallography, and NMR spectroscopy.
 */
export const strbA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'strb-u1-1-1',
    title: 'The Backbone and Ramachandran Space',
    core: r`**One bond that cannot turn, two that can.** The **peptide bond** has about 40 % double-bond character from amide resonance, so the six atoms Cα–C(=O)–N(H)–Cα are coplanar and the torsion ω is pinned near 180°. What is left per residue is the pair of torsions **phi and psi**: φ about N–Cα and ψ about Cα–C. A chain of $n$ residues therefore has $2n-2$ defined backbone torsions, since the first φ and the last ψ have no atom to turn against.

**Why that is still an enormous space.** Allow each residue only three rough states and a 100-residue chain already has $3^{100}$ conformations, which is $100\log_{10}3=47.71$ orders of magnitude. Sampling them at $10^{13}$ per second would take longer than the universe has existed. Levinthal's point was not that folding is impossible but that it cannot be a search: the chain must follow a funnel of ever-lower energy rather than enumerate.

**The Ramachandran plot.** Plot ψ against φ for every residue and almost all of them land in three small islands: the right-handed α region near (−60°, −45°), the β region near (−120°, +130°), and a small left-handed α region. The rest of the plane is forbidden by steric clashes between the backbone carbonyl, the amide hydrogen and the Cβ. A well-determined structure has 98 % or more of its residues in favoured regions; in a 450-residue protein that leaves about 9 outside, and each of those is either a genuine strained residue or a modelling error. Glycine, with no Cβ, reaches regions no other residue can, and proline, with its ring, is restricted to a narrow band of φ.

**Side chains are quantised too.** A **rotamer** is a staggered side-chain conformation, and the libraries that list them exist because χ torsions, like any single bond between tetrahedral centres, sit in three wells rather than anywhere.

**Why this matters for measurement.** An α-helix rises 1.5 Å per residue and turns 100° per residue, so it repeats every $360/100=3.6$ residues; a 42-residue helix is 63 Å long. Those regularities are what let a 3 Å map be interpreted at all.`,
    terms: [
      ['Peptide bond', 'The planar amide link between residues, with ω pinned near 180°.'],
      ['Phi and psi', 'The two rotatable backbone torsions of a residue, about N–Cα and Cα–C.'],
      ['Ramachandran plot', 'A plot of ψ against φ showing which backbone conformations are sterically allowed.'],
      ['Rotamer', 'A favoured, staggered conformation of a side chain.'],
      ['Backbone', 'The repeating N–Cα–C chain, whose regular geometry makes a map interpretable.'],
    ],
    math: [
      [r`N_{\text{conf}}=k^{\,n},\qquad \log_{10}N = n\log_{10}k`, 'Conformations for n residues with k states each.'],
      [r`\text{residues per turn}=\frac{360^\circ}{\text{twist per residue}}`, 'Helical repeat from the twist.'],
    ],
    example: {
      title: 'Levinthal in one line',
      q: 'How many orders of magnitude of conformations does a 100-residue chain have at three states per residue?',
      a: r`$100\log_{10}3 = 47.71$. Folding cannot be a search of that.`,
    },
    pitfall: ['“The backbone has three rotatable bonds per residue.”', 'It has three bonds, but ω is not rotatable in practice. Only φ and ψ vary, which is what makes the Ramachandran plot two-dimensional.'],
    extension: ['Why glycine is the exception that proves the rule', 'Remove the Cβ and the clashes that forbid most of the plot disappear, so glycine appears wherever a turn needs a conformation nothing else can adopt — which is why it is conserved at tight turns far more than its chemistry alone would suggest.'],
    checks: [
      { p: 'A 100-residue chain with three states per residue. How many orders of magnitude of conformations? Two decimals.', hint: 'n log₁₀ k.', num: 47.71, tol: 0.05, why: '100 × log₁₀3 = 47.712.' },
      { p: 'An α-helix turns 100° per residue. How many residues per turn? One decimal.', hint: '360 divided by the twist.', num: 3.6, tol: 0.05, why: '360/100 = 3.6.' },
    ],
    qs: [
      nq('application', 'A 150-residue protein. How many defined backbone φ and ψ torsions does it have in total?', 298, 0.5, r`$2\times150-2=298$: the first φ and the last ψ are undefined.`, 'Phi and psi'),
      nq('application', 'A 450-residue structure has 98 % of residues in favoured regions. How many lie outside?', 9, 0.5, r`$0.02\times450=9$.`, 'Ramachandran plot'),
      nq('application', 'An α-helix rises 1.5 Å per residue. How long is a 42-residue helix, in Å?', 63, 0.5, r`$1.5\times42=63$ Å.`, 'Backbone'),
      mc('concept', 'Why is the torsion ω held near 180°?', [
        ['Amide resonance gives the peptide bond partial double-bond character, so the unit is planar and trans is favoured', 'Correct.'],
        ['The side chains are too large to allow rotation', 'Side chains are attached at Cα, not across the amide.'],
        ['Hydrogen bonding to water holds it', 'Solvation does not fix a torsion that way.'],
        ['It is not: ω varies as freely as φ and ψ', 'It varies by only a few degrees.'],
      ], 'Resonance, not sterics, is what removes the third torsion.', 'Peptide bond'),
      mc('transfer', 'A residue in a refined structure sits in a disallowed region of the Ramachandran plot. What are the two possibilities?', [
        ['Either it is genuinely strained and functionally important, or the model is wrong there', 'Correct, and the map is what decides between them.'],
        ['The structure must be rejected outright', 'A small number of outliers is normal.'],
        ['It must be a glycine', 'Glycine has its own allowed regions; this is about the rest.'],
        ['The resolution must be below 3 Å', 'Outliers occur at every resolution.'],
      ], 'An outlier is a flag, not a verdict.', 'Ramachandran plot'),
      mc('interpretation', 'Why do side-chain rotamer libraries exist at all?', [
        ['Single bonds between tetrahedral centres sit in staggered wells, so side-chain torsions are clustered rather than uniform', 'Correct.'],
        ['Side chains cannot rotate', 'They can; they just prefer certain angles.'],
        ['Every protein uses the same side-chain angles', 'The distributions overlap but differ by residue and context.'],
        ['They are an artefact of low-resolution modelling', 'They are measured from high-resolution structures.'],
      ], 'Discrete wells are why a library is possible.', 'Rotamer'),
    ],
  },
  {
    id: 'strb-u1-1-2',
    title: 'Secondary Structure, Folds and Stability',
    core: r`**Two repeating answers to one problem.** The backbone carries a polar amide at every residue, and burying those in a hydrophobic core costs a great deal unless they are hydrogen bonded. **Secondary structure** is how the chain satisfies them locally. In an **alpha helix** each carbonyl oxygen of residue $i$ bonds the amide hydrogen of residue $i+4$, so a 36-residue helix makes $36-4=32$ such bonds. In a **beta sheet** the bonds run between strands rather than within one, antiparallel strands giving even, nearly linear bonds and parallel strands slanted ones.

**Above that, domains.** A **domain** is a part of the chain that folds independently, typically 100 to 200 residues; a 620-residue protein averaging 155 per domain has four. Domains are the unit of evolution as well as of folding, which is why the same domain appears in unrelated proteins.

**The energetics are brutally close.** Folding buries hydrophobic surface, and each square ångström buried is worth about 100 J/mol, so a fold burying 4500 Å² gains about 450 kJ/mol from the **hydrophobic effect** alone. Against that stands the conformational entropy lost by the chain and the hydrogen bonds given up to water, and the two nearly cancel. What is left — the **folding free energy** — is typically 20 to 60 kJ/mol, the energy of two or three hydrogen bonds. At 298 K a ΔG of unfolding of 25 kJ/mol gives

$$K_{\text{unf}}=e^{-\Delta G/RT}=4.15\times10^{-5},$$

so about one molecule in twenty-four thousand is unfolded at any moment. Raise ΔG to 40 kJ/mol and that falls by a factor of 426.

**Marginal stability is not a defect.** A protein that could not unfold could not be degraded, could not be regulated by ligand binding, and could not change shape to do anything. The margin is small because it has to be.`,
    terms: [
      ['Alpha helix', 'A helix with i to i+4 backbone hydrogen bonds, 3.6 residues per turn.'],
      ['Beta sheet', 'Strands hydrogen bonded side by side, parallel or antiparallel.'],
      ['Domain', 'A part of a chain that folds independently, typically 100 to 200 residues.'],
      ['Hydrophobic effect', 'The free energy gained by removing non-polar surface from water, about 100 J/mol per Å².'],
      ['Folding free energy', 'The small net stability of the folded state, typically 20 to 60 kJ/mol.'],
    ],
    math: [
      [r`K=e^{-\Delta G/RT}`, 'Equilibrium constant from a free energy difference.'],
      [r`\frac{K_1}{K_2}=e^{(\Delta G_2-\Delta G_1)/RT}`, 'Ratio of unfolded fractions at two stabilities.'],
    ],
    example: {
      title: 'One in twenty-four thousand',
      q: 'What fraction of molecules are unfolded at ΔG = 25 kJ/mol and 298 K?',
      a: r`$e^{-25000/(8.314\times298)}=4.15\times10^{-5}$.`,
    },
    pitfall: ['“A stable protein is one with a large folding free energy.”', 'Stabilities cluster between 20 and 60 kJ/mol for proteins of every size. The number is small because a large one would make the protein impossible to turn over or regulate.'],
    extension: ['Why burial is quoted per square ångström', 'The hydrophobic effect is an entropic cost of ordering water at a non-polar surface, so it scales with area rather than with volume or with the number of carbons — which is why the accessible surface buried on folding predicts stability better than any count of residues.'],
    checks: [
      { p: 'ΔG of unfolding is 25 kJ/mol at 298 K. What is the equilibrium constant for unfolding, in units of 10⁻⁵? Two decimals.', hint: 'exp(−ΔG/RT) with R = 8.314 J/mol·K.', num: 4.15, tol: 0.05, why: 'exp(−25000/2477.6) = 4.147e-5.' },
      { p: 'A 36-residue α-helix with i to i+4 hydrogen bonds. How many such bonds?', hint: 'Four residues at one end have no partner.', num: 32, tol: 0.5, why: '36 − 4 = 32.' },
    ],
    qs: [
      nq('application', 'ΔG of unfolding rises from 25 to 40 kJ/mol at 298 K. By what factor does the unfolded fraction fall? Nearest whole number.', 426, 2, r`$e^{15000/2477.6}=426$.`, 'Folding free energy'),
      nq('application', 'A fold buries 4500 Å² of hydrophobic surface at 100 J/mol per Å². What does that contribute, in kJ/mol?', 450, 1, r`$4500\times100\ \text{J}=450$ kJ/mol.`, 'Hydrophobic effect'),
      nq('application', 'A 620-residue protein folds into domains averaging 155 residues. How many domains?', 4, 0.5, r`$620/155=4$.`, 'Domain'),
      mc('concept', 'What distinguishes an α-helix from a β-sheet in hydrogen-bonding terms?', [
        ['A helix bonds residue i to residue i+4 within one segment; a sheet bonds between strands', 'Correct.'],
        ['A helix uses side-chain hydrogen bonds and a sheet backbone ones', 'Both use the backbone amides.'],
        ['A sheet has no hydrogen bonds', 'It is held together by them.'],
        ['A helix is held by disulfides', 'Disulfides are a separate, covalent matter.'],
      ], 'Local against non-local satisfaction of the same amides.', 'Alpha helix'),
      mc('transfer', 'A β-sheet changes from antiparallel to parallel. What changes about the hydrogen bonds?', [
        ['They become slanted rather than nearly linear, which makes a parallel sheet slightly less stable per bond', 'Correct.'],
        ['They disappear entirely', 'They are still there.'],
        ['They move from backbone to side chain', 'They stay on the backbone.'],
        ['The number per residue doubles', 'It does not change.'],
      ], 'Strand direction sets the bond geometry.', 'Beta sheet'),
      mc('interpretation', 'A fold gains 450 kJ/mol from burial but is stable by only 30. What does the comparison show?', [
        ['Folding is a near-cancellation of large opposing terms, so small changes can tip it', 'Correct.'],
        ['The burial estimate must be wrong', 'It is measured from surface areas.'],
        ['Hydrophobic burial is unimportant', 'It is the largest single term.'],
        ['The protein is unusually unstable', 'Thirty kilojoules is typical.'],
      ], 'Subtract two large numbers and you get a small, sensitive one.', 'Folding free energy'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'strb-u2-2-1',
    title: 'Crystals, Lattices and Bragg Diffraction',
    core: r`**A crystal is an amplifier.** One molecule scatters X-rays far too weakly to detect. A crystal holds $10^{13}$ or more copies in register, so scattering adds constructively in a few directions and cancels everywhere else. The repeating box is the **unit cell**, and the whole diffraction pattern is a consequence of its size, its contents and its symmetry.

**Bragg's law.** Treat the lattice as sets of planes spaced $d$ apart. Reflection is constructive when the extra path is a whole number of wavelengths:

$$n\lambda = 2d\sin\theta.$$

With copper Kα at 1.54 Å and planes 3.5 Å apart, $\sin\theta = 1.54/7 = 0.22$ and θ is 12.71°. Read it the other way: a reflection seen at θ = 20° with that wavelength corresponds to $d = 1.54/(2\sin20^\circ) = 2.25$ Å. The highest angle at which you record data sets the **resolution**: at λ = 1.0 Å, data to 2θ = 40° is data to 1.46 Å.

**The reciprocal lattice.** Each reflection is a point indexed by three integers $hkl$, and those points form a lattice whose spacings go as the reciprocal of the cell's. A large unit cell therefore gives closely spaced reflections, which is why big complexes demand fine detectors and long crystal-to-detector distances. The number of reflections to a resolution $d$ in a cell of volume $V$ is about $\tfrac{4\pi}{3}V/d^3$: for a 100 Å cube to 2 Å that is 524 000 before symmetry is applied.

**Structure factors.** Each reflection has a **structure factor** $F_{hkl}$, a complex number summing the scattering of every atom with its phase. The detector records intensity, and $I\propto|F|^2$, so amplitudes of 120 and 30 differ in intensity by a factor of 16. That squaring is also why weak high-angle data, which carries the fine detail, is the hardest to measure.`,
    terms: [
      ['Unit cell', 'The repeating box whose translations generate the crystal.'],
      ['Bragg’s law', 'nλ = 2d sin θ: the condition for constructive reflection from lattice planes.'],
      ['Reciprocal lattice', 'The lattice of diffraction spots, whose spacings vary as the reciprocal of the cell’s.'],
      ['Structure factor', 'The complex amplitude of one reflection, summing every atom with its phase.'],
      ['Resolution', 'The smallest d-spacing for which data were recorded.'],
    ],
    math: [
      [r`n\lambda = 2d\sin\theta`, 'Bragg’s law.'],
      [r`N_{\text{refl}}\approx \frac{4\pi}{3}\,\frac{V}{d^{3}}`, 'Reflections to resolution d in a cell of volume V.'],
    ],
    example: {
      title: 'Twelve point seven degrees',
      q: 'At what angle does a 3.5 Å spacing reflect copper Kα?',
      a: r`$\sin\theta = 1.54/(2\times3.5)=0.22$, so θ = 12.71°.`,
    },
    pitfall: ['“Higher resolution means a larger number.”', 'Resolution is a d-spacing, so a 1.5 Å structure is better than a 3.5 Å one. Smaller is sharper.'],
    extension: ['Why the wavelength sets a hard ceiling', 'Bragg’s law needs sin θ ≤ 1, so no spacing below λ/2 can ever diffract. A 1.54 Å source cannot reach beyond 0.77 Å however good the crystal is, which is one reason synchrotrons tune to shorter wavelengths.'],
    checks: [
      { p: 'λ = 1.54 Å and d = 3.5 Å, first order. What is θ, in degrees? Two decimals.', hint: 'sin θ = λ/2d.', num: 12.71, tol: 0.05, why: 'asin(0.22) = 12.707°.' },
      { p: 'A reflection at θ = 20° with λ = 1.54 Å. What is the d-spacing, in Å? Two decimals.', hint: 'Rearrange Bragg’s law.', num: 2.25, tol: 0.01, why: '1.54/(2 sin20°) = 2.251 Å.' },
    ],
    qs: [
      nq('application', 'The highest reflection recorded is at 2θ = 40° with λ = 1.0 Å. What is the resolution, in Å? Two decimals.', 1.46, 0.01, r`$d=1.0/(2\sin20^\circ)=1.462$ Å.`, 'Resolution'),
      nq('application', 'A cubic cell of 100 Å, data to 2 Å. About how many reflections, in thousands? One decimal.', 523.6, 1, r`$\tfrac{4\pi}{3}\times10^6/8=5.236\times10^5$.`, 'Unit cell'),
      nq('application', 'Two reflections have structure factor amplitudes of 120 and 30. What is the ratio of their intensities?', 16, 0.5, r`$(120/30)^2=16$.`, 'Structure factor'),
      mc('concept', 'Why can a 1.54 Å source never resolve detail finer than 0.77 Å?', [
        ['Bragg’s law needs sin θ ≤ 1, so d cannot be smaller than λ/2', 'Correct.'],
        ['The detector is not sensitive enough', 'It is a geometric limit, not an instrumental one.'],
        ['Atoms are larger than 0.77 Å', 'Atomic radii are around 1 Å, but that is not the limit here.'],
        ['The crystal would melt', 'Radiation damage is a separate problem.'],
      ], 'A sine cannot exceed one.', 'Bragg’s law'),
      mc('transfer', 'A virus capsid crystallises with a 700 Å cell instead of a 70 Å one. What changes on the detector?', [
        ['The reflections are ten times more closely spaced, so they must be resolved from one another', 'Correct: reciprocal spacings go as 1/cell.'],
        ['The reflections spread further apart', 'The reciprocal lattice contracts.'],
        ['The resolution limit improves automatically', 'It does not follow from cell size.'],
        ['Nothing changes', 'The spot separation changes by an order of magnitude.'],
      ], 'Real space and reciprocal space pull in opposite directions.', 'Reciprocal lattice'),
      mc('interpretation', 'What does a structure deposited at 3.5 Å let you see, compared with one at 1.5 Å?', [
        ['Backbone and secondary structure, and large side chains in context, but not individual water molecules or alternate conformations', 'Correct.'],
        ['Exactly the same things, with more noise', 'Whole classes of feature are absent.'],
        ['Individual hydrogen atoms', 'Those need better than 1 Å.'],
        ['Nothing useful', 'A great deal of biology has been done at 3.5 Å.'],
      ], 'Resolution decides which features exist in the map at all.', 'Resolution'),
    ],
  },
  {
    id: 'strb-u2-2-2',
    title: 'Phases, Maps and Refinement',
    core: r`**Half the information is thrown away at the detector.** The electron density is the Fourier transform of the structure factors, and a structure factor is a complex number with an amplitude and a phase. A detector counts photons, so it measures $|F|^2$ and nothing about the phase. That is the **phase problem**, and it is the central difficulty of crystallography — because the phases, not the amplitudes, carry most of the information about where the atoms are. Phases are recovered from heavy atoms, from anomalous scattering, or by molecular replacement from a known model.

**Reading the map.** With amplitudes and phases you compute an **electron density map** and build a model into it. How well the model explains the data is the **R-factor**:

$$R=\frac{\sum\big||F_o|-|F_c|\big|}{\sum|F_o|}.$$

With $\sum|F_o| = 50\,000$ and $\sum\big||F_o|-|F_c|\big| = 9500$ that is 19 %. A structure unrelated to the data gives about 0.59, so a refined R of 0.185 is 3.19 times better than random — a reminder that R alone is not a demanding test.

**The honest number.** A model with enough parameters will fit any data, so a few per cent of reflections are set aside before refinement and never used to fit. The **free R** computed on those is the honest figure. A gap of 4 to 6 points between R and R_free is normal; 18.5 against 23.1 is a gap of 4.6. A much larger gap means the model has been over-fitted.

**How spread out each atom is.** The **B-factor** reports the mean-square displacement of an atom, $B=8\pi^2\langle u^2\rangle$, so $B = 40$ Å² is an rms displacement of $\sqrt{40/8\pi^2}=0.71$ Å, and an rms displacement of 0.5 Å is a B of 19.74 Å². A high B is not an error; it means the atom is genuinely mobile, partly occupied, or both, and distinguishing those is part of interpreting a structure rather than something the refinement decides for you.`,
    terms: [
      ['Phase problem', 'A detector records intensities only, so the phases of the structure factors are lost.'],
      ['Electron density map', 'The Fourier transform of the structure factors, into which a model is built.'],
      ['R-factor', 'The fractional disagreement between observed and calculated amplitudes.'],
      ['Free R', 'The R-factor on reflections set aside and never used in refinement.'],
      ['B-factor', 'B = 8π²⟨u²⟩: how spread out an atom’s density is.'],
    ],
    math: [
      [r`R=\frac{\sum\big||F_o|-|F_c|\big|}{\sum|F_o|}`, 'Crystallographic R-factor.'],
      [r`B=8\pi^{2}\langle u^{2}\rangle`, 'B-factor from the mean-square displacement.'],
    ],
    example: {
      title: 'Nineteen per cent',
      q: 'What is R when Σ|Fo| is 50 000 and the summed difference is 9500?',
      a: r`$9500/50000 = 0.19$.`,
    },
    pitfall: ['“A low R means the structure is right.”', 'R can be driven down by adding parameters. Only R_free, computed on reflections the refinement never saw, says whether the model generalises.'],
    extension: ['Why molecular replacement is biased', 'Phases taken from a known model pull the map towards that model, so features absent from it can be hard to see. Omit maps and composite maps exist to test whether a feature is in the data or only in the phases.'],
    checks: [
      { p: 'Σ|Fo| is 50 000 and Σ||Fo| − |Fc|| is 9500. What is R, as a percentage?', hint: 'A ratio of the two sums.', num: 19, tol: 0.2, why: '9500/50000 = 0.19.' },
      { p: 'A B-factor of 40 Å². What is the rms displacement, in Å? Two decimals.', hint: 'B = 8π²u².', num: 0.71, tol: 0.01, why: '√(40/78.96) = 0.712 Å.' },
    ],
    qs: [
      nq('application', 'R is 18.5 % and R_free is 23.1 %. What is the gap, in percentage points? One decimal.', 4.6, 0.05, r`$23.1-18.5=4.6$.`, 'Free R'),
      nq('application', 'What B-factor corresponds to an rms displacement of 0.5 Å? Two decimals.', 19.74, 0.02, r`$8\pi^2\times0.25=19.74$ Å².`, 'B-factor'),
      nq('application', 'A random structure gives R ≈ 0.59. By what factor is a refined R of 0.185 better? Two decimals.', 3.19, 0.02, r`$0.59/0.185=3.189$.`, 'Electron density map'),
      mc('concept', 'Why is there a phase problem at all?', [
        ['A detector counts photons, so it measures |F|² and loses the phase of each structure factor', 'Correct.'],
        ['Phases change too quickly to measure', 'They are static for a given reflection.'],
        ['X-rays have no phase', 'They do; it is simply not recorded.'],
        ['Phases can be calculated from the amplitudes directly', 'Not for a macromolecule, which is why the problem exists.'],
      ], 'Intensity is the squared modulus, and squaring destroys the argument.', 'Phase problem'),
      mc('transfer', 'Why are a few per cent of reflections held out of refinement?', [
        ['So that the fit can be judged on data the model was never adjusted against', 'Correct.'],
        ['Because they are unreliable measurements', 'They are chosen at random, not by quality.'],
        ['To speed up the calculation', 'The saving is negligible.'],
        ['Because they lack phases', 'All reflections lack measured phases.'],
      ], 'A held-out set is the only defence against over-fitting.', 'Free R'),
      mc('interpretation', 'A surface loop refines with B-factors of 90 Å² while the core sits near 20. What does that mean?', [
        ['The loop is genuinely mobile or partly occupied, so its coordinates should not be read as precisely as the core’s', 'Correct.'],
        ['The loop was modelled incorrectly and must be removed', 'High B is information, not necessarily error.'],
        ['The whole structure is unreliable', 'Core and loop differ; that is normal.'],
        ['The resolution is too low to refine B-factors', 'A single B per atom refines at modest resolution.'],
      ], 'B reports spread, and spread is often real.', 'B-factor'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'strb-u3-3-1',
    title: 'Chemical Shift, Coupling and Relaxation',
    core: r`**A nucleus in a field.** A spin-½ nucleus in a field $B_0$ precesses at the **Larmor frequency** $\nu = \gamma B_0$. For a proton γ is 42.58 MHz/T, so a 600 MHz spectrometer runs at $600/42.58 = 14.09$ T. Spectrometers are named by their proton frequency precisely because that, not the field, is what the experiment sees.

**Chemical shift.** The electrons around a nucleus shield it, so its actual frequency differs from the bare value by a few parts per million. Quoting that difference as a **chemical shift** in ppm makes it independent of the field, but converting back matters: a peak at 8.5 ppm on a 600 MHz instrument is 5100 Hz from the reference, and two peaks 0.12 ppm apart are 96 Hz apart at 800 MHz. Higher fields spread the spectrum out in hertz while leaving the ppm values alone, which is the whole reason for building them.

**Coupling.** **Scalar coupling** through bonds splits a signal, and the three-bond coupling $^3J$ between the amide and α protons depends on the intervening torsion through the Karplus relation, so a measured $J$ constrains φ directly. That makes coupling the one NMR observable that reports an angle rather than a distance or an environment.

**Relaxation and size.** A signal decays with time constant $T_2$, and the linewidth at half height is $\Delta\nu = 1/\pi T_2$: a 25 Hz line means $T_2 = 12.73$ ms. $T_2$ falls as a molecule tumbles more slowly, and the rotational **correlation time** rises with size at roughly 0.6 ns per 10 kDa, so a 45 kDa protein tumbles with $\tau_c \approx 2.7$ ns. Bigger protein, slower tumbling, shorter $T_2$, broader lines, worse spectra — which is why NMR structures above about 30 kDa are hard and above 100 kDa exceptional without special tricks.`,
    terms: [
      ['Chemical shift', 'The field-independent frequency offset of a nucleus, in parts per million.'],
      ['Larmor frequency', 'ν = γB₀: the precession frequency of a nucleus in a field.'],
      ['Scalar coupling', 'Splitting transmitted through bonds; ³J reports the intervening torsion.'],
      ['Relaxation', 'The decay of the signal, whose time constant T₂ sets the linewidth.'],
      ['Correlation time', 'The rotational tumbling time, rising with molecular size.'],
    ],
    math: [
      [r`\nu=\gamma B_0,\qquad \Delta\nu(\mathrm{Hz})=\delta(\mathrm{ppm})\times\nu_0(\mathrm{MHz})`, 'Larmor frequency and the ppm-to-hertz conversion.'],
      [r`\Delta\nu_{1/2}=\frac{1}{\pi T_2}`, 'Linewidth from the transverse relaxation time.'],
    ],
    example: {
      title: 'Fourteen tesla',
      q: 'What field does a 600 MHz proton spectrometer run at?',
      a: r`$600/42.58 = 14.09$ T.`,
    },
    pitfall: ['“A higher-field magnet gives larger chemical shifts.”', 'It gives larger separations in hertz. The shifts in ppm are the same, which is the point of using ppm.'],
    extension: ['Why deuteration helps the big cases', 'Most transverse relaxation of a carbon or nitrogen comes from neighbouring protons, so replacing them with deuterium lengthens T₂ and narrows the lines — at the price of losing the very protons whose NOEs give the distances.'],
    checks: [
      { p: 'A peak at 8.5 ppm on a 600 MHz spectrometer. How many Hz from the reference?', hint: 'ppm times the frequency in MHz.', num: 5100, tol: 5, why: '8.5 × 600 = 5100 Hz.' },
      { p: 'The proton gyromagnetic ratio is 42.58 MHz/T. What field gives 600 MHz, in T? Two decimals.', hint: 'Divide.', num: 14.09, tol: 0.01, why: '600/42.58 = 14.091 T.' },
    ],
    qs: [
      nq('application', 'Two peaks are 0.12 ppm apart. How many Hz apart at 800 MHz? One decimal.', 96, 0.5, r`$0.12\times800=96$ Hz.`, 'Chemical shift'),
      nq('application', 'Rotational correlation time rises at about 0.6 ns per 10 kDa. What is τ_c for a 45 kDa protein, in ns? One decimal.', 2.7, 0.05, r`$0.6\times4.5=2.7$ ns.`, 'Correlation time'),
      nq('application', 'A line is 25 Hz wide at half height. What is T₂, in ms? Two decimals.', 12.73, 0.05, r`$1/(\pi\times25)=12.73$ ms.`, 'Relaxation'),
      mc('concept', 'Why are chemical shifts quoted in ppm rather than in hertz?', [
        ['A ppm value is the same on every spectrometer, while the hertz separation scales with the field', 'Correct.'],
        ['Hertz values are too small to measure', 'They are measured routinely.'],
        ['Because ppm is a unit of energy', 'It is a dimensionless ratio.'],
        ['To hide the field strength used', 'The field is always reported.'],
      ], 'Dividing by the carrier frequency removes the instrument.', 'Larmor frequency'),
      mc('transfer', 'A protein is dimerised, doubling its effective mass. What happens to the spectrum?', [
        ['Tumbling slows, T₂ shortens and the lines broaden', 'Correct.'],
        ['Lines narrow, because there is more signal', 'Concentration of signal does not narrow lines.'],
        ['Chemical shifts double', 'Shifts are set by environment, not mass.'],
        ['Nothing changes until 100 kDa', 'The effect is continuous.'],
      ], 'Size, tumbling and linewidth are one chain of consequences.', 'Relaxation'),
      mc('interpretation', 'What does a measured ³J(HN,Hα) of 9 Hz tell you that a chemical shift cannot?', [
        ['It constrains the backbone torsion φ directly, through the Karplus relation', 'Correct.'],
        ['It gives the distance between the two protons', 'That is what an NOE gives.'],
        ['It gives the molecular mass', 'Coupling does not report mass.'],
        ['Nothing a shift does not already say', 'Coupling reports geometry, shift reports environment.'],
      ], 'Coupling is the angular observable.', 'Scalar coupling'),
    ],
  },
  {
    id: 'strb-u3-3-2',
    title: 'NOEs, Restraints and Structure Calculation',
    core: r`**Distances from through-space transfer.** The **nuclear Overhauser effect** transfers magnetisation between nuclei that are close in space whether or not they are bonded, and its intensity falls as $r^{-6}$. That exponent is what makes the measurement useful and what limits it. Two NOEs differing in intensity by a factor of 64 come from distances differing by $64^{1/6}=2.0$; an NOE ten times weaker is only $10^{1/6}=1.47$ times further away. The same steepness means nothing beyond about 5 Å is seen at all.

**Restraints, not coordinates.** An NMR structure is not measured; it is calculated. Each NOE becomes a **distance restraint**, usually a loose bound such as "less than 3.5 Å" rather than a number, and the calculation finds conformations that satisfy all of them along with the covalent geometry. A typical data set has 10 to 15 restraints per residue: 12 per residue over 110 residues is 1320 restraints, against $110\times109/2 = 5995$ residue pairs, so only 22 % of pairs are restrained at all. The rest is filled in by the force field.

**Isotope labelling.** Above about 10 kDa the proton spectrum is hopelessly crowded, so **isotope labelling** with ¹⁵N and ¹³C is needed to spread the peaks into two or three dimensions and to assign them. That requires recombinant expression in labelled medium, which is why NMR is restricted to proteins you can make in *E. coli* in quantity.

**Reading an ensemble.** The result is a **structure ensemble** of perhaps 20 models. Their spread is often described as motion, and sometimes it is; but strictly it is the spread of conformations consistent with the restraints, so a region with few NOEs looks disordered whether it moves or not. If each model has an **RMSD** of 0.6 Å to the mean, two models differ from each other by about $\sqrt2\times0.6=0.85$ Å on average.`,
    terms: [
      ['Nuclear Overhauser effect', 'Through-space magnetisation transfer, with intensity falling as r⁻⁶.'],
      ['Distance restraint', 'A bound on a distance, derived from an NOE, used in the calculation.'],
      ['Isotope labelling', 'Enrichment with ¹⁵N and ¹³C so that spectra can be spread and assigned.'],
      ['Structure ensemble', 'The set of models consistent with the restraints.'],
      ['RMSD', 'Root-mean-square deviation between coordinate sets.'],
    ],
    math: [
      [r`I\propto r^{-6}\ \Rightarrow\ \frac{r_1}{r_2}=\left(\frac{I_2}{I_1}\right)^{1/6}`, 'Distances from NOE intensities.'],
      [r`\mathrm{RMSD}_{\text{pairwise}}\approx\sqrt{2}\,\mathrm{RMSD}_{\text{to mean}}`, 'Pairwise spread from the spread about the mean.'],
    ],
    example: {
      title: 'A factor of sixty-four',
      q: 'Two NOEs differ in intensity by 64. By what factor do the distances differ?',
      a: r`$64^{1/6}=2.0$: the sixth root compresses everything.`,
    },
    pitfall: ['“A wide NMR ensemble shows that the region is flexible.”', 'It shows the region is under-restrained. That is often because it moves, but a rigid region with no measurable NOEs looks exactly the same.'],
    extension: ['Why residual dipolar couplings were such an advance', 'NOEs are local, so errors in local geometry accumulate over a long chain and the relative orientation of two distant domains is poorly fixed. Couplings measured in a weakly aligning medium report orientation relative to a single frame, which pins the global arrangement that distances alone cannot.'],
    checks: [
      { p: 'Two NOEs differ in intensity by a factor of 64. What is the ratio of the distances? Two decimals.', hint: 'The sixth root.', num: 2, tol: 0.01, why: '64^(1/6) = 2.' },
      { p: 'A 110-residue protein with 12 restraints per residue. How many restraints?', hint: 'Multiply.', num: 1320, tol: 1, why: '12 × 110 = 1320.' },
    ],
    qs: [
      nq('application', 'An NOE is ten times weaker than another. By what factor is the distance larger? Two decimals.', 1.47, 0.01, r`$10^{1/6}=1.468$.`, 'Nuclear Overhauser effect'),
      nq('application', 'An ensemble of 20 models has a backbone RMSD to the mean of 0.6 Å. What is the expected pairwise RMSD, in Å? Two decimals.', 0.85, 0.01, r`$\sqrt2\times0.6=0.849$ Å.`, 'RMSD'),
      nq('application', 'A 110-residue protein has 5995 residue pairs and 1320 restraints. What percentage of pairs are restrained? Two decimals.', 22.02, 0.02, r`$1320/5995=0.2202$.`, 'Distance restraint'),
      mc('concept', 'Why is ¹⁵N and ¹³C labelling needed above about 10 kDa?', [
        ['The one-dimensional proton spectrum is too crowded to assign, and labelling allows the peaks to be spread into further dimensions', 'Correct.'],
        ['Unlabelled proteins give no NOEs', 'They give NOEs; they cannot be assigned.'],
        ['Labelling increases the sensitivity of the magnet', 'The magnet is unchanged.'],
        ['It slows the tumbling usefully', 'It does not change tumbling.'],
      ], 'Dispersion, not signal, is the limiting problem.', 'Isotope labelling'),
      mc('transfer', 'An NMR ensemble is tight in the core and wide in a surface loop. What are the two readings?', [
        ['Either the loop genuinely moves, or it simply has too few NOEs to be pinned down', 'Correct, and relaxation data is what separates them.'],
        ['The loop must be flexible', 'That is one reading of two.'],
        ['The calculation failed', 'A wide region is a normal outcome.'],
        ['The core must be wrong', 'A tight core is the expected result.'],
      ], 'Spread measures restraint density as much as motion.', 'Structure ensemble'),
      mc('interpretation', 'Why does the r⁻⁶ dependence both help and hurt?', [
        ['It makes short distances easy to tell apart and makes anything beyond about 5 Å invisible', 'Correct.'],
        ['It only helps, by amplifying every signal', 'It suppresses long-range information.'],
        ['It only hurts, since no distance can be read', 'Short distances are read accurately.'],
        ['It makes all distances equally measurable', 'The opposite.'],
      ], 'A steep function discriminates near and ignores far.', 'Nuclear Overhauser effect'),
    ],
  },
];
