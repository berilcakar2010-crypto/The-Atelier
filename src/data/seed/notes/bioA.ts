import type { NoteSpec } from './build';

const r = String.raw;

/** AP Biology Units 1–4. */
export const bioA: NoteSpec[] = [
  /* ---------------- Unit 1: Chemistry of Life ---------------- */
  {
    id: 'bio-u1-1-1',
    title: 'Water and Hydrogen Bonding',
    core: r`A water molecule is **polar**: oxygen is more electronegative than hydrogen, so it pulls the shared electrons closer and carries a partial negative charge ($\delta^-$), while each hydrogen carries a partial positive charge ($\delta^+$). The bent shape means these charges do not cancel.

Opposite partial charges on neighbouring molecules attract, forming **hydrogen bonds**. Each one is weak, but there are enormous numbers of them, and together they explain water's life-supporting properties: **cohesion** (water sticks to water, giving surface tension and letting xylem pull a continuous column of water up a tree), **adhesion** (water sticks to other polar surfaces, as in capillary action), a **high specific heat** (energy goes into breaking hydrogen bonds before temperature rises, so lakes and bodies resist temperature change), a high heat of vaporisation (evaporative cooling by sweating), and **ice floating** (hydrogen bonds lock molecules into an open lattice that is less dense than liquid water, insulating lakes in winter).`,
    terms: [
      ['Polarity', 'Unequal sharing of electrons in a covalent bond, giving partial charges on the atoms.'],
      ['Hydrogen bond', 'Attraction between a partially positive hydrogen (bonded to O or N) and a partially negative atom on another molecule or another part of the same molecule.'],
      ['Cohesion / adhesion', 'Cohesion: attraction between water molecules. Adhesion: attraction between water and other substances.'],
    ],
    pitfall: ['Hydrogen bonds are the bonds inside a water molecule.', 'The O–H bonds *within* a molecule are polar covalent bonds. Hydrogen bonds form *between* molecules and are much weaker.'],
    checks: [
      {
        p: 'Why can water travel up a narrow xylem vessel against gravity?',
        hint: 'Think about what holds the column together and what attaches it to the walls.',
        choices: ['Cohesion holds the water column together and adhesion attaches it to the vessel walls', 'Water is non-polar, so it moves freely', 'Covalent bonds between water molecules pull it upward', 'Ice forms inside the vessel and pushes water up'],
        correct: 0,
        why: 'Evaporation at the leaves pulls on a continuous column held together by hydrogen bonds (cohesion), and adhesion to the cell walls helps resist gravity.',
      },
    ],
    qs: [
      {
        stem: 'Coastal cities have milder temperature swings than inland cities at the same latitude. Which property of water best explains this?',
        skill: 'application',
        opts: [
          ['High specific heat', 'Correct: the ocean absorbs and releases large amounts of heat with small temperature changes, buffering nearby air.'],
          ['Cohesion', 'Cohesion explains surface tension and water transport, not temperature buffering.'],
          ['Ice is less dense than liquid water', 'This explains why lakes freeze from the top, not why coastal climates are mild.'],
          ['Water is a good solvent', 'Solvent properties do not determine how much temperature changes.'],
        ],
        sol: 'Breaking hydrogen bonds absorbs energy before molecules speed up, so water has a high specific heat and changes temperature slowly.',
        concept: 'Hydrogen bonding gives water a high specific heat',
      },
      {
        stem: 'Which statement correctly describes a hydrogen bond between two water molecules?',
        opts: [
          ['The δ+ hydrogen of one molecule is attracted to the δ− oxygen of another', 'Correct.'],
          ['Two hydrogen atoms share a pair of electrons', 'That describes a covalent bond.'],
          ['An electron is transferred from hydrogen to oxygen of another molecule', 'That would be an ionic interaction; no electron is transferred.'],
          ['The oxygen atoms of two molecules attract each other', 'Both oxygens are δ−, so they repel.'],
        ],
        sol: 'Hydrogen bonds are electrostatic attractions between opposite partial charges on different molecules.',
        concept: 'Hydrogen bonds are intermolecular attractions',
      },
    ],
  },
  {
    id: 'bio-u1-1-2',
    title: 'Elements of Life',
    core: r`Living matter is built mostly from carbon, hydrogen, oxygen and nitrogen, with phosphorus and sulfur in smaller amounts. Organisms must take these elements in from their environment and use them to build macromolecules.

Where the elements end up matters on the exam:
- **Carbon** is the backbone of all biological macromolecules (carbohydrates, lipids, proteins, nucleic acids). It forms four covalent bonds, allowing chains, rings and branches.
- **Nitrogen** is found in proteins (amino groups) and nucleic acids (nitrogenous bases). Plants take it up as nitrate or ammonium; animals get it from food.
- **Phosphorus** is found in nucleic acids (the phosphate backbone), phospholipids and ATP. It is *not* typically found in proteins' basic structure or in carbohydrates.
- **Sulfur** appears in some amino acids (cysteine, methionine), where disulfide bridges help hold protein shape.`,
    terms: [
      ['Macromolecule', 'A large biological molecule, usually a polymer, built from smaller subunits.'],
      ['Organic molecule', 'A molecule containing carbon bonded to hydrogen.'],
    ],
    example: {
      title: 'Tracking radioactive phosphorus',
      q: 'Cells are grown with radioactive ³²P. In which molecules will the label appear?',
      a: 'In DNA and RNA (phosphate backbone), phospholipids in membranes, and ATP. Not in typical amino acids or in glucose.',
    },
    qs: [
      {
        stem: 'A bacterium is grown with ³⁵S (radioactive sulfur). Which molecules will become labelled?',
        skill: 'application',
        opts: [
          ['Proteins', 'Correct: the amino acids cysteine and methionine contain sulfur.'],
          ['DNA', 'DNA contains C, H, O, N and P but no sulfur. (This is why the Hershey–Chase experiment used ³⁵S to label protein.)'],
          ['Phospholipids', 'Phospholipids contain phosphorus, not sulfur.'],
          ['Glucose', 'Carbohydrates contain only C, H and O.'],
        ],
        sol: 'Sulfur is found in the side chains of two amino acids, so it labels proteins.',
        concept: 'Sulfur is found in proteins, phosphorus in nucleic acids',
      },
      {
        stem: 'Which element is found in nucleic acids and proteins but NOT in carbohydrates or fats?',
        opts: [
          ['Nitrogen', 'Correct: amino groups and nitrogenous bases contain N.'],
          ['Carbon', 'All four macromolecule classes contain carbon.'],
          ['Oxygen', 'All four classes contain oxygen.'],
          ['Hydrogen', 'All four classes contain hydrogen.'],
        ],
        sol: 'Carbohydrates and fats are made of C, H and O only. Proteins and nucleic acids also contain N.',
        concept: 'Elemental composition of macromolecules',
      },
    ],
  },
  {
    id: 'bio-u1-1-3',
    title: 'Introduction to Biological Macromolecules',
    core: r`Most macromolecules are **polymers**: long chains of similar subunits called **monomers**.

- **Dehydration synthesis** (condensation) joins two monomers by removing a water molecule: an –OH from one and an –H from the other. A covalent bond forms between them.
- **Hydrolysis** breaks a polymer by adding water across that bond, as in digestion.

| Polymer | Monomer | Bond |
|---|---|---|
| Carbohydrate (polysaccharide) | Monosaccharide | Glycosidic |
| Protein (polypeptide) | Amino acid | Peptide |
| Nucleic acid | Nucleotide | Phosphodiester |

Lipids are the exception: they are not true polymers, though fats are still assembled by dehydration synthesis (glycerol + three fatty acids, releasing three waters).`,
    terms: [
      ['Dehydration synthesis', 'A reaction that joins monomers and releases water.'],
      ['Hydrolysis', 'A reaction that uses water to split a polymer into monomers.'],
    ],
    example: {
      title: 'Counting waters',
      q: 'How many water molecules are released when 10 glucose molecules are joined into a straight chain?',
      a: 'Each new bond releases one water. Ten monomers in a chain have 9 bonds, so 9 water molecules are released.',
    },
    checks: [
      {
        p: 'A polypeptide of 50 amino acids is fully hydrolysed. How many water molecules are used?',
        hint: 'One water per bond broken. How many peptide bonds are in a chain of 50?',
        num: 49,
        tol: 0,
        why: 'A chain of n monomers has n − 1 bonds, so 49 waters are needed.',
      },
    ],
    qs: [
      {
        stem: 'A triglyceride is formed from glycerol and three fatty acids. How many water molecules are released?',
        skill: 'application',
        num: 3,
        tol: 0,
        sol: 'Each fatty acid is attached to glycerol by one ester bond formed by dehydration synthesis: 3 bonds, 3 waters.',
        concept: 'Dehydration synthesis releases one water per bond',
      },
      {
        stem: 'Which process occurs when you digest starch into glucose?',
        opts: [
          ['Hydrolysis of glycosidic bonds', 'Correct: water is added to break each bond.'],
          ['Dehydration synthesis of glycosidic bonds', 'That builds starch rather than breaking it.'],
          ['Hydrolysis of peptide bonds', 'Peptide bonds join amino acids in proteins, not sugars.'],
          ['Formation of hydrogen bonds between glucose molecules', 'Digestion breaks covalent bonds.'],
        ],
        sol: 'Digestion hydrolyses polymers; for starch, the glycosidic bonds between glucose units are broken.',
        concept: 'Hydrolysis breaks polymers',
      },
    ],
  },
  {
    id: 'bio-u1-1-4',
    title: 'Properties of Biological Macromolecules',
    core: r`Each class of macromolecule has a characteristic structure that determines its function.

- **Carbohydrates**: sugars and their polymers. Glucose is fuel; **starch** (plants) and **glycogen** (animals) store glucose; **cellulose** (plant cell walls) and **chitin** (fungal walls, arthropod exoskeletons) are structural. Starch and cellulose are both glucose polymers, but the different glycosidic linkage (α vs β) gives totally different shapes and properties.
- **Lipids**: hydrophobic. **Fats** store energy; **saturated** fatty acids have no C=C double bonds, pack tightly and are solid at room temperature, while **unsaturated** ones have kinks from double bonds and are liquid. **Phospholipids** have a hydrophilic phosphate head and two hydrophobic tails, so they form bilayers. **Steroids** (e.g. cholesterol) are four fused rings.
- **Proteins**: polymers of 20 kinds of amino acids, each with an amino group, a carboxyl group and a distinctive **R group** whose properties (non-polar, polar, charged) drive folding.
- **Nucleic acids**: polymers of nucleotides (sugar + phosphate + nitrogenous base) that store and transmit information.`,
    terms: [
      ['R group', 'The side chain that distinguishes one amino acid from another.'],
      ['Amphipathic', 'Having both a hydrophilic and a hydrophobic region, like a phospholipid.'],
    ],
    pitfall: ['Starch and cellulose are different because they are made of different sugars.', 'Both are made of glucose. They differ in the orientation of the glycosidic bond (α in starch, β in cellulose), which changes the overall shape.'],
    qs: [
      {
        stem: 'Why do phospholipids spontaneously form a bilayer in water?',
        opts: [
          ['Their hydrophobic tails avoid water while their hydrophilic heads face it', 'Correct.'],
          ['Their phosphate groups form covalent bonds with each other', 'The bilayer is held by hydrophobic interactions, not covalent bonds between heads.'],
          ['Their tails are polar and attract water', 'The fatty-acid tails are non-polar.'],
          ['They are steroids and stack in rings', 'Phospholipids are not steroids.'],
        ],
        sol: 'Amphipathic molecules arrange so non-polar tails are shielded from water, giving a bilayer.',
        concept: 'Phospholipids are amphipathic',
      },
      {
        stem: 'A fat is liquid at room temperature. What can you infer about its fatty acids?',
        skill: 'interpretation',
        opts: [
          ['They are unsaturated, with C=C double bonds that kink the chains', 'Correct: kinks stop tight packing, lowering the melting point.'],
          ['They are saturated, with the maximum number of hydrogens', 'Saturated fats pack tightly and are usually solid.'],
          ['They contain nitrogen', 'Fatty acids contain C, H and O.'],
          ['They are joined by peptide bonds', 'Fats use ester linkages.'],
        ],
        sol: 'Double bonds introduce kinks; kinked chains cannot pack closely, so the fat stays liquid.',
        concept: 'Saturation determines packing and melting point',
      },
    ],
  },
  {
    id: 'bio-u1-1-5',
    title: 'Structure and Function of Biological Macromolecules',
    core: r`A protein's function comes from its three-dimensional shape, and that shape is determined by its amino-acid sequence.

1. **Primary structure**: the sequence of amino acids, held by peptide bonds.
2. **Secondary structure**: α-helices and β-pleated sheets, held by hydrogen bonds between backbone atoms (not R groups).
3. **Tertiary structure**: the overall 3-D fold, held by interactions between **R groups**: hydrophobic interactions (non-polar R groups cluster inside), hydrogen bonds, ionic bonds and covalent **disulfide bridges** between cysteines.
4. **Quaternary structure**: two or more polypeptides together (e.g. haemoglobin's four subunits).

Changing one amino acid can change folding and function (sickle-cell haemoglobin: one glutamate→valine swap). Heat, pH and salt can disrupt the weaker interactions and **denature** a protein without breaking peptide bonds.

Nucleic acids also have directionality: each strand has a **5′ end** (phosphate) and **3′ end** (–OH), and new nucleotides are added only to the 3′ end.`,
    terms: [
      ['Denaturation', 'Loss of a protein’s higher-level structure (2°–4°) and therefore its function; the primary sequence stays intact.'],
      ['Disulfide bridge', 'A covalent S–S bond between two cysteine R groups that stabilises tertiary structure.'],
    ],
    pitfall: ['Denaturing a protein breaks it into amino acids.', 'Denaturation unfolds the protein but leaves peptide bonds intact. Breaking peptide bonds is hydrolysis.'],
    qs: [
      {
        stem: 'A mutation replaces a non-polar amino acid in the interior of an enzyme with a charged one. What is the most likely effect?',
        skill: 'application',
        d: 3,
        opts: [
          ['The protein misfolds because the charged R group disrupts hydrophobic packing, possibly changing the active site', 'Correct: tertiary structure depends on R-group interactions.'],
          ['Primary structure is unchanged, so function is unaffected', 'Primary structure *has* changed, and that can alter folding.'],
          ['Peptide bonds near the mutation will break', 'Peptide bonds are not broken by a side-chain change.'],
          ['Only quaternary structure can be affected', 'Tertiary structure depends directly on R groups.'],
        ],
        sol: 'Non-polar R groups cluster away from water inside a protein. A charged R group there is energetically unfavourable and can cause misfolding.',
        concept: 'R-group interactions determine tertiary structure',
      },
      {
        stem: 'Which level of protein structure is stabilised by hydrogen bonds between backbone atoms?',
        opts: [
          ['Secondary', 'Correct: α-helices and β-sheets.'],
          ['Primary', 'Primary structure is the sequence, held by peptide bonds.'],
          ['Tertiary', 'Tertiary structure is mainly R-group interactions.'],
          ['Quaternary', 'Quaternary structure involves interactions between separate polypeptides.'],
        ],
        sol: 'Secondary structure forms from hydrogen bonds between the C=O and N–H groups of the backbone.',
        concept: 'Levels of protein structure',
      },
    ],
  },
  {
    id: 'bio-u1-1-6',
    title: 'Nucleic Acids',
    core: r`DNA and RNA are polymers of **nucleotides**. Each nucleotide has a five-carbon sugar, a phosphate group and a nitrogenous base. Nucleotides are joined by phosphodiester bonds into a **sugar-phosphate backbone** with the bases sticking out.

| | DNA | RNA |
|---|---|---|
| Sugar | Deoxyribose | Ribose (extra –OH on 2′ carbon) |
| Bases | A, T, G, C | A, U, G, C |
| Usual form | Double helix | Single strand |

Bases come in two shapes: **purines** (A, G; two rings) and **pyrimidines** (C, T, U; one ring). In DNA, A pairs with T (two hydrogen bonds) and G pairs with C (three hydrogen bonds), so each pair is one purine + one pyrimidine and the helix has a uniform width. The two strands are **antiparallel**: one runs 5′→3′, the other 3′→5′.`,
    terms: [
      ['Complementary base pairing', 'A–T (A–U in RNA) and G–C pairing by hydrogen bonds.'],
      ['Antiparallel', 'The two strands of a double helix run in opposite 5′→3′ directions.'],
    ],
    example: {
      title: 'Chargaff’s rule',
      q: 'A DNA sample is 30% adenine. What percentage is guanine?',
      a: 'A = T = 30%, so A + T = 60%. G + C = 40%, and G = C, so G = 20%.',
    },
    checks: [
      { p: 'Double-stranded DNA is 18% cytosine. What percentage is thymine?', hint: 'C = G; the rest is shared equally by A and T.', num: 32, tol: 0, why: 'C + G = 36%, so A + T = 64% and T = 32%.' },
    ],
    qs: [
      {
        stem: 'A DNA strand reads 5′-ATGCCG-3′. What is the complementary strand, written 5′→3′?',
        skill: 'application',
        opts: [
          ['5′-CGGCAT-3′', 'Correct: the complement is 3′-TACGGC-5′; read in the 5′→3′ direction it is CGGCAT.'],
          ['5′-TACGGC-3′', 'This is the complement written in the wrong direction; antiparallel strands run opposite ways.'],
          ['5′-UACGGC-3′', 'DNA uses T, not U.'],
          ['5′-ATGCCG-3′', 'This is the original strand.'],
        ],
        sol: 'Pair each base (A–T, G–C) to get 3′-TACGGC-5′, then reverse to write it 5′→3′: CGGCAT.',
        concept: 'Complementary, antiparallel strands',
      },
      {
        stem: 'Which DNA region would separate at the lowest temperature?',
        skill: 'interpretation',
        opts: [
          ['A region rich in A–T pairs', 'Correct: A–T pairs have two hydrogen bonds versus three for G–C.'],
          ['A region rich in G–C pairs', 'G–C pairs have three hydrogen bonds and need more energy to separate.'],
          ['A region rich in purines on both strands', 'Every pair contains one purine; this does not determine stability.'],
          ['All regions separate at the same temperature', 'Base composition changes stability.'],
        ],
        sol: 'Fewer hydrogen bonds per pair means less energy is needed to separate the strands.',
        concept: 'G–C pairs have three hydrogen bonds',
      },
    ],
  },

  /* ---------------- Unit 2: Cell Structure and Function ---------------- */
  {
    id: 'bio-u2-2-1',
    title: 'Subcellular Components',
    core: r`Cells contain structures, many bounded by membranes, that each carry out particular functions.

- **Ribosomes** (all cells): made of rRNA and protein, they synthesise proteins. Free ribosomes make proteins used in the cytosol; ribosomes bound to the rough ER make proteins for membranes, lysosomes or secretion. Ribosomes are not membrane-bound, and their universality is evidence of common ancestry.
- **Endoplasmic reticulum**: rough ER (with ribosomes) folds and modifies proteins; smooth ER makes lipids and detoxifies.
- **Golgi complex**: modifies, sorts and packages proteins into vesicles.
- **Mitochondria**: double membrane; site of most ATP production by cellular respiration.
- **Chloroplasts** (plants, algae): double membrane; site of photosynthesis.
- **Lysosomes** (animal cells): contain hydrolytic enzymes that digest macromolecules and worn-out organelles.
- **Vacuoles**: storage; the large central vacuole of plant cells holds water and maintains turgor pressure.
- **Nucleus**: holds DNA; transcription happens here in eukaryotes.`,
    terms: [
      ['Prokaryote', 'Cell without a nucleus or membrane-bound organelles (bacteria, archaea). Still has ribosomes, plasma membrane, cytoplasm and DNA.'],
      ['Eukaryote', 'Cell with a nucleus and membrane-bound organelles.'],
    ],
    qs: [
      {
        stem: 'A protein is secreted from a pancreatic cell. Which path does it most likely take?',
        skill: 'application',
        opts: [
          ['Rough ER → Golgi → secretory vesicle → plasma membrane', 'Correct: the endomembrane pathway.'],
          ['Free ribosome → cytosol → nucleus', 'Free ribosomes make cytosolic proteins, not secreted ones.'],
          ['Smooth ER → lysosome → plasma membrane', 'Smooth ER makes lipids; lysosomes digest.'],
          ['Golgi → rough ER → mitochondrion', 'The order is reversed and mitochondria are not part of secretion.'],
        ],
        sol: 'Secreted proteins are made on rough-ER ribosomes, modified in the ER and Golgi, then exported in vesicles.',
        concept: 'The endomembrane system',
      },
      {
        stem: 'Which structure is found in all cells, prokaryotic and eukaryotic?',
        opts: [
          ['Ribosomes', 'Correct.'],
          ['Mitochondria', 'Prokaryotes lack mitochondria.'],
          ['Nucleus', 'Prokaryotes lack a nucleus.'],
          ['Golgi complex', 'Prokaryotes lack membrane-bound organelles.'],
        ],
        sol: 'All cells make proteins with ribosomes.',
        concept: 'Ribosomes are universal',
      },
    ],
  },
  {
    id: 'bio-u2-2-2',
    title: 'Cell Structure and Function',
    core: r`Organelle structure is matched to function, and membranes let cells divide work into compartments.

- The **inner mitochondrial membrane** is folded into **cristae**, increasing the surface area for the electron transport chain and ATP synthase. The **matrix** holds Krebs-cycle enzymes.
- In chloroplasts, stacks of **thylakoids** (grana) carry the light-dependent reactions; the surrounding **stroma** holds the Calvin cycle enzymes.
- Lysosomes keep their hydrolytic enzymes in an acidic compartment, protecting the rest of the cell; they also take part in **apoptosis** (programmed cell death).
- The plant central vacuole stores water and ions; its pressure against the cell wall (turgor) keeps plants upright.`,
    terms: [
      ['Cristae', 'Folds of the inner mitochondrial membrane that increase surface area for ATP production.'],
      ['Thylakoid', 'Membrane sac in the chloroplast where light-dependent reactions take place.'],
    ],
    qs: [
      {
        stem: 'Cells from muscle tissue have mitochondria with many more cristae than mitochondria from skin cells. What does this suggest?',
        skill: 'interpretation',
        opts: [
          ['Muscle cells have higher ATP demands, and more cristae provide more surface for the electron transport chain', 'Correct.'],
          ['Muscle cells store more lipid in their mitochondria', 'Cristae are not storage structures.'],
          ['Skin cells photosynthesise instead', 'Animal cells do not photosynthesise.'],
          ['Cristae number is random and unrelated to function', 'Structure is matched to function.'],
        ],
        sol: 'More membrane surface means more electron transport chains and ATP synthases.',
        concept: 'Surface area of membranes increases function',
      },
      {
        stem: 'Where in the chloroplast does the Calvin cycle occur?',
        opts: [
          ['Stroma', 'Correct.'],
          ['Thylakoid membrane', 'The light-dependent reactions occur there.'],
          ['Thylakoid lumen', 'Protons accumulate there during the light reactions.'],
          ['Intermembrane space', 'Not where carbon fixation happens.'],
        ],
        sol: 'The Calvin cycle enzymes (including rubisco) are dissolved in the stroma.',
        concept: 'Compartments in the chloroplast',
      },
    ],
  },
  {
    id: 'bio-u2-2-3',
    title: 'Cell Size',
    core: r`A cell exchanges materials (nutrients in, wastes and heat out) across its surface, but its needs scale with its volume. As a cell grows, volume rises faster than surface area, so the **surface-area-to-volume ratio** (SA:V) falls and exchange becomes too slow. This limits cell size.

For a cube of side $s$: $SA = 6s^2$, $V = s^3$, so $SA/V = 6/s$. Doubling the side halves the ratio. For a sphere of radius $r$: $SA = 4\pi r^2$, $V=\tfrac{4}{3}\pi r^3$, so $SA/V = 3/r$.

Organisms raise effective surface area with folds and projections: microvilli in the gut, root hairs, alveoli in lungs, flattened cells. Large organisms are multicellular, built from many small cells rather than one huge one.`,
    math: [[r`\frac{SA}{V}_{\text{cube}}=\frac{6s^2}{s^3}=\frac{6}{s}`, 'Smaller cells have larger SA:V.']],
    checks: [{ p: 'What is the SA:V ratio of a cube-shaped cell with side 2 µm? (units µm⁻¹)', hint: 'SA = 6s², V = s³.', num: 3, tol: 0.001, why: 'SA = 24 µm², V = 8 µm³, ratio = 3 µm⁻¹.' }],
    qs: [
      {
        stem: 'A spherical cell has radius 3 µm. What is its surface-area-to-volume ratio (µm⁻¹)?',
        skill: 'application',
        num: 1,
        tol: 0.001,
        unit: 'µm⁻¹',
        sol: r`$SA/V = 3/r = 3/3 = 1\ \mu m^{-1}$.`,
        concept: 'SA:V of a sphere is 3/r',
      },
      {
        stem: 'Why are cells that line the small intestine covered in microvilli?',
        opts: [
          ['To increase surface area for absorption without greatly increasing volume', 'Correct.'],
          ['To decrease surface area and reduce water loss', 'Microvilli increase surface area.'],
          ['To store digestive enzymes', 'Microvilli are membrane projections, not storage organelles.'],
          ['To move food along the gut', 'That is done by smooth muscle contraction (peristalsis).'],
        ],
        sol: 'More membrane surface per unit volume speeds up absorption.',
        concept: 'Surface area adaptations',
      },
    ],
  },
  {
    id: 'bio-u2-2-4',
    title: 'Plasma Membranes',
    core: r`The plasma membrane is a **phospholipid bilayer** with proteins embedded in it, described by the **fluid mosaic model**: lipids and many proteins drift laterally, giving a fluid "sea" studded with a mosaic of proteins.

- **Integral (transmembrane) proteins** span the bilayer; their middle regions are hydrophobic and their ends hydrophilic. Many are channels, carriers or receptors.
- **Peripheral proteins** sit on the surface.
- **Cholesterol** (in animal cells) moderates fluidity: it restrains movement at high temperature and prevents tight packing at low temperature.
- **Glycoproteins and glycolipids** carry carbohydrate chains on the outer surface, used in cell recognition.

Unsaturated fatty-acid tails keep membranes more fluid; saturated tails make them more rigid.`,
    terms: [['Fluid mosaic model', 'A membrane is a fluid bilayer of phospholipids in which proteins and other molecules float and move.']],
    qs: [
      {
        stem: 'Fish living in very cold water tend to have membranes with more unsaturated fatty acids. Why?',
        skill: 'application',
        opts: [
          ['Kinked unsaturated tails stop the membrane becoming too rigid in the cold', 'Correct.'],
          ['Unsaturated tails make the membrane less permeable to water', 'This is not the main effect.'],
          ['Unsaturated tails bind more cholesterol, making the membrane solid', 'The aim is to keep fluidity, not reduce it.'],
          ['Unsaturated fatty acids contain more hydrogen', 'Unsaturated tails contain fewer hydrogens.'],
        ],
        sol: 'Double bonds kink the tails, preventing tight packing so the membrane stays fluid at low temperature.',
        concept: 'Fatty-acid saturation affects membrane fluidity',
      },
      {
        stem: 'Which part of a transmembrane protein is in contact with the fatty-acid tails?',
        opts: [
          ['A region rich in non-polar amino acids', 'Correct: hydrophobic R groups interact with hydrophobic tails.'],
          ['A region rich in charged amino acids', 'Charged R groups are found where the protein meets water.'],
          ['The carbohydrate chain', 'Carbohydrate chains face outward into the extracellular fluid.'],
          ['The phosphate heads', 'Phosphate heads are on the surfaces, not in the core.'],
        ],
        sol: 'The interior of the bilayer is hydrophobic, so the protein segment that crosses it is made of non-polar amino acids.',
        concept: 'Membrane proteins are amphipathic',
      },
    ],
  },
  {
    id: 'bio-u2-2-5',
    title: 'Membrane Permeability',
    core: r`The membrane is **selectively permeable**. Whether a substance can cross the lipid bilayer directly depends on its size and polarity:

- Small non-polar molecules (O₂, CO₂, N₂, steroid hormones) diffuse straight through.
- Small polar molecules (water, glycerol) pass slowly; most water moves through **aquaporins**.
- Large polar molecules (glucose) and **ions** (Na⁺, K⁺, Cl⁻) essentially cannot cross the hydrophobic core and need transport proteins.

Plant, fungal and bacterial cells also have a **cell wall** outside the membrane (cellulose, chitin, peptidoglycan respectively). It provides support and resists bursting, but it is fully permeable to small molecules.`,
    terms: [['Selective permeability', 'Some substances cross a membrane more easily than others.']],
    pitfall: ['Water cannot cross the membrane without aquaporins.', 'Some water does diffuse through the bilayer; aquaporins just make it much faster.'],
    qs: [
      {
        stem: 'Rank these from fastest to slowest diffusion through a pure phospholipid bilayer: O₂, glucose, Na⁺.',
        opts: [
          ['O₂ > glucose > Na⁺', 'Correct: small non-polar fastest; charged ions slowest.'],
          ['Na⁺ > O₂ > glucose', 'Ions are strongly excluded by the hydrophobic core.'],
          ['Glucose > O₂ > Na⁺', 'Glucose is large and polar.'],
          ['All diffuse at the same rate', 'Size and polarity matter.'],
        ],
        sol: 'The hydrophobic interior lets small non-polar molecules through and strongly blocks charged ions.',
        concept: 'Size and polarity determine permeability',
      },
      {
        stem: 'An experiment uses potato cores in sucrose solutions. Why does sucrose stay outside the cells while water moves?',
        skill: 'application',
        opts: [
          ['Sucrose is large and polar, so it cannot cross the membrane without a transporter', 'Correct.'],
          ['Sucrose is non-polar and dissolves in the membrane', 'Sucrose is polar.'],
          ['The cell wall blocks sucrose', 'The cell wall is permeable; the membrane is the barrier.'],
          ['Water is pumped in actively', 'Osmosis is passive.'],
        ],
        sol: 'The membrane is permeable to water but not to sucrose, so water moves by osmosis.',
        concept: 'Selective permeability drives osmosis',
      },
    ],
  },
  {
    id: 'bio-u2-2-6',
    title: 'Membrane Transport',
    core: r`**Passive transport** moves substances *down* their concentration gradient and uses no cellular energy: simple diffusion, facilitated diffusion and osmosis.

**Active transport** moves substances *against* their gradient and requires energy, usually ATP, and a carrier protein. The classic example is the **Na⁺/K⁺ pump**, which uses one ATP to move 3 Na⁺ out and 2 K⁺ in, creating the electrochemical gradient that nerve and muscle cells depend on.

Large molecules move in bulk: **endocytosis** (phagocytosis "cell eating", pinocytosis "cell drinking", receptor-mediated endocytosis) brings material in by folding the membrane into vesicles; **exocytosis** fuses vesicles with the membrane to release contents (e.g. neurotransmitters, hormones). Both require energy.`,
    terms: [
      ['Concentration gradient', 'A difference in concentration across a space; substances diffuse from high to low concentration.'],
      ['Active transport', 'Movement against a gradient using energy and a transport protein.'],
    ],
    qs: [
      {
        stem: 'A cell is treated with a poison that stops ATP production. Which process stops first?',
        skill: 'application',
        opts: [
          ['Na⁺/K⁺ pumping', 'Correct: the pump hydrolyses ATP directly.'],
          ['Diffusion of O₂ into the cell', 'Diffusion is passive.'],
          ['Osmosis', 'Osmosis is passive.'],
          ['Facilitated diffusion of glucose through GLUT channels', 'Facilitated diffusion is passive.'],
        ],
        sol: 'Only active transport needs ATP.',
        concept: 'Active transport requires energy',
      },
      {
        stem: 'A white blood cell engulfs a bacterium. Which process is this?',
        opts: [
          ['Phagocytosis', 'Correct.'],
          ['Exocytosis', 'Exocytosis releases material from the cell.'],
          ['Facilitated diffusion', 'A bacterium is far too large for a channel.'],
          ['Osmosis', 'Osmosis is water movement.'],
        ],
        sol: 'Phagocytosis is endocytosis of large particles into a vesicle.',
        concept: 'Bulk transport',
      },
    ],
  },
  {
    id: 'bio-u2-2-7',
    title: 'Facilitated Diffusion',
    core: r`Polar molecules and ions cross the membrane with help from proteins, still moving *down* their gradient without ATP.

- **Channel proteins** form pores. Ion channels are often **gated**: they open in response to a voltage change or a ligand. **Aquaporins** speed water movement.
- **Carrier proteins** bind a specific molecule (e.g. glucose transporter GLUT), change shape, and release it on the other side.

Because there is a limited number of transport proteins, the rate of facilitated diffusion **saturates** at high concentration, unlike simple diffusion, which keeps rising in proportion to the gradient.

Membranes also maintain a **membrane potential**: the inside of a typical animal cell is negative relative to the outside, so ions respond to both concentration and electrical gradients (the *electrochemical* gradient).`,
    terms: [
      ['Channel protein', 'A protein forming a hydrophilic pore through which specific ions or molecules pass.'],
      ['Saturation', 'The maximum rate reached when all transport proteins are occupied.'],
    ],
    qs: [
      {
        stem: 'The rate of glucose uptake into a cell levels off as external glucose concentration rises. What best explains the plateau?',
        skill: 'interpretation',
        opts: [
          ['All the glucose carrier proteins are working at their maximum rate', 'Correct: transporters saturate.'],
          ['Glucose has started to diffuse straight through the bilayer', 'That would increase uptake, not cap it.'],
          ['The cell has run out of ATP', 'Facilitated diffusion does not use ATP.'],
          ['The concentration gradient has reversed', 'External concentration is higher, so the gradient is still inward.'],
        ],
        sol: 'A finite number of carriers gives a maximum rate, like enzyme saturation.',
        concept: 'Carrier-mediated transport saturates',
      },
      {
        stem: 'Which statement about facilitated diffusion is correct?',
        opts: [
          ['It moves substances down their gradient through specific proteins without ATP', 'Correct.'],
          ['It moves substances against their gradient', 'That is active transport.'],
          ['It is used only by non-polar molecules', 'Non-polar molecules cross by simple diffusion.'],
          ['It requires vesicles', 'Vesicles are used in bulk transport.'],
        ],
        sol: 'Facilitated diffusion is passive and protein-mediated.',
        concept: 'Facilitated diffusion is passive',
      },
    ],
  },
  {
    id: 'bio-u2-2-8',
    title: 'Tonicity and Osmoregulation',
    core: r`**Osmosis** is the diffusion of water across a selectively permeable membrane. Water moves from **higher water potential** (ψ) to **lower water potential**: from a dilute (hypotonic) solution to a concentrated (hypertonic) one.

- **Hypotonic** surroundings (lower solute than the cell): water enters. Animal cells may burst (lyse); plant cells become **turgid**, which is healthy.
- **Hypertonic** surroundings: water leaves. Animal cells shrivel (crenate); plant cells **plasmolyse** (membrane pulls away from the wall).
- **Isotonic**: no net water movement.

**Water potential**: $\psi = \psi_S + \psi_P$, measured in bars or MPa. Pure water at atmospheric pressure has ψ = 0. Solutes lower ψ: $\psi_S = -iCRT$, where $i$ is the ionisation constant (1 for sucrose, 2 for NaCl), $C$ the molar concentration, $R = 0.0831$ L·bar/(mol·K), and $T$ the temperature in kelvin. Pressure (e.g. turgor) raises ψ.

Organisms **osmoregulate**: freshwater protists pump water out with contractile vacuoles; kidneys regulate water and salt balance.`,
    math: [[r`\psi_S=-iCRT`, 'Solute potential. R = 0.0831 L·bar/(mol·K); T in kelvin.']],
    example: {
      title: 'Solute potential of a sucrose solution',
      q: 'Calculate ψS for 0.3 M sucrose at 22 °C.',
      a: r`$i=1$, $T=295$ K. $\psi_S = -(1)(0.3)(0.0831)(295) \approx -7.4$ bar.`,
    },
    checks: [
      { p: 'Calculate ψS (in bar) for 0.1 M NaCl at 27 °C (300 K). NaCl dissociates into two ions.', hint: 'i = 2.', num: -4.986, tol: 0.01, why: 'ψS = −(2)(0.1)(0.0831)(300) = −4.99 bar.' },
    ],
    pitfall: ['Water moves toward the side with more water.', 'Water moves toward lower water potential, which usually means *more solute*. Thinking in terms of ψ avoids the confusion.'],
    qs: [
      {
        stem: 'A plant cell with ψ = −0.6 MPa is placed in a solution with ψ = −0.2 MPa. What happens?',
        skill: 'application',
        opts: [
          ['Water enters the cell, which becomes turgid', 'Correct: water moves to lower (more negative) ψ, i.e. into the cell.'],
          ['Water leaves the cell, which plasmolyses', 'Water moves toward the more negative ψ, which is inside.'],
          ['No water moves because the cell wall blocks it', 'The wall is permeable to water.'],
          ['The cell bursts', 'The cell wall prevents bursting.'],
        ],
        sol: 'The solution (−0.2) has higher ψ than the cell (−0.6), so water flows in until pressure potential balances it.',
        concept: 'Water moves from high to low water potential',
      },
      {
        stem: 'Potato cores gain mass in 0.2 M sucrose and lose mass in 0.4 M sucrose. What is the best estimate of the cells’ solute concentration?',
        skill: 'interpretation',
        d: 3,
        opts: [
          ['Between 0.2 M and 0.4 M', 'Correct: the isotonic point lies where the mass change crosses zero.'],
          ['Less than 0.2 M', 'Then the cores would lose mass at 0.2 M.'],
          ['Greater than 0.4 M', 'Then the cores would gain mass at 0.4 M.'],
          ['Exactly 0.2 M', 'At 0.2 M the cores still gained mass, so the cells are more concentrated.'],
        ],
        sol: 'Gain at 0.2 M means the cells are hypertonic to it; loss at 0.4 M means they are hypotonic to it. Isotonic lies between.',
        concept: 'Finding the isotonic point',
      },
    ],
  },
  {
    id: 'bio-u2-2-9',
    title: 'Mechanisms of Transport',
    core: r`Cells combine transport mechanisms. A key idea is **cotransport** (secondary active transport): a pump uses ATP to build a gradient of one ion, and a cotransporter then uses that gradient to move another substance *against* its own gradient.

Example: the **sodium–glucose cotransporter** in intestinal cells lets Na⁺ flow down its gradient into the cell and uses that energy to bring glucose in against its gradient. The Na⁺/K⁺ pump keeps Na⁺ low inside so the system keeps working. In plants, **proton pumps** create an H⁺ gradient that drives sucrose loading into phloem.

Summary of energy use:

| Mechanism | Direction | Energy |
|---|---|---|
| Simple / facilitated diffusion, osmosis | Down gradient | None |
| Primary active transport (pumps) | Against | ATP directly |
| Cotransport | Against (for one substance) | Gradient made by ATP |
| Endo/exocytosis | Bulk | ATP |`,
    terms: [['Cotransport', 'Transport of one substance against its gradient coupled to the movement of another substance down its gradient.']],
    qs: [
      {
        stem: 'A drug blocks the Na⁺/K⁺ pump in intestinal cells. Why does glucose uptake by the sodium–glucose cotransporter eventually stop?',
        skill: 'application',
        d: 3,
        opts: [
          ['Without the pump, the Na⁺ gradient that powers the cotransporter runs down', 'Correct.'],
          ['The cotransporter uses ATP directly', 'It uses the Na⁺ gradient, not ATP.'],
          ['Glucose starts diffusing out through the pump', 'The pump does not carry glucose.'],
          ['Water stops entering the cell', 'Water movement is not what drives glucose uptake.'],
        ],
        sol: 'Secondary active transport depends on the ion gradient that primary active transport maintains.',
        concept: 'Cotransport depends on a gradient made by a pump',
      },
      {
        stem: 'Which type of transport moves sodium ions out of a neuron against their gradient?',
        opts: [
          ['Primary active transport by the Na⁺/K⁺ pump', 'Correct.'],
          ['Facilitated diffusion through Na⁺ channels', 'Channels let Na⁺ flow *into* the cell, down its gradient.'],
          ['Osmosis', 'Osmosis moves water.'],
          ['Simple diffusion through the bilayer', 'Ions cannot cross the bilayer directly.'],
        ],
        sol: 'The pump hydrolyses ATP to move 3 Na⁺ out and 2 K⁺ in.',
        concept: 'Primary active transport',
      },
    ],
  },
  {
    id: 'bio-u2-2-10',
    title: 'Cell Compartmentalization',
    core: r`Internal membranes divide eukaryotic cells into compartments with different chemical environments. This lets incompatible reactions happen at the same time (e.g. digestion in acidic lysosomes while synthesis happens in the neutral cytosol), concentrates enzymes and substrates where they are needed, and increases total membrane surface area for membrane-bound reactions (ER, cristae, thylakoids).

Prokaryotes lack membrane-bound organelles, but they still organise metabolism: reactions happen in the cytoplasm and on the plasma membrane, which carries out respiration and, in photosynthetic bacteria, light capture.`,
    qs: [
      {
        stem: 'Lysosomal enzymes work best at pH 5 and are almost inactive at pH 7.2. How does this protect the cell?',
        skill: 'application',
        opts: [
          ['If a lysosome leaks, its enzymes are largely inactive in the neutral cytosol', 'Correct.'],
          ['The enzymes digest the cytosol only when pH is high', 'The reverse: they work in acid.'],
          ['pH 5 prevents the lysosome from fusing with vesicles', 'pH does not stop fusion.'],
          ['It allows lysosomes to make ATP', 'Lysosomes do not make ATP.'],
        ],
        sol: 'Compartmentalisation plus pH-dependent enzymes limits damage.',
        concept: 'Compartments keep incompatible reactions apart',
      },
      {
        stem: 'Where does cellular respiration’s electron transport take place in a bacterium?',
        opts: [
          ['On the plasma membrane', 'Correct: prokaryotes use their plasma membrane for electron transport.'],
          ['In mitochondria', 'Bacteria have no mitochondria.'],
          ['In the nucleus', 'Bacteria have no nucleus.'],
          ['In lysosomes', 'Bacteria have no lysosomes.'],
        ],
        sol: 'Without internal membranes, the plasma membrane carries the electron transport chain.',
        concept: 'Prokaryotic metabolism happens on the plasma membrane',
      },
    ],
  },
  {
    id: 'bio-u2-2-11',
    title: 'Origins of Cell Compartmentalization',
    core: r`The **endosymbiotic theory** proposes that mitochondria and chloroplasts descend from free-living prokaryotes that were engulfed by an ancestral host cell and became permanent partners.

Evidence:
- Both have a **double membrane** (the inner one from the engulfed cell).
- Both have their own **circular DNA**, like bacteria.
- Both have **70S-type ribosomes** resembling bacterial ribosomes.
- Both divide by a process like **binary fission**.
- Their DNA sequences are most similar to particular bacterial groups (α-proteobacteria for mitochondria, cyanobacteria for chloroplasts).

Other internal membranes, such as the nuclear envelope and ER, are thought to have formed from infoldings of the plasma membrane.`,
    qs: [
      {
        stem: 'Which observation provides the strongest support for the endosymbiotic origin of mitochondria?',
        skill: 'interpretation',
        opts: [
          ['Mitochondria have their own circular DNA and bacteria-like ribosomes', 'Correct.'],
          ['Mitochondria produce ATP', 'Many processes produce ATP; this is not evidence of origin.'],
          ['Mitochondria are found in animal cells', 'They are found in nearly all eukaryotes; this does not show origin.'],
          ['Mitochondria are surrounded by cytoplasm', 'Every organelle is.'],
        ],
        sol: 'Genetic machinery resembling bacteria points to a bacterial ancestor.',
        concept: 'Evidence for endosymbiosis',
      },
      {
        stem: 'How many membranes surround a mitochondrion, and why does endosymbiotic theory predict this number?',
        opts: [
          ['Two: the inner from the engulfed prokaryote, the outer from the host’s engulfing membrane', 'Correct.'],
          ['One: it is the bacterium’s own membrane', 'Mitochondria have two membranes.'],
          ['Three: one from each cell and a cell wall', 'There is no third membrane.'],
          ['None: mitochondria are free in the cytoplasm', 'Mitochondria are membrane-bound.'],
        ],
        sol: 'Engulfment by the host wraps the prokaryote in an extra membrane.',
        concept: 'Double membranes of endosymbiotic organelles',
      },
    ],
  },

  /* ---------------- Unit 3: Cellular Energetics ---------------- */
  {
    id: 'bio-u3-3-1',
    title: 'Enzyme Structure',
    core: r`Enzymes are biological catalysts, almost all proteins. Each has an **active site**, a pocket whose shape and chemical properties (charges, polarity of R groups) are complementary to a specific **substrate**. This explains enzyme **specificity**.

In the **induced-fit** model, the active site is not a rigid lock: binding the substrate causes small changes in the enzyme’s shape that tighten the fit and strain the substrate’s bonds, helping the reaction occur. The enzyme is unchanged at the end and can be reused.

Enzyme names often end in **-ase** and describe the substrate (lactase breaks lactose; DNA polymerase builds DNA).`,
    terms: [
      ['Active site', 'The region of an enzyme where the substrate binds and the reaction is catalysed.'],
      ['Induced fit', 'Substrate binding causes a change in the enzyme’s shape that improves the fit.'],
    ],
    qs: [
      {
        stem: 'Sucrase catalyses the hydrolysis of sucrose but not of lactose, although both are disaccharides. Why?',
        opts: [
          ['The shape and charge of sucrase’s active site only complement sucrose', 'Correct.'],
          ['Lactose is too large to enter any active site', 'Lactase hydrolyses lactose.'],
          ['Sucrase is used up after reacting with sucrose', 'Enzymes are not consumed.'],
          ['Lactose has no glycosidic bond', 'Lactose has a glycosidic bond.'],
        ],
        sol: 'Specificity comes from the complementary shape and chemistry of the active site.',
        concept: 'Enzyme specificity',
      },
      {
        stem: 'A mutation changes an amino acid far from the active site, yet enzyme activity drops sharply. What is the best explanation?',
        skill: 'interpretation',
        d: 3,
        opts: [
          ['The change alters folding, which changes the shape of the active site', 'Correct: tertiary structure depends on the whole sequence.'],
          ['Only amino acids in the active site affect activity', 'Distant residues contribute to the fold.'],
          ['The enzyme becomes a substrate', 'There is no reason for this.'],
          ['The mutation breaks the enzyme’s peptide bonds', 'A substitution does not break peptide bonds.'],
        ],
        sol: 'Amino acids anywhere can influence how the protein folds and therefore active-site shape.',
        concept: 'Structure determines function',
      },
    ],
  },
  {
    id: 'bio-u3-3-3',
    title: 'Environmental Impacts on Enzyme Function',
    core: r`Enzyme activity depends on conditions that affect molecular motion and enzyme shape.

- **Temperature**: raising temperature increases collisions between enzyme and substrate, so the rate rises, up to an **optimum**. Above it, bonds that hold tertiary structure break, the active site changes shape and the enzyme **denatures**; the rate drops steeply. Human enzymes typically peak near 37 °C, while those from thermophilic bacteria can peak above 70 °C.
- **pH**: changes the charges on R groups, disrupting ionic and hydrogen bonds and the active site. Pepsin (stomach) peaks near pH 2; trypsin (small intestine) near pH 8.
- **Substrate concentration**: rate rises then levels off when active sites are saturated.
- **Inhibitors**: **competitive** inhibitors resemble the substrate and bind the active site (overcome by adding more substrate). **Noncompetitive (allosteric)** inhibitors bind elsewhere and change the enzyme’s shape (cannot be overcome by more substrate).

Some denaturation is reversible if conditions return to normal; often it is not.`,
    terms: [
      ['Optimum', 'The condition (temperature, pH) at which an enzyme’s rate is highest.'],
      ['Allosteric site', 'A site other than the active site where a regulatory molecule binds.'],
    ],
    pitfall: ['Cold denatures enzymes.', 'Low temperature slows reactions because molecules collide less often and with less energy; the enzyme is usually not denatured and recovers when warmed.'],
    connect: ['Try the Catalase Foam Tower in the Laboratory to see the temperature curve with your own data.', ['bio-u3-enzyme-catalysis']],
    qs: [
      {
        stem: 'Adding a large excess of substrate restores the reaction rate in the presence of an inhibitor. What type of inhibitor is it?',
        skill: 'interpretation',
        opts: [
          ['Competitive', 'Correct: substrate outcompetes it for the active site.'],
          ['Noncompetitive', 'A noncompetitive inhibitor changes the enzyme’s shape; extra substrate cannot fix that.'],
          ['Irreversible covalent', 'Irreversible inhibition cannot be reversed by substrate.'],
          ['A cofactor', 'Cofactors help enzymes; they do not inhibit.'],
        ],
        sol: 'Competitive inhibitors compete for the active site, so high [S] wins.',
        concept: 'Competitive inhibition is overcome by more substrate',
      },
      {
        stem: 'An enzyme from a hot-spring bacterium is tested at 30 °C, 60 °C and 90 °C. Activity is highest at 90 °C. What is the most reasonable conclusion?',
        skill: 'application',
        opts: [
          ['The enzyme’s structure is stable at high temperature, giving an optimum near or above 90 °C', 'Correct.'],
          ['Enzymes always work best at 90 °C', 'Optima depend on the organism.'],
          ['The enzyme was denatured at 30 °C', 'Low temperature slows rather than denatures.'],
          ['The enzyme is not a protein', 'Thermostable enzymes are proteins with extra stabilising bonds.'],
        ],
        sol: 'Thermophile enzymes have more stabilising interactions and higher optima.',
        concept: 'Optima reflect environment',
      },
    ],
  },
  {
    id: 'bio-u3-3-4',
    title: 'Cellular Energy',
    core: r`Living things obey the laws of thermodynamics. Energy cannot be created or destroyed, and every energy transfer loses some energy as heat, increasing entropy. Organisms stay highly ordered only by continually taking in energy (sunlight or food).

Cells couple reactions: an **exergonic** reaction (releases free energy, $\Delta G<0$) drives an **endergonic** one ($\Delta G>0$). The common currency is **ATP**: hydrolysing ATP to ADP + Pᵢ releases energy, and transferring the phosphate to another molecule (phosphorylation) makes it more reactive. Cells regenerate ATP using energy from respiration or photosynthesis.

Metabolic **pathways** are sequences of enzyme-catalysed steps. They are often regulated by **feedback inhibition**, where the final product inhibits an early enzyme.`,
    terms: [
      ['Exergonic', 'A reaction that releases free energy (ΔG < 0); spontaneous.'],
      ['Endergonic', 'A reaction that requires free energy (ΔG > 0).'],
      ['Energy coupling', 'Using energy from an exergonic reaction to drive an endergonic one.'],
    ],
    qs: [
      {
        stem: 'Building a protein from amino acids is endergonic. How does a cell make it happen?',
        opts: [
          ['It couples the reaction to ATP hydrolysis', 'Correct.'],
          ['It raises the temperature until the reaction is spontaneous', 'Cells do not rely on heating.'],
          ['It uses enzymes to make ΔG negative', 'Enzymes lower activation energy but do not change ΔG.'],
          ['It waits for the reaction to happen spontaneously', 'Endergonic reactions are not spontaneous.'],
        ],
        sol: 'Energy coupling with ATP hydrolysis drives endergonic processes.',
        concept: 'Energy coupling',
      },
      {
        stem: 'Why does a food chain rarely have more than four or five levels?',
        skill: 'application',
        opts: [
          ['Each energy transfer loses much energy as heat, so little reaches the top levels', 'Correct: the second law of thermodynamics.'],
          ['Top predators cannot digest prey', 'Not the reason.'],
          ['Energy is destroyed at each level', 'Energy is never destroyed; it is converted to heat.'],
          ['Producers make too much energy', 'The limit is loss, not excess.'],
        ],
        sol: 'Only about 10% of energy passes from one level to the next; most is lost as heat.',
        concept: 'Energy transfer is inefficient',
      },
    ],
  },
  {
    id: 'bio-u3-3-5',
    title: 'Photosynthesis',
    core: r`Photosynthesis converts light energy into chemical energy stored in sugar:
$$6\,CO_2 + 6\,H_2O \xrightarrow{\text{light}} C_6H_{12}O_6 + 6\,O_2$$

**Light-dependent reactions** (thylakoid membranes):
1. Light excites electrons in chlorophyll in **photosystem II**. To replace them, water is split (**photolysis**), releasing O₂ and H⁺.
2. Electrons pass down an **electron transport chain**; their energy pumps H⁺ into the thylakoid lumen.
3. In **photosystem I** they are re-energised and used to reduce NADP⁺ to **NADPH**.
4. H⁺ flows back to the stroma through **ATP synthase**, making **ATP** (chemiosmosis).

**Calvin cycle** (stroma): the enzyme **rubisco** fixes CO₂ onto RuBP; ATP and NADPH from the light reactions reduce the products to G3P, some of which is used to make glucose, and the rest regenerates RuBP.

Photosynthesis first evolved in prokaryotes (cyanobacteria); their oxygen changed Earth’s atmosphere.`,
    terms: [
      ['Photolysis', 'Splitting of water by light-driven reactions, releasing O₂, H⁺ and electrons.'],
      ['Chemiosmosis', 'ATP synthesis driven by H⁺ flowing down its gradient through ATP synthase.'],
      ['Carbon fixation', 'Incorporating inorganic CO₂ into an organic molecule (by rubisco).'],
    ],
    pitfall: ['The O₂ released by plants comes from CO₂.', 'Isotope experiments show the oxygen comes from water split in photosystem II.'],
    qs: [
      {
        stem: 'Plants are given water containing the heavy isotope ¹⁸O. Where does the ¹⁸O appear?',
        skill: 'application',
        opts: [
          ['In the O₂ released', 'Correct: water is split in photolysis.'],
          ['In the glucose produced', 'The oxygen in glucose comes from CO₂.'],
          ['In ATP', 'ATP’s oxygens are not supplied by photolysis.'],
          ['Nowhere: water is not used', 'Water supplies electrons and is split.'],
        ],
        sol: 'Photolysis of water releases its oxygen as O₂.',
        concept: 'O₂ comes from water',
      },
      {
        stem: 'A drug makes the thylakoid membrane leaky to H⁺. Which process is directly affected?',
        skill: 'interpretation',
        d: 3,
        opts: [
          ['ATP synthesis, because the H⁺ gradient that drives ATP synthase is lost', 'Correct.'],
          ['Absorption of light by chlorophyll', 'Pigments still absorb light.'],
          ['Carbon fixation by rubisco, directly', 'Rubisco is affected only later, through lack of ATP.'],
          ['Photolysis of water stops immediately', 'Photolysis is driven by light, not the gradient.'],
        ],
        sol: 'Chemiosmosis requires an intact proton gradient across the thylakoid membrane.',
        concept: 'Chemiosmosis needs a proton gradient',
      },
    ],
  },
  {
    id: 'bio-u3-3-6',
    title: 'Cellular Respiration',
    core: r`Cellular respiration releases energy stored in glucose and captures it as ATP:
$$C_6H_{12}O_6 + 6\,O_2 \rightarrow 6\,CO_2 + 6\,H_2O + \text{energy (ATP + heat)}$$

1. **Glycolysis** (cytosol): glucose → 2 pyruvate, net 2 ATP and 2 NADH. No O₂ needed.
2. **Pyruvate oxidation** (mitochondrial matrix): pyruvate → acetyl-CoA + CO₂, making NADH.
3. **Krebs (citric acid) cycle** (matrix): acetyl-CoA is oxidised to CO₂, producing NADH, FADH₂ and a little ATP.
4. **Oxidative phosphorylation** (inner membrane): NADH and FADH₂ give electrons to the **electron transport chain**; energy released pumps H⁺ into the intermembrane space. **O₂ is the final electron acceptor**, forming water. H⁺ flows back through ATP synthase, making most of the ATP (chemiosmosis).

Without O₂, the chain stops. Cells can still make a little ATP by glycolysis if they regenerate NAD⁺ by **fermentation**: pyruvate → lactate (animals, some bacteria) or ethanol + CO₂ (yeast).`,
    terms: [
      ['Electron transport chain', 'Membrane proteins that pass electrons along, using the energy to pump protons.'],
      ['Fermentation', 'Anaerobic regeneration of NAD⁺ from NADH so glycolysis can continue.'],
    ],
    qs: [
      {
        stem: 'Cyanide blocks the last protein of the electron transport chain. Why does ATP production collapse?',
        skill: 'application',
        opts: [
          ['Electrons cannot be passed to O₂, so the chain stops pumping H⁺ and ATP synthase loses its gradient', 'Correct.'],
          ['Glycolysis is blocked directly', 'Glycolysis can continue, but makes little ATP.'],
          ['Cyanide destroys glucose', 'Not its mechanism.'],
          ['ATP synthase starts pumping protons out', 'This is not what cyanide does.'],
        ],
        sol: 'Stopping electron flow stops proton pumping and therefore chemiosmotic ATP synthesis.',
        concept: 'O₂ is the final electron acceptor',
      },
      {
        stem: 'Why must yeast ferment glucose to ethanol when oxygen is absent?',
        opts: [
          ['To regenerate NAD⁺ so glycolysis can keep producing ATP', 'Correct.'],
          ['To produce extra ATP from ethanol', 'Fermentation itself makes no ATP.'],
          ['To make oxygen', 'Fermentation does not produce O₂.'],
          ['To store energy as CO₂', 'CO₂ is a waste product.'],
        ],
        sol: 'Glycolysis needs NAD⁺; fermentation recycles NADH back to NAD⁺.',
        concept: 'Purpose of fermentation',
      },
    ],
  },
  {
    id: 'bio-u3-3-7',
    title: 'Fitness',
    core: r`Variation in molecules within a population can affect how well individuals survive and reproduce in a given environment, which is their **fitness**. Cellular energetics provides examples:

- Different forms of **chlorophyll and accessory pigments** let organisms absorb different wavelengths; algae in deep water use pigments that capture the blue-green light that reaches them.
- Variation in **membrane lipid composition** helps organisms keep membranes fluid across different temperatures.
- Some organisms have alternative pathways, such as uncoupling proteins in brown fat that let protons leak back without making ATP, releasing heat (useful for hibernating mammals and newborns).

Greater molecular variation in a population increases the chance that some individuals will cope with environmental change.`,
    terms: [['Fitness', 'An organism’s ability to survive and reproduce, relative to others in its population.']],
    qs: [
      {
        stem: 'Brown fat cells contain proteins that let H⁺ leak across the inner mitochondrial membrane without passing through ATP synthase. What is the advantage for a hibernating mammal?',
        skill: 'application',
        d: 3,
        opts: [
          ['The energy of the proton gradient is released as heat, keeping the animal warm', 'Correct.'],
          ['More ATP is made per glucose', 'Less ATP is made; the energy becomes heat.'],
          ['Oxygen is no longer needed', 'The electron transport chain still uses O₂.'],
          ['Glycolysis is stopped to save glucose', 'Not the effect.'],
        ],
        sol: 'Uncoupling converts gradient energy to heat (non-shivering thermogenesis).',
        concept: 'Molecular variation can increase fitness',
      },
      {
        stem: 'Why does variation in molecules within a population matter for survival?',
        opts: [
          ['It increases the chance that some individuals can survive changes in the environment', 'Correct.'],
          ['It guarantees all individuals survive', 'Variation does not guarantee survival.'],
          ['It prevents natural selection', 'Variation is what selection acts on.'],
          ['It only matters for bacteria', 'It matters for all organisms.'],
        ],
        sol: 'Variation is the raw material for natural selection and resilience.',
        concept: 'Variation and fitness',
      },
    ],
  },

  /* ---------------- Unit 4: Cell Communication and Cell Cycle ---------------- */
  {
    id: 'bio-u4-4-1',
    title: 'Cell Communication',
    core: r`Cells communicate by chemical signals (**ligands**) that bind specific receptors. Communication can be:

- **Direct contact**: through cell junctions (gap junctions in animals, plasmodesmata in plants) or by surface molecules touching, as when immune cells present antigens.
- **Short-distance (paracrine)**: local regulators diffuse to nearby cells. Neurotransmitters crossing a synapse are a special case (synaptic signalling).
- **Long-distance (endocrine)**: hormones travel in the blood (animals) or vascular tissue (plants) to distant targets.

Bacteria use **quorum sensing**: each cell releases a signal molecule, and when the population is dense enough, the concentration triggers coordinated behaviour such as biofilm formation or bioluminescence.`,
    terms: [
      ['Ligand', 'A signalling molecule that binds a specific receptor.'],
      ['Quorum sensing', 'Bacterial cell-to-cell signalling that depends on population density.'],
    ],
    qs: [
      {
        stem: 'Insulin is released from the pancreas and acts on muscle and liver cells. This is an example of',
        opts: [
          ['endocrine (long-distance) signalling', 'Correct: a hormone carried in blood.'],
          ['direct contact signalling', 'Pancreas and muscle cells are not touching.'],
          ['synaptic signalling', 'Insulin is not a neurotransmitter.'],
          ['quorum sensing', 'That is bacterial density-dependent signalling.'],
        ],
        sol: 'Hormones travelling in the bloodstream to distant targets are endocrine signals.',
        concept: 'Types of signalling',
      },
      {
        stem: 'Bacteria glow only when they are at high density. Which mechanism best explains this?',
        skill: 'interpretation',
        opts: [
          ['Quorum sensing: a secreted signal reaches a threshold concentration only at high density', 'Correct.'],
          ['Each cell glows randomly', 'The glow is coordinated.'],
          ['Hormones from the host trigger glowing', 'The behaviour is controlled by the bacteria themselves.'],
          ['Gap junctions connect the bacteria', 'Bacteria do not form gap junctions.'],
        ],
        sol: 'Signal concentration tracks cell density; above a threshold it switches on genes.',
        concept: 'Quorum sensing',
      },
    ],
  },
  {
    id: 'bio-u4-4-2',
    title: 'Introduction to Signal Transduction',
    core: r`Signal transduction converts an extracellular signal into a cellular response in three stages:

1. **Reception**: the ligand binds a receptor, changing its shape. Polar (hydrophilic) ligands bind **membrane receptors** (e.g. G protein–coupled receptors, receptor tyrosine kinases, ligand-gated ion channels). Non-polar ligands such as steroid hormones cross the membrane and bind **intracellular receptors**.
2. **Transduction**: the receptor activates a relay of molecules, often a **phosphorylation cascade** of protein kinases, or production of **second messengers** such as cyclic AMP (cAMP) or Ca²⁺. Each step can **amplify** the signal.
3. **Response**: changes in gene expression, enzyme activity, cell shape, or cell division.

The ligand itself usually never enters the cell; the information is passed on by changes in protein shape.`,
    terms: [
      ['Second messenger', 'Small, non-protein molecule (e.g. cAMP, Ca²⁺) that relays a signal inside the cell.'],
      ['Protein kinase', 'An enzyme that transfers a phosphate from ATP to a protein, often activating it.'],
    ],
    qs: [
      {
        stem: 'Testosterone is a steroid. Where is its receptor most likely found?',
        skill: 'application',
        opts: [
          ['Inside the cell (cytoplasm or nucleus)', 'Correct: non-polar steroids cross the membrane.'],
          ['On the outer surface of the plasma membrane only', 'Polar ligands need surface receptors; steroids do not.'],
          ['In the cell wall', 'Animal cells have no cell wall.'],
          ['In the extracellular fluid', 'Receptors are part of the responding cell.'],
        ],
        sol: 'Lipid-soluble hormones diffuse through the bilayer and bind intracellular receptors.',
        concept: 'Receptor location depends on ligand polarity',
      },
      {
        stem: 'One adrenaline molecule can lead to the release of millions of glucose molecules from liver glycogen. What explains this?',
        skill: 'interpretation',
        opts: [
          ['Amplification: each enzyme in the cascade activates many molecules of the next', 'Correct.'],
          ['Adrenaline is broken into millions of pieces', 'The hormone is not split up.'],
          ['Each adrenaline molecule binds millions of receptors', 'One ligand binds one receptor.'],
          ['Glucose is made from adrenaline', 'Glucose comes from glycogen.'],
        ],
        sol: 'Cascades multiply the signal at each step.',
        concept: 'Signal amplification',
      },
    ],
  },
  {
    id: 'bio-u4-4-3',
    title: 'Signal Transduction',
    core: r`Typical pathways:

- **G protein–coupled receptor (GPCR)**: ligand binds → receptor activates a G protein (GDP swapped for GTP) → G protein activates **adenylyl cyclase** → ATP converted to **cAMP** → cAMP activates **protein kinase A** → phosphorylation of target proteins. Adrenaline acting on liver cells uses this route to break down glycogen.
- **Receptor tyrosine kinase**: ligand binding causes two receptors to pair (dimerise) and phosphorylate each other, activating relay proteins such as Ras and a kinase cascade. Many growth factors act this way, so faulty receptors can cause uncontrolled division.
- **Ligand-gated ion channel**: a neurotransmitter opens a channel, letting ions (e.g. Na⁺, Ca²⁺) flow and changing membrane potential.

Responses are switched off by phosphatases (remove phosphates), GTP hydrolysis by the G protein, and enzymes that break down second messengers (phosphodiesterase converts cAMP to AMP).`,
    terms: [['Phosphatase', 'Enzyme that removes phosphate groups from proteins, reversing kinase action.']],
    qs: [
      {
        stem: 'A drug blocks phosphodiesterase, the enzyme that breaks down cAMP. What happens after a brief adrenaline signal?',
        skill: 'application',
        d: 3,
        opts: [
          ['cAMP stays high and the response lasts longer than normal', 'Correct.'],
          ['No response occurs because cAMP cannot be made', 'Phosphodiesterase breaks down cAMP; it does not make it.'],
          ['The receptor stops binding adrenaline', 'The receptor is unaffected.'],
          ['Protein kinase A is destroyed', 'It remains active while cAMP is present.'],
        ],
        sol: 'Blocking the off-switch prolongs the signal.',
        concept: 'Turning signals off',
      },
      {
        stem: 'What is the immediate role of adenylyl cyclase in a GPCR pathway?',
        opts: [
          ['To convert ATP into cAMP', 'Correct.'],
          ['To phosphorylate the receptor', 'That is not its job.'],
          ['To open an ion channel', 'Not in this pathway.'],
          ['To transport the ligand into the cell', 'The ligand stays outside.'],
        ],
        sol: 'Activated adenylyl cyclase makes the second messenger cAMP.',
        concept: 'Second messengers',
      },
    ],
  },
  {
    id: 'bio-u4-4-4',
    title: 'Changes in Signal Transduction Pathways',
    core: r`Mutations or chemicals that change any protein in a pathway can change the cell’s response.

- A receptor that is **always active** (even without ligand) can drive constant signalling. Many cancers involve permanently active growth-factor pathways, e.g. a mutated Ras protein that cannot hydrolyse GTP.
- A receptor that **cannot bind its ligand**, or a missing relay protein, blocks the response. Type 2 diabetes involves reduced response of cells to insulin.
- Toxins can lock a pathway on: **cholera toxin** keeps a G protein active, so intestinal cells keep making cAMP and pump out chloride and water, causing severe diarrhoea.
- Drugs exploit this: many medicines are receptor agonists (mimic the ligand) or antagonists (block the receptor).`,
    qs: [
      {
        stem: 'A Ras mutation prevents Ras from hydrolysing GTP. What is the likely effect on a cell?',
        skill: 'application',
        opts: [
          ['Ras stays active, so growth signals continue without growth factor and the cell may divide uncontrollably', 'Correct.'],
          ['The cell can no longer respond to growth factors', 'Ras would be stuck on, not off.'],
          ['The receptor becomes unable to bind its ligand', 'The receptor is upstream and unchanged.'],
          ['The cell dies immediately', 'Not the expected outcome.'],
        ],
        sol: 'GTP-bound Ras is active; failure to hydrolyse GTP locks it on.',
        concept: 'Mutations that lock pathways on',
      },
      {
        stem: 'A drug binds a receptor without activating it, preventing the normal ligand from binding. This drug is',
        opts: [
          ['an antagonist', 'Correct.'],
          ['an agonist', 'An agonist activates the receptor.'],
          ['a second messenger', 'Second messengers act inside the cell.'],
          ['a kinase', 'Kinases phosphorylate proteins.'],
        ],
        sol: 'Antagonists block receptors; agonists mimic the ligand.',
        concept: 'Agonists and antagonists',
      },
    ],
  },
  {
    id: 'bio-u4-4-5',
    title: 'Feedback',
    core: r`Organisms maintain internal conditions (homeostasis) mainly through **negative feedback**: a change triggers a response that *reverses* the change.

- Blood glucose rises after a meal → pancreas releases **insulin** → cells take up glucose and the liver stores glycogen → glucose falls. When glucose drops, **glucagon** stimulates glycogen breakdown.
- Body temperature rises → sweating and vasodilation → temperature falls.

**Positive feedback** *amplifies* a change, driving a process to completion:
- During childbirth, stretching of the cervix causes **oxytocin** release, which strengthens contractions, causing more stretching, until birth.
- Ripening fruit releases **ethylene**, which speeds ripening in itself and neighbours.
- Blood clotting: activated platelets release chemicals that activate more platelets.

Failure of feedback causes disease: diabetes is a failure of glucose regulation.`,
    terms: [
      ['Negative feedback', 'A response that counteracts a change, returning a variable to its set point.'],
      ['Positive feedback', 'A response that reinforces a change.'],
    ],
    qs: [
      {
        stem: 'Which is an example of positive feedback?',
        opts: [
          ['Oxytocin release increasing uterine contractions during birth', 'Correct.'],
          ['Insulin lowering blood glucose after a meal', 'Negative feedback.'],
          ['Shivering when body temperature drops', 'Negative feedback: it restores temperature.'],
          ['ADH reducing urine volume when dehydrated', 'Negative feedback.'],
        ],
        sol: 'Positive feedback amplifies the original stimulus.',
        concept: 'Positive vs negative feedback',
      },
      {
        stem: 'In type 1 diabetes the pancreas makes little insulin. What happens to blood glucose after a meal, and why?',
        skill: 'application',
        opts: [
          ['It stays high, because the negative-feedback signal that tells cells to take up glucose is missing', 'Correct.'],
          ['It falls quickly, because glucagon takes over', 'Glucagon raises glucose.'],
          ['It is unaffected, because cells take up glucose without signals', 'Most uptake into muscle and fat is insulin-dependent.'],
          ['It falls, because the liver stores more glycogen', 'Storage is stimulated by insulin, which is missing.'],
        ],
        sol: 'Without insulin the loop cannot bring glucose back down.',
        concept: 'Disruption of feedback',
      },
    ],
  },
  {
    id: 'bio-u4-4-6',
    title: 'Cell Cycle',
    core: r`The eukaryotic cell cycle has two main parts:

- **Interphase** (most of the cycle): **G₁** (growth, normal functions), **S** (DNA replication: each chromosome becomes two identical sister chromatids), **G₂** (growth and preparation for division). Some cells leave the cycle into **G₀**, a non-dividing state (most nerve cells).
- **M phase**: **mitosis** (division of the nucleus) followed by **cytokinesis** (division of the cytoplasm).

Mitosis stages: **prophase** (chromosomes condense, spindle forms), **metaphase** (chromosomes line up at the middle), **anaphase** (sister chromatids separate to opposite poles), **telophase** (nuclear envelopes reform). Animal cells pinch in with a cleavage furrow; plant cells build a cell plate.

Mitosis produces two genetically identical diploid cells, used for growth, tissue repair and asexual reproduction.`,
    terms: [
      ['Sister chromatids', 'The two identical copies of a chromosome joined at the centromere after S phase.'],
      ['Cytokinesis', 'Division of the cytoplasm to form two cells.'],
    ],
    checks: [
      { p: 'A human cell has 46 chromosomes in G₁. How many chromatids does it have in G₂?', hint: 'S phase doubles the DNA but the chromosome count stays the same.', num: 92, tol: 0, why: '46 chromosomes, each with 2 sister chromatids, gives 92 chromatids.' },
    ],
    qs: [
      {
        stem: 'The DNA content of a cell (in arbitrary units) is 2 in G₁. What is it in G₂ and in each daughter cell after mitosis?',
        skill: 'application',
        opts: [
          ['4 in G₂; 2 in each daughter cell', 'Correct: S phase doubles DNA; mitosis halves it between two cells.'],
          ['2 in G₂; 1 in each daughter cell', 'DNA doubles in S phase.'],
          ['4 in G₂; 4 in each daughter cell', 'The DNA is shared between two cells.'],
          ['8 in G₂; 4 in each daughter cell', 'DNA doubles only once per cycle.'],
        ],
        sol: 'Replication doubles DNA (2 → 4); mitosis distributes it equally (4 → 2 + 2).',
        concept: 'DNA content through the cycle',
      },
      {
        stem: 'In which stage do sister chromatids separate?',
        opts: [
          ['Anaphase', 'Correct.'],
          ['Metaphase', 'They line up but do not separate.'],
          ['Prophase', 'Chromosomes condense.'],
          ['S phase', 'Chromatids are formed, not separated.'],
        ],
        sol: 'Cohesion between sister chromatids is cut in anaphase and they move to opposite poles.',
        concept: 'Stages of mitosis',
      },
    ],
  },
  {
    id: 'bio-u4-4-7',
    title: 'Regulation of the Cell Cycle',
    core: r`**Checkpoints** stop the cycle if conditions are wrong:
- **G₁ checkpoint**: is the cell big enough, are nutrients and growth factors present, is DNA undamaged? If not, the cell may enter G₀.
- **G₂ checkpoint**: has DNA been replicated completely and correctly?
- **M (spindle) checkpoint**: are all chromosomes attached to the spindle before anaphase?

The cycle is driven by **cyclins**, proteins whose concentration rises and falls, and **cyclin-dependent kinases (CDKs)**, which are active only when bound to cyclin. Cyclin–CDK complexes (such as MPF) phosphorylate targets that push the cell into the next phase.

**Cancer** results from loss of control: mutations in **proto-oncogenes** (which promote division) can make them overactive **oncogenes**, and mutations in **tumour-suppressor genes** such as *p53* (which halt the cycle or trigger apoptosis when DNA is damaged) remove the brakes. **Apoptosis** is programmed cell death that removes damaged or unneeded cells.`,
    terms: [
      ['Cyclin', 'Regulatory protein whose levels cycle and which activates CDKs.'],
      ['Tumour-suppressor gene', 'Gene whose product inhibits division or triggers repair/apoptosis; loss of function contributes to cancer.'],
    ],
    qs: [
      {
        stem: 'A cell has a mutation that inactivates p53. What is the most likely consequence?',
        skill: 'application',
        opts: [
          ['Cells with damaged DNA continue dividing instead of stopping or undergoing apoptosis', 'Correct.'],
          ['The cell cannot replicate DNA', 'p53 does not perform replication.'],
          ['Cyclin levels drop to zero', 'Not the direct consequence.'],
          ['The cell immediately undergoes apoptosis', 'p53 is needed to trigger apoptosis.'],
        ],
        sol: 'p53 is a tumour suppressor acting at the G₁ checkpoint.',
        concept: 'Tumour suppressors',
      },
      {
        stem: 'CDK levels stay constant through the cell cycle, yet CDK activity rises and falls. Why?',
        skill: 'interpretation',
        opts: [
          ['CDKs are active only when bound to cyclins, whose levels cycle', 'Correct.'],
          ['CDKs are destroyed after each phase', 'Their level is constant.'],
          ['CDK activity is controlled by temperature', 'Not the mechanism.'],
          ['CDKs are only made during mitosis', 'Their level is constant.'],
        ],
        sol: 'Cyclin availability controls CDK activity.',
        concept: 'Cyclins and CDKs',
      },
    ],
  },
];
